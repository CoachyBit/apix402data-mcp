#!/usr/bin/env node
// X402_GATEWAY: a guard between your agent and x402 sellers, on your own machine. Your agent keeps its wallet and signs; this never sees a key.
//
//   npx -p apix402data-mcp apix402data-proxy
//   X402_GATEWAY=http://127.0.0.1:8403   ->   fetch(`${X402_GATEWAY}/https://seller.example/paid`)
//
// 1. A seller's 402 is checked with apix402data.com (POST /api/x402pilot, mode gate) and against your limits. Your agent sees a safe quote
//    only, with the checked option in it, or HTTP 403 and the reason.
// 2. A signed payment is let through only if it pays the checked wallet the checked amount, and the budget of the day has room for it.
// 3. Receipts of sellers are kept in ~/.x402-gateway. What leaves for apix402data.com: address of the seller without its query, method, limit, wallets.
import crypto from "node:crypto";
import dns from "node:dns";
import { appendFileSync, chmodSync, mkdirSync, readFileSync, realpathSync, renameSync, writeFileSync } from "node:fs";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

const GATE = "https://apix402data.com/api/x402pilot";
export const TIERS = { pilot: 0.05, micro: 0.1, standard: 0.5, pro: 2.5 };
const QUOTE_MAX = 262_144;
const BODY_MAX = 10_485_760;
const APPROVED_MS = 300_000;
const PAUSE_MS = 600_000;
const NAMES = { base: "eip155:8453", polygon: "eip155:137", arbitrum: "eip155:42161", solana: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp" };
const USDC = {
  "eip155:8453": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
  "eip155:137": "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
  "eip155:42161": "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
  "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
};
const HOP = new Set(["connection", "keep-alive", "proxy-authenticate", "proxy-authorization", "te", "trailer", "transfer-encoding", "upgrade", "host", "content-length", "expect"]);
const PAY_HEADERS = ["payment-signature", "x-payment"];
const LIKE_PAYMENT = new Set(["payment", "x-payment", "payment-signature", "x-payment-signature", "payment-payload", "x-payment-payload"]);
/** Never handed to the agent: quotes that nobody checked, and what would send it past the gateway or mix up two sellers (all are 127.0.0.1 to it). */
const NOT_FOR_AGENT = ["payment-required", "x-payment-required", "www-authenticate", "accept-payment", "x-accept-payment", "set-cookie", "refresh", "location", "alt-svc", "link"];
const HOST = /^(?=[^.]*\.)[a-z0-9._-]+$|^\[[0-9a-f:.]+\]$/; // it is printed in a command and kept in our files
const WALLET = { eip155: /^0x[0-9a-fA-F]{40}$/, solana: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/ };

const PRIVATE = new net.BlockList();
for (const [a, n] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24],
  ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 3]]) PRIVATE.addSubnet(a, n, "ipv4");
/** IPv6: only addresses of the public range, and none that carries an IPv4 address inside. */
export function isPublic(ip) {
  if (net.isIPv4(ip)) return !PRIVATE.check(ip, "ipv4");
  if (!net.isIPv6(ip)) return false;
  const first = parseInt(ip.split(":")[0] || "0", 16);
  return first >= 0x2000 && first <= 0x3fff && !/^(2002:|2001:0*:|2001::|2001:0?db8:)/i.test(ip);
}
function publicLookup(host, options, done) {
  dns.lookup(host, { ...options, all: true }, (err, found) => {
    if (err) return done(err);
    if (!found.length || !found.every((a) => isPublic(a.address))) return done(new Error("the address of this seller is not public"));
    return options.all ? done(null, found) : done(null, found[0].address, found[0].family);
  });
}

const network = (n) => NAMES[String(n).toLowerCase()] ?? String(n);
const sameWallet = (a, b) => typeof a === "string" && typeof b === "string" && (a.startsWith("0x") ? a.toLowerCase() === b.toLowerCase() : a === b);
const unb64 = (s) => {
  try {
    const d = JSON.parse(Buffer.from(String(s), "base64").toString("utf8"));
    return d && typeof d === "object" && !Array.isArray(d) ? d : null;
  } catch {
    return null;
  }
};
const parse = (raw) => {
  try {
    const d = JSON.parse(raw.toString("utf8"));
    return d && typeof d === "object" && !Array.isArray(d) ? d : null;
  } catch {
    return null;
  }
};

