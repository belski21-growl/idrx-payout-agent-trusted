// validate-requirements.mjs
// Pinning guard for the IDRX x402 facilitator (same pattern as the public demo's
// validateFacilitatorRequirements in api/_lib.js): the facilitator only ever
// settles OUR seller, OUR exact amount, on testnet, scheme exact.
// Pure function, no keys, no network. Used by facilitator.mjs and by the
// keyless verify script.
export function validateRequirements(requirements, config) {
  if (!requirements || typeof requirements !== 'object') {
    return { ok: false, reason: 'missing_requirements' };
  }
  if (requirements.scheme !== 'exact') {
    return { ok: false, reason: `unsupported_scheme: ${requirements.scheme}` };
  }
  if (requirements.network !== config.network) {
    return { ok: false, reason: `network_mismatch: ${requirements.network}` };
  }
  if (requirements.amount !== config.amount) {
    return { ok: false, reason: `amount_mismatch: required ${config.amount}, got ${requirements.amount}` };
  }
  if ((requirements.asset ?? 'CCD').toUpperCase() !== config.asset.toUpperCase()) {
    return { ok: false, reason: `asset_mismatch: ${requirements.asset}` };
  }
  if (requirements.payTo !== config.payTo) {
    return { ok: false, reason: `payTo_mismatch: ${requirements.payTo}` };
  }
  return { ok: true };
}
