import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildSpendCapRequest, calculateTokenCredits } from "../src/lib/credits.mjs";

test("calculateTokenCredits computes exact base-10 decimal strings without floats", () => {
  assert.equal(calculateTokenCredits(1000, 500), "2.500");
  assert.equal(calculateTokenCredits(1, 0), "0.001");
  assert.equal(calculateTokenCredits(0, 1), "0.003");
  assert.equal(calculateTokenCredits(0, 0), "0.000");
  assert.throws(() => calculateTokenCredits(-1, 10), RangeError);
  assert.throws(() => calculateTokenCredits(1.5, 10), RangeError);
});

test("buildSpendCapRequest targets ai_credits with daily interval", () => {
  assert.deepEqual(buildSpendCapRequest("cust_demo_ai", "500"), {
    customer_id: "cust_demo_ai",
    usage_limits: [
      {
        feature_id: "ai_credits",
        enabled: true,
        limit: "500",
        interval: "day",
      },
    ],
  });
});

test("catalog.json defines ai_credits and omits admin-only models", () => {
  const catalog = JSON.parse(readFileSync(new URL("../catalog.json", import.meta.url), "utf8"));
  assert.equal("models" in catalog, false);
  const creditSystem = catalog.features.find((f) => f.id === "ai_credits");
  assert.equal(creditSystem?.kind, "credit_system");
});
