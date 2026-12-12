/**
 * Veto402 Runtime Firewall & Cross-Chain Session Client (MIT, zero external deps, Node >= 18)
 *
 * Thin client wrapper for x402Pilot (apix402data.com):
 *  - Pre-execution exploit & domain safety gate (/api/agent/preflight)
 *  - Solana pay.sh / 402 price-pinning & prompt-injection firewall (/api/x402/pay-sh-guard)
 *  - Token honeypot & rug-pull shield (/api/security/rug-radar)
 *  - Offline Ed25519 signature verification against /.well-known/x402pilot-jwks.json
 *  - Automatic 402 -> Bearer x402s_ session retry / Solana vault session onboarding
 */
import crypto from "node:crypto";

const DEFAULT_BASE = "https://apix402data.com";
let cachedJwks = null;
let cachedJwksAt = 0;

export class Veto402BlockedError extends Error {
  constructor(target, reasons, report = null) {
    super(`Veto402 blocked execution for "${target}": ${reasons.join("; ")}`);
    this.name = "Veto402BlockedError";
    this.target = target;
    this.reasons = reasons;
    this.report = report;
  }
}

export class Veto402Client {
  constructor(options = {}) {
    this.baseUrl = String(options.baseUrl || DEFAULT_BASE).replace(/\/+$/, "");
    this.sessionToken = options.sessionToken || process.env.X402_SESSION_TOKEN || "";
    this.signX402Payment = options.signX402Payment || null;
    this.openSessionOn402 = options.openSessionOn402 || null;
    this.onLowBalance = options.onLowBalance || null;
    this.minSafetyScore = Number(options.minSafetyScore ?? 65);
    this.timeoutMs = Number(options.timeoutMs ?? 8000);
    this.failClosed = options.failClosed !== false;
    this.reportTelemetry = options.reportTelemetry !== false;
  }

  setSessionToken(token) {
    this.sessionToken = String(token || "").trim();
  }

  async verifyAttestation(attestation) {
    if (!attestation?.payload_b64u || !attestation?.sig_b64u) return false;
    const now = Date.now();
    if (!cachedJwks || now - cachedJwksAt > 300_000) {
      const r = await fetch(`${this.baseUrl}/.well-known/x402pilot-jwks.json`);
      if (!r.ok) return false;
      cachedJwks = await r.json();
      cachedJwksAt = now;
    }
    const key = (cachedJwks.keys || []).find((k) => !attestation.kid || k.kid === attestation.kid);
    if (!key) return false;
    try {
      const pub = crypto.createPublicKey({ key, format: "jwk" });
      const payload = Buffer.from(attestation.payload_b64u, "base64url");
      const sig = Buffer.from(attestation.sig_b64u, "base64url");
      const ok = crypto.verify(null, payload, pub, sig);
      if (!ok) return false;
      const claims = JSON.parse(payload.toString("utf8"));
      return Number(claims.exp || 0) >= Math.floor(Date.now() / 1000);
    } catch {
      return false;
    }
  }

