# apix402data-mcp (`v6.1.7`)

[![x402 Conformance](https://apix402data.com/badge/apix402data.com.svg)](https://apix402data.com/report?url=https://apix402data.com)

**Multi-Ecosystem Autonomous HTTP 402 & Streamable HTTP MCP Backbone for Claude, OpenAI, Google Gemini, AWS, Cursor, Windsurf, and Cline** — connecting directly to **`https://apix402data.com`** (`270,000+` auto-indexed endpoints, `142,000+` dead/threat routes evicted, `9` public paid HTTP 402 resources inside the **6 locked `*402` doors** & `/v1/intel/*`, `47` routed capabilities via `POST /v1/route`, `7` MCP tools, and hardened **`X-x402-Proof`** Ed25519 RFC 7515 JWS receipts with **full signed receipts retained for 90 days**).

- **Tiered `intel402` Pre-Trade, Security Guard & Crypto Sentiment Engine (`$0.003` / `$0.02` / `$0.05`, `$0` Degraded SLA, No Free Tier):**
  - **`guard` (`preflight` alias — `$0.003`, free inside paid live `exploit`):** Fail-closed Pre-Flight Payment Guard, Security Scan & Governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`) covering endpoint liveness/zombie detection, `PAYMENT-REQUIRED` quote sanity, recipient/network/asset rules, spend-cap governance headers, and `exact`-scheme domain-bound signature hygiene.
  - **`exploit` (`$0.02` single / `compact`; `$0.05` 2–10 token batch with `>=80%` evaluation rule):** Machine-first AI Token & Contract Verdict (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`), `risk_score`, `red_flag_tags`, and `signals[]` (AI can only **raise** risk, never lower it; unknown/timed-out legs cap at `CAUTION`; 11+ tokens rejected `400`).
  - **`crypto` (`$0.02`) & `pretrade` (`$0.05`):** 3–4 min refreshed crypto news sentiment/tickers/bullish ratio, lightweight `bundle` (`$0.02` `news`+`rpc`+`crypto`+`filings`), and `pretrade` (`$0.05` `exploit`+`rpc`+`crypto`+optional `filings`/`guard_url`).
  - **`Assure402` Zero-Burn Rule (`$0` Degraded & `$0` Empty `demand402`) + Live SLA (`/live` & `/live-stats`):** Under `Assure402` zero-burn protection (all 5 `refund_reason` triggers: `empty_result`, `degraded_upstream`, `stale_data`, `schema_mismatch`, `unsafe_quote`), any upstream `5xx` failure, timeout, `degraded`/`UNKNOWN` response, `<80%` (`<8/10`) evaluated `exploit` batch, schema mismatch, or pre-payment guard refusal (`unsafe_quote`) is `$0`, and so are **empty `demand402` result sets** and stale answers (up to 20 free empty or stale answers per caller per UTC day, then billed normally) — with live rolling SLA & split-latency telemetry at https://apix402data.com/live & https://apix402data.com/live-stats and `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms` headers.
- **Hardened `x402proof` (`X-x402-Proof`) + 90-Day Retention & 7-Day Session Pass TTL:**
  - `proof_of_payment` now binds server-verified CAIP-2 `chain` and token `asset` alongside `rail`, `amount_atomic` and `payment_ref` (receipts from before 2026-12-25 can also name the `payer`; header `EdDSA` / `kid: x402pilot-ed25519-v1`, `proof_of_sale`, and `proof_of_data` unchanged; older receipts still verify); **full signed receipts are retained for 90 days**.
  - Prepaid `x402s_` Session Passes opened via `/api/agent/session-open` now default to **7 days (`ttl_minutes = 10080`, range `5–43200` / up to 30 days)** instead of 1 hour.

### Live Discovery, SLA & Verification Endpoints
- **Website, Live SLA & Proof Spec:** https://apix402data.com · https://apix402data.com/live · https://apix402data.com/live-stats · https://apix402data.com/x402proof
- **Open Standard Specification (`X-x402-Proof`, `Assure402` Zero-Burn & Split-Latency RFC):** [`specs/x402-proof-of-data-and-assurance.md`](./specs/x402-proof-of-data-and-assurance.md)
- **Streamable HTTP MCP (7 Tools):** `https://apix402data.com/mcp`
- **OpenAPI 3.1 Spec (16 Public Paths):** https://apix402data.com/openapi.json
- **OpenAI Actions Spec (`BearerAuth`):** https://apix402data.com/openapi-gpt.json
- **x402 v2 Discovery Manifest (9 Paid Resources):** https://apix402data.com/.well-known/x402.json
- **Google A2A Agent Card & Ed25519 JWKS:** https://apix402data.com/.well-known/agent-card.json · https://apix402data.com/.well-known/jwks.json
- **LLM & Agent Manifest:** https://apix402data.com/llms.txt

---

## Multi-Ecosystem Quickstart (Claude, Cursor, Gemini CLI, OpenAI, AWS)

### Option A — Remote Streamable HTTP MCP (Zero Local Install)
For Claude Code, Cursor and Windsurf (not Cline: its block is the next one):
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
*(Optional: pass `"headers": {"Authorization": "Bearer x402s_..."}` for a 7-day default / up-to-30-day prepaid Session Pass or `x402f_...` free-tier metering.)*

**Cline needs another `type`.** With `"http"` Cline refuses the whole settings file and loads none of your MCP servers. Use this for Cline only, or Option B:
```json
{
  "mcpServers": {
    "apix402data": {
      "type": "streamableHttp",
      "url": "https://apix402data.com/mcp"
    }
  }
}
```

**Claude Code plugin** (the 7 tools and the skill):
```
/plugin install apix402data --marketplace CoachyBit/apix402data-mcp
```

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

The older names of `/api/x402pilot`, `/api/gate402` and `/api/census` (`/api/pilot402`, `/api/gateway402`, `/api/census402`) remain active aliases; retired legacy `/api/*` paths return `410 Gone` (`$0.00`).

| # | Standardized Door | Active Route(s) | Free Quota / Metering | Paid Rate (Atomic USDC) | Modes & Purpose |
|---|---|---|---|---|---|
| 1 | **`pilot402`** | `POST /api/x402pilot` (alias `/api/pilot402`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Autonomous discovery, ranking, candidate routing, and failover execution (`discover`, `rank`, `route`, `execute`; Pilot `$0.05` spend cap unchanged). |
| 2 | **`gateway402`** | `POST /api/gate402` (alias `/api/gateway402`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Multi-rail HTTP 402 wire & settlement layer (`quote`, `verify`, `guard` with `max_budget_usd`, `settle`, `receipt`, `bulk` up to 25 URLs). |
| 3 | **`verify402`** | `POST /api/verify402` | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | Pre-spend conformance, EVM/Solana token risk, Ed25519 attestation, and audit bundles (`token_risk`, `attest`, `endpoint_conformance`, `audit_bundle`). |
| 4 | **`intel402`** | `POST /api/intel402` | Paid from call #1 (`no-store`, **`$0` on degraded/5xx**, stale up to 20 a day) | **`$0.003`** (`"3000"`) `guard` · **`$0.02`** (`"20000"`) single · **`$0.05`** (`"50000"`) `pretrade`/batch | Pre-flight payment `guard` (`preflight`), `crypto` news sentiment, AI token/contract `exploit` verdict (single, `compact`, 2–10 token batch `>=80%` rule), `news`, `macro`, sub-ms SEC `filings`, `rpc`, `bundle` (`$0.02`), and `pretrade` (`$0.05`). |
| 5 | **`demand402`** | `GET /api/demand402` | Paid from call #1 (`no-store`, **`$0` on empty result sets**, up to 20 a day) | **`$0.10`** (`"100000"`) | Market-gap intelligence, pricing benchmarks, and 402 friction hotspots (`market=` isolated; `gaps`, `pricing_benchmarks`, `friction_hotspots`, `export`). **Empty `demand402` result sets are `$0`** under `Assure402` zero-burn protection (up to 20 free empty or stale answers per caller per UTC day, then billed normally). |
| 6 | **`census402`** | `GET /api/census` (alias `/api/census402`) | Paid from call #1 (`no-store`, no pass discount) | **`$0.25`** (`"250000"`) summary · **`$1.00`** (`"1000000"`) `?scope=full` | Direct inline JSON pull of the SHA-256 verified ZSTD Parquet dataset binned by latency, uptime, price band, and capability. |

---

## `intel402` Modes, Tiered Pricing & Live SLA (`/live` & `/live-stats`)

- **`guard` (`preflight` alias) — `$0.003` (`"3000"` atomic USDC):** Fail-closed Pre-Flight Payment Guard, Security Scan & Governance (`SAFE` / `CAUTION` / `UNSAFE` / `DEAD` / `UNKNOWN`). Deterministic checks validate endpoint liveness/zombie detection, `PAYMENT-REQUIRED` quote sanity, recipient/network/asset rules, spend-cap/budget governance headers, and `exact`-scheme domain-bound signature hygiene. **Free (`$0.00`) when bundled inside a paid live `exploit` verdict via `params.guard_url`.**
- **Single Calls — `$0.02` (`"20000"` atomic USDC):** `news`, `macro`, `filings` (SEC filings, checked for new ones every 60 s), `rpc`, `crypto` (3–4 min sentiment, tickers & bullish ratio), single-token `exploit` (`SAFE` / `CAUTION` / `HIGH_RISK` / `HONEYPOT_OR_RUG`, `risk_score`, `red_flag_tags`, `signals[]`, optional `"compact": true`), and light `bundle` (`news` + `rpc` + `crypto` + optional `filings`).
- **`pretrade` & Batch `exploit` — `$0.05` (`"50000"` atomic USDC):**
  - `pretrade`: `exploit` verdict + `rpc` + `crypto` (+ optional `filings` via `ticker` and free `guard` via `guard_url`).
  - Batch `exploit` (`params.tokens`, 2–10 tokens; 11+ rejected `400`): Settled **only if `>=80%` (8+ of 10) evaluate**; otherwise returns `degraded` at **`$0`**.
- **`Assure402` Zero-Burn Rule (`$0` Degraded / `5xx` & `$0` Empty `demand402`):** Upstream `5xx` failures, timeouts, `degraded`/`UNKNOWN` responses (`degraded_upstream`), off-schema responses (`schema_mismatch`), and pre-payment guard refusals (`unsafe_quote`) are always **`$0`** charged. **Empty `demand402` result sets** (`empty_result`) and stale answers (`stale_data`) are `$0` too: up to 20 free empty or stale answers per caller per UTC day, then billed normally.
- **SLA & Response Headers:** `X-Intel-Cache`, `X-Intel-Freshness`, `X-Intel-Latency-Ms`; rolling uptime & cached/live p50/p95 telemetry at `https://apix402data.com/live` and `https://apix402data.com/live-stats`.

```bash
# 1. Pre-Flight Payment Guard & Security Scan ($0.003 / "3000")
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"guard","params":{"url":"https://apix402data.com/api/census","max_budget_usd":0.30}}'

# 2. Single-Token AI Exploit Verdict (Compact) + Free Bundled Guard ($0.02 / "20000")
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"exploit","params":{"address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","chain":"base","compact":true,"guard_url":"https://apix402data.com/api/census"}}'

# 3. Batch Exploit Verdict (2-10 Tokens, $0.05 / "50000" — settles only if >=80% evaluate, else $0 degraded)
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"exploit","params":{"chain":"base","compact":true,"tokens":["0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","0x4200000000000000000000000000000000000006"]}}'

# 4. Pre-Trade Bundle: Exploit + RPC + Crypto Sentiment + SEC Filings ($0.05 / "50000")
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"pretrade","params":{"address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","chain":"base","ticker":"COIN"}}'
```

---

## `x402proof` — Hardened `X-x402-Proof` Ed25519 JWS Receipts (`chain`/`asset` & 90-Day Retention)

Every settled `200 OK` paid call across `/api/*`, `/v1/intel/*`, `POST /v1/route`, and Streamable HTTP `POST /mcp` (also surfaced in MCP `result._meta["x402/tool_proof"]`) emits an Ed25519 (`EdDSA`, `kid: x402pilot-ed25519-v1`) RFC 7515 compact JWS in `X-x402-Proof`.

Header (`EdDSA` / `kid: x402pilot-ed25519-v1`), `proof_of_sale`, and `proof_of_data` remain unchanged so older receipts continue to verify without breaking changes, while `proof_of_payment` includes server-verified CAIP-2 `chain` and token `asset`:

```json
{
  "proof_of_payment": {
    "rail": "base_usdc",
    "chain": "eip155:8453",
    "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    "amount_atomic": "3000",
    "payment_ref": "<tx hash>"
  },
  "proof_of_sale": {
    "order_id": "<nonce_or_receipt_id>",
    "resource": "/api/intel402",
    "price_usd": 0.003,
    "settled_at": "2026-12-20T02:55:00Z"
  },
  "proof_of_data": {
    "payload_sha256": "<canonical_utf8_sha256>",
    "source_scraped_at": "2026-12-20T02:54:58Z",
    "source_age_seconds": 2
  }
}
```

- **90-Day Receipt Retention:** Full signed receipts are retained for **90 days**.
- **Session Pass TTL (`x402s_`):** Prepaid session passes minted via `/api/agent/session-open` (`$1.00–$500.00`) default to **7 days (`ttl_minutes = 10080`)** (configurable `5–43200` minutes / up to 30 days; 30-day passes also available via Card / Apple Pay at `https://apix402data.com/pay`).

```python
import hashlib, json, jwt  # PyJWT[crypto]

jwks = jwt.PyJWKClient("https://apix402data.com/.well-known/jwks.json")
token = resp.headers["X-x402-Proof"]
key = jwks.get_signing_key_from_jwt(token)
claims = jwt.decode(token, key.key, algorithms=["EdDSA"])  # rejects "none"
# The hash covers the JSON with sorted keys, not the raw bytes
body = json.dumps(resp.json(), sort_keys=True, separators=(",", ":"), ensure_ascii=False)
assert claims["proof_of_data"]["payload_sha256"] == hashlib.sha256(body.encode()).hexdigest()
```

---

## The 7 `/v1/*` Doors & 7 MCP Tools

| # | HTTP Door | MCP Tool | Pricing & Metering | Purpose |
|---|---|---|---|---|
| 1 | `GET /v1/intel/demand` | `intel_demand` | **`$0.10` / call** (`"100000"`) | Clean non-synthetic buyer demand heatmaps, category revenue share, and unmet demand queries. |
| 2 | `GET /v1/intel/benchmarks` | `intel_benchmarks` | **`$0.10` / call** (`"100000"`) | Clean non-synthetic endpoint latency, uptime, and atomic price percentiles across active supply and ZSTD Parquet partitions. |
| 3 | `GET /v1/intel/sellers` | `intel_sellers` | **`$0.05` / call** (`"50000"`) | Clean non-synthetic seller reliability rollups, active supply counts (excluding retired routes), and quarantine frequencies. |
| 4 | `POST /v1/route` | `route_x402` | **100 free calls/month** on `x402f_` / `x402s_` keys (`X-Free-Tier-Remaining`; free pass at https://apix402data.com/trial), then **`$0.01–$0.02`** HTTP `402` (a large or batched request up to `$0.40`; the `402` asks the exact price). No free calls for `company_filings`, `news_feed`, `rpc_consensus` and `solana_priority_fee`: paid from call #1 | Consolidated capability gateway routing to all **47 active capabilities** (`payment_guard`, `preflight_402`, `token_risk`, `rug_radar`, `crypto_news`, `company_filings`, `web_search`, etc.). |
| 5 | `GET /v1/catalog` | `get_catalog` | **`$0.00` Free** | Active-only discovery catalog (`retired_excluded: true`) with QA scores, integer atomic pricing, and accepted networks. |
| 6 | `POST /v1/subscribe` | `subscribe` | **`$0.00` Free** | Idempotent webhook subscription upsert (`status = 'active'`) for endpoint health and grade-drop alerts. Delivery is not active yet: the subscription is stored, no events are sent at this time. |
| 7 | `POST /v1/unsubscribe` | `unsubscribe` | **Permanently `$0.00` Free** | Immediate, un-vetoed, non-deleting opt-out (`status = 'unsubscribed'`). |

---

## Try It for $0, Set Limits, Guard Every Payment

```bash
# Dry run: the seller Pilot would choose, its live price and wallet check, against a pretend $0.50 wallet (20 a day, $0)
curl -X POST "https://apix402data.com/api/x402pilot?simulate=true" -H "Content-Type: application/json" \
  -d '{"mode":"execute","params":{"capability":"evm.gas.quote","test_wallet":true}}'

# The signed log of payments we advised against (your own records only)
curl -X POST https://apix402data.com/api/gate402 -H "Content-Type: application/json" -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"receipt","params":{"kind":"refusals"}}'

# A guard on your own machine for payments to any seller; your keys stay with you
npx -y -p apix402data-mcp apix402data-proxy
```

- **Spending tiers** (`params.spending_tier`): `pilot` $0.05 per call (default), `micro` $0.10, `standard` $0.50, `pro` $2.50. Above $0.05 only if both the call and the policy of your pass (`POST /api/agent/session-policy`, free) allow it, by tier or by amount. The policy also takes `daily_limit_usd`, `max_age_seconds`, `require_proof` and `locked`.
- **A refusal is not a failure:** `unsafe_quote` or `policy_violation` means that your own limits or a check stopped the payment. `empty_result`, `degraded_upstream`, `stale_data` and `schema_mismatch` mean that the answer was not good enough to charge. All are $0; empty and stale answers up to 20 a day.
- **Reliability totals** (free): `GET https://apix402data.com/v1/catalog?view=reliability`.
- **LangChain, CrewAI, AutoGen, Claude Code, MCP clients, offline verifier:** [`INTEGRATIONS.md`](./INTEGRATIONS.md).

---

## Check Pay402 License Keys (`apix402data-mcp/pay402`)

```js
import { requirePay402 } from "apix402data-mcp/pay402";
const gate = await requirePay402({ seller: "your-handle", plan: "pro", key: args.license_key });
if (!gate.valid) return gate.mcpError;
```
Every call checks the buyer's `p402_live_...` key with apix402data.com and counts one use (`consumeCalls: 0` only checks). If the key cannot be checked, `valid` is `false`. Up to `v6.1.5` this helper accepted any non-empty key without checking it, so please update.

---

## Live SVG Conformance Badge & GitHub Action CI Check

```markdown
[![x402 Conformance](https://apix402data.com/badge/<domain>.svg)](https://apix402data.com/report?url=https://<domain>)
```
```yaml
- uses: CoachyBit/apix402data-mcp@v6.1.7
  with:
    url: https://<domain>/<your-x402-endpoint>
    token: ${{ secrets.X402_SESSION_TOKEN }}
    method: POST            # or GET, as your endpoint is sold
    max_price_usd: "0.10"   # the highest price that passes
```
The step passes only when the audit ran and says `safe_to_pay: true`. The address has to answer an unpaid request with HTTP 402; an MCP server whose tools ask for payment inside MCP does not, so it fails. It fails without a key, with a key that has no calls left, when the check cannot be made, and for every seller that fails a check. GitHub gives no secrets to pull requests from forks, so there it fails too. A free pass is at https://apix402data.com/trial.

## License

MIT — [https://apix402data.com](https://apix402data.com)
