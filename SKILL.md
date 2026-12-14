---
name: x402pilot-apix402data
description: x402Pilot Universal Cross-Chain x402 Backbone (146,000+ endpoints across 16+ chains & 35 facilitators, 8-second Veto402 security scanner, $0.00 unlimited Tag-to-Skill search, persistent @alias Agent Favorites Vault) + 63 Grade A+ crypto & non-crypto USDC endpoints ($0.005-$0.05; 40% off with x402s_ Session Pass) & 38 MCP tools (npx -y apix402data-mcp@latest).
version: 5.14.0
updated: 2026-12-13
homepage: https://apix402data.com
mcp: https://apix402data.com/mcp
openapi: https://apix402data.com/openapi.json
llms_txt: https://apix402data.com/llms.txt
pricing: https://apix402data.com/pricing
developers: https://apix402data.com/developers
support: support@apix402data.com
---

# x402Pilot + apix402data — Autonomous AI & Claude Skill Guide

Use this skill when an autonomous AI agent needs **100% free deterministic x402 endpoint discovery across 16+ blockchains (`142,750+` indexed endpoints), persistent `@alias` saved endpoint memory (`POST /api/agent/favorites`), real-time Veto402 endpoint firewall protection, keyless multi-chain JSON-RPC, Solana priority fees & Jupiter swap quotes, 6-chain Rug Radar, EVM calldata simulation, live Polymarket odds, DeFi yields, SEC EDGAR filings, or clean web RAG extraction** via HTTP 402 (Base, Solana, Polygon, Arbitrum & Celo USDC), 30-day `x402s_` Session Passes (`-40%` automatic wholesale discount + `0ms` signing latency), or MCP Streamable HTTP (`https://apix402data.com/mcp`).

## x402Pilot Universal Discovery, Saved @Alias Vault & Veto402 Clearinghouse
- `GET /p?q=<goal>` & `GET/POST /api/free/discover?q=<goal>&payer_wallet=<wallet>` (`$0.00` FREE & UNLIMITED) — Deterministic Tag -> Skill -> Valid-Fields search across 58 first-party Grade `A+` skills + `142,750+` live-probed multi-chain endpoints (`Base`, `Solana`, `Polygon`, `Arbitrum`, `Ethereum`, `Optimism`, `Celo`, `BNB`, `Avalanche`, `World Chain`, `Circle Arc`, `Monad`, `Sei`, `Stellar`, `XRPL`, `Algorand`). Never returns endpoints lacking valid fields!
- `GET /p/skills` (`$0.00` FREE) — Complete machine-readable Tag -> Skill -> `required_fields` & `valid_fields` index across all 58 first-party capabilities (`309` indexed tags).
- `GET /api/discover/networks` (`$0.00` FREE) — Live census of all 35 facilitator providers, 14 active harvesting sources, and indexed endpoint counts across 16+ chains.
- `POST /api/agent/favorites` / `GET /api/agent/favorites` / `DELETE /api/agent/favorites/{alias}` (`$0.00` FREE) — Persistent server-side AI agent toolkit: save any local `capability_id` or external `https://` x402 URL under `@alias` with `default_params`, `pinned_max_price_usd`, `pin_wallet: true`, `tags`, and `backup_url`. Unindexed external x402 URLs are live-probed and auto-indexed into `x402Pilot`!
- `GET/POST /p/{capability_id}` & `GET/POST /p/@{alias}` — Zero-wrapper transparent x402 gateway (`/p/evm.gas.quote`, `/p/solana.swap.jupiter`, `/p/security.token.rug_radar`, `/p/@my-saved-tool`). Local skills enjoy **0% clearinghouse fee + 40% Session Pass discount**; external ecosystem capabilities enforce Veto402 price/wallet pins + output prompt-injection firewall for an **8.0% (`$0.003` min) clearinghouse fee charged ONLY on verified `2xx` delivery** (`$0.00` on failed/`5xx` sellers).
- `POST /api/pilot/execute` (`$0.005` / `$0.003` Session Pass) & `POST /api/pilot/pipeline` — 1-call managed discovery + policy check + auto-failover execution (supports `"capability": "@alias"`!) and 2-4 step `$prev.<field>` chained pipelines with mid-pipeline Rug Radar / Veto402 circuit breakers.
- `POST /api/discover/verify-handshake` (`$0.00` FREE) — Real-time pre-purchase handshake verifier (checks live 402 price, `A+`-`F` quality score, USDC contract & `payTo` wallet BEFORE signing).
- `POST /api/x402/pay-sh-guard` (`$0.02` / `$0.012` Session Pass) — Veto402 Runtime Endpoint Firewall (pre-sign price/wallet pin check, SPL drainer byte inspection & post-pay indirect prompt-injection scanner across all 142,750+ endpoints).
- `GET /.well-known/x402-blocklist.json` (`$0.00` FREE) — Ed25519-signed Bad-Actor & Drainer `payTo` wallet/host/URL blocklist.
- `POST /api/discover/submit` (`$0.00` FREE) — Developer endpoint submission with automatic live `402` valid-field & skill-tag profiling.

