---
name: apix402data
description: Connect to apix402data.com (skill v6.1.7) over Streamable HTTP MCP (https://apix402data.com/mcp, 7 MCP tools) or HTTP 402 REST. x402 smart router with 100 free calls a month (find a seller, check its quote before you sign, failover, signed receipt), payment guard $0.003, demand and census reports, 3 routed capabilities via POST /v1/route, and X-x402-Proof Ed25519 JWS receipts with 90-day retention.
---

# apix402data.com — Multi-Ecosystem HTTP 402 & MCP Skill Guide (`v6.1.7`)

Connect via Streamable HTTP MCP at `https://apix402data.com/mcp` (`npx -y apix402data-mcp@latest` for stdio; optional `Authorization: Bearer x402s_...` or `x402f_...`) or direct HTTP (`https://apix402data.com/openapi.json`, `https://apix402data.com/openapi-gpt.json`, and `https://apix402data.com/.well-known/x402.json`).

## 1. The 4 `/api` Doors
1. **`pilot402`** (`POST /api/x402pilot`, alias `POST /api/pilot402`) — **100/mo free**, then `$0.005` overflow (`"5000"` atomic USDC; default spend cap `$0.05` per call). The smart router: find live sellers, check the quote before you sign, failover to the next seller, signed receipt. Modes: `route` (default), `gate` (`params.action`: `guard`, `quote`, `verify`, `settle`, `receipt`, `bulk` up to 25 URLs), `verify` (`params.action`: `endpoint_conformance`, `token_risk`, `attest`, `audit_bundle`), `execute`, `discover`, `rank`; mode `intel` with `params.action: "guard"` is the `$0.003` payment guard of `intel402` (paid from call 1).
2. **`intel402`** (`POST /api/intel402`; `GET` lists modes and prices for free) — paid from call 1:
   - **`guard` (`preflight` alias) — `$0.003` (`"3000"`):** checks the quote you got from a seller (`params.payment_required`, with `params.url`) against USDC, decimals, Token-2022 flags, your cap, expiry and the wallet we know, without asking anybody outside. Verdicts `SAFE` / `CAUTION` / `UNSAFE` / `UNKNOWN`; the last two cost `$0`.
   - **`demand` — `$0.10`** and **`census` — `$0.25` / `$1.00`** (`params.scope`): the two reports below, at the same prices.
3. **`demand402`** (`GET /api/demand402`) — **`$0.10` paid-only** (`"100000"`). Market gaps, pricing benchmarks, and 402 friction hotspots (`market=` isolated). **Empty `demand402` result sets are `$0`** under `Assure402` zero-burn protection (all 5 `$0` `refund_reason` triggers: `empty_result`, `degraded_upstream`, `stale_data`, `schema_mismatch`, `unsafe_quote`; `empty_result` and `stale_data` share 20 free per caller per UTC day, then billed normally).
4. **`census402`** (`GET /api/census`, alias `GET /api/census402`) — **`$0.25` summary** (`"250000"`); `?scope=full` **`$1.00`** (`"1000000"`, `Cache-Control: no-store`, no pass discount).

## Options of the same doors ($0 unless said)
- **Dry run:** `POST /api/x402pilot?simulate=true`, mode `route` or `execute` (mode `intel`: only what it costs and whether your pass allows it); 20 a day. `params.test_wallet: true` spends from a pretend $0.50.
- **Payment checks:** `pilot402` mode `gate` with `params.action` = `guard`, `quote`, `verify`, `settle`, `receipt`, `bulk` (up to 25 URLs in `params.urls`).
- **Spending tiers:** `params.spending_tier` = `pilot` $0.05 (default), `micro` $0.10, `standard` $0.50, `pro` $2.50; above $0.05 only if both the call and the policy of the pass allow it, by tier or by amount.
- **Refusal log:** `pilot402` mode `gate`, `params.action: "receipt"`, `params.kind: "refusals"`. **Seller record:** the same with `params.kind: "seller"` and `params.url`: a signed statement of what we saw of a seller over 30 days. `params.avoid_failing_sellers: true` in mode `route` or `execute` leaves out those with recurring failures. **Reliability totals:** `GET /v1/catalog?view=reliability`.
- **Guard for payments to other sellers:** `npx -y -p apix402data-mcp apix402data-proxy`, then `http://127.0.0.1:8403/https://seller.example/path`. See `INTEGRATIONS.md`.

## 2. `x402proof` Hardened Receipts (`chain`/`asset` + 90-Day Retention) & Session Pass TTL
- **JWS Header (`EdDSA` / `kid: x402pilot-ed25519-v1`), `proof_of_sale`, and `proof_of_data` are unchanged** (older receipts continue to verify cleanly against `/.well-known/jwks.json`).
- **`proof_of_payment` includes server-verified `chain` and `asset`:**
  ```json
  "proof_of_payment": {
    "rail": "base_usdc",
    "chain": "eip155:8453",
    "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    "amount_atomic": "3000",
    "payment_ref": "<tx hash>"
  }
  ```
- **90-Day Receipt Retention:** Full signed receipts are retained for **90 days**.
- **Session Pass TTL (`x402s_`):** `/api/agent/session-open` defaults to **7 days (`ttl_minutes = 10080`)** (range `5–43200` minutes / up to 30 days, updated from 1 hour).