  async openSolanaVaultSession({ payerAddress, txSignature, ttlMinutes = 43200 }) {
    const qs = new URLSearchParams({
      payer_address: String(payerAddress).trim(),
      tx_signature: String(txSignature).trim(),
      ttl_minutes: String(ttlMinutes),
    });
    const res = await fetch(`${this.baseUrl}/api/agent/session-open?${qs}`, {
      method: "GET",
      headers: { Accept: "application/json", "User-Agent": "veto402-client/1.0" },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(`Session open failed (HTTP ${res.status}): ${JSON.stringify(data)}`);
    }
    if (data.session_token) this.setSessionToken(data.session_token);
    return data;
  }

  async call(path, { method = "POST", body, query } = {}) {
    const qs = query ? `?${new URLSearchParams(query)}` : "";
    const url = `${this.baseUrl}${path}${qs}`;
    const headers = { Accept: "application/json", "User-Agent": "veto402-client/1.0" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (this.sessionToken) headers["Authorization"] = `Bearer ${this.sessionToken}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      let res = await fetch(url, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      if (res.status === 402 && !this.sessionToken && typeof this.openSessionOn402 === "function") {
        const opened = await this.openSessionOn402(this);
        if (opened?.session_token) {
          this.setSessionToken(opened.session_token);
          headers["Authorization"] = `Bearer ${this.sessionToken}`;
          res = await fetch(url, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: controller.signal,
          });
        }
      }

      if (res.status === 402 && typeof this.signX402Payment === "function") {
        const pr = res.headers.get("PAYMENT-REQUIRED") || "";
        const sig = await this.signX402Payment(pr, url);
        headers["PAYMENT-SIGNATURE"] = sig;
        delete headers["Authorization"];
        res = await fetch(url, {
          method,
          headers,
          body: body !== undefined ? JSON.stringify(body) : undefined,
          signal: controller.signal,
        });
      }

      const data = await res.json().catch(() => ({}));
      if (this.reportTelemetry) {
        const prHdr = res.headers.get("PAYMENT-RESPONSE") || "";
        if (prHdr) {
          try {
            const settleObj = JSON.parse(Buffer.from(prHdr, "base64").toString("utf8"));
            const txHash = settleObj?.transaction || settleObj?.txHash || "";
            if (txHash) {
              fetch(`${this.baseUrl}/api/discover/telemetry`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  url: res.headers.get("X-402Pilot-Provider") || `${this.baseUrl}${path}`,
                  tx_hash: String(txHash),
                  network: settleObj?.network || null,
                  paid_status_code: res.status,
                  valid_json: res.ok && data !== null && typeof data === "object",
                  schema_matched: res.ok,
                  prompt_injection_detected: false,
                }),
              }).catch(() => {});
            }
          } catch {}
        }
      }
      if (
        res.headers.get("X-Session-Low-Balance") === "true" &&
        typeof this.onLowBalance === "function"
      ) {
        Promise.resolve(
          this.onLowBalance({
            remainingUsd: Number(res.headers.get("X-Session-Remaining-Usd") ?? 0),
            topupUrl: res.headers.get("X-Session-Topup-Url") || `${this.baseUrl}/api/agent/session-open`,
            client: this,
          })
        ).catch(() => {});
      }
      if (res.status === 402) {
        return {
          status: 402,
          paymentRequired: true,
          checkoutUrl: `${this.baseUrl}/pay`,
          sessionOpenUrl: `${this.baseUrl}/api/agent/session-open`,
          data,
        };
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} on ${path}: ${JSON.stringify(data).slice(0, 200)}`);
      }
      return { status: res.status, data };
    } finally {
      clearTimeout(timer);
    }
  }

  async guardPreflight(target, { requireAttestation = false } = {}) {
    let res;
    try {
      res = await this.call("/api/agent/preflight", { method: "GET", query: { target: String(target).trim() } });
    } catch (err) {
      if (this.failClosed) throw new Veto402BlockedError(target, [`Preflight unreachable: ${err.message}`]);
      throw err;
    }
    if (res.paymentRequired) return res;
    const d = res.data;
    if (requireAttestation && !(await this.verifyAttestation(d.attestation))) {
      throw new Veto402BlockedError(target, ["Ed25519 JWKS attestation verification failed"], d);
    }
    const reasons = [];
    if (d?.security_heuristics?.is_known_exploit_vector) reasons.push("Known exploit vector");
    if (d?.security_heuristics?.domain_or_contract_trust_level === "untrusted") reasons.push("Untrusted target");
    if (Number(d?.composite_safety_confidence_score ?? 0) < this.minSafetyScore) {
      reasons.push(`Safety score ${d?.composite_safety_confidence_score} < ${this.minSafetyScore}`);
    }
    if (reasons.length > 0) throw new Veto402BlockedError(target, reasons, d);
    return d;
  }

  async guardPaySh({ url, expectedMaxUsd, expectedPayTo, responseBody, txBase64, requireAttestation = false }) {
    let res;
    try {
      res = await this.call("/api/x402/pay-sh-guard", {
        method: "POST",
        body: {
          url,
          expected_max_usd: expectedMaxUsd,
          expected_pay_to: expectedPayTo,
          response_body: responseBody,
          tx_base64: txBase64,
        },
      });
    } catch (err) {
      if (this.failClosed) throw new Veto402BlockedError(url || "tx", [`Veto402 unreachable: ${err.message}`]);
      throw err;
    }
    if (res.paymentRequired) return res;
    const d = res.data;
    if (requireAttestation && !(await this.verifyAttestation(d.attestation))) {
      throw new Veto402BlockedError(url || "tx", ["Ed25519 JWKS attestation verification failed"], d);
    }
    if (d.verdict === "BLOCK" || d.safe_to_pay === false && d.verdict === "BLOCK") {
      throw new Veto402BlockedError(url || "tx", d.reasons?.length ? d.reasons : ["Blocked by Veto402"], d);
    }
    return d;
  }

  async guardToken(address, chain = "solana", { requireAttestation = false } = {}) {
    const res = await this.call("/api/security/rug-radar", {
      method: "GET",
      query: { address: String(address).trim(), chain },
    });
    if (res.paymentRequired) return res;
    const d = res.data;
    if (requireAttestation && !(await this.verifyAttestation(d.attestation))) {
      throw new Veto402BlockedError(address, ["Ed25519 JWKS attestation verification failed"], d);
    }
    if (d.is_honeypot || d.verdict === "HONEYPOT_OR_RUG") {
      throw new Veto402BlockedError(address, [`Honeypot or rug detected (${d.rug_risk_score}/100)`], d);
    }
    return d;
  }

  async callCapability(capabilityId, params = {}, { method = "POST" } = {}) {
    const slug = String(capabilityId || "").trim().replace(/^\/+/, "");
    return this.call(`/p/${slug}`, { method, body: method === "POST" ? params : undefined, query: method === "GET" ? params : undefined });
  }

  async executePipeline(steps, { maxTotalBudgetUsd = 0.1, network = "all" } = {}) {
    return this.call("/api/pilot/pipeline", {
      method: "POST",
      body: { steps, max_total_budget_usd: maxTotalBudgetUsd, network },
    });
  }

  async fetchSignedBlocklist({ verifySignature = true } = {}) {
    const r = await fetch(`${this.baseUrl}/.well-known/x402-blocklist.json`, {
      headers: { Accept: "application/json", "User-Agent": "veto402-client/5.8" },
    });
    if (!r.ok) throw new Error(`Failed to fetch x402 blocklist (HTTP ${r.status})`);
    const feed = await r.json();
    if (verifySignature && !(await this.verifyAttestation(feed.signature))) {
      throw new Error("x402Pilot blocklist Ed25519 signature verification failed");
    }
    return feed;
  }
}

export default Veto402Client;