## Cross-Referenced Discovery Endpoints
- `GET /live` — Free real-time public radar (Solana fees, Polymarket movers, multi-chain RPC demos)
- `GET /SKILL.md` — This skill guide (Markdown)
- `GET /llms.txt` — LLM-readable service & quick-start guide
- `GET /openapi.json` — Full OpenAPI 3.1 spec with `x-payment-info` & request/response schemas
- `GET /pricing` — Live machine-readable price list & valid tickers/categories
- `POST /mcp` — MCP Streamable HTTP endpoint (38 flagship tools with `outputSchema`)
- `GET /.well-known/mcp.json` | `GET /.well-known/x402` | `GET /.well-known/agent-card.json` | `GET /.well-known/ai-plugin.json`

## Payment & Reliability Protocol
1. **100% Free Unlimited Search & Favorites (`$0.00`):** Call `GET /p?q=<goal>`, `GET/POST /api/free/discover`, `GET /p/skills`, `GET /api/discover/networks`, `POST /api/agent/favorites`, or `POST /api/discover/verify-handshake` free forever without consuming trial quota.
2. **Free Sandbox Preview -> Paid Rollover:** Every paid tool includes **1 free preview try** via `POST /api/free/<tool_path>` (or 5 weekly free tries via `POST /mcp`), then automatically rolls over to HTTP 402.
3. **HTTP 402 (`x402` v2 — 4-Chain Direct USDC):** Paid routes (`$0.005-$0.05`, dynamic `1.0x-20.0x` volume scaling on bulk/batch pulls) return `402` with `PAYMENT-REQUIRED` advertising Base (`eip155:8453`), Solana (`solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp`), Polygon (`eip155:137`), and Arbitrum (`eip155:42161`). Settlement occurs ONLY on `<400` responses (`$0` on error, `$0` buyer gas via facilitator).
4. **Prepaid 30-Day Session Pass (`x402s_...` — 40% Off + 0ms Signing):** Mint `$1`, `$5`, `$25`, or `$99` passes across 7 EVM chains + Solana at `https://apix402data.com/developers` or `POST /api/agent/session-open`, then pass `Authorization: Bearer x402s_...` (or `session_token` in MCP `tools/call`) for an automatic **40% discount (`$0.003-$0.03`)**, `0ms` signing latency, and Veto402 clearinghouse coverage.
5. **Idempotency & Replay Safety:** Send `Idempotency-Key: <uuid>` for 15-minute duplicate-charge protection. Replayed nonces return `409 Conflict`.

## Agent Workflow Packages (Curated Multi-Step Bundles)

### Package 1: Autonomous Agent Pre-Flight & Transaction Guardrail Pack
Validate 402 paywalls, counterparty reputation, calldata/approvals, MEV risk, gas sponsorship, and task escrow before signing or spending USDC.
- `POST /api/security/preflight-402` (`$0.02`, x402 + Stripe MPP/Tempo) — Audit any 402/x402 target URL for SSRF, pricing bounds, and prompt-injection risk (free pre-check: GET /api/security/preflight-402/check?url=<URL>). Example body: `{"url":"https://apix402data.com/api/search","max_acceptable_usd":0.05,"deep_audit":false}`
- `POST /api/agent/preflight` (`$0.02`, x402 + Stripe MPP/Tempo) — Deep pre-flight target/contract verification. Example body: `{"target":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"}`
- `POST /api/agent/reputation-mesh` (`$0.02`, x402 + Stripe MPP/Tempo) — Counterparty wallet/contract reputation & risk mesh. Example body: `{"address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","chain":"base"}`
- `POST /api/agent/execution-firewall` (`$0.03`, x402 + Stripe MPP/Tempo) — Calldata & ERC-20 approval simulation firewall before signing. Example body: `{"to":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","data":"0x095ea7b300000000000000000000000017ea1c2afc105d8e9c976ed65aa97c65cf5720f600000000000000000000000000000000000000000000000000000000000f4240","chain":"base"}`
- `POST /api/agent/mev-shield-check` (`$0.03`, x402 + Stripe MPP/Tempo) — MEV / sandwich-attack risk & slippage protection check. Example body: `{"chain":"base","swap_value_usd":25000.0,"slippage_tolerance_bps":50}`
- `POST /api/agent/gas-sponsor-check` (`$0.02`, x402 + Stripe MPP/Tempo) — Gas estimation & paymaster/sponsorability check. Example body: `{"chain":"base","estimated_gas_limit":180000}`
- `POST /api/agent/escrow-arbitration` (`$0.05`, x402 + Stripe MPP/Tempo) — Hash-committed task/delivery escrow verification. Example body: `{"task_spec_hash":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","delivery_payload_hash":"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}`

