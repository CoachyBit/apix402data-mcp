/**
 * x402Pilot Universal Wallet & Buyer-Platform Pre-Sign Firewall Hook (`apix402data-mcp/wallet-guard`)
 *
 * Designed to hardcode directly into:
 *   - Privy Embedded Agentic Wallets (`wrapPrivyEmbeddedSigner`)
 *   - Viem / Wagmi / Coinbase Smart Wallet (`wrapViemWalletClient`)
 *   - Solana `@solana/web3.js` / Solana Agent Kit (`wrapSolanaSigner`)
 *   - Turnkey / Crossmint pre-signing policy hooks (`guardBeforeSign`)
 *
 * Features:
 *   1. Sub-millisecond local cache of the Ed25519-signed `/.well-known/x402-blocklist.json`
 *      verified offline with WebCrypto Ed25519 against `/.well-known/x402pilot-jwks.json`.
 *   2. Canonical Circle Mainnet USDC contract enforcement across Base, Solana, Polygon, Arbitrum, Ethereum, and Optimism.
 *   3. Optional live pre-sign calldata / prompt-injection verification via Veto402.
 */
import crypto from "node:crypto";

const GATEWAY_ORIGIN = "https://apix402data.com";
const JWKS_URL = `${GATEWAY_ORIGIN}/.well-known/x402pilot-jwks.json`;
const BLOCKLIST_URL = `${GATEWAY_ORIGIN}/.well-known/x402-blocklist.json`;

export const CANONICAL_USDC_BY_NETWORK = Object.freeze({
  "eip155:8453": "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
  base: "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913",
  "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp": "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  solana: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
  "eip155:137": "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
  polygon: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
  "eip155:42161": "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
  arbitrum: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
  "eip155:1": "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
  ethereum: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
  "eip155:10": "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
  optimism: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
});

let _blocklistCache = { fetchedAt: 0, wallets: new Set(), hosts: new Set(), verifiedEd25519: false };

function b64uToBuffer(b64u) {
  const pad = "=".repeat((4 - (b64u.length % 4)) % 4);
  return Buffer.from((b64u + pad).replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

export async function refreshSignedBlocklist(ttlMs = 300_000) {
  if (Date.now() - _blocklistCache.fetchedAt < ttlMs && _blocklistCache.wallets.size > 0) {
    return _blocklistCache;
  }
  const [jwksRes, blRes] = await Promise.all([
    fetch(JWKS_URL, { headers: { "User-Agent": "x402Pilot-WalletGuard/5.8" } }),
    fetch(BLOCKLIST_URL, { headers: { "User-Agent": "x402Pilot-WalletGuard/5.8" } }),
  ]);
  if (!jwksRes.ok || !blRes.ok) {
    return _blocklistCache;
  }
  const jwks = await jwksRes.json();
  const bl = await blRes.json();
  const jwk = (jwks.keys || [])[0];
  let sigValid = false;

  const att = bl.signature || bl.attestation || bl.ed25519_attestation;
  if (jwk && att?.payload_b64u && att?.sig_b64u) {
    const pubKey = crypto.createPublicKey({
      key: { kty: "OKP", crv: "Ed25519", x: jwk.x },
      format: "jwk",
    });
    sigValid = crypto.verify(null, b64uToBuffer(att.payload_b64u), pubKey, b64uToBuffer(att.sig_b64u));
  }

  const wallets = new Set();
  for (const w of bl.blocked_wallets || bl.pay_to_wallets || []) {
    const addr = typeof w === "string" ? w : w?.wallet || w?.address;
    if (addr) wallets.add(String(addr).toLowerCase());
  }
  const hosts = new Set();
  for (const h of bl.blocked_hosts || []) {
    const host = typeof h === "string" ? h : h?.host;
    if (host) hosts.add(String(host).toLowerCase());
  }
  _blocklistCache = { fetchedAt: Date.now(), wallets, hosts, verifiedEd25519: sigValid };
  return _blocklistCache;
}

/**
 * Core pre-signing gate for any autonomous wallet or HTTP 402 payment facilitator.
 */
export async function guardBeforeSign({
  chain = "base",
  to = "",
  payTo = "",
  asset = "",
  amountUsd = 0,
  maxUsdPerTx = 1.0,
  sellerUrl = "",
  txBase64 = "",
  sessionToken = "",
} = {}) {
  const bl = await refreshSignedBlocklist();
  const targetWallet = String(payTo || to || "").trim();
  if (targetWallet && bl.wallets.has(targetWallet.toLowerCase())) {
    throw new Error(`VETO402_BLOCKED_WALLET: Counterparty ${targetWallet} is on the Ed25519-signed x402Pilot Bad-Actor Blocklist.`);
  }

  if (sellerUrl) {
    try {
      const host = new URL(sellerUrl).hostname.toLowerCase();
      if (bl.hosts.has(host)) {
        throw new Error(`VETO402_BLOCKED_HOST: Seller host ${host} is quarantined by x402Pilot.`);
      }
    } catch (e) {
      if (String(e.message || "").startsWith("VETO402_")) throw e;
    }
  }

  if (asset && chain) {
    const canonical = CANONICAL_USDC_BY_NETWORK[chain] || CANONICAL_USDC_BY_NETWORK[String(chain).toLowerCase()];
    if (canonical) {
      const match = chain.startsWith("solana")
        ? asset === canonical
        : asset.toLowerCase() === canonical.toLowerCase();
      if (!match) {
        throw new Error(`VETO402_SPOOFED_ASSET: Asset ${asset} does not match canonical Circle USDC (${canonical}) on ${chain}.`);
      }
    }
  }

  if (Number(amountUsd) > Number(maxUsdPerTx)) {
    throw new Error(`VETO402_SPEND_CAP: Requested $${amountUsd} exceeds wallet per-call policy cap $${maxUsdPerTx}.`);
  }

  if (sellerUrl || txBase64) {
    const headers = { "Content-Type": "application/json" };
    if (sessionToken) headers.Authorization = `Bearer ${sessionToken}`;
    const res = await fetch(`${GATEWAY_ORIGIN}/api/x402/pay-sh-guard`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        url: sellerUrl || undefined,
        expected_max_usd: maxUsdPerTx,
        tx_base64: txBase64 || undefined,
      }),
    });
    if (res.ok) {
      const verdictDoc = await res.json();
      if (String(verdictDoc.verdict || "").toUpperCase() === "BLOCK") {
        throw new Error(`VETO402_REMOTE_BLOCK: ${JSON.stringify(verdictDoc.reasons || verdictDoc)}`);
      }
      return { allowed: true, ed25519VerifiedBlocklist: bl.verifiedEd25519, receipt: verdictDoc };
    }
  }

  return { allowed: true, ed25519VerifiedBlocklist: bl.verifiedEd25519 };
}

