# CLAUDE.md: Attos Next.js AI Credits Starter

Read `https://docs.attos.sh/llms.txt` before changing billing, token metering, or credit holds.

- Hosted MCP endpoint: `https://api.attos.sh/mcp`
- Keyless sandbox: `POST https://api.attos.sh/v1/agent.provision` with `{}`
- Drop-in middleware: `src/lib/middleware.ts` (`attosVercelAiMiddleware` from `@attos-sh/sdk/ai`)

## Non-Negotiable Rules

1. Exact base-10 decimal strings only (up to 9 fractional digits); never use floating-point math.
2. Derive `customer_id` from verified server auth in production.
3. Attach `Idempotency-Key` on mutating calls; never double-debit settled locks with `trackTokens`.
4. Keep `catalog.json` free of admin-only `models`.
