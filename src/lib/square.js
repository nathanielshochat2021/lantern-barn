// Square integration — STUB for a future on-site cart.
//
// PHASE 1 (current): products carry a `squareUrl` (a Square checkout link) that
// the shop pages link to directly. This file is intentionally not used yet — it
// exists as a clean place to add a real on-site Square Checkout API cart later,
// without rewiring the rest of the app.
//
// PHASE 2 (future on-site cart): use SQUARE_ACCESS_TOKEN / SQUARE_LOCATION_ID /
// SQUARE_ENVIRONMENT (see .env.example) with the Square Checkout API to create
// payment links / orders from a server action, e.g.:
//
//   POST https://connect.squareup{sandbox}.com/v2/online-checkout/payment-links
//   Authorization: Bearer ${SQUARE_ACCESS_TOKEN}
//   { "quick_pay": { "name", "price_money": { "amount", "currency": "USD" },
//                    "location_id": SQUARE_LOCATION_ID } }
//
// Sales made this way still flow into QuickBooks Online via the official Square
// → QuickBooks sync app, exactly like in-person and Square Online sales.

export const squareEnabled = Boolean(
  process.env.SQUARE_ACCESS_TOKEN && process.env.SQUARE_LOCATION_ID
);

export function squareApiBase() {
  return process.env.SQUARE_ENVIRONMENT === "production"
    ? "https://connect.squareup.com"
    : "https://connect.squareupsandbox.com";
}

// Placeholder for the future cart checkout. Not called anywhere yet.
export async function createCheckoutLink() {
  throw new Error(
    "On-site Square checkout is not implemented yet. Use the product's squareUrl link for now."
  );
}