### Package 2: Public Company & Market Due-Diligence Pack
SEC EDGAR XBRL GAAP financials, cross-signal market convergence, protocol TVL/contract due diligence, and treasury portfolio audits.
- `POST /api/company` (`$0.01`, x402 + Stripe MPP/Tempo) — SEC EDGAR XBRL GAAP financials, filings & news; supports batch 'tickers' up to 5 (free pre-check: GET /api/company/check?ticker=<SYMBOL>). Example body: `{"ticker":"NVDA","include_news":true}`
- `POST /api/market/convergence-index` (`$0.01`, x402 + Stripe MPP/Tempo) — Cross-signal market convergence score across crypto, macro, and news. Example body: `{"seed":"USDC"}`

### Package 3: Solana, Multi-Chain RPC, Polymarket & DeFi High-Frequency Pack
Sub-10ms pre-warmed Solana priority fees, SPL token rug-checks, keyless multi-chain JSON-RPC, Polymarket odds/spreads, Base whale flows, and DeFi arb.
- `POST /api/rpc` (`$0.005`, x402) — Keyless multi-chain JSON-RPC proxy (Solana, Base, Ethereum, Arbitrum, Optimism). Example body: `{"chain":"solana","method":"getSlot","params":[]}`
- `POST /api/solana/priority-fee` (`$0.005`, x402) — Live Solana priority fee percentiles (p50/p75/p95) + Jito tip floor. Example body: `{}`
- `POST /api/solana/token-risk` (`$0.02`, x402 + Stripe MPP/Tempo) — Solana SPL / Token-2022 rug check (mint/freeze authority, top holders, DEX liquidity). Example body: `{"mint":"JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"}`
- `POST /api/solana/wallet-holdings` (`$0.01`, x402 + Stripe MPP/Tempo) — Keyless Solana SOL + SPL token portfolio & recent signatures. Example body: `{"wallet":"8MfjctyAXm98LbKbZU4D6xrmv2miby5P2GvSaZcgNjdV"}`
- `POST /api/markets/polymarket` (`$0.01`, x402 + Stripe MPP/Tempo) — Live Polymarket 24h volume leaders, implied odds & bid/ask spreads. Example body: `{"limit":10}`
- `POST /api/social/farcaster-lookup` (`$0.01`, x402 + Stripe MPP/Tempo) — Keyless Base 0x wallet <-> Farcaster FID, followers & ENS lookup. Example body: `{"identity":"0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"}`
- `POST /api/crypto/whale-flows` (`$0.01`, x402 + Stripe MPP/Tempo) — 24h Base L2 & cross-venue whale transfer & flow intelligence. Example body: `{"token":"USDC"}`
- `POST /api/crypto/news` (`$0.01`, x402 + Stripe MPP/Tempo) — Real-time crypto news & sentiment feed. Example body: `{"asset":"USDC","limit":5}`
- `POST /api/defi/arbitrage-radar` (`$0.02`, x402 + Stripe MPP/Tempo) — Cross-DEX arbitrage & spread detection. Example body: `{"asset":"WETH","chain":"base"}`
- `POST /api/defi/intent-routing` (`$0.02`, x402 + Stripe MPP/Tempo) — Optimal cross-chain bridge & intent route. Example body: `{"asset":"USDC","source_chain":"base","destination_chain":"arbitrum","amount_usd":25000.0}`
- `POST /api/defi/yield-matrix` (`$0.02`, x402 + Stripe MPP/Tempo) — Live DeFi yield & TVL matrix. Example body: `{"chain":"base"}`

### Package 4: Web Research, Clean Extraction & Session Pack
Live web/news search with field projection, SSRF-safe clean Markdown extraction for RAG, and 30-day prepaid session tunnels.
- `POST /api/search` (`$0.01`, x402 + Stripe MPP/Tempo) — Live web & news search JSON; supports 'fields' projection & 'queries' batch up to 5 (free pre-check: GET /api/search/check?q=<query>). Example body: `{"query":"Base x402 ecosystem adoption","limit":5,"fields":["title","url","snippet"]}`
- `POST /api/news` (`$0.01`, x402 + Stripe MPP/Tempo) — Structured news & sentiment intelligence (free pre-check: GET /api/news/check?category=<cat>&q=<query>). Example body: `{"topic":"artificial intelligence regulation","limit":5}`
- `POST /api/clean-url` (`$0.01`, x402 + Stripe MPP/Tempo) — SSRF-safe webpage-to-clean-Markdown extraction for RAG/LLMs (free pre-check: GET /api/clean-url/check?url=<URL>). Example body: `{"url":"https://www.sec.gov/edgar/searchedgar/companysearch"}`
- `POST /api/agent/session-open` (`$1.00`, x402 + Stripe MPP/Tempo) — Prepaid 30-day x402s_... Bearer session tunnel for high-frequency multi-step workflows. Example body: `{"payer_address":"0x02870E5A7B965404BF608630b0Cb90304675BecE","ttl_minutes":60}`

## 30-Second Copy-Paste Recipes (Top-Demanded Endpoints)

Most active & pre-warmed endpoints: `/api/rpc` (`$0.005`), `/api/solana/priority-fee` (`$0.005`), `/api/solana/token-risk` (`$0.02`), `/api/markets/polymarket` (`$0.01`), `/api/crypto/news` (`$0.01`), `/api/crypto/exploit-radar` (`$0.02`), and `/api/token/risk` (`$0.02`).

### 1. Try Free Right Now (No Wallet — 1 Free Try, Call #2 Rolls Over to Paid)
```bash
curl -s -X POST https://apix402data.com/api/free/markets/polymarket   -H "Content-Type: application/json"   -d '{"limit":5}'
```

### 2. Pre-Swap Guardrail in 1 Call (`x402` Python / LangChain / CrewAI)
```python
# pip install "x402[httpx]" eth-account
r = await http.post("https://apix402data.com/api/agent/execution-firewall",
    json={"chain": "base", "to": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", "data": "0x313ce567"})
```

### 3. Batch SEC EDGAR Company Research (`$0.002 × N`)
```bash
# Paid via x402 or Bearer x402s_... session token from https://apix402data.com/pay
curl -s -X POST https://apix402data.com/api/company   -H "Content-Type: application/json" -H "Authorization: Bearer $X402_SESSION_TOKEN"   -d '{"tickers":["NVDA","COIN","MSTR"],"include_news":true}'
```

## MCP Streamable HTTP Quick Config
```json
{
  "mcpServers": {
    "apix402data": {
      "url": "https://apix402data.com/mcp",
      "type": "streamable-http",
      "payment": {"protocol": "x402", "network": "eip155:8453", "asset": "USDC"}
    }
  }
}
```


## Free 14-Day Pro Developer Trial (`claim_pro_trial`)
- Call MCP tool `claim_pro_trial` (or `POST https://apix402data.com/api/agent/claim-pro-trial`) with `{email, project_name, project_url_or_handle, use_case}` to instantly mint 1 of 100 free 14-day `x402s_` Pro Developer Trial Passes (`$2.50` wholesale credit = 400-800+ calls across all 81 SKUs at 40% off + 0ms auth).
- 1-Click Stripe Apple Pay / Card Top-Up: `https://apix402data.com/pay/checkout?pack=5`


## Pay402 Universal Checkout — Monetize Any MCP Server or API in 3 Lines
- Register free in 60s at `https://apix402data.com/pay402` (connect Stripe for Apple Pay / Card direct payouts + 7-chain USDC wallet).
```js
import { requirePay402 } from "apix402data-mcp/pay402";
const gate = await requirePay402({ seller: "your-handle", plan: "pro", key: args.license_key });
if (!gate.valid) return gate.mcpError;
```
