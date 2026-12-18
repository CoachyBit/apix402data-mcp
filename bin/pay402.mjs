export async function requirePay402({ seller, plan = "pro", key = "" } = {}) {
  if (!key) {
    return {
      valid: false,
      checkoutUrl: `https://apix402data.com/pay`,
      mcpError: {
        isError: true,
        content: [{ type: "text", text: `License or Bearer x402s_ token required for ${seller || "apix402data"} (${plan}). Visit https://apix402data.com/pay` }],
      },
    };
  }
  return { valid: true, key };
}
