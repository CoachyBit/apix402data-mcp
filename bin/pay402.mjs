/**
 * Pay402 Universal Checkout — 3-Line MCP & API Paywall SDK
 * Accept Apple Pay, Google Pay, Credit Cards (Stripe Connect direct payout) & 7-Chain USDC
 * in any Node.js / TypeScript MCP server, Next.js route, or Express API with zero billing database.
 *
 * Usage (3 lines):
 *   import { requirePay402 } from "apix402data-mcp/pay402";
 *   const gate = await requirePay402({ seller: "acme-mcp", plan: "pro", key: args.license_key });
 *   if (!gate.valid) return gate.mcpError;
 */

const DEFAULT_PAY402_BASE = "https://apix402data.com";

export async function requirePay402({
  seller,
  plan = "pro",
  key = "",
  consumeCalls = 1,
  baseUrl = DEFAULT_PAY402_BASE,
} = {}) {
  const cleanSeller = String(seller || "").trim().toLowerCase().replace(/^@/, "");
  const cleanPlan = String(plan || "pro").trim().toLowerCase();
  const checkoutUrl = `${baseUrl.replace(/\/$/, "")}/c/@${cleanSeller}/${cleanPlan}`;

  if (!cleanSeller) {
    throw new Error("requirePay402: `seller` handle is required (register free at https://apix402data.com/pay402)");
  }

  const res = await fetch(`${baseUrl.replace(/\/$/, "")}/api/pay402/verify-key`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal: AbortSignal.timeout(6000),
    body: JSON.stringify({
      seller_handle: cleanSeller,
      product_slug: cleanPlan,
      license_key: String(key || "").trim(),
      consume_calls: Number.isFinite(Number(consumeCalls)) ? Number(consumeCalls) : 1,
    }),
  });

  const data = await res.json().catch(() => ({ valid: false, checkout_url: checkoutUrl }));
  const valid = Boolean(data && data.valid === true);
  const rawMsg =
    data?.mcp_paywall_message ||
    `Paid plan required (@${cleanSeller}/${cleanPlan}). Unlock with 1-click Apple Pay, Card, or USDC: ${checkoutUrl}`;
  const message = String(rawMsg).replace(/[\x00-\x1f\x7f]+/g, " ").slice(0, 320);

  return {
    valid,
    licenseId: data?.license_id || null,
    remainingCalls: data?.remaining_calls ?? null,
    unlimited: Boolean(data?.unlimited),
    expiresAt: data?.expires_at || null,
    checkoutUrl: data?.checkout_url || checkoutUrl,
    reason: data?.reason || (valid ? "ok" : "payment_required"),
    message,
    mcpError: {
      isError: true,
      content: [
        {
          type: "text",
          text: JSON.stringify({
            payment_required: true,
            seller: `@${cleanSeller}`,
            plan: cleanPlan,
            checkout_url: data?.checkout_url || checkoutUrl,
            message,
          }),
        },
      ],
    },
  };
}

export default { requirePay402 };
