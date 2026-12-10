"""
Veto402 — Thin Client Example for Solana pay.sh Agents (x402Pilot).

Calls the hosted Veto402 API at https://apix402data.com/veto402 to:
1. Fetch live ecosystem telemetry across all 27 official pay.sh providers (free)
2. Run a preflight audit on any solana-foundation/pay-skills PR or URL (free)
3. Run the runtime Veto402 firewall (pre-pay 402 price/wallet pinning,
   pre-sign Solana SPL transaction inspection, and prompt-injection defense)
   — 5 free calls/week via MCP or $0.002 USDC/call via x402.
"""
from __future__ import annotations

import json
import urllib.error
import urllib.request

BASE = "https://apix402data.com"


def _get(path: str) -> dict:
    req = urllib.request.Request(f"{BASE}{path}", headers={"User-Agent": "veto402-client/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _post(path: str, payload: dict) -> tuple[int, dict]:
    req = urllib.request.Request(
        f"{BASE}{path}",
        data=json.dumps(payload).encode("utf-8"),
        headers={"User-Agent": "veto402-client/1.0", "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        return exc.code, json.loads(exc.read().decode("utf-8") or "{}")


def main() -> None:
    # 1. Free live telemetry across all official Solana pay.sh skills
    status = _get("/api/public/pay-sh-status")
    print("Veto402 Live pay.sh Summary:", json.dumps(status["summary"], indent=2))

    # 2. Free 6-point preflight audit on any pay-skills PR (example: PR #398)
    _, audit = _post("/api/public/pay-sh-preflight", {"target": "#398"})
    print(
        f"PR #398 Preflight -> Grade {audit.get('grade')} ({audit.get('trust_score')}/100) "
        f"[{audit.get('checks_passed')}/{audit.get('checks_total')} checks passed]"
    )

    # 3. Runtime Veto402 Firewall ($0.002 USDC via x402, or 5 free calls/week via MCP)
    code, guard = _post(
        "/api/x402/pay-sh-guard",
        {
            "url": "https://apix402data.com/api/solana/tx-decode",
            "expected_max_usd": 0.01,
        },
    )
    print(f"Veto402 Runtime Guard HTTP {code}:", json.dumps(guard, indent=2)[:400])


if __name__ == "__main__":
    main()
