# apix402data-mcp (`v6.2.0`)

[![x402 Conformance](https://apix402data.com/badge/apix402data.com.svg)](https://apix402data.com/report?url=https://apix402data.com)

**An x402 smart router for AI agents, over HTTP 402 and Streamable HTTP MCP (Claude, OpenAI, Google Gemini, AWS, Cursor, Windsurf, Cline)**, connecting directly to **`https://apix402data.com`**: `270,000+` auto-indexed endpoints, `7` public paid HTTP 402 resources (4 `/api` doors and 3 `/v1/intel/*` reports), `3` routed capabilities via `POST /v1/route`, `7` MCP tools, and **`X-x402-Proof`** Ed25519 RFC 7515 JWS receipts, kept for 90 days.

- **`pilot402`, the smart router (`POST /api/x402pilot`, 100 free calls a month, then `$0.005`).** One call finds live sellers for what you need, checks each quote before you sign (USDC contract, decimals, Token-2022 transfer fee, permanent delegate and transfer hook, your cap, expiry, known wallet), passes over a seller that is down or unsafe for the next one, and gives a signed receipt.
- **`intel402` (`POST /api/intel402`, paid from the first call):**
  - **`guard` (`preflight` alias, `$0.003`):** checks the quote you got from a seller (`params.payment_required`, with `params.url`) against USDC, decimals, Token-2022 flags, your cap, expiry and the wallet we know, without asking anybody outside. Verdicts `SAFE` / `CAUTION` / `UNSAFE` / `UNKNOWN`; the last two cost `$0`.
  - **`demand` (`$0.10`) and `census` (`$0.25` summary, `$1.00` full):** the same reports as `GET /api/demand402` and `GET /api/census`, at the same prices.
- **`Assure402` Zero-Burn Rule:** an answer that ends in one of the 5 `refund_reason` triggers (`empty_result`, `degraded_upstream`, `stale_data`, `schema_mismatch`, `unsafe_quote`) costs `$0`; empty and stale answers up to 20 a day per caller (UTC), then billed normally. Live numbers: https://apix402data.com/live & https://apix402data.com/live-stats.
- **Hardened `x402proof` (`X-x402-Proof`) + 90-Day Retention & 7-Day Session Pass TTL:**
  - `proof_of_payment` now binds server-verified CAIP-2 `chain` and token `asset` alongside `rail`, `amount_atomic` and `payment_ref` (receipts from before 2026-12-25 can also name the `payer`; header `EdDSA` / `kid: x402pilot-ed25519-v1`, `proof_of_sale`, and `proof_of_data` unchanged; older receipts still verify); **full signed receipts are retained for 90 days**.
  - Prepaid `x402s_` Session Passes opened via `/api/agent/session-open` now default to **7 days (`ttl_minutes = 10080`, range `5–43200` / up to 30 days)** instead of 1 hour.

### Live Discovery, SLA & Verification Endpoints
- **Website, Live SLA & Proof Spec:** https://apix402data.com · https://apix402data.com/live · https://apix402data.com/live-stats · https://apix402data.com/x402proof
- **Open Standard Specification (`X-x402-Proof`, `Assure402` Zero-Burn & Split-Latency RFC):** [`specs/x402-proof-of-data-and-assurance.md`](./specs/x402-proof-of-data-and-assurance.md)
- **Streamable HTTP MCP (7 Tools):** `https://apix402data.com/mcp`
- **OpenAPI 3.1 Spec (15 Public Paths):** https://apix402data.com/openapi.json
- **OpenAI Actions Spec (`BearerAuth`):** https://apix402data.com/openapi-gpt.json
- **x402 v2 Discovery Manifest (7 Paid Resources):** https://apix402data.com/.well-known/x402.json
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

## The 4 `/api` Doors

| # | Door | Route | Free Quota / Metering | Paid Rate (Atomic USDC) | Modes & Purpose |
|---|---|---|---|---|---|
| 1 | **`pilot402`** | `POST /api/x402pilot` (alias `/api/pilot402`) | **100/mo free**, then HTTP `402` | **`$0.005`** (`"5000"`) overflow | The smart router. Modes `route` (default), `gate` (`params.action`: `guard`, `quote`, `verify`, `settle`, `receipt`, `bulk` up to 25 URLs), `verify` (`params.action`: `endpoint_conformance`, `token_risk`, `attest`, `audit_bundle`), `execute`, `discover`, `rank`. Default spend cap `$0.05` per call. Mode `intel` is the `$0.003` guard of `intel402` with the same pass, paid from call #1. |
| 2 | **`intel402`** | `POST /api/intel402` (`GET` lists modes and prices for free) | Paid from call #1 (`no-store`) | **`$0.003`** (`"3000"`) `guard` · **`$0.10`** (`"100000"`) `demand` · **`$0.25`** (`"250000"`) / **`$1.00`** (`"1000000"`) `census` | Quote check before you sign, and the two reports below under one address. |
| 3 | **`demand402`** | `GET /api/demand402` | Paid from call #1 (`no-store`, **`$0` on empty result sets**, up to 20 a day) | **`$0.10`** (`"100000"`) | Market gaps, pricing benchmarks, and 402 friction hotspots (`market=` isolated; `gaps`, `pricing_benchmarks`, `friction_hotspots`, `export`). |
| 4 | **`census402`** | `GET /api/census` (alias `/api/census402`) | Paid from call #1 (`no-store`, no pass discount) | **`$0.25`** (`"250000"`) summary · **`$1.00`** (`"1000000"`) `?scope=full` | Direct inline JSON pull of the SHA-256 verified dataset of x402 endpoints. |

Retired `/api/*` paths return `410 Gone`, tools that are switched off return `503` with `zero_burn: true`. Both cost `$0.00`.

```bash
# 1. The smart router: find, check and choose a seller (counts as one of 100 free calls a month)
curl -i -X POST https://apix402data.com/api/x402pilot \
  -H "Content-Type: application/json" \
  -d '{"mode":"route","params":{"capability":"weather forecast","max_budget_usd":0.05}}'

# 2. Check one seller before you pay it (100 free calls a month)
curl -i -X POST https://apix402data.com/api/x402pilot \
  -H "Content-Type: application/json" \
  -d '{"mode":"gate","params":{"action":"guard","url":"https://seller.example/paid","max_acceptable_usd":0.05}}'

# 3. Check the quote that you got from a seller ($0.003 / "3000"); payment_required is the value of its PAYMENT-REQUIRED header
curl -i -X POST https://apix402data.com/api/intel402 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d "{\"mode\":\"guard\",\"params\":{\"url\":\"https://seller.example/paid\",\"payment_required\":\"$QUOTE\",\"max_price_usd\":0.05}}"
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
| 4 | `POST /v1/route` | `route_x402` | **100 free calls/month** on `x402f_` / `x402s_` keys (`X-Free-Tier-Remaining`; free pass at https://apix402data.com/trial), then **`$0.02`** HTTP `402` (a large or batched request up to `$0.40`; the `402` asks the exact price) | The **3 routed capabilities** behind the smart router: `preflight_402`, `payment_guard`, `state_attestation`. |
| 5 | `GET /v1/catalog` | `get_catalog` | **`$0.00` Free** | Active-only discovery catalog (`retired_excluded: true`) with QA scores, integer atomic pricing, and accepted networks. |
| 6 | `POST /v1/subscribe` | `subscribe` | **`$0.00` Free** | Idempotent webhook subscription upsert (`status = 'active'`) for endpoint health and grade-drop alerts. Delivery is not active yet: the subscription is stored, no events are sent at this time. |
| 7 | `POST /v1/unsubscribe` | `unsubscribe` | **Permanently `$0.00` Free** | Immediate, un-vetoed, non-deleting opt-out (`status = 'unsubscribed'`). |

---

## Try It for $0, Set Limits, Guard Every Payment

```bash
# Dry run: the seller Pilot would choose, its live price and wallet check, against a pretend $0.50 wallet (20 a day, $0)
curl -X POST "https://apix402data.com/api/x402pilot?simulate=true" -H "Content-Type: application/json" \
  -d '{"mode":"execute","params":{"capability":"weather forecast","test_wallet":true}}'

# The signed log of payments we advised against (your own records only)
curl -X POST https://apix402data.com/api/x402pilot -H "Content-Type: application/json" -H "Authorization: Bearer $X402_SESSION_TOKEN" \
  -d '{"mode":"gate","params":{"action":"receipt","kind":"refusals"}}'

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
- uses: CoachyBit/apix402data-mcp@v6.2.0
  with:
    url: https://<domain>/<your-x402-endpoint>
    token: ${{ secrets.X402_SESSION_TOKEN }}
    method: POST            # or GET, as your endpoint is sold
    max_price_usd: "0.10"   # the highest price that passes
```
The step passes only when the audit ran and says `safe_to_pay: true`. The address has to answer an unpaid request with HTTP 402; an MCP server whose tools ask for payment inside MCP does not, so it fails. It fails without a key, with a key that has no calls left, when the check cannot be made, and for every seller that fails a check. GitHub gives no secrets to pull requests from forks, so there it fails too. A free pass is at https://apix402data.com/trial.

## License

MIT — [https://apix402data.com](https://apix402data.com)
