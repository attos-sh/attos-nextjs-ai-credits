# AGENTS.md: Attos Next.js AI Credits Starter

- Documentation index: `https://docs.attos.sh/llms.txt`
- Product index: `https://attos.sh/llms.txt`
- Hosted MCP endpoint (developer tools): `https://api.attos.sh/mcp`
- Keyless sandbox provisioning: `POST https://api.attos.sh/v1/agent.provision` with `{}`

## Invariants

- Always pass exact base-10 decimal strings (up to 9 fractional digits) for amounts and balances. Never use floating-point math (`number`) for credit arithmetic.
- Derive `customer_id` from verified server auth in production; never trust a client-supplied tenant ID.
- Always supply an `Idempotency-Key` on `reserve`, `finalize`, and `track` mutations.
- Do not call `trackTokens` for usage already settled by `finalize` on the same reservation lock.
- Keep `catalog.json` free of `models` unless running with platform administrator credentials.
- Never commit `.env*.local` or live `sk_live_*` keys.
