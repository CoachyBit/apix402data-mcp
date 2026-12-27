#!/usr/bin/env node
// Offline check of what apix402data.com signs. No dependencies, no network when --jwks names a file.
//   apix402data-verify <jws or file> [--body file] [--jwks file-or-url]     a payment receipt (X-x402-Proof)
//                                                                          or a refund record (x402-refund+jwt)
//   apix402data-verify --chain records.json [--jwks file-or-url]            records of the refusal log, or statements about a seller
import crypto from "node:crypto";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const JWKS_URL = "https://apix402data.com/.well-known/jwks.json";
export const RECEIPT = "x402-receipt+jwt";
export const REFUND = "x402-refund+jwt";
export const RESTRAINT = "x402-restraint+jwt";
export const SELLER = "x402-seller-record+jwt";
const typeOf = (jws) => {
  try {
    return JSON.parse(Buffer.from(String(jws).trim().split(".")[0], "base64url").toString("utf8")).typ;
  } catch {
    return null;
  }
};
const sha256 = (x) => crypto.createHash("sha256").update(x).digest("hex");

/** JSON is hashed with sorted keys and no spaces. Numbers keep their spelling (1.0 stays 1.0), so JSON.stringify is not enough. */
export function canonical(raw) {
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(Buffer.from(raw));
    JSON.parse(text);
  } catch {
    return Buffer.from(raw);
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

/** The keys of a key set. Each one needs a name of its own, or nobody could say which key a record means. */
function keysOf(jwks) {
  const keys = jwks?.keys;
  if (!Array.isArray(keys) || !keys.every((k) => typeof k?.kid === "string" && k.kid)) throw new Error("not a key set, or it has a key without kid");
  if (new Set(keys.map((k) => k.kid)).size !== keys.length) throw new Error("the key set has two keys with one kid");
  return keys;
}

/** The key of the header has an end (`not_after`): it may be in other hands since then, and whoever has it can write any date. */
export function keyHasEnd(jws, jwks) {
  const { kid } = JSON.parse(Buffer.from(String(jws).trim().split(".")[0], "base64url").toString("utf8"));
  return keysOf(jwks).find((k) => k.kid === kid)?.not_after != null;
}

/**
 * The claims of a JWS of this type, signed by a key of this set and before the end of that key. Throws otherwise.
 * When `keyHasEnd` is true, this alone does not show who signed.
 */
export function verifyJws(jws, jwks, typ) {
  const parts = String(jws).trim().split(".");
  if (parts.length !== 3) throw new Error("not a signed record");
  // Buffer reads several spellings of the same bytes. Only one of them is what was signed.
  if (parts.some((p) => Buffer.from(p, "base64url").toString("base64url") !== p)) throw new Error("not spelled as base64url");
  const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
  if (header?.alg !== "EdDSA") throw new Error("alg is not EdDSA");
  if (header.typ !== typ) throw new Error(`typ is ${header.typ}, not ${typ}`);
  if (Object.keys(header).sort().join() !== "alg,kid,typ" || typeof header.kid !== "string") throw new Error("the header may only have alg, kid and typ");
  const jwk = keysOf(jwks).find((k) => k.kid === header.kid && k.kty === "OKP" && k.crv === "Ed25519");
  if (!jwk) throw new Error("the key is not in this key set");
  const key = crypto.createPublicKey({ key: jwk, format: "jwk" });
  if (!crypto.verify(null, Buffer.from(`${parts[0]}.${parts[1]}`), key, Buffer.from(parts[2], "base64url"))) throw new Error("the signature is wrong");
  const claims = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  if (jwk.not_after != null) {
    const end = typeof jwk.not_after === "string" ? Date.parse(jwk.not_after) : NaN; // an end that cannot be read is over
    if (typeof claims?.iat !== "number" || !(claims.iat * 1000 < end)) throw new Error("signed after the end of this key");
  }
  return claims;
}

export function verifyReceipt(jws, jwks, body) {
  const claims = verifyJws(jws, jwks, RECEIPT);
  for (const part of ["proof_of_payment", "proof_of_sale", "proof_of_data"]) if (!claims[part]) throw new Error(`${part} is missing`);
  if (body !== undefined && claims.proof_of_data.payload_sha256 !== sha256(canonical(body))) throw new Error("the receipt is for another answer than this body");
  return claims;
}

/** Records of one buyer, or statements about one seller (typ SELLER), in any order: all signed, and none missing between the first and the last. */
export function verifyChain(records, jwks, typ = RESTRAINT) {
  if (!Array.isArray(records) || !records.length) throw new Error("no records");
  const subject = typ === SELLER ? "seller" : "buyer";
  const got = records.map((r) => (typeof r === "string" ? r : r?.jws)).map((jws) => ({ jws, claims: verifyJws(jws, jwks, typ) })).sort((a, b) => a.claims.seq - b.claims.seq);
  if (!got.every((r) => Number.isSafeInteger(r.claims.seq))) throw new Error("a record has no number");
  for (let i = 1; i < got.length; i++) {
    const [a, b] = [got[i - 1], got[i]];
    if (b.claims.seq !== a.claims.seq + 1) throw new Error(`a record is missing or there twice after ${a.claims.seq}`);
    if (b.claims.prev_sha256 !== sha256(a.jws) || b.claims[subject] !== a.claims[subject]) throw new Error(`record ${b.claims.seq} does not follow record ${a.claims.seq}`);
  }
  return { count: got.length, from: got[0].claims.seq, to: got.at(-1).claims.seq };
}

async function keySet(where) {
  if (!/^https:\/\//.test(where)) return JSON.parse(readFileSync(where, "utf8"));
  const res = await fetch(where, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`the key set answered HTTP ${res.status}`);
  return res.json();
}

/** Prints the result. A good signature of a key that has ended is not a proof, so that is no success. */
function tell(records, jwks, text) {
  const ended = records.some((jws) => keyHasEnd(jws, jwks));
  if (ended) console.error("NOT PROVEN: the signature is good, but its key has ended and may be in other hands. Whoever has it can write an earlier date.");
  else console.log(text);
  return ended ? 1 : 0;
}

async function main(args) {
  const opt = (name) => (args.includes(name) ? args.splice(args.indexOf(name), 2)[1] : undefined);
  const [jwksAt, bodyAt, chainAt] = [opt("--jwks") || JWKS_URL, opt("--body"), opt("--chain")];
  if (!chainAt && !args[0]) {
    console.error("apix402data-verify <jws or file> [--body file] [--jwks file-or-url]\napix402data-verify --chain records.json [--jwks file-or-url]");
    return 2;
  }
  try {
    const jwks = await keySet(jwksAt);
    if (chainAt) {
      const doc = JSON.parse(readFileSync(chainAt, "utf8"));
      const d = doc?.data ?? doc;
      const records = Array.isArray(doc) ? doc : (d?.records ?? (d?.statement ? [d.statement, ...(d.earlier_statements ?? [])] : null)); // or the whole answer of the gateway
      const seller = typeOf(typeof records?.[0] === "string" ? records[0] : records?.[0]?.jws) === SELLER;
      const got = verifyChain(records, jwks, seller ? SELLER : RESTRAINT);
      const text =
        got.count === 1
          ? `VALID: one ${seller ? "statement about a seller" : "record"}, number ${got.from} (one alone does not show whether others are missing)`
          : `VALID: ${got.count} ${seller ? "statements about one seller" : "records"}, complete from ${got.from} to ${got.to}`;
      return tell(records.map((r) => (typeof r === "string" ? r : r.jws)), jwks, text);
    }
    const jws = existsSync(args[0]) ? readFileSync(args[0], "utf8") : args[0];
    if (typeOf(jws) === REFUND) {
      console.log(JSON.stringify(verifyJws(jws, jwks, REFUND), null, 2));
      return tell([jws], jwks, "VALID: this call was paid back");
    }
    console.log(JSON.stringify(verifyReceipt(jws, jwks, bodyAt ? readFileSync(bodyAt) : undefined), null, 2));
    return tell([jws], jwks, bodyAt ? "VALID, and it is for this body" : "VALID (the answer itself was not compared: give it with --body)");
  } catch (err) {
    console.error(`NOT VALID: ${String(err.message).replace(/[^\x20-\x7e]+/g, " ").slice(0, 200)}`); // it may quote the receipt, which anybody can have written
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) process.exitCode = await main(process.argv.slice(2));
