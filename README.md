# apix402data-mcp (`v6.1.2`)

[![x402 Conformance](https://apix402data.com/badge/apix402data.com.svg)](https://apix402data.com/report?url=https://apix402data.com)

**Multi-Ecosystem Autonomous HTTP 402 & Streamable HTTP MCP Backbone for Claude, OpenAI, Google Gemini, AWS, Cursor, Windsurf, and Cline** — connecting directly to **`https://apix402data.com`** (`245,000+` auto-indexed endpoints, `142,000+` dead/threat routes evicted, `9` public paid HTTP 402 resources inside the **6 locked `*402` doors** & `/v1/intel/*`, `47` routed capabilities via `POST /v1/route`, `7` MCP tools, and offline-verifiable **`X-x402-Proof`** Ed25519 RFC 7515 JWS receipts).

- **Upgraded `intel402` Pre-Trade, Security Guard & Crypto Sentiment Engine (`$0.003` / `$0.02` / `$0.05`, `$0` Degraded SLA):**
  - **`guard` (`preflight` alias — `$0.003`, free inside paid `exploit`):** Fail-closed Pre-Flight Payment Guard, Security Scan & Governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`) covering endpoint liveness/zombie detection, `PAYMENT-REQUIRED` quote sanity, recipient/network/asset rules, spend-cap policy headers, and `exact`-scheme domain-bound signature hygiene.
  - **`exploit` (`$0.02` single / `compact`; `$0.05` 10-token batch with `>=80%` evaluation rule):** Machine-first AI Token & Contract Verdict (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`), `risk_score`, `red_flag_tags`, and `signals[]` (AI can only **raise** risk, never lower it; unknown/timed-out legs cap at `CAUTION`).
  - **`crypto` (`$0.02`) & `pretrade` (`$0.05`):** 3–4 min refreshed crypto news sentiment/tickers/bullish ratio, lightweight `bundle` (`$0.02` `news`+`rpc`+`crypto`+`filings`), and `pretrade` (`$0.05` `exploit`+`rpc`+`crypto`+optional `filings`/`guard_url`).
  - **Zero-Charge Degraded Rule & Live SLA (`/live`):** Any `5xx`, timed-out, `degraded`/`UNKNOWN` call, or `<80%` (`<8/10`) evaluated batch costs **`$0`**, with live rolling uptime & p50/p95 latency telemetry at https://apix402data.com/live and `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms` headers on every response.
- **Zero-Wallet Start + Multi-Rail Settlement:** Start immediately with **zero crypto wallet** (`100` free calls/month per Free Highway door, `100` free routed calls/month on `x402f_` / `x402s_` Bearer keys, or Card / Apple Pay via Stripe MPP), or settle per call in **x402 USDC** across **Base, Solana, Polygon, and Arbitrum**.

### Live Discovery, SLA & Verification Endpoints
- **Website, Live SLA & Proof Spec:** https://apix402data.com · https://apix402data.com/live · https://apix402data.com/x402proof
- **Streamable HTTP MCP (7 Tools):** `https://apix402data.com/mcp`
- **OpenAPI 3.1 Spec (16 Public Paths):** https://apix402data.com/openapi.json
- **OpenAI Actions Spec (`BearerAuth`):** https://apix402data.com/openapi-gpt.json
- **x402 v2 Discovery Manifest (9 Paid Resources):** https://apix402data.com/.well-known/x402.json
- **Google A2A Agent Card & Ed25519 JWKS:** https://apix402data.com/.well-known/agent-card.json · https://apix402data.com/.well-known/jwks.json
- **LLM & Agent Manifest:** https://apix402data.com/llms.txt

---

## Multi-Ecosystem Quickstart (Claude, Cursor, Gemini CLI, OpenAI, AWS)

### Option A — Remote Streamable HTTP MCP (Zero Local Install)
```json
{
  "mcpServers": {
    "apix402data": {
      "type": "http",
      "url": "https://apix402data.com/mcp"
    }
  }
}
```
*(Optional: pass `"headers": {"Authorization": "Bearer x402s_..."}` for prepaid Session Pass or `x402f_...` free-tier metering.)*

### Option B — Local `npx` Stdio Bridge
```json
{
  "mcpServers": {
    "apix402data": {
      "command": "npx",
      "args": ["-y", "apix402data-mcp@latest"]
    }
  }
}
```

### Option C — Gemini CLI / OpenAI Actions / AWS Agents
- **Google Gemini CLI Extension:** Install directly from `https://github.com/CoachyBit/apix402data-mcp` (`gemini-extension.json` + `/.well-known/agent-card.json`).
- **OpenAI Custom GPTs & Responses API:** Import `https://apix402data.com/openapi-gpt.json` (`BearerAuth`) or attach remote MCP `https://apix402data.com/mcp`.
- **AWS Bedrock / Strands / Lambda Agents:** Consume `https://apix402data.com/openapi.json` or `https://apix402data.com/mcp` with offline `X-x402-Proof` JWS audit verification via `/.well-known/jwks.json`.

---

## The 6 Locked `*402` Doors (`/api/*` — Legacy Aliases Active)

All previously indexed paths (`/api/x402pilot`, `/api/gate402`, `/api/census`) remain 100% active aliases; retired legacy `/api/*` paths return `410 Gone` (`$0.00`).

| # | Standardized Door | Active Route(s) | Free Quota / Metering | Paid Rate (Atomic USDC) | Modes & Purpose |
|---|---|---|---|---|---|
| 1 | **`pilot402`** | `POST /api/pilot402` (`/api/x402pilot`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Autonomous discovery, ranking, candidate routing, and failover execution (`discover`, `rank`, `route`, `execute`; `$0.05` default spend cap). |
| 2 | **`gateway402`** | `POST /api/gateway402` (`/api/gate402`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Multi-rail HTTP 402 wire & settlement layer (`quote`, `verify`, `guard` with `max_budget_usd`, `settle`, `receipt`). |
| 3 | **`verify402`** | `POST /api/verify402` | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Pre-spend conformance, EVM/Solana token risk, Ed25519 attestation, and audit bundles (`token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`). |
| 4 | **`intel402`** | `POST /api/intel402` | Paid from call #1 (`no-store`, **`$0` on degraded/UNKNOWN**) | **`$0.003`** (`"3000"`) `guard` · **`$0.02`** (`"20000"`) single · **`$0.05`** (`"50000"`) `pretrade`/batch | Pre-flight payment `guard` (`preflight`), `crypto` news sentiment, AI token/contract `exploit` verdict (single, `compact`, 10-token batch `>=80%` rule), `news`, `macro`, sub-ms SEC `filings`, `rpc`, `bundle` (`$0.02`), and `pretrade` (`$0.05`). |
| 5 | **`demand402`** | `GET /api/demand402` | Paid from call #1 (`no-store`) | **`$0.10`** (`"100000"`) | Market-gap intelligence, pricing benchmarks, and 402 friction hotspots (`market=` isolated; `gaps`, `pricing_benchmarks`, `friction_hotspots`, `export`). |
| 6 | **`census402`** | `GET /api/census402` (`/api/census`) | Paid from call #1 (`no-store`, no pass discount) | **`$0.25`** (`"250000"`) summary · **`$1.00`** (`"1000000"`) `?scope=full` | Direct inline JSON pull of the SHA-256 verified ZSTD Parquet dataset binned by latency, uptime, price band, and capability. |

---

## `intel402` Modes, Tiered Pricing, SLA & Copy-Paste Examples

### Tiered Pricing & `$0` Degraded Guarantee
- **`guard` (`preflight` alias) — `$0.003` (`"3000"` atomic USDC):** Fail-closed Pre-Flight Payment Guard, Security Scan & Governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`). Deterministic evidence checks endpoint liveness/zombie detection, `PAYMENT-REQUIRED` quote sanity, recipient/network/asset rules, spend-cap/budget governance headers, and `exact`-scheme domain-bound signature hygiene. **Free (`$0.00`) when bundled inside a paid `exploit` call via `params.guard_url` (no double charge).**
- **Standard Single Calls — `$0.02` (`"20000"` atomic USDC):**
  - `crypto` — Continuous 3–4 min refreshed crypto news feed with per-story sentiment, tickers, overall market sentiment, and bullish ratio.
  - `exploit` (single token, optional `"compact": true`) — Machine-first AI Token & Contract Honeypot/Rug/Exploit Verdict (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`), `risk_score`, `red_flag_tags`, and `signals[]` (deterministic weights + plain reasons + raw upstream inputs; AI can only **raise** risk, never lower it; unknown/timed-out legs cap at `CAUTION`).
  - `news`, `macro`, `filings` (sub-ms `sec_edgar.db` 60s accession-delta), `rpc`, and lightweight `bundle` (`news` + `rpc` + `crypto` + optional `filings`).
- **Pre-Trade `pretrade` Bundle — `$0.05` (`"50000"` atomic USDC):** Combines `exploit` verdict + `rpc` consensus + `crypto` sentiment (+ optional `filings` via `ticker` and free `guard` via `guard_url`).
- **Batch `exploit` (`params.tokens`, 2–10 tokens; 11+ rejected `400`) — `$0.05` (`"50000"` atomic USDC):** Settled **only if `>=80%` (`8/10+`) return evaluated verdicts**; otherwise partial results return as `degraded` at **`$0`**.
- **Live SLA (`/live`) & Audit Headers:** Rolling uptime, sub-1s cached & ~1–3s live p50/p95 latency telemetry, and `0%` charge on degraded/stale outputs are published live at `https://apix402data.com/live`. Every `intel402` response emits `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms`, `signals[]`, upstream attribution, `first_seen` / `last_verified` timestamps, canonical payload hash, and `X-x402-Proof` on settled calls.

```bash
# 1. Pre-Flight Payment Guard & Security Scan ($0.003 / "3000")
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"guard","params":{"url":"https://apix402data.com/api/census402","max_budget_usd":0.30}}'

# 2. Single-Token AI Exploit / Rug Verdict with Compact Shape + Free Bundled Guard ($0.02 / "20000")
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"exploit","params":{"address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","chain":"base","compact":true,"guard_url":"https://apix402data.com/api/census402"}}'

# 3. 10-Token Batch Exploit Verdict ($0.05 / "50000" — settles only if >=80% evaluated, else $0 degraded)
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"exploit","params":{"chain":"base","compact":true,"tokens":["0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","0x4200000000000000000000000000000000000006"]}}'

# 4. Pre-Trade Bundle: Exploit Verdict + RPC + Crypto Sentiment + SEC Filings ($0.05 / "50000")
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"pretrade","params":{"address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","chain":"base","ticker":"COIN"}}'
```

**Sample `intel402` Response Headers & Envelope (`exploit` / `guard`):**
```http
HTTP/2 200
x-intel-cache: hit
x-intel-freshness: fresh
x-intel-latency-ms: 14
x-x402-proof: eyJhbGciOiJFZERTQSIsImtpZCI6IjIwMjYtMTItLi4uIn0...
```
```json
{
  "ok": true,
  "tool": "intel402",
  "data": {
    "verdict": "SAFE",
    "status": "fresh",
    "risk_score": 4,
    "red_flag_tags": [],
    "signals": [
      {"check": "usdc_canonical_asset", "weight": 0, "reason": "Verified canonical Base USDC contract"}
    ],
    "first_seen": "2026-12-01T00:00:00Z",
    "last_verified": "2026-12-20T02:35:00Z",
    "payload_sha256": "..."
  }
}
```

---

## `x402proof` — Offline-Verifiable `X-x402-Proof` JWS Receipts

Every settled `200 OK` paid call across `/api/*`, `/v1/intel/*`, `POST /v1/route`, and Streamable HTTP `POST /mcp` (also surfaced in MCP `result._meta["x402/tool_proof"]`) emits an Ed25519 (`EdDSA`) RFC 7515 compact JWS in `X-x402-Proof`:

```python
import hashlib, jwt  # PyJWT[crypto]

jwks = jwt.PyJWKClient("https://apix402data.com/.well-known/jwks.json")
token = resp.headers["X-x402-Proof"]
key = jwks.get_signing_key_from_jwt(token)
claims = jwt.decode(token, key.key, algorithms=["EdDSA"])  # rejects "none"
assert claims["proof_of_data"]["payload_sha256"] == hashlib.sha256(resp.content).hexdigest()
```

---

## The 7 `/v1/*` Doors & 7 MCP Tools

| # | HTTP Door | MCP Tool | Pricing & Metering | Purpose |
|---|---|---|---|---|
| 1 | `GET /v1/intel/demand` | `intel_demand` | **`$0.10` / call** (`"100000"`) | Clean non-synthetic buyer demand heatmaps (`is_synthetic_probe = 0` only), category revenue share, and unmet demand queries. |
| 2 | `GET /v1/intel/benchmarks` | `intel_benchmarks` | **`$0.02` / call** (`"20000"`) | Clean non-synthetic endpoint latency, uptime, and atomic price percentiles across active supply and ZSTD Parquet partitions. |
| 3 | `GET /v1/intel/sellers` | `intel_sellers` | **`$0.05` / call** (`"50000"`) | Clean non-synthetic seller reliability rollups, active supply counts (excluding retired routes), and quarantine frequencies. |
| 4 | `POST /v1/route` | `route_x402` | **100 free calls/month** on `x402f_` / `x402s_` keys (`X-Free-Tier-Remaining`), then **`$0.01–$0.02`** HTTP `402` | Consolidated capability gateway routing to all **47 active capabilities** (`payment_guard`, `preflight_402`, `token_risk`, `rug_radar`, `crypto_news`, `company_filings`, `web_search`, etc.). |
| 5 | `GET /v1/catalog` | `get_catalog` | **`$0.00` Free** | Active-only discovery catalog (`retired_excluded: true`) with QA scores, integer atomic pricing, and accepted networks. |
| 6 | `POST /v1/subscribe` | `subscribe` | **`$0.00` Free** | Idempotent webhook subscription upsert (`status = 'active'`) for endpoint health and grade-drop alerts. |
| 7 | `POST /v1/unsubscribe` | `unsubscribe` | **Permanently `$0.00` Free** | Immediate, un-vetoed, non-deleting opt-out (`status = 'unsubscribed'`). |

---

## Live SVG Conformance Badge & GitHub Action CI Check

Embed a live HTTP 402 conformance badge in your repository and audit endpoints in CI:

```markdown
[![x402 Conformance](https://apix402data.com/badge/<domain>.svg)](https://apix402data.com/report?url=https://<domain>)
```
```yaml
- uses: CoachyBit/apix402data-mcp@v6.1.2
  with:
    url: https://<domain>/<your-x402-or-mcp-endpoint>
```

## License

MIT — [https://apix402data.com](https://apix402data.com)
