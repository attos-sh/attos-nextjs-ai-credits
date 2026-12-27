import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";
import { AttosApiError } from "@attos-sh/sdk";
import { calculateTokenCredits, createAttosClient } from "@/lib/attos";

export async function POST(req: Request) {
  // Derive customerId from verified server auth in production.
  const { customerId, jobId, prompt } = (await req.json()) as {
    customerId: string;
    jobId: string;
    prompt: string;
  };
  if (!customerId || !jobId || !prompt) {
    return Response.json({ error: "customerId, jobId, and prompt are required" }, { status: 400 });
  }

  const attos = createAttosClient();
  const lockKey = `chat_${jobId}`;

  try {
    await attos.reserve(
      {
        customer_id: customerId,
        feature_id: "ai_credits",
        lock_key: lockKey,
        required: "20",
        expires_at_ms: Date.now() + 60_000,
        on_timeout: "release",
        overage_behavior: "cap_or_reject",
      },
      { idempotencyKey: `reserve:${lockKey}` },
    );
  } catch (err) {
    if (err instanceof AttosApiError && err.status === 402) {
      return Response.json({ error: "insufficient_credits" }, { status: 402 });
    }
    throw err;
  }

  const result = streamText({
    model: openai("gpt-4o-mini"),
    prompt,
    maxTokens: 4096,
    async onFinish({ usage }) {
      const inputTokens = Number.isInteger(usage.promptTokens) ? usage.promptTokens : 0;
      const outputTokens = Number.isInteger(usage.completionTokens) ? usage.completionTokens : 0;
      const actualCredits = calculateTokenCredits(inputTokens, outputTokens);
      await attos.finalize(
        {
          customer_id: customerId,
          lock_key: lockKey,
          action: "confirm",
          override_value: actualCredits,
        },
        { idempotencyKey: `finalize:${lockKey}` },
      );
    },
    async onError() {
      await attos.finalize(
        { customer_id: customerId, lock_key: lockKey, action: "release" },
        { idempotencyKey: `release:${lockKey}` },
      );
    },
  });

  return result.toDataStreamResponse();
}
