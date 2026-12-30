import { attosVercelAiMiddleware } from "@attos-sh/sdk/ai";
import { createAttosClient } from "./attos";

/**
 * 3-line Vercel AI SDK middleware wrapping streaming and generate calls with atomic credit holds.
 * Derive `customerId` from your verified server auth session in production.
 */
export function createBillingMiddleware(customerId: string) {
  return attosVercelAiMiddleware({
    client: createAttosClient(),
    customerId,
    featureId: "ai_credits",
    estimatedCredits: "20",
    pricing: {
      inputPerMillion: "0.15",
      outputPerMillion: "0.60",
      cachedInputPerMillion: "0.075",
    },
    ttlMs: 60_000,
    overageBehavior: "cap_or_reject",
  });
}
