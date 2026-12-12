/**
 * x402Pilot 1-Line Wallet Guardrail & Proof-of-Delivery Telemetry Wrapper (Node >= 18)
 *
 * Wraps any `fetch` (including `@x402/fetch` or Coinbase AgentKit fetch) so every paid x402
 * call is pre-verified against x402Pilot's live 5-pillar Handshake Verifier & Bad-Actor Shield
 * BEFORE the wallet signs a USDC payment, enforces minimum quality grade + max budget, and
 * automatically emits zero-knowledge Proof-of-Delivery telemetry on settled transactions.
 *
 * Usage:
 *   import { withX402PilotFetch, pilotCapabilityUrl } from "apix402data-mcp/shield";
 *   const safeFetch = withX402PilotFetch(x402Fetch, { maxBudgetUsd: 0.02, minGrade: "B" });
 *   const res = await safeFetch(pilotCapabilityUrl("evm.gas.quote"), { method: "POST", body: '{"chain":"base"}' });
 */

const DEFAULT_BASE = "https://apix402data.com";
const GRADE_RANK = { "A+": 6, A: 5, B: 4, C: 3, D: 2, F: 1 };

export function pilotCapabilityUrl(capabilityId, pilotBaseUrl = DEFAULT_BASE) {
  const base = String(pilotBaseUrl || DEFAULT_BASE).replace(/\/+$/, "");
  const slug = String(capabilityId || "").trim().replace(/^\/+/, "");
  return `${base}/p/${slug}`;
}

function parsePaymentResponseHeader(resp) {
  const raw = resp?.headers?.get?.("PAYMENT-RESPONSE") || resp?.headers?.get?.("payment-response") || "";
  if (!raw) return null;
  try {
    const jsonStr = Buffer.from(raw, "base64").toString("utf8");
    const obj = JSON.parse(jsonStr);
    const tx = obj?.transaction || obj?.txHash || obj?.signature || null;
    const net = obj?.network || null;
    return tx ? { txHash: String(tx), network: net ? String(net) : null } : null;
  } catch {
    return null;
  }
}

export function withX402PilotFetch(baseFetch = fetch, options = {}) {
  const pilotBase = String(options.pilotBaseUrl || DEFAULT_BASE).replace(/\/+$/, "");
  const maxBudgetUsd = Number(options.maxBudgetUsd ?? options.maxPriceUsd ?? 0.05);
  const minGrade = String(options.minGrade || "").trim().toUpperCase();
  const autoReportFailures = options.autoReportFailures !== false;
  const reportTelemetry = options.reportTelemetry !== false;

  return async function shieldedFetch(input, init = {}) {
    const targetUrl = typeof input === "string" ? input : input?.url;
    if (!targetUrl || !targetUrl.startsWith("https://")) {
      throw new Error(`x402Pilot Shield blocked non-HTTPS URL: ${targetUrl}`);
    }

    // Skip redundant handshake check when calling transparent x402Pilot /p/{capability_id} URLs directly
    const isPilotGateway = targetUrl.startsWith(`${pilotBase}/p/`);
    if (!isPilotGateway) {
      const vRes = await fetch(`${pilotBase}/api/discover/verify-handshake`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          url: targetUrl,
          max_budget_usd: maxBudgetUsd,
          ...(options.expectedPayTo ? { expected_pay_to: String(options.expectedPayTo) } : {}),
        }),
      });
      if (!vRes.ok) {
        throw new Error(`x402Pilot handshake check failed (HTTP ${vRes.status})`);
      }
      const verdict = await vRes.json();
      if (!verdict.safe_to_pay) {
        throw new Error(
          `x402Pilot Shield BLOCKED payment to ${targetUrl}: safety=${verdict.safety_status} within_budget=${verdict.within_budget} reason=${verdict.reason || "unverified"}`
        );
      }
      if (minGrade && GRADE_RANK[minGrade]) {
        const gotRank = GRADE_RANK[String(verdict.quality_grade || "F").toUpperCase()] || 1;
        if (gotRank < GRADE_RANK[minGrade]) {
          throw new Error(
            `x402Pilot Shield BLOCKED payment to ${targetUrl}: grade ${verdict.quality_grade} is below required minGrade ${minGrade}`
          );
        }
      }
    }

    const t0 = Date.now();
    const resp = await baseFetch(input, init);
    const latencyMs = Math.max(1, Date.now() - t0);

    // Non-blocking zero-knowledge Proof-of-Delivery telemetry (never reads or transmits private body content)
    if (reportTelemetry) {
      const settleInfo = parsePaymentResponseHeader(resp);
      if (settleInfo?.txHash) {
        const ct = String(resp.headers?.get?.("content-type") || "").toLowerCase();
        const looksJson = ct.includes("json") && resp.status >= 200 && resp.status < 300;
        fetch(`${pilotBase}/api/discover/telemetry`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url: isPilotGateway ? (resp.headers?.get?.("x-402pilot-provider") || targetUrl) : targetUrl,
            tx_hash: settleInfo.txHash,
            network: settleInfo.network,
            paid_status_code: resp.status,
            latency_ms: latencyMs,
            valid_json: looksJson,
            schema_matched: looksJson,
            prompt_injection_detected: resp.headers?.get?.("x-402pilot-veto402") === "BLOCK_INJECTION",
          }),
        }).catch(() => {});
      }
    }

    if (autoReportFailures && resp.status >= 500) {
      fetch(`${pilotBase}/api/discover/report`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl, issue: `dead_http_${resp.status}` }),
      }).catch(() => {});
    }
    return resp;
  };
}

export const createShieldedFetch = withX402PilotFetch;
