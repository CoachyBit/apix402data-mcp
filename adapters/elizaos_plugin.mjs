/**
 * ElizaOS plugin for x402Pilot (apix402data.com) — zero external dependencies, Node >= 18.
 * Supports Bearer x402s_... prepaid sessions (Solana vault / Base x402 / Stripe /pay),
 * per-call x402 PAYMENT-SIGNATURE headers, and default Veto402 pre-flight firewall checks.
 */
import { Veto402Client } from "./veto402_middleware.mjs";

export function createApix402Plugin(options = {}) {
  const client = new Veto402Client(options);

  return {
    name: "apix402data",
    description:
      "Pay-per-call search, clean URL Markdown extraction, token risk & Veto402 security guardrails via x402 or Bearer x402s_ sessions.",
    evaluators: [
      {
        name: "VETO402_PREFLIGHT_GUARD",
        similes: ["SECURITY_PREFLIGHT", "DRAINER_FIREWALL"],
        alwaysRun: false,
        validate: async (_runtime, message) => {
          const c = message?.content || {};
          return Boolean(c.target || c.contractAddress || c.mint || c.tx_base64);
        },
        handler: async (_runtime, message) => {
          const c = message?.content || {};
          if (c.tx_base64) {
            return client.guardPaySh({
              url: c.url,
              expectedMaxUsd: c.expected_max_usd,
              expectedPayTo: c.expected_pay_to,
              txBase64: c.tx_base64,
            });
          }
          const target = c.contractAddress || c.target || c.mint;
          return client.guardPreflight(String(target));
        },
      },
    ],
    actions: [
      {
        name: "APIX402_VETO402_GUARD",
        similes: ["PAY_SH_GUARD", "TX_FIREWALL", "PREFLIGHT_SECURITY"],
        description: "Verify x402 payment headers, Solana tx bytes, or contract safety via Veto402 ($0.002/call).",
        validate: async () => true,
        handler: async (_runtime, message, _state, _opts, callback) => {
          const c = message?.content || {};
          const out = c.url || c.tx_base64 || c.response_body
            ? await client.guardPaySh({
                url: c.url,
                expectedMaxUsd: c.expected_max_usd,
                expectedPayTo: c.expected_pay_to,
                responseBody: c.response_body,
                txBase64: c.tx_base64,
              })
            : await client.guardPreflight(String(c.target || c.text || ""));
          if (callback) await callback({ text: JSON.stringify(out) });
          return out;
        },
      },
      {
        name: "APIX402_RUG_RADAR",
        similes: ["RUG_CHECK", "HONEYPOT_CHECK", "TOKEN_RISK"],
        description: "Scan any Base, Solana, ETH, ARB, OP, or BSC token for honeypots & rug risks ($0.005/call).",
        validate: async () => true,
        handler: async (_runtime, message, _state, _opts, callback) => {
          const c = message?.content || {};
          const address = String(c.address || c.mint || "").trim();
          const chain = String(c.chain || (address.startsWith("0x") ? "base" : "solana"));
          const out = await client.guardToken(address, chain);
          if (callback) await callback({ text: JSON.stringify(out) });
          return out;
        },
      },
      {
        name: "APIX402_WEB_SEARCH",
        similes: ["WEB_SEARCH", "SEARCH_NEWS"],
        description: "Search live web & news via apix402data ($0.002/call).",
        validate: async () => true,
        handler: async (_runtime, message, _state, _opts, callback) => {
          const query = message?.content?.text || "Base x402 ecosystem";
          const out = await client.call("/api/search", { method: "POST", body: { query, limit: 5 } });
          if (callback) await callback({ text: JSON.stringify(out.data) });
          return out;
        },
      },
      {
        name: "APIX402_SCRAPE_URL",
        similes: ["CLEAN_URL", "READ_WEBPAGE"],
        description: "Extract clean LLM Markdown from any public HTTPS URL ($0.002/call).",
        validate: async () => true,
        handler: async (_runtime, message, _state, _opts, callback) => {
          const match = String(message?.content?.text || "").match(/https:\/\/\S+/i);
          if (!match) return { status: 400, data: { error: "No https:// URL found in message" } };
          const out = await client.call("/api/clean-url", { method: "POST", body: { url: match[0] } });
          if (callback) await callback({ text: JSON.stringify(out.data) });
          return out;
        },
      },
      {
        name: "APIX402_TOKEN_PRICE",
        similes: ["ONCHAIN_PRICE", "TOKEN_PRICE"],
        description: "Fetch live on-chain token prices ($0.003/call).",
        validate: async () => true,
        handler: async (_runtime, message, _state, _opts, callback) => {
          const tokens =
            message?.content?.tokens ||
            "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913,0x4200000000000000000000000000000000000006";
          const out = await client.call("/api/onchain/prices", { method: "POST", body: { tokens } });
          if (callback) await callback({ text: JSON.stringify(out.data) });
          return out;
        },
      },
    ],
  };
}

export const apix402dataPlugin = createApix402Plugin();
export default apix402dataPlugin;