/** What one option of a quote costs, or null when we cannot say it in dollars. Two different amounts in one option are no price. */
function price(o) {
  const named = [o.amount, o.maxAmountRequired].filter((x) => x !== undefined && x !== null).map(String);
  if (!named.length || !named.every((x) => /^\d{1,15}$/.test(x) && x === named[0]) || o.scheme !== "exact") return null;
  const usdc = USDC[network(o.network)];
  return usdc && sameWallet(usdc, String(o.asset)) && typeof o.payTo === "string" && WALLET[network(o.network).split(":")[0]].test(o.payTo) && (o.pay_to === undefined || sameWallet(o.pay_to, o.payTo)) ? Number(named[0]) / 1e6 : null;
}

const EXTRA = {
  name: (v) => ["USD Coin", "USDC"].includes(v),
  version: (v) => v === "1" || v === "2",
  assetTransferMethod: (v) => v === "eip3009",
  decimals: (v) => v === 6,
  feePayer: (v) => typeof v === "string" && WALLET.solana.test(v),
};

/** The option as the agent gets it: only fields that we know, each in the one form that it can have. A seller can write any text into the others. */
export function knownFields(o) {
  const named = String(o.network).toLowerCase();
  const seconds = Number(o.maxTimeoutSeconds);
  const extra = o.extra && typeof o.extra === "object" ? Object.entries(EXTRA).filter(([k, fits]) => Object.hasOwn(o.extra, k) && fits(o.extra[k])) : [];
  return {
    scheme: "exact",
    network: Object.hasOwn(NAMES, named) ? named : network(o.network),
    ...Object.fromEntries(["amount", "maxAmountRequired"].filter((k) => o[k] !== undefined && o[k] !== null).map((k) => [k, String(o[k])])),
    asset: String(o.asset),
    payTo: o.payTo,
    ...(["number", "string"].includes(typeof o.maxTimeoutSeconds) && Number.isSafeInteger(seconds) && seconds > 0 ? { maxTimeoutSeconds: Math.min(seconds, 86_400) } : {}),
    ...(extra.length ? { extra: Object.fromEntries(extra.map(([k]) => [k, o.extra[k]])) } : {}),
  };
}

/** Many sellers compare `accepted` with their own option, field by field. So they get back what they wrote, and the agent never sees it. The signature does not cover it. */
function asTheSellerWrote(raw, { option, shown, resource }) {
  const p = unb64(raw);
  if (!p?.accepted || isDeepStrictEqual(option, shown) || !isDeepStrictEqual(p.accepted, shown)) return raw;
  return Buffer.from(JSON.stringify({ ...p, accepted: option, ...(p.resource && resource ? { resource: { url: resource } } : {}) })).toString("base64");
}

function readAll(stream, max) {
  return new Promise((resolve, reject) => {
    const parts = [];
    let size = 0;
    stream.on("data", (c) => {
      size += c.length;
      if (size > max) {
        stream.destroy();
        reject(Object.assign(new Error("too large"), { tooLarge: true }));
      } else parts.push(c);
    });
    stream.on("end", () => resolve(Buffer.concat(parts)));
    stream.on("error", reject);
    stream.on("close", () => reject(new Error("the connection was cut")));
  });
}

const asText = (query) => {
  try {
    return decodeURIComponent(query);
  } catch {
    return query;
  }
};

