# Specification Proposal: Proof of Data (`X-x402-Proof`), Zero-Burn Settlement Assurance, and Split-Latency Telemetry for HTTP 402 & MCP

- **Status:** Live Production Reference Implementation (`v1.0`, live on `apix402data.com`; package `apix402data-mcp` `v6.1.7`)
- **Authors:** apix402data (`https://apix402data.com`)
- **Composes With:** [x402 Specification v2](https://github.com/x402-foundation/x402/blob/main/specs/x402-specification-v2.md), [Offer and Receipt Extension](https://github.com/x402-foundation/x402/blob/main/specs/extensions/extension-offer-and-receipt.md), and [Model Context Protocol (Streamable HTTP)](https://modelcontextprotocol.io)
- **Live JWKS Verification Root:** `https://apix402data.com/.well-known/jwks.json`
- **Live SLA & Split-Latency Reference:** `https://apix402data.com/live`

---

## 1. Abstract & Problem Statement

In current HTTP 402 (`x402` v1/v2) deployments, `PAYMENT-RESPONSE` (and §5.2 of `extension-offer-and-receipt.md`, which signs `{version, network, resourceUrl, payer, issuedAt, transaction}`) proves only that **funds moved** and **a server issued a transaction confirmation**.

Three critical gaps remain for autonomous AI agent buyers, enterprise finance/audit teams, and multi-provider routers:

1. **No Cryptographic Proof of Delivered Payload or Data Freshness (`Proof of Data`):**
   A transaction hash or payment-only receipt does not commit to the HTTP/MCP response bytes (`payload_sha256`) or the age of the underlying data (`source_scraped_at`, `source_age_seconds`). A stale or broken endpoint can settle USDC and return an empty, truncated, or months-old `200 OK` JSON body while producing a valid payment receipt.
2. **No Standard Zero-Burn Buyer Protection Contract (`Zero-Burn Settlement Assurance`):**
   Across `270,000+` indexed HTTP 402 and MCP endpoints, more than half fail liveness, time out, or return malformed/`degraded` `200 OK` responses. Without verify-before-settle and post-payload validation skipping settlement (`$0.00` charged) on broken outputs, autonomous agents suffer silent budget drain.
3. **Conflated Gateway vs. Blockchain Facilitator Latency (`Split-Latency Telemetry`):**
   Synchronous on-chain facilitator settlement (`POST /verify` + `POST /settle` on Base L2 / EVM / SVM) adds `~750–1,050 ms` of external RPC latency to a `~15–40 ms` local API execution, distorting agent router benchmarks unless gateway execution and settlement finality are reported separately.

This specification defines three lightweight, backward-compatible HTTP & MCP primitives—**`X-x402-Proof`**, **`X-Assure402-Verdict`**, and **`X-Handler-Latency-Ms` / `X-Settlement-Latency-Ms`**—that leave `PAYMENT-REQUIRED`, `PAYMENT-SIGNATURE`, and `PAYMENT-RESPONSE` completely unchanged.

---

## 2. Normative Requirements: `X-x402-Proof` (RFC 7515 Compact JWS)

### 2.1 Emission Rules

1. Resource servers **MUST** emit `X-x402-Proof` strictly on settled, non-degraded `2xx` paid responses (`price_usd > 0`).
2. Resource servers **MUST NOT** emit `X-x402-Proof` on `402 Payment Required` challenges, `$0.00` free/discovery calls, `HEAD` probes, `4xx`/`5xx` error responses, or zero-burned degraded responses.
3. Single-pass canonical serialization: For `application/json` payloads, `payload_sha256` **MUST** be the `SHA-256` of the body in canonical form: UTF-8 JSON with sorted keys and no spaces. The bytes on the wire **MAY** have another key order or spacing, so verifiers **MUST** bring the body into this form before hashing (see 5.1). Other content types are hashed as sent.

### 2.2 JWS Protected Header

```json
{
  "alg": "EdDSA",
  "kid": "x402pilot-ed25519-v1",
  "typ": "x402-receipt+jwt"
}
```

- Signers **SHOULD** use `EdDSA` (`Ed25519`, RFC 8037) kept warm in memory (`< 0.1 ms` signing overhead) and publish public keys at `https://<origin>/.well-known/jwks.json`.
- Verifiers **MUST** reject `"alg": "none"` and **MUST** match `kid` against the origin's JWKS (or DID/controller document).
- A key in the JWKS **MAY** have `not_after` (RFC 3339): from then on it may be in other hands. Verifiers **MUST** reject a receipt whose `iat` is not before it, and **MUST NOT** take an earlier one as proven by its signature alone, because whoever has the key can write any date.

### 2.3 JWS Claims Schema (Payment + Sale + Data)

Made-up example: the references, hashes and filing number are placeholders. Only the USDC contract is a real address. Receipts from before 2026-12-25 can also have the buyer's wallet as `payer` in `proof_of_payment`; newer ones do not.

```json
{
  "iss": "https://apix402data.com",
  "iat": 1767225600,
  "proof_of_payment": {
    "rail": "base_usdc",
    "chain": "eip155:8453",
    "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
    "amount_atomic": "20000",
    "payment_ref": "0x1111111111111111111111111111111111111111111111111111111111111111"
  },
  "proof_of_sale": {
    "order_id": "0x3333333333333333333333333333333333333333333333333333333333333333",
    "resource": "/api/intel402",
    "scope": null,
    "price_usd": 0.02,
    "settled_at": "2026-01-01T00:00:00+00:00"
  },
  "proof_of_data": {
    "payload_sha256": "4444444444444444444444444444444444444444444444444444444444444444",
    "source_scraped_at": "2025-12-31T23:59:33+00:00",
    "source_age_seconds": 27,
    "latest_accession": "0000000000-26-000000",
    "snapshot_sha256": null
  }
}
```

### 2.4 Streamable HTTP MCP Transport Binding (`POST /mcp`)

When a paid capability is invoked through Streamable HTTP MCP (`method: "tools/call"`):

1. The inner tool's `X-x402-Proof` JWS **SHOULD** be preserved inside `result._meta["x402/tool_proof"]`.
2. The outer JSON-RPC 2.0 HTTP `200 OK` response **MUST** carry an outer `X-x402-Proof` HTTP header whose `proof_of_data.payload_sha256` matches the `SHA-256` of the outer JSON-RPC 2.0 body in canonical form (see 5.1: sorted keys, no spaces, UTF-8).

---

## 3. Zero-Burn Settlement Assurance (`X-Assure402-Verdict`)

To protect autonomous wallets from paying for broken upstream execution:

1. **Verify-Before-Settle (`x402` / EVM / SVM / MPP):** Resource servers **MUST** execute the handler and validate the response body *before* invoking facilitator `POST /settle` (or **MUST** atomically refund prepaid session balances before returning).
2. **Zero-Charge Triggers (`$0.00`):** Settlement **MUST** be skipped (`$0` charged, unused EIP-3009 authorization allowed to expire or debit refunded) when:
   - The handler throws or returns HTTP `5xx` / timeout (`502`/`504`);
   - The payload is empty, truncated, or fails JSON/content-type schema validation;
   - The payload is marked `"degraded": true` / `"UNKNOWN"` or fails batch evaluation thresholds (e.g., `< 80%` items evaluated).

   *Reference deployment:* up to 20 free empty or stale answers per caller per UTC day, then billed normally.
3. When zero-burn protection triggers, the server **SHOULD** emit:
   ```http
   X-Assure402-Verdict: PROTECTED_ZERO_CHARGE
   X-Assure402-Reason: <machine-readable-reason>
   ```
4. The body **SHOULD** name one `refund_reason`: `empty_result`, `degraded_upstream`, `stale_data`, `schema_mismatch` or `unsafe_quote`. Clients **MUST** treat a value that they do not know as "not charged, reason unknown".
5. A payment that the buyer's own policy stopped is not a failure of the seller and **MUST NOT** count against its reliability.

---

## 4. Split-Latency Telemetry Headers

On settled `2xx` paid responses, gateways **SHOULD** emit integer millisecond headers (digits only, no `"ms"` suffix, measured via a monotonic clock) separating local execution from external blockchain settlement:

| Header | Value Format | Definition |
|---|---|---|
| `X-Handler-Latency-Ms` | Integer (`e.g., 24`) | Local route execution + payload validation + `Ed25519` JWS signing time (excluding external facilitator RPCs). |
| `X-Settlement-Latency-Ms` | Integer (`e.g., 985` or `0`) | External facilitator `POST /verify` + `POST /settle` roundtrip time (`0` on prepaid off-chain session passes). |
| `X-Precheck-Latency-Ms` | Integer *(optional, when `> 0`)* | Local signature or RPC precheck duration prior to handler dispatch. |

---

## 5. Minimal Reference Verifiers

### 5.1 Python (`PyJWT[crypto]`)

```python
import hashlib
import json
import jwt

def canonical(raw_body: bytes) -> bytes:
    """JSON is hashed with sorted keys and no spaces, anything else as it was sent."""
    try:
        return json.dumps(json.loads(raw_body), sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    except ValueError:
        return raw_body

def verify_x402_proof(raw_body: bytes, proof_jws: str, jwks_url: str) -> dict:
    header = jwt.get_unverified_header(proof_jws)
    if header.get("alg") != "EdDSA":
        raise ValueError(f"Unsupported alg: {header.get('alg')}")
    signing_key = jwt.PyJWKClient(jwks_url).get_signing_key_from_jwt(proof_jws)
    claims = jwt.decode(proof_jws, signing_key.key, algorithms=["EdDSA"])
    actual_sha = hashlib.sha256(canonical(raw_body)).hexdigest()
    if claims["proof_of_data"]["payload_sha256"] != actual_sha:
        raise ValueError("Payload SHA-256 mismatch")
    return claims
```

### 5.2 Node.js / TypeScript (Zero External Dependencies — `node:crypto`)

```js
import crypto from "node:crypto";

// JSON is hashed with sorted keys and no spaces. Numbers keep their spelling (1.0 stays 1.0), so JSON.stringify alone is not enough.
function canonical(raw) {
  const text = Buffer.from(raw).toString("utf8");
  try {
    JSON.parse(text);
  } catch {
    return raw;
  }
  const tokens = text.match(/"(?:[^"\\]|\\.)*"|[{}[\],:]|[^\s{}[\],:"]+/g);
  let i = 0;
  const value = () => {
    const t = tokens[i++];
    if (t === "[") {
      const items = [];
      while (tokens[i] !== "]") {
        items.push(value());
        if (tokens[i] === ",") i++;
      }
      i++;
      return `[${items.join(",")}]`;
    }
    if (t === "{") {
      const entries = new Map();
      while (tokens[i] !== "}") {
        const name = JSON.stringify(JSON.parse(tokens[i]));
        i += 2;
        entries.set(name, value());
        if (tokens[i] === ",") i++;
      }
      i++;
      const byName = ([a], [b]) => Buffer.compare(Buffer.from(JSON.parse(a)), Buffer.from(JSON.parse(b)));
      return `{${[...entries].sort(byName).map(([k, v]) => `${k}:${v}`).join(",")}}`;
    }
    return t[0] === '"' ? JSON.stringify(JSON.parse(t)) : t;
  };
  return Buffer.from(value(), "utf8");
}

export async function verifyX402Proof(rawBodyBuffer, proofJws, jwksUrl) {
  const parts = proofJws.split(".");
  if (parts.length !== 3) throw new Error("Malformed JWS");
  const [h64, p64, s64] = parts;
  const header = JSON.parse(Buffer.from(h64, "base64url").toString("utf8"));
  if (header.alg !== "EdDSA" || !header.kid) {
    throw new Error("Rejected JWS alg or missing kid");
  }
  const jwks = await fetch(jwksUrl).then((r) => r.json());
  const jwk = (jwks.keys || []).find((k) => k.kid === header.kid && k.kty === "OKP" && k.crv === "Ed25519");
  if (!jwk) throw new Error(`Unknown kid: ${header.kid}`);

  const pubKey = crypto.createPublicKey({ key: jwk, format: "jwk" });
  const validSig = crypto.verify(
    null,
    Buffer.from(`${h64}.${p64}`, "ascii"),
    pubKey,
    Buffer.from(s64, "base64url")
  );
  if (!validSig) throw new Error("Invalid Ed25519 JWS signature");

  const claims = JSON.parse(Buffer.from(p64, "base64url").toString("utf8"));
  const bodySha = crypto.createHash("sha256").update(canonical(rawBodyBuffer)).digest("hex");
  if (claims?.proof_of_data?.payload_sha256 !== bodySha) {
    throw new Error("Payload SHA-256 mismatch");
  }
  return claims;
}
```

### 5.3 Command line (offline)

`apix402data-verify receipt.jws --body answer.json --jwks jwks.json` (npm package `apix402data-mcp`, no dependencies). JSON Schemas of the claims are in [`schemas/`](./schemas/).

### 5.4 What a valid signature shows

| Field | Who can check it |
|---|---|
| `payload_sha256` | The buyer, against the answer it got. A match shows that both sides have the same content. |
| `payment_ref`, `chain`, `asset`, `amount_atomic` | Anyone, on the chain (not for `offchain:` rails). |
| `source_scraped_at`, `source_age_seconds` | Nobody but the issuer. Verifiers **MUST** report them as said by the issuer, not as verified. |

A signature proves who sent the data and that it was not changed, not that the data is right. Badges and grades that an issuer gives itself are information only and **MUST NOT** be used to skip a check.

---

## 6. Refusal Log (`typ: x402-restraint+jwt`)

A receipt shows what was paid. A refusal record shows a payment that was advised against or stopped, and why.

1. Records are compact JWS signed with the key of Section 2.2 and `typ` `x402-restraint+jwt`. Verifiers of receipts **MUST** reject this `typ`, and the other way round.
2. Each buyer has its own chain: `seq` goes up by one, and `prev_sha256` is the SHA-256 of the compact JWS before it. A missing, changed or repeated record shows.
3. A record holds codes, never text of the seller, and a target without its query. A buyer can read its own records only.
4. A record of `kind` `settled` holds the SHA-256 of the receipt, so both logs can be laid side by side.
5. A call that is paid back after its receipt was issued gets a record of `kind` `refunded` with the SHA-256 of that receipt, and a refund record of its own (`typ` `x402-refund+jwt`). The receipt itself stays valid: it says what was settled, not what happened later.
6. The last record of a chain can be cut off without a trace by whoever stores it. Buyers that need more **SHOULD** keep a copy of the newest record.

### 6.1 Seller Record (`typ: x402-seller-record+jwt`)

What a gateway saw of one seller over 30 days, as a chain of statements per seller with the same rules for `seq` and `prev_sha256`.

1. A day counts as "not answering" only for a time-out, a failed connection, a server error or "not found". An answer of another kind is counted apart, and days on which many sellers failed that had worked the day before are left out.
2. A failed call counts only when a real payment had been passed on: signed by the payer for the checked wallet and price, valid at that time, and covered.
3. Numbers of calls are given in steps, and not at all below five different buyers.
4. A statement is no advice by itself. Buyers **SHOULD** check a seller before each payment.

Schemas: `specs/schemas/x402-restraint.schema.json`, `specs/schemas/x402-seller-record.schema.json`.

---

## 7. Empirical Production Validation

- **Reference Deployment:** `https://apix402data.com` (`9` public HTTP 402 resources, `47` routed capabilities via `POST /v1/route`, `7` Streamable HTTP MCP tools at `https://apix402data.com/mcp`).
- **Independent Buyer Audit (Dec 2026):** `137 / 137` consecutive live paid calls across direct HTTP 402 REST, `/v1/route` gateway, and remote Streamable HTTP MCP passed offline `Ed25519` signature verification, canonical wire `payload_sha256` matching, and exact balance reconciliation (`251 ms` median session latency; `< 0.1 ms` `Ed25519` signing cost).
