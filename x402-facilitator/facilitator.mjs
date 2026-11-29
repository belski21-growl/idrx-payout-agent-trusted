// facilitator.mjs
// x402 facilitator for the IDRX Payout Agent - Trusted (Concordium testnet).
// Self-hosted, testnet only. The facilitator pays the transaction fee so the
// buyer only pays the 1 CCD quote price.
//
// SECURITY: the facilitator signing key comes ONLY from the environment
// (CCD_FACILITATOR_KEY = signKey hex from the facilitator account's wallet
// export file). The server REFUSES to start without it. The key never leaves
// the machine that runs this file, is never written to disk by this code, and
// must never be sent to any agent. See README.md in this folder.
//
// Endpoints (same shape as the public demo concordium-agent-commerce):
//   GET  /supported    -> { scheme, network, feePayer, facilitator, note }
//   POST /verify       -> { payload, requirements } -> scheme.verify result
//   POST /settle       -> { payload, requirements } -> scheme.settle result
//   POST /build        -> { buyerAddress } -> unsigned V1 sponsored tx JSON
//   POST /sponsor-sign -> { signedTransaction } -> same tx + sponsor signature
// /verify and /settle run the pinning guard FIRST: only our seller, exactly
// 1 CCD, testnet, scheme exact. /build and /sponsor-sign enforce the same
// values directly (buyer must differ from seller and facilitator).

import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { AccountAddress, CcdAmount, TransactionExpiry } from '@concordium/web-sdk';
import { Transaction } from '@concordium/web-sdk/transactions';
import { ConcordiumGRPCNodeClient, credentials } from '@concordium/web-sdk/nodejs';
import { ExactConcordiumScheme } from '@x402/concordium/exact/facilitator';
import { toConcordiumFacilitatorSigner } from '@x402/concordium';
import { validateRequirements } from './validate-requirements.mjs';

const CONFIG = JSON.parse(readFileSync(new URL('./facilitator-config.json', import.meta.url), 'utf8'));
const PORT = Number(process.env.PORT ?? 4401);
const HOST = process.env.HOST ?? '127.0.0.1';

const KEY = process.env.CCD_FACILITATOR_KEY;
const ADDRESS = process.env.CCD_FACILITATOR_ADDRESS;
if (!KEY || !ADDRESS) {
  console.error('REFUSED TO START: set CCD_FACILITATOR_KEY and CCD_FACILITATOR_ADDRESS in the environment. See README.md. The key stays on this machine and is never sent anywhere.');
  process.exit(1);
}
if (!/^[0-9a-fA-F]{64}$/.test(KEY)) {
  console.error('REFUSED TO START: CCD_FACILITATOR_KEY must be 64 hex characters (the signKey from the wallet export file).');
  process.exit(1);
}

const signer = toConcordiumFacilitatorSigner(ADDRESS, KEY, {
  host: 'grpc.testnet.concordium.com',
  port: 20000,
  useTls: true,
  network: CONFIG.network,
});
const scheme = new ExactConcordiumScheme({ signer, maxExpiryOffsetSeconds: 600 });
const grpc = new ConcordiumGRPCNodeClient('grpc.testnet.concordium.com', 20000, credentials.createSsl());

function toJsonSafe(value) {
  if (typeof value === 'bigint') {
    return (value > BigInt(Number.MAX_SAFE_INTEGER) || value < BigInt(Number.MIN_SAFE_INTEGER)) ? value.toString() : Number(value);
  }
  if (Array.isArray(value)) return value.map(toJsonSafe);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, toJsonSafe(v)]));
  }
  return value;
}

// Builds the unsigned V1 sponsored transfer for one quote payment.
// The facilitator is the ONLY party that talks to the node here (nonce +
// expiry); the page re-checks every safety-critical field before showing it.
async function buildUnsignedTx(buyerAddress) {
  const nonce = await grpc.getNextAccountNonce(AccountAddress.fromBase58(buyerAddress));
  const now = Math.floor(Date.now() / 1000);
  const signable = Transaction.transfer({
    toAddress: AccountAddress.fromBase58(CONFIG.payTo),
    amount: CcdAmount.fromMicroCcd(BigInt(CONFIG.amount)),
  }).addMetadata({
    sender: AccountAddress.fromBase58(buyerAddress),
    nonce: nonce.nonce,
    expiry: TransactionExpiry.fromEpochSeconds(now + CONFIG.maxTimeoutSeconds - 5),
  }).addSponsor(AccountAddress.fromBase58(ADDRESS)).build();
  return toJsonSafe(Transaction.toJSON(signable));
}

// The tx a sponsor-sign request must match, field by field. Anything else is
// refused before the facilitator key touches it.
function txMatchesConfig(tx) {
  if (!tx || typeof tx !== 'object') return 'not_an_object';
  if (tx.version !== 1) return 'version_not_1';
  if (tx.header?.sender === CONFIG.payTo) return 'sender_is_seller';
  if (tx.header?.sender === ADDRESS) return 'sender_is_facilitator';
  const sponsor = tx.header?.sponsor?.account ?? tx.header?.sponsor?.address;
  if (sponsor !== ADDRESS) return 'sponsor_not_facilitator';
  if (tx.payload?.type !== 'transfer') return 'payload_not_transfer';
  if (tx.payload?.toAddress !== CONFIG.payTo) return 'recipient_not_seller';
  if (String(tx.payload?.amount) !== CONFIG.amount) return 'amount_not_1_ccd';
  return null;
}

