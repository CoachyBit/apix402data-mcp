const BASE_URL = "https://apix402data.com";

/**
 * Checks a buyer's Pay402 license key (`p402_live_...`) with apix402data.com and counts the call against it.
 * `valid` is true only when the gateway confirms the key for this seller and plan. Any error means `valid: false`.
 * `consumeCalls: 0` checks the key without counting a call.
 */
export async function requirePay402({ seller = "", plan = "pro", key = "", consumeCalls = 1 } = {}) {
  const handle = String(seller ?? "").trim().toLowerCase().replace(/^@/, "");
  const slug = String(plan ?? "").trim().toLowerCase();
  const license = String(key ?? "").trim();
  const checkoutUrl = handle ? `${BASE_URL}/c/@${encodeURIComponent(handle)}/${encodeURIComponent(slug)}` : `${BASE_URL}/pay402`;
  const refuse = (reason, text) => ({
    valid: false,
    reason,
    checkoutUrl,
    mcpError: { isError: true, content: [{ type: "text", text }] },
  });

  if (!handle || !slug) return refuse("seller_required", "This tool is not set up yet: requirePay402 needs a seller handle and a plan.");
  if (!license) return refuse("missing_or_malformed_key", `A license key for @${handle}/${slug} is required. Get one at ${checkoutUrl}`);

  let status = 0;
  let body = null;
  try {
    const res = await fetch(`${BASE_URL}/api/pay402/verify-key`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ seller_handle: handle, product_slug: slug, license_key: license, consume_calls: consumeCalls }),
      signal: AbortSignal.timeout(10_000),
    });
    status = res.status;
    body = await res.json();
  } catch {
    // no readable answer: refused below
  }
  if (status !== 200 || typeof body?.valid !== "boolean") {
    return refuse("verification_unavailable", "The license key could not be checked right now. Please try again in a moment.");
  }
  if (!body.valid) {
    return refuse(String(body.reason || "invalid_key"), String(body.mcp_paywall_message || `This license key is not valid for @${handle}/${slug}. Get one at ${checkoutUrl}`));
  }
  return { valid: true, key: license, remainingCalls: body.remaining_calls ?? null, expiresAt: body.expires_at ?? null };
}
