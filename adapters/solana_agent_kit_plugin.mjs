/**
 * Native Solana Agent Kit v2 Plugin for x402Pilot & Veto402 (zero external deps, MIT)
 *
 * Compatible with `agent.use(createVeto402SolanaPlugin({ ... }))`:
 *  - Optionally intercepts `trade`, `transfer`, and `swap` methods on `SolanaAgentKit`
 *    to enforce Rug Radar + Veto402 safety checks before signing transactions.
 *  - Exposes Veto402 pre-flight, Solana TX guard, token rug-radar, and trending DEX feeds.
 *  - Supports 30-day prepaid `Bearer x402s_...` sessions (opened via SOL/SPL USDC at
 *    /api/agent/session-open or Card/Apple Pay at https://apix402data.com/pay).
 */
import { Veto402Client } from "./veto402_middleware.mjs";

export function createVeto402SolanaPlugin(options = {}) {
  const client = new Veto402Client(options);
  const autoGuardSwaps = options.autoGuardSwaps !== false;
  let hostAgent = null;

  const methods = {
    async veto402Preflight(_agent, target) {
      return client.guardPreflight(String(target));
    },
    async veto402GuardPaySh(_agent, params) {
      return client.guardPaySh({
        url: params?.url,
        expectedMaxUsd: params?.expectedMaxUsd,
        expectedPayTo: params?.expectedPayTo,
        responseBody: params?.responseBody,
        txBase64: params?.txBase64,
        requireAttestation: Boolean(params?.requireAttestation),
      });
    },
    async veto402RugRadar(_agent, address, chain = "solana") {
      return client.guardToken(String(address), chain);
    },
    async veto402Trending(_agent, { chain = "solana", minLiquidityUsd = 15000, limit = 10 } = {}) {
      const out = await client.call("/api/tokens/trending", {
        method: "GET",
        query: {
          chain,
          min_liquidity_usd: String(minLiquidityUsd),
          limit: String(limit),
        },
      });
      return out.data;
    },
    async veto402OpenSession(_agent, { payerAddress, txSignature, ttlMinutes = 43200 }) {
      return client.openSolanaVaultSession({ payerAddress, txSignature, ttlMinutes });
    },
  };

  const actions = [
    {
      name: "VETO402_RUG_RADAR",
      similes: ["check rug pull", "scan spl token", "honeypot check"],
      description: "Audit a Solana or EVM token mint before swapping ($0.005/call).",
      examples: [[{ input: { mint: "JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN", chain: "solana" } }]],
      handler: async (agent, input) => {
        const addr = input?.mint || input?.address || input?.target;
        return methods.veto402RugRadar(agent, addr, input?.chain || "solana");
      },
    },
    {
      name: "VETO402_PREFLIGHT",
      similes: ["preflight check", "exploit firewall", "verify contract or domain"],
      description: "Pre-execution security & exploit intelligence check ($0.05/call).",
      examples: [[{ input: { target: "https://apix402data.com" } }]],
      handler: async (agent, input) => methods.veto402Preflight(agent, input?.target),
    },
    {
      name: "VETO402_PAY_SH_GUARD",
      similes: ["verify x402 endpoint", "inspect solana tx", "prompt injection scan"],
      description: "Verify 402 price/wallet pinning, Solana tx opcodes, or prompt injections ($0.002/call).",
      examples: [[{ input: { url: "https://apix402data.com/api/solana/priority-fee", expectedMaxUsd: 0.01 } }]],
      handler: async (agent, input) => methods.veto402GuardPaySh(agent, input),
    },
    {
      name: "APIX402_TRENDING_SOLANA",
      similes: ["trending solana pools", "dex liquidity scan"],
      description: "Fetch trending deduplicated DEX pools with liquidity filters ($0.002/call).",
      examples: [[{ input: { chain: "solana", minLiquidityUsd: 20000, limit: 10 } }]],
      handler: async (agent, input) => methods.veto402Trending(agent, input),
    },
  ];

  return {
    name: "veto402",
    client,
    methods,
    actions,
    initialize(agent) {
      hostAgent = agent;
      if (!autoGuardSwaps || !agent?.methods) return;

      for (const methodName of ["trade", "swap"]) {
        const orig = agent.methods[methodName];
        if (typeof orig !== "function" || orig.__veto402Wrapped) continue;
        const wrapped = async (...args) => {
          const outputMint = args[0]?.toBase58?.() || args[0]?.outputMint || args[0];
          if (typeof outputMint === "string" && outputMint.length >= 32) {
            await client.guardToken(outputMint, "solana");
          }
          return orig.apply(hostAgent, args);
        };
        wrapped.__veto402Wrapped = true;
        agent.methods[methodName] = wrapped;
      }
    },
  };
}

export const Veto402SolanaPlugin = createVeto402SolanaPlugin();
export default Veto402SolanaPlugin;