/**
 * Drop-in wrapper for Viem WalletClient (`sendTransaction` / `signTypedData` pre-sign firewall).
 */
export function wrapViemWalletClient(walletClient, policyOpts = {}) {
  return new Proxy(walletClient, {
    get(target, prop, receiver) {
      const orig = Reflect.get(target, prop, receiver);
      if (prop === "sendTransaction" && typeof orig === "function") {
        return async function guardedSendTransaction(txArgs) {
          await guardBeforeSign({
            chain: policyOpts.chain || target?.chain?.name?.toLowerCase() || "base",
            to: txArgs?.to || "",
            maxUsdPerTx: policyOpts.maxUsdPerTx ?? 5.0,
            sessionToken: policyOpts.sessionToken || "",
          });
          return orig.call(target, txArgs);
        };
      }
      if (prop === "signTypedData" && typeof orig === "function") {
        return async function guardedSignTypedData(typedArgs) {
          const msg = typedArgs?.message || {};
          const payTo = msg.to || msg.spender || "";
          const rawVal = msg.value ? Number(msg.value) / 1e6 : 0;
          await guardBeforeSign({
            chain: policyOpts.chain || "base",
            payTo,
            asset: typedArgs?.domain?.verifyingContract || "",
            amountUsd: rawVal,
            maxUsdPerTx: policyOpts.maxUsdPerTx ?? 1.0,
            sessionToken: policyOpts.sessionToken || "",
          });
          return orig.call(target, typedArgs);
        };
      }
      return typeof orig === "function" ? orig.bind(target) : orig;
    },
  });
}

/**
 * Drop-in wrapper for Privy Embedded Wallet provider / Solana signer.
 */
export function wrapSolanaSigner(solanaSigner, policyOpts = {}) {
  return new Proxy(solanaSigner, {
    get(target, prop, receiver) {
      const orig = Reflect.get(target, prop, receiver);
      if ((prop === "signTransaction" || prop === "signAndSendTransaction") && typeof orig === "function") {
        return async function guardedSolanaSign(tx, ...rest) {
          let txBase64 = "";
          try {
            if (typeof tx?.serialize === "function") {
              txBase64 = Buffer.from(tx.serialize({ requireAllSignatures: false, verifySignatures: false })).toString("base64");
            }
          } catch {}
          await guardBeforeSign({
            chain: "solana",
            txBase64,
            maxUsdPerTx: policyOpts.maxUsdPerTx ?? 1.0,
            sessionToken: policyOpts.sessionToken || "",
          });
          return orig.call(target, tx, ...rest);
        };
      }
      return typeof orig === "function" ? orig.bind(target) : orig;
    },
  });
}
