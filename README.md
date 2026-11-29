# IDRX Payout Agent - Trusted

The IDRX Payout Agent (live on Celo mainnet) made accountable on Concordium testnet: registered in the Concordium Agent Registry (CIS-8004) with the Verified by Concordium badge, and an audit trail of every payout.

## What this is

This entry builds on the IDRX Payout Agent that already runs live on Celo mainnet (ERC-8004 agent ID 10131, payout of $1.00 verified on chain: 18,439.7 IDRX to a named recipient). That agent receives USDt, converts it to IDRX on Textile FX, and pays the IDRX to a named recipient.

This project adds the accountability layer the Celo agent did not have:

- Concordium Agent Registry (CIS-8004) registration with a public Agent Card
- CIS-8 link binding the Celo EVM payout address to the Concordium owner account
- Verified by Concordium badge (testnet identity; mainnet badge needs one-time owner ID verification)
- Audit trail: every Celo payout recorded as a hash-anchored record on Concordium testnet

## Reuse disclosure

This project reuses the live IDRX Payout Agent (repo: https://github.com/belski21-growl/idrx-payout-agent, demo: https://belski21-growl.github.io/idrx-payout-agent/). The payout engine, tests (23 passed), and on-chain payout evidence are prior work. The Concordium registry, badge, and audit trail integration is the new work for this hackathon.

## Live evidence (Concordium testnet, all verified)

Owner account (seller): `3AbSer5yzqKSH84EPmtwnATdhnzhqZQMZz46HTdaLQZigxRsV3`

Agent Card: https://belski21-growl.github.io/idrx-payout-agent-trusted/agent-card.json
- SHA-256 of the served card: `663ec74f0b30508fb2859dc523c83ad7a5ab2b2c1ae94b2fcd9e589ac5b088fe` (card v2, pinned on chain)

Agent Registry (CIS-8004, contract index 12802):
- Registration tx: `74ffebf0714ea6920d805606757345ba35f57db8c412fa1bf5ada715ed47a7db` (block 51412382, SUCCESS)
- Agent token ID: **1559** (decimal). Token address: `JyP9UKbkkzxG74mh6D4in`
- Card hash pinned via setAgentURI tx: `b4307c1dcb7d433e263f4e6108f4789ff5be6f314238ad0285f84f1e0a65ee64` (block 51438517, SUCCESS)
- Badge check: https://agent-registry-mcp.concordium.com/v1/badge-check/JyP9UKbkkzxG74mh6D4in - `badge_valid: true`, 15/15 checks pass, no issues

CIS-8 link (contract index 12801): registration tx `3f79db2b46baa5772d72ee814292cd55c5b983240e5919befeab88dd7d490f1a` (block 51412260, SUCCESS). It binds the Celo EVM payout address `0x8F3E972f8006aE76D55385cF9Df8bF86160983AA` (ERC-8004 ID 10131) to the Concordium owner account via its secp256k1 public key.

Audit trail contract: `<13177, 0>`, module ref `d0fdbc49d07d1e6f523ac4b5acb84bf62239212a0ba07ea5548e2accebe723c6`
- Deploy tx: `8a8853079f98eba8f820e172cdef28fe82c533cf2cfe7fc049cbdf3dfa46edac` (block 51412467, SUCCESS)
- Init tx: `215f3cfa9d21f85f3af9062203477c5aca68c630b824ce8e980badc4fb9eab86` (block 51438949, SUCCESS)

First recorded payout (the verified Celo payout of 27 Nov 2026):
- Record tx: `edc2e3767539e5dcd73877e2589a60774f5287171aafab2a41a3fa2ec46a8fc1` (block 51439278, SUCCESS)
- `view()` on the contract returns 1 record: tx_hash `0xf9f01ba3f6c8f867838b25d38c8ebd4e4fdd2ad8872ed7c27a4cf2f61cf7147c`, amount_idrx `1843970` (= 18,439.7 IDRX), recipient `0xAC9BD03F89C71A028107809432F27CbE16DF1aF8`, timestamp = the Concordium block time when the record was written (14:26:47 WIB, 29 Nov 2026). The Celo payout itself happened 27 Nov 2026 14:37:10 UTC, block 83889462.

How to verify: open https://testnet.ccdscan.io/ and paste any transaction hash above into the search box (CCDScan does not publish deep links for transactions). The badge-check URL above returns the live badge verdict as JSON.

## x402 status (honest)

The x402 payment flow is built and code-verified, but the live end-to-end settlement has NOT been demonstrated yet, so it is not claimed as done in this submission.

What exists: a self-hosted facilitator server (`x402-facilitator/facilitator.mjs`, endpoints /supported, /verify, /settle, /build, /sponsor-sign, with a pinning guard: only our seller account and exactly 1 CCD) and a buyer page (`x402-buy.html`) that builds a V1 sponsored transaction (buyer pays 1 CCD to the seller, facilitator pays the fee as sponsor). The facilitator code and the buyer page were verified with automated checks (parameter bytes match, negative controls rejected with correct reasons). The remaining step is a live run: buyer connects, builds, facilitator signs the sponsor slot, buyer signs and sends. That run is planned after submission of this Stage 1 package.

## Path to production

1. One-time owner ID verification (passport + liveness via a Concordium identity provider), then the same registry entry carries a mainnet Verified by Concordium badge.
2. Mirror the registry entry, agent card, and audit trail contract on Concordium mainnet.
3. Complete the live x402 settlement (see above) and record each paid payout in the audit trail contract.
4. Record every future Celo payout in the audit trail as part of the payout flow.

## Repo contents

- `agent-card.json` - the live Agent Card (v2, hash pinned on chain)
- `sign.html` / `deploy.html` / `set-agent-uri.html` / `record.html` - self-contained testnet signing pages (local SDK bundles, no CDN at runtime) used to send the registration, init, and record transactions
- `x402-buy.html` / `x402-requirements.json` - buyer page + PaymentRequirements for the x402 flow
- `x402-facilitator/` - the self-hosted facilitator server (Node.js; needs `CCD_FACILITATOR_ADDRESS` + `CCD_FACILITATOR_KEY` in the environment, never committed)

Encode Club project: IDRX Payout Agent - Trusted. Hackathon: Concordium Trusted Agents (Encode Club + Concordium). Final submission deadline: 9 Dec 2026 23:59 UTC.
