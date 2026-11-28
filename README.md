# IDRX Payout Agent - Trusted

The IDRX Payout Agent (live on Celo mainnet) made accountable on Concordium testnet: registered in the Concordium Agent Registry (CIS-8004) with the Verified by Concordium badge, x402 agent payments, and an audit trail of every payout.

## What this is

This entry builds on the IDRX Payout Agent that already runs live on Celo mainnet (ERC-8004 agent ID 10131, payout of $1.00 verified on chain: 18,439.7 IDRX to a named recipient). That agent receives USDt, converts it to IDRX on Textile FX, and pays the IDRX to a named recipient.

This project adds the accountability layer the Celo agent did not have:

- Concordium Agent Registry (CIS-8004) registration with a public Agent Card
- CIS-8 link binding the Celo EVM payout address to the Concordium owner account
- Verified by Concordium badge (testnet identity; mainnet badge needs one-time owner ID verification)
- Audit trail: every Celo payout recorded as a hash-anchored record on Concordium testnet
- x402: another agent verifies the badge, then pays for a payout quote

## Reuse disclosure

This project reuses the live IDRX Payout Agent (repo: https://github.com/belski21-growl/idrx-payout-agent, demo: https://belski21-growl.github.io/idrx-payout-agent/). The payout engine, tests (23 passed), and on-chain payout evidence are prior work; the Concordium registry, badge, x402, and audit trail integration is the new work for this hackathon.

## Status

- Agent Card: agent-card.json (hash pinned on chain, see evidence/)
- Concordium testnet owner account: 3AbSer5yzqKSH84EPmtwnATdhnzhqZQMZz46HTdaLQZigxRsV3
- Agent registry token: TBD (after registration)
- Encode Club project: IDRX Payout Agent - Trusted