// Rate limits, same numbers as the public demo. Fail open on limiter errors.
const perIp = new Map();
let dayCount = 0;
let dayStart = Date.now();
function rateLimited(ip) {
  try {
    const now = Date.now();
    if (now - dayStart > 24 * 60 * 60 * 1000) { dayStart = now; dayCount = 0; perIp.clear(); }
    if (dayCount >= CONFIG.rateLimits.buysPerDaySitewide) return true;
    const hits = (perIp.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
    if (hits.length >= CONFIG.rateLimits.buysPerHourPerIp) return true;
    hits.push(now);
    perIp.set(ip, hits);
    dayCount += 1;
    return false;
  } catch {
    return false;
  }
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

function send(res, status, obj) {
  // Stringify BEFORE writeHead: a stringify failure must never leave
  // half-sent headers (it did once: BigInt in a tx JSON crashed the server).
  // CORS: the buyer page runs on HTTPS (GitHub Pages) and fetches this
  // localhost server cross-origin, so EVERY response (success AND error)
  // must carry Access-Control-Allow-Origin, or Chrome refuses to let the
  // page read it. Access-Control-Allow-Private-Network answers Chrome's
  // Private Network Access check for fetches to 127.0.0.1. No credentials
  // or cookies are ever involved, so '*' is safe here (testnet, local).
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'content-type': 'application/json',
    'access-control-allow-origin': '*',
    'access-control-allow-private-network': 'true',
  });
  res.end(body);
}

// CORS preflight: Chrome sends OPTIONS before any cross-origin fetch to a
// private network address (and before POSTs with a JSON body). Without this
// the preflight falls through to the 404 below and the page's fetch is
// blocked even though the server is alive.
function sendPreflight(res) {
  res.writeHead(204, {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'Content-Type',
    'access-control-allow-private-network': 'true',
  });
  res.end();
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host}`);
  try {
    if (req.method === 'OPTIONS') {
      return sendPreflight(res);
    }
    if (req.method === 'GET' && url.pathname === '/supported') {
      return send(res, 200, {
        scheme: 'exact',
        network: CONFIG.network,
        feePayer: ADDRESS,
        facilitator: 'idrx-payout-agent-trusted facilitator (self-hosted, testnet)',
        note: 'The facilitator pays the transaction fee (sponsored V1 transaction) so the buyer never needs CCD for gas - only for the quote itself.',
      });
    }
    if (req.method === 'POST' && url.pathname === '/build') {
      const { buyerAddress } = await readJson(req);
      if (typeof buyerAddress !== 'string' || !buyerAddress) {
        return send(res, 400, { ok: false, reason: 'buyerAddress_required' });
      }
      if (buyerAddress === CONFIG.payTo) {
        return send(res, 400, { ok: false, reason: 'buyer_is_seller' });
      }
      if (buyerAddress === ADDRESS) {
        return send(res, 400, { ok: false, reason: 'buyer_is_facilitator' });
      }
      if (rateLimited(req.socket.remoteAddress ?? 'unknown')) {
        return send(res, 429, { ok: false, reason: 'rate_limited' });
      }
      const signedTransaction = await buildUnsignedTx(buyerAddress);
      return send(res, 200, { ok: true, signedTransaction });
    }
    if (req.method === 'POST' && url.pathname === '/sponsor-sign') {
      const { signedTransaction } = await readJson(req);
      const mismatch = txMatchesConfig(signedTransaction);
      if (mismatch) {
        return send(res, 400, { ok: false, reason: mismatch });
      }
      if (rateLimited(req.socket.remoteAddress ?? 'unknown')) {
        return send(res, 429, { ok: false, reason: 'rate_limited' });
      }
      const sponsored = await signer.addSponsorSignature(signedTransaction);
      return send(res, 200, { ok: true, signedTransaction: toJsonSafe(sponsored) });
    }
    if (req.method === 'POST' && (url.pathname === '/verify' || url.pathname === '/settle')) {
      const { payload, requirements } = await readJson(req);
      const guard = validateRequirements(requirements, CONFIG);
      if (!guard.ok) {
        return send(res, 402, { ok: false, reason: guard.reason });
      }
      if (rateLimited(req.socket.remoteAddress ?? 'unknown')) {
        return send(res, 429, { ok: false, reason: 'rate_limited' });
      }
      if (url.pathname === '/verify') {
        const result = await scheme.verify(payload, requirements);
        return send(res, 200, result);
      }
      const result = await scheme.settle(payload, requirements);
      return send(res, 200, result);
    }
    return send(res, 404, { ok: false, reason: 'not_found' });
  } catch (e) {
    if (!res.headersSent) {
      return send(res, 500, { ok: false, reason: String(e?.message ?? e) });
    }
    console.error('handler error after response sent:', e?.message ?? e);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`x402 facilitator listening on http://${HOST}:${PORT} (testnet, feePayer ${ADDRESS})`);
});