/** Whether a text carries a payment: by the names that MCP sellers read, or a signed one under any name, also as base64. */
function holdsPayment(text, depth = 0) {
  let plain = text;
  for (let i = 0; i < 3; i++) plain = plain.replace(/\\u([0-9a-f]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16))).replace(/\\(["/\\])/g, "$1");
  if (/x402\/payment|org\.paymentauth\/|"_payment"\s*:/i.test(plain)) return true;
  if (/"(signature|transaction)"\s*:\s*"/.test(plain) && /"(payload|authorization|permit2Authorization)"\s*:\s*\{/.test(plain)) return true;
  return depth < 2 && (plain.match(/[A-Za-z0-9+/_-]{80,65536}/g) ?? []).some((part) => holdsPayment(Buffer.from(part, "base64").toString("latin1"), depth + 1));
}

export function sendToSeller(url, { method, headers, body }, via = https, allowed = isPublic) {
  return new Promise((resolve, reject) => {
    const host = url.hostname.replace(/^\[|\]$/g, "");
    if (net.isIP(host) && !allowed(host)) return reject(new Error("the address of this seller is not public"));
    const req = via.request(url, { method, headers, lookup: publicLookup, timeout: 60_000, agent: false }, resolve);
    req.on("timeout", () => req.destroy(new Error("no answer in 60 seconds")));
    req.on("upgrade", (res, socket) => {
      socket.destroy();
      reject(new Error("the seller asked for an upgrade"));
    });
    req.on("error", reject);
    req.end(body);
  });
}

async function askGate(params, token) {
  const res = await fetch(GATE, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(30_000), body: JSON.stringify({ mode: "gate", params: { action: "guard", ...params } }),
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token.replace(/^bearer\s+/i, "")}` } : {}) },
  });
  return { status: res.status, doc: await res.json().catch(() => null) };
}

/** Limits, spent money of the day, wallets seen before and receipts, in one private folder. */
export class Ledger {
  constructor(dir, now = () => new Date()) {
    this.dir = dir;
    this.now = now;
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    chmodSync(dir, 0o700);
    this.file = join(dir, "state.json");
    let text = null;
    try {
      text = readFileSync(this.file, "utf8");
    } catch (err) {
      if (err.code !== "ENOENT") throw err;
    }
    this.state = text === null ? { day: "", spent_micros: 0, seen: [], wallets: {} } : JSON.parse(text); // a damaged file stops the start: the budget is in it
  }

  save() {
    writeFileSync(`${this.file}.new`, JSON.stringify(this.state, null, 1), { mode: 0o600 });
    renameSync(`${this.file}.new`, this.file);
  }

  today() {
    const day = this.now().toISOString().slice(0, 10);
    if (this.state.day !== day) Object.assign(this.state, { day, spent_micros: 0, seen: [] });
    return this.state;
  }

  wallets(host, net_) {
    return this.state.wallets[host]?.[net_] ?? [];
  }

  approve(host, net_, wallet) {
    const known = ((this.state.wallets[host] ??= {})[net_] ??= []);
    if (!known.some((w) => sameWallet(w, wallet))) known.push(wallet);
    this.save();
  }

  /** Written down before the payment leaves. The same signed payment sent again is the same money. */
  spend(payment, micros, dailyMicros) {
    const s = this.today();
    const id = crypto.createHash("sha256").update(payment).digest("hex");
    if (s.seen.includes(id)) return true;
    if (s.spent_micros + micros > dailyMicros) return false;
    s.spent_micros += micros;
    s.seen.push(id);
    this.save();
    return true;
  }

  knows(payment) {
    return this.today().seen.includes(crypto.createHash("sha256").update(payment).digest("hex"));
  }

  receipt(line) {
    appendFileSync(join(this.dir, `receipts-${this.now().toISOString().slice(0, 10)}.jsonl`), `${JSON.stringify(line)}\n`, { mode: 0o600 });
  }
}

export function createGateway({ dir = join(homedir(), ".x402-gateway"), perCallUsd = TIERS.pilot, dailyUsd = 5, token = "",
  send = sendToSeller, gate = askGate, now = Date.now } = {}) {
  if (!(perCallUsd > 0 && perCallUsd <= TIERS.pro) || !(dailyUsd > 0 && dailyUsd <= 1000)) throw new Error("the limits must be above 0, at most $2.50 a call and $1000 a day");
  const ledger = new Ledger(dir, () => new Date(now()));
  const approved = new Map(); // "METHOD url" -> { until, option }
  const paused = new Map(); // host -> until: it was sent a payment and asked for money again

  const no = (res, status, error, detail, more = {}) => {
    const body = JSON.stringify({ error, detail, blocked_by: "x402-gateway", paid: res.paymentSent ? "unknown: the payment had been sent" : false, ...more });
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(body);
  };

  async function checkQuote(url, method, header, body) {
    const quotes = [unb64(header), parse(body)].filter((q) => Array.isArray(q?.accepts));
    const options = quotes.flatMap((q) => q.accepts).filter((o) => o && typeof o === "object");
    if (!options.length) return { error: "unreadable_quote", detail: "this 402 names no payment option that can be read" };
    const usable = options.filter((o) => price(o) !== null && price(o) > 0 && price(o) <= perCallUsd + 1e-9);
    if (!usable.length) return { error: "over_limit_or_not_usdc", detail: `no option is a fixed USDC price of at most $${perCallUsd} on Base, Polygon, Arbitrum or Solana` };
    const wallets = [...new Set(usable.map((o) => o.payTo))];
    if (wallets.length > 4) return { error: "too_many_wallets", detail: "the quote names more than four wallets" };
    let got;
    try {
      got = await gate({ url: url.origin + url.pathname, method, max_acceptable_usd: perCallUsd, expected_pay_to: wallets.join(",") }, token);
    } catch {
      return { status: 503, error: "check_not_available", detail: "the seller could not be checked, so nothing may be paid now" };
    }
    const d = got.doc?.data;
    if (got.status === 402) return { status: 503, error: "checks_used_up", detail: "the free checks of this month are used up: set X402_SESSION_TOKEN to a session pass" };
    if (got.status !== 200 || !d || typeof d !== "object") return { status: 503, error: "check_not_available", detail: `the check answered HTTP ${got.status}` };
    if (d.safe_to_pay !== true) return { error: "unsafe_seller", detail: "apix402data.com advises not to pay this seller", warnings: (Array.isArray(d.warnings) ? d.warnings : []).slice(0, 5).map((w) => String(w).slice(0, 200)) };
    const option = usable.find((o) => network(o.network) === network(d.network) && sameWallet(o.payTo, d.pay_to));
    if (!option) return { error: "other_quote", detail: "the seller shows us another wallet or network than it shows you" };
    const changed = walletChanged(url.host, option);
    return changed ? { error: "wallet_changed", detail: changed } : { option, quotes };
  }

  function walletChanged(host, option) {
    const known = ledger.wallets(host, network(option.network));
    return known.length && !known.some((w) => sameWallet(w, option.payTo))
      ? `this seller was paid to another wallet before. If you know that the new one is right: apix402data-proxy approve-wallet ${host} ${network(option.network)} ${option.payTo}` : null;
  }

  const isPaused = (host) => (paused.get(host) ?? 0) > now();
  const PAUSED = "this seller was sent a payment and asked for money again. It gets no new payment for ten minutes: look at your wallet before you try again";

  /** The signed payment must be for the option that was checked: this wallet, this amount. */
  function checkPayment(raw, option) {
    if (!/^[A-Za-z0-9+/_-]+={0,2}$/.test(raw)) return "the payment header holds more than one payment, or none";
    const p = unb64(raw);
    const a = p?.accepted ?? p;
    if (!p || !a || typeof a !== "object" || network(a.network) !== network(option.network) || (a.scheme ?? "exact") !== "exact") return "the payment is not for the network that was checked";
    const want = String(option.amount ?? option.maxAmountRequired);
    if (p.accepted && (!sameWallet(a.payTo, option.payTo) || !sameWallet(a.asset, String(option.asset)) || String(a.amount ?? a.maxAmountRequired) !== want)) return "the payment names another wallet, token or amount than the checked quote";
    if (network(option.network).startsWith("eip155:")) {
      const auth = p.payload?.authorization;
      if (!auth || !sameWallet(auth.to, option.payTo) || String(auth.value) !== want) return "the signed transfer goes to another wallet or has another amount than the checked quote";
    } else if (!p.accepted || typeof p.payload?.transaction !== "string") return "the payment does not say what it pays";
    return null;
  }

  async function handle(req, res) {
    const own = `${req.socket.localPort}`;
    if (![`127.0.0.1:${own}`, `localhost:${own}`].includes(String(req.headers.host).toLowerCase()) || req.headers.origin || !["none", undefined].includes(req.headers["sec-fetch-site"])) {
      return no(res, 403, "not_for_web_pages", "this gateway serves programs on this computer, not pages in a browser");
    }
    if (req.url === "/" || req.url === "/status") {
      const s = ledger.today();
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ ok: true, per_call_usd: perCallUsd, daily_usd: dailyUsd, spent_today_usd: s.spent_micros / 1e6, use: `http://127.0.0.1:${own}/https://seller.example/path` }));
    }
    let url;
    try {
      url = new URL(req.url.slice(1).replace(/^https:\/(?!\/)/, "https://"));
      if (url.protocol !== "https:" || url.username || url.password) throw new Error();
      url.hash = "";
    } catch {
      return no(res, 400, "bad_address", "put the https address of the seller after the address of this gateway");
    }
    const method = req.method.toUpperCase();
    if (!["GET", "POST"].includes(method)) return no(res, 405, "method_not_supported", "GET and POST only");
    let body;
    try {
      body = await readAll(req, BODY_MAX);
    } catch (err) {
      return err.tooLarge ? no(res, 413, "body_too_large", "at most 10 MB") : res.destroy();
    }
    if (!HOST.test(url.hostname)) return no(res, 400, "bad_address", "this host is not public, or its name holds characters that no seller needs");
    if (![undefined, "", "identity"].includes(req.headers["content-encoding"])) return no(res, 415, "compressed_body", "send the body as it is, so that it can be checked for a payment");
    let text;
    try {
      text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(body);
    } catch {}
    if (text === undefined || text.startsWith("\ufeff") || text.includes("\0")) return no(res, 415, "body_not_utf8", "send plain UTF-8 text, so that it can be checked for a payment");
    if (holdsPayment(text)) return no(res, 403, "payment_inside_the_body", "a payment inside an MCP message cannot be checked yet: use a server that takes PAYMENT-SIGNATURE");
    const key = `${method} ${url.href}`;
    const sent = PAY_HEADERS.map((h) => req.headers[h]).filter(Boolean);
    let option = null;
    const elsewhere = Object.entries(req.headers).some(([h, v]) => !PAY_HEADERS.includes(h) && holdsPayment(String(v))) || holdsPayment(asText(url.search));
    const other = elsewhere || /(^|[\s,])payment\s/i.test(req.headers.authorization ?? "") || Object.keys(req.headers).some((h) => !PAY_HEADERS.includes(h) && LIKE_PAYMENT.has(h.replaceAll("_", "-")));
    if (sent.length || other) {
      const ok = approved.get(key);
      if (other) return no(res, 403, "payment_not_supported", "only x402 payments (PAYMENT-SIGNATURE) can be checked");
      if (!ok || ok.until < now()) return no(res, 403, "payment_not_checked", "ask without a payment first: the quote is checked then, and holds for five minutes");
      option = ok.option;
      const wrong = sent.map((raw) => checkPayment(raw, option)).find(Boolean) ?? (new Set(sent).size > 1 ? "two different payments in one request" : null);
      if (wrong) return no(res, 403, "payment_does_not_match", wrong);
      if (walletChanged(url.host, option)) return no(res, 403, "wallet_changed", walletChanged(url.host, option));
      if (isPaused(url.host) && !ledger.knows(sent[0])) return no(res, 403, "payment_sent_but_not_accepted", PAUSED);
      if (!ledger.spend(sent[0], Math.round(price(option) * 1e6), Math.round(dailyUsd * 1e6))) return no(res, 403, "daily_limit", `today's budget of $${dailyUsd} does not cover this payment`);
      ledger.approve(url.host, network(option.network), option.payTo);
    }
    const headers = Object.fromEntries(Object.entries(req.headers).filter(([k]) => !HOP.has(k) && k !== "cookie"));
    headers["accept-encoding"] = "identity";
    if (option) for (const h of PAY_HEADERS) if (headers[h]) headers[h] = asTheSellerWrote(headers[h], approved.get(key));
    if (body.length) headers["content-length"] = String(body.length);
    let answer;
    res.paymentSent = option !== null;
    try {
      answer = await send(url, { method, headers, body });
    } catch (err) {
      return no(res, 502, "seller_not_reached", String(err.message).slice(0, 200));
    }
    if (option) {
      ledger.receipt({ at: new Date(now()).toISOString(), url: url.origin + url.pathname, method, status: answer.statusCode, usd: price(option), network: network(option.network), pay_to: option.payTo,
        payment_response: answer.headers["payment-response"] ?? answer.headers["x-payment-response"] ?? null, proof: answer.headers["x-x402-proof"] ?? null });
    }
    if (answer.statusCode !== 402) {
      const out = Object.fromEntries(Object.entries(answer.headers).filter(([k]) => !HOP.has(k) && !NOT_FOR_AGENT.includes(k)));
      if (answer.headers.location !== undefined) {
        let to = null;
        try {
          to = new URL(answer.headers.location, url);
        } catch {} // unreadable
        if (to?.origin !== url.origin) { // the login of the agent for this seller must not follow to another one
          answer.destroy();
          return no(res, 502, "seller_redirects_elsewhere", "this seller sends you to another address: ask that one through the gateway yourself if you trust it");
        }
        out.location = `/${to.href}`;
      }
      res.writeHead(answer.statusCode, out);
      answer.on("error", () => res.destroy());
      return answer.pipe(res);
    }
    if (option || isPaused(url.host)) { // the money may be gone, and a new quote would only make the agent sign again
      if (option) paused.set(url.host, now() + PAUSE_MS);
      answer.destroy();
      return no(res, 403, "payment_sent_but_not_accepted", PAUSED);
    }
    let raw;
    try {
      raw = await readAll(answer, QUOTE_MAX);
    } catch {
      return no(res, 502, "unreadable_quote", "the 402 of this seller is too long or was cut off");
    }
    approved.delete(key);
    const header = answer.headers["payment-required"] ?? answer.headers["x-payment-required"];
    const got = await checkQuote(url, method, header, raw);
    if (!got.option) return no(res, got.status ?? 403, got.error, got.detail, got.warnings ? { warnings: got.warnings } : {});
    if (approved.size > 1000) approved.clear();
    const { x402Version, resource } = got.quotes[0];
    const shown = knownFields(got.option);
    const named = typeof resource?.url === "string";
    approved.set(key, { until: now() + APPROVED_MS, option: got.option, shown, resource: named ? resource.url.slice(0, 2000) : null });
    const about = named ? { resource: { url: url.href } } : {}; // the address that was asked, and not what the seller calls it
    // Nothing else can be picked by mistake. The free text of the seller and its extensions (a login for another site, for example) were not checked, so they stay here, and so do fields of the option that we do not know.
    const only = JSON.stringify({ x402Version: x402Version === 1 ? 1 : 2, error: "payment required", ...about, accepts: [shown] });
    res.writeHead(402, { "content-type": "application/json", "cache-control": "no-store", "payment-required": Buffer.from(only).toString("base64") });
    return res.end(only);
  }

  const server = http.createServer((req, res) => {
    handle(req, res).catch(() => (res.headersSent ? res.destroy() : no(res, 500, "gateway_error", "the answer could not be passed on")));
  });
  return { server, ledger };
}

function main([command, ...rest]) {
  const env = process.env;
  const dir = env.X402_GATEWAY_DIR || join(homedir(), ".x402-gateway");
  if (command === "approve-wallet") {
    const [host, net_, wallet] = rest;
    if (!host || !net_ || !wallet) throw new Error("apix402data-proxy approve-wallet <host> <network> <wallet>");
    new Ledger(dir).approve(host.toLowerCase(), network(net_), wallet);
    console.log(`${wallet} may be paid for ${host} on ${network(net_)}. Restart the proxy if it is running.`);
    return;
  }
  if (command) throw new Error("apix402data-proxy [approve-wallet <host> <network> <wallet>]");
  const tier = (env.X402_SPENDING_TIER || "pilot").toLowerCase();
  if (!Object.hasOwn(TIERS, tier)) throw new Error(`X402_SPENDING_TIER must be one of ${Object.keys(TIERS).join(", ")}`);
  const port = Number(env.X402_GATEWAY_PORT || 8403);
  const { server } = createGateway({ dir, perCallUsd: TIERS[tier], dailyUsd: Number(env.X402_DAILY_USD || 5), token: env.X402_SESSION_TOKEN || "" });
  server.on("error", (err) => {
    console.error(err.code === "EADDRINUSE" ? `port ${port} is in use: is the proxy running already?` : err.message);
    process.exitCode = 1;
  });
  server.listen(port, "127.0.0.1", () => console.log(`X402_GATEWAY=http://127.0.0.1:${port}  (at most $${TIERS[tier]} a call, $${env.X402_DAILY_USD || 5} a day)`));
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
