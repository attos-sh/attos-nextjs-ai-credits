# Attos Next.js AI Credits Starter

**Attos** ([https://attos.sh](https://attos.sh)) is a usage-based billing API for AI and infrastructure products: meter tokens, reserve credits atomically before a job starts, and settle exact charges with `10^9` integer precision.

This starter shows how to meter streaming LLM responses in Next.js using `@attos-sh/sdk`, two-phase `reserve` / `finalize` credit holds, and customer daily spend caps.

- Product: [https://attos.sh](https://attos.sh)
- Docs: [https://docs.attos.sh](https://docs.attos.sh)
- Agent Index: [https://attos.sh/llms.txt](https://attos.sh/llms.txt)

## 1. Provision a keyless sandbox

```sh
curl -sX POST https://api.attos.sh/v1/agent.provision \
  -H "Content-Type: application/json" -d '{}'
```

Or use the CLI to preview and apply the `ai-credits-llm` catalog:

```sh
attos push --config catalog.json --gateway-url https://api.attos.sh --apply
```

Copy `.env.example` to `.env.local` and set `ATTOS_API_KEY` and `OPENAI_API_KEY`.

## 2. How it works

1. `POST /api/chat` calls `attos.reserve()` (`overage_behavior: "cap_or_reject"`, `on_timeout: "release"`) before calling `streamText`.
2. Parallel streams cannot spend the same credits because reserved funds are isolated immediately.
3. `onFinish` converts final token counts using exact `BigInt` math (`src/lib/credits.mjs`) and settles via `attos.finalize({ action: "confirm", override_value })`.
4. `onError` releases the hold immediately; if a worker crashes, `on_timeout: "release"` returns credits when the hold expires.

For a 3-line Vercel AI SDK integration (`v0.2.0`), use `attosVercelAiMiddleware` from `@attos-sh/sdk/ai` (and `wrapMcpTool` for MCP tools).

## 3. Run checks

```sh
npm test
```

## License

MIT (Discrete Instruments LLC).
