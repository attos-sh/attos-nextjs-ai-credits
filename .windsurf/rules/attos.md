---
trigger: model_decision
description: "Attos Next.js and Vercel AI SDK streaming credit hold rules"
---

# Attos Next.js AI Credits Rules

- Docs index: `https://docs.attos.sh/llms.txt` | Keyless sandbox: `POST https://api.attos.sh/v1/agent.provision`
- Use `attosVercelAiMiddleware` from `@attos-sh/sdk/ai` for atomic holds around streaming LLM calls.
- Never use floating-point math for token or credit arithmetic; pass exact base-10 decimal strings.
- Derive `customerId` from verified server auth; keep `ATTOS_API_KEY` server-side only.
- Omit admin-only `models` from tenant `catalog.json`.
