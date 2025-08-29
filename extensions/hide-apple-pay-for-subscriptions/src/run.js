// @ts-check

/**
 * @typedef {import("../generated/api").RunInput} RunInput
 * @typedef {import("../generated/api").FunctionRunResult} FunctionRunResult
 */

/**
 * @type {FunctionRunResult}
 */

/**
 * @param {RunInput} input
 * @returns {FunctionRunResult}
 */

// Minimal JS version – no types required
const NO_CHANGES = { operations: [] };

export function run(input) {
  const hasSubscription =
    input?.cart?.lines?.some(l => l?.sellingPlanAllocation?.sellingPlan) || false;

  // OPTIONAL allowlist: skip hiding when it's you
  const email = input?.cart?.buyerIdentity?.customer?.email?.toLowerCase?.() || "";
  const allowlist = ["you@domain.com"]; // <-- change this if you want to see Apple Pay yourself
  if (allowlist.includes(email)) return NO_CHANGES;

  if (!hasSubscription) return NO_CHANGES;

  // Find Apple Pay and hide it (Express + main methods)
  const applePay = input.paymentMethods?.find(m =>
    (m.name || "").toLowerCase().includes("apple pay")
  );
  if (!applePay) return NO_CHANGES;

  return {
    operations: [
      {
        paymentMethodHide: {
          paymentMethodId: applePay.id,
          placements: ["ACCELERATED_CHECKOUT", "PAYMENT_METHOD"],
        },
      },
    ],
  };
}