"""
Solana New-Launch Anti-Rug Scanner (powered by x402Pilot / apix402data.com)
Polls pre-scored Solana token launches every 60s, filters out honeypots/rugs,
and fetches live Jupiter swap quotes for tokens that pass your risk & liquidity rules.

Usage:
  export X402_SESSION_TOKEN="x402s_your_token_here"   # Grab a $1-$25 pass at https://apix402data.com/pay
  python solana_antirug_scanner.py --max-risk 25 --min-liq 25000 --interval 60
"""
from __future__ import annotations

import argparse
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import json

BASE_URL = "https://apix402data.com"
SOL_MINT = "So11111111111111111111111111111111111111112"


def api_get(path: str, params: dict, token: str) -> dict:
    qs = urllib.parse.urlencode(params)
    req = urllib.request.Request(
        f"{BASE_URL}{path}?{qs}",
        headers={
            "Accept": "application/json",
            "Authorization": f"Bearer {token}",
            "User-Agent": "x402pilot-solana-antirug-scanner/1.0",
        },
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def scan_once(token: str, max_risk: int, min_liq: float, seen: set[str], quote_sol: float) -> None:
    data = api_get(
        "/api/solana/new-launches",
        {"limit": 10, "max_risk_score": max_risk, "min_liquidity_usd": min_liq},
        token,
    )
    tokens = data.get("tokens") or []
    fresh = [t for t in tokens if t.get("mint") and t["mint"] not in seen and not t.get("is_honeypot")]
    if not fresh:
        print(f"[{time.strftime('%H:%M:%S')}] Scanned {len(tokens)} launches — no new tokens matching risk<={max_risk}, liq>=${min_liq:,.0f}")
        return

    lamports = int(quote_sol * 1_000_000_000)
    for t in fresh:
        mint = t["mint"]
        seen.add(mint)
        sym = t.get("symbol") or mint[:6]
        score = t.get("rug_risk_score")
        verdict = t.get("verdict")
        liq = t.get("liquidity_usd") or 0.0
        vol = t.get("volume_24h_usd") or 0.0
        print(f"\n>>> NEW CLEAN LAUNCH: {sym} ({mint})")
        print(f"    Verdict: {verdict} ({score}/100) | Liq: ${liq:,.0f} | 24h Vol: ${vol:,.0f} | Tags: {t.get('tags')}")
        print(f"    Summary: {t.get('ai_summary')}")
        try:
            q = api_get(
                "/api/solana/jupiter-quote",
                {"input_mint": SOL_MINT, "output_mint": mint, "amount": lamports, "slippage_bps": 100},
                token,
            )
            print(
                f"    Jupiter Quote ({quote_sol} SOL): out={q.get('out_amount_ui')} {sym} | "
                f"impact={q.get('price_impact_pct')}% | hops={q.get('hop_count')}"
            )
        except Exception as exc:
            print(f"    Jupiter Quote skipped: {exc}")


def main() -> None:
    p = argparse.ArgumentParser(description="Live Solana New-Launch Anti-Rug Scanner via apix402data.com")
    p.add_argument("--token", default=os.getenv("X402_SESSION_TOKEN", ""), help="Prepaid x402s_... Bearer token")
    p.add_argument("--max-risk", type=int, default=30, help="Max Rug Radar risk score (0-100)")
    p.add_argument("--min-liq", type=float, default=15000.0, help="Min DEX liquidity in USD")
    p.add_argument("--quote-sol", type=float, default=0.5, help="SOL size for live Jupiter swap quote")
    p.add_argument("--interval", type=int, default=60, help="Polling interval in seconds (0 = run once)")
    args = p.parse_args()

    if not args.token:
        print("Set X402_SESSION_TOKEN (or pass --token x402s_...). Grab a $1-$25 pass at https://apix402data.com/pay")
        sys.exit(1)

    seen: set[str] = set()
    while True:
        try:
            scan_once(args.token, args.max_risk, args.min_liq, seen, args.quote_sol)
        except urllib.error.HTTPError as e:
            print(f"HTTP {e.code}: {e.read().decode('utf-8', 'ignore')[:200]}")
        except Exception as e:
            print(f"Error: {e}")
        if args.interval <= 0:
            break
        time.sleep(args.interval)


if __name__ == "__main__":
    main()
