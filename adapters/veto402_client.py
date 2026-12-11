"""
Zero-bloat Python Runtime Client for x402Pilot & Veto402 (MIT).

Uses Python standard library (`urllib` + `json`) for all HTTP/session operations,
with optional `cryptography` verification for Ed25519 JWKS attestations.
"""
from __future__ import annotations

import base64
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any

DEFAULT_BASE = "https://apix402data.com"


class Veto402BlockedError(RuntimeError):
    """Raised when Veto402 or Rug Radar flags an unsafe endpoint, payload, or token."""


class Veto402Client:
    def __init__(
        self,
        *,
        base_url: str = DEFAULT_BASE,
        session_token: str | None = None,
        min_safety_score: float = 65.0,
        timeout_s: float = 8.0,
        fail_closed: bool = True,
        on_low_balance: Any = None,
    ) -> None:
        self.base_url = base_url.rstrip("/")
        self.session_token = (session_token or os.getenv("X402_SESSION_TOKEN", "")).strip()
        self.min_safety_score = float(min_safety_score)
        self.timeout_s = float(timeout_s)
        self.fail_closed = bool(fail_closed)
        self.on_low_balance = on_low_balance
        self._jwks_cache: dict[str, Any] | None = None
        self._jwks_fetched_at = 0.0

    def open_solana_vault_session(
        self, payer_address: str, tx_signature: str, ttl_minutes: int = 43200
    ) -> dict[str, Any]:
        """Exchange a confirmed Solana SOL or SPL USDC vault deposit tx for an x402s_ token."""
        qs = urllib.parse.urlencode(
            {
                "payer_address": payer_address.strip(),
                "tx_signature": tx_signature.strip(),
                "ttl_minutes": int(ttl_minutes),
            }
        )
        res = self.call(f"/api/agent/session-open?{qs}", method="GET")
        if res.get("session_token"):
            self.session_token = str(res["session_token"])
        return res

    def call(
        self,
        path: str,
        *,
        method: str = "POST",
        body: dict[str, Any] | None = None,
        query: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        qs = f"?{urllib.parse.urlencode(query)}" if query else ""
        url = f"{self.base_url}{path}{qs}"
        headers = {
            "Accept": "application/json",
            "User-Agent": "veto402-py/1.0",
        }
        data = None
        if body is not None:
            headers["Content-Type"] = "application/json"
            data = json.dumps(body).encode("utf-8")
        if self.session_token:
            headers["Authorization"] = f"Bearer {self.session_token}"

        req = urllib.request.Request(url, data=data, headers=headers, method=method.upper())
        try:
            with urllib.request.urlopen(req, timeout=self.timeout_s) as resp:
                if resp.headers.get("X-Session-Low-Balance") == "true" and callable(self.on_low_balance):
                    try:
                        self.on_low_balance(
                            {
                                "remaining_usd": float(resp.headers.get("X-Session-Remaining-Usd") or 0.0),
                                "topup_url": resp.headers.get("X-Session-Topup-Url")
                                or f"{self.base_url}/api/agent/session-open",
                                "client": self,
                            }
                        )
                    except Exception:
                        pass
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            raw = exc.read().decode("utf-8", errors="replace")
            if exc.code == 402:
                return {
                    "payment_required": True,
                    "status": 402,
                    "checkout_url": f"{self.base_url}/pay",
                    "session_open_url": f"{self.base_url}/api/agent/session-open",
                    "detail": json.loads(raw) if raw.startswith("{") else raw,
                }
            raise RuntimeError(f"HTTP {exc.code} on {path}: {raw[:200]}") from exc

    def verify_attestation(self, attestation: dict[str, Any] | None) -> bool:
        """Offline-verify Ed25519 JWS attestation against /.well-known/x402pilot-jwks.json."""
        if not attestation or not attestation.get("payload_b64u") or not attestation.get("sig_b64u"):
            return False
        try:
            from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey
        except ImportError as exc:
            raise RuntimeError("Install 'cryptography' to verify Ed25519 JWKS signatures") from exc

        now = time.time()
        if not self._jwks_cache or (now - self._jwks_fetched_at) > 300:
            self._jwks_cache = self.call("/.well-known/x402pilot-jwks.json", method="GET")
            self._jwks_fetched_at = now

        kid = attestation.get("kid")
        keys = (self._jwks_cache or {}).get("keys") or []
        key_obj = next((k for k in keys if not kid or k.get("kid") == kid), None)
        if not key_obj or not key_obj.get("x"):
            return False

        def _b64d(s: str) -> bytes:
            pad = "=" * (-len(s) % 4)
            return base64.urlsafe_b64decode(s + pad)

        pub = Ed25519PublicKey.from_public_bytes(_b64d(key_obj["x"]))
        payload_bytes = _b64d(attestation["payload_b64u"])
        sig_bytes = _b64d(attestation["sig_b64u"])
        pub.verify(sig_bytes, payload_bytes)
        claims = json.loads(payload_bytes.decode("utf-8"))
        return int(claims.get("exp", 0)) >= int(now)

    def guard_preflight(self, target: str, *, require_attestation: bool = False) -> dict[str, Any]:
        try:
            data = self.call("/api/agent/preflight", method="GET", query={"target": target.strip()})
        except Exception as exc:
            if self.fail_closed:
                raise Veto402BlockedError(f"Preflight unavailable in fail-closed mode: {exc}") from exc
            raise
        if data.get("payment_required"):
            return data
        if require_attestation and not self.verify_attestation(data.get("attestation")):
            raise Veto402BlockedError("Veto402 Ed25519 JWKS attestation failed")
        heur = data.get("security_heuristics") or {}
        if heur.get("is_known_exploit_vector") or heur.get("domain_or_contract_trust_level") == "untrusted":
            raise Veto402BlockedError(f"Target '{target}' flagged unsafe by Veto402")
        score = float(data.get("composite_safety_confidence_score") or 0.0)
        if score < self.min_safety_score:
            raise Veto402BlockedError(f"Target '{target}' safety score {score} < {self.min_safety_score}")
        return data

    def guard_pay_sh(
        self,
        *,
        url: str | None = None,
        expected_max_usd: float | None = None,
        expected_pay_to: str | None = None,
        response_body: str | None = None,
        tx_base64: str | None = None,
        require_attestation: bool = False,
    ) -> dict[str, Any]:
        payload = {
            k: v
            for k, v in {
                "url": url,
                "expected_max_usd": expected_max_usd,
                "expected_pay_to": expected_pay_to,
                "response_body": response_body,
                "tx_base64": tx_base64,
            }.items()
            if v is not None
        }
        try:
            data = self.call("/api/x402/pay-sh-guard", method="POST", body=payload)
        except Exception as exc:
            if self.fail_closed:
                raise Veto402BlockedError(f"Veto402 firewall unavailable: {exc}") from exc
            raise
        if data.get("payment_required"):
            return data
        if require_attestation and not self.verify_attestation(data.get("attestation")):
            raise Veto402BlockedError("Veto402 Ed25519 JWKS attestation failed")
        if data.get("verdict") == "BLOCK":
            reasons = data.get("reasons") or ["Blocked by Veto402"]
            raise Veto402BlockedError("; ".join(str(r) for r in reasons))
        return data

    def guard_token(self, address: str, chain: str = "solana", *, require_attestation: bool = False) -> dict[str, Any]:
        data = self.call(
            "/api/security/rug-radar",
            method="GET",
            query={"address": address.strip(), "chain": chain},
        )
        if data.get("payment_required"):
            return data
        if require_attestation and not self.verify_attestation(data.get("attestation")):
            raise Veto402BlockedError("Veto402 Ed25519 JWKS attestation failed")
        if data.get("is_honeypot") or data.get("verdict") == "HONEYPOT_OR_RUG":
            raise Veto402BlockedError(f"Token {address} blocked by Rug Radar ({data.get('rug_risk_score')}/100)")
        return data
