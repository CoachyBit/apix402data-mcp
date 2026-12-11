/**
 * Coinbase AgentKit-compatible action provider for x402Pilot (apix402data.com).
 * Supports Bearer x402s_... prepaid sessions (Solana vault / Base x402 / Stripe /pay)
 * plus automatic 402 retry hooks and Veto402 pre-execution firewall guardrails.
 */
import { Veto402Client } from "./veto402_middleware.mjs";

export function apix402ActionProvider(options = {}) {
  const client = new Veto402Client(options);
  const customFetch = options.fetchFn;

  const invokeCall = async (path, body) => {
    if (customFetch) {
      const headers = { "Content-Type": "application/json", "User-Agent": "apix402data-agentkit/2.0" };
      if (client.sessionToken) headers["Authorization"] = `Bearer ${client.sessionToken}`;
      const res = await customFetch(`${client.baseUrl}${path}`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
      });
      return res.json();
    }
    const out = await client.call(path, { method: "POST", body });
    return out.data;
  };

  return {
    name: "apix402data",
    client,
    getActions: () => [
      {
        name: "veto402_pay_sh_guard",
        description: "Verify 402 price/payTo pinning, Solana tx opcodes, or response prompt injections ($0.002/call).",
        invoke: ({ url, expected_max_usd, expected_pay_to, response_body, tx_base64 }) =>
          client.guardPaySh({
            url,
            expectedMaxUsd: expected_max_usd,
            expectedPayTo: expected_pay_to,
            responseBody: response_body,
            txBase64: tx_base64,
          }),
      },
      {
        name: "veto402_preflight",
        description: "Pre-flight safety, bytecode, and exploit check on any contract, domain, or entity ($0.05/call).",
        invoke: ({ target }) => client.guardPreflight(target),
      },
      {
        name: "apix402_rug_radar",
        description: "Multi-chain honeypot & rug-pull scanner across Base, Solana, ETH, Arbitrum, OP, BSC ($0.005/call).",
        invoke: ({ address, chain = "base" }) => invokeCall("/api/security/rug-radar", { address, chain }),
      },
      {
        name: "apix402_search",
        description: "Live web & news search ($0.002/call).",
        invoke: ({ query, numResults = 5 }) => invokeCall("/api/search", { query, limit: numResults }),
      },
      {
        name: "apix402_scrape",
        description: "Scrape public HTTPS URL to clean LLM Markdown ($0.002/call).",
        invoke: ({ url }) => invokeCall("/api/clean-url", { url }),
      },
      {
        name: "apix402_onchain_prices",
        description: "On-chain EVM & Solana token prices ($0.003/call).",
        invoke: ({ tokens = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913,0x4200000000000000000000000000000000000006" }) =>
          invokeCall("/api/onchain/prices", { tokens }),
      },
      {
        name: "apix402_token_risk",
        description: "Smart-contract & DEX liquidity rug-risk check ($0.01/call).",
        invoke: ({ address, chain = "base" }) => invokeCall("/api/token/risk", { address, chain }),
      },
    ],
  };
}
