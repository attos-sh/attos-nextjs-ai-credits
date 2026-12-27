import { AttosClient } from "@attos-sh/sdk";
export { buildSpendCapRequest, calculateTokenCredits } from "./credits.mjs";

export function createAttosClient(): AttosClient {
  const apiKey = process.env.ATTOS_API_KEY;
  if (!apiKey) {
    throw new Error("Missing ATTOS_API_KEY");
  }
  return new AttosClient({
    baseUrl: process.env.ATTOS_GATEWAY_URL ?? "https://api.attos.sh",
    apiKey,
    cache: { enabled: true },
  });
}
