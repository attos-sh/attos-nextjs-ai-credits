/**
 * Exact BigInt credit math matching the `ai-credits-llm` catalog weights:
 * 0.001 credits per input token + 0.003 credits per output token.
 * Avoids IEEE-754 floating-point drift entirely.
 *
 * @param {number} inputTokens
 * @param {number} outputTokens
 * @returns {string}
 */
export function calculateTokenCredits(inputTokens, outputTokens) {
  if (!Number.isInteger(inputTokens) || inputTokens < 0) {
    throw new RangeError("inputTokens must be a non-negative integer");
  }
  if (!Number.isInteger(outputTokens) || outputTokens < 0) {
    throw new RangeError("outputTokens must be a non-negative integer");
  }
  const milliCredits = BigInt(inputTokens) + 3n * BigInt(outputTokens);
  const whole = milliCredits / 1000n;
  const frac = String(milliCredits % 1000n).padStart(3, "0");
  return `${whole}.${frac}`;
}

/**
 * Build a customer spending-cap payload for POST /v1/customers.billing_controls.set.
 *
 * @param {string} customerId
 * @param {string} dailyLimit
 */
export function buildSpendCapRequest(customerId, dailyLimit) {
  return {
    customer_id: customerId,
    usage_limits: [
      {
        feature_id: "ai_credits",
        enabled: true,
        limit: dailyLimit,
        interval: "day",
      },
    ],
  };
}
