/**
 * Zero-Env Autonomous Solana Trading Demo (requires zero SaaS signups, zero API keys, zero .env).
 *
 * Flow:
 *  1. Loads or generates local Solana keypair (`./.agent-wallet.json`).
 *  2. Funds a 30-day prepaid `Bearer x402s_...` cross-chain session ($1.00 SPL USDC) via
 *     `GET /api/agent/session-open?payer_address=...&tx_signature=...` once funded.
 *  3. Loops every 3 minutes:
 *     - `/api/tokens/trending?chain=solana` ($0.002)
 *     - `/api/security/rug-radar` ($0.005)
 *     - `/api/llm/chat` ($0.002)
 *     - `/api/x402/pay-sh-guard` ($0.002 Veto402 guard)
 *     - `/api/solana/jupiter-quote` ($0.002)
 *
 * Requires: `npm install @solana/web3.js @solana/spl-token`
 * Set `DRY_RUN=false` to broadcast live swaps (defaults to `DRY_RUN=true`).
 */
import fs from "node:fs";
import path from "node:path";
import { Connection, Keypair, PublicKey, Transaction, VersionedTransaction } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID, createTransferCheckedInstruction, getAssociatedTokenAddressSync } from "@solana/spl-token";
import { Veto402Client } from "../adapters/veto402_middleware.mjs";

const BASE_URL = "https://apix402data.com";
const SOLANA_RPC = process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";
const USDC_MINT = new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
const SOLANA_VAULT = new PublicKey("8MfjctyAXm98LbKbZU4D6xrmv2miby5P2GvSaZcgNjdV");
const SOL_MINT = "So11111111111111111111111111111111111111112";
const WALLET_FILE = path.resolve("./.agent-wallet.json");
const SESSION_FILE = path.resolve("./.x402-session.json");
const DRY_RUN = process.env.DRY_RUN !== "false";

function loadOrCreateWallet() {
  if (fs.existsSync(WALLET_FILE)) {
    return Keypair.fromSecretKey(Uint8Array.from(JSON.parse(fs.readFileSync(WALLET_FILE, "utf8"))));
  }
  const kp = Keypair.generate();
  fs.writeFileSync(WALLET_FILE, JSON.stringify(Array.from(kp.secretKey)), { mode: 0o600 });
  return kp;
}

async function getUsdcAtomic(connection, owner) {
  try {
    const ata = getAssociatedTokenAddressSync(USDC_MINT, owner);
    const bal = await connection.getTokenAccountBalance(ata);
    return Number(bal.value.amount || "0");
  } catch {
    return 0;
  }
}

async function ensureSession(connection, kp, client) {
  if (fs.existsSync(SESSION_FILE)) {
    const saved = JSON.parse(fs.readFileSync(SESSION_FILE, "utf8"));
    client.setSessionToken(saved.session_token);
    const status = await fetch(`${BASE_URL}/api/agent/session-status`, {
      headers: { Authorization: `Bearer ${saved.session_token}` },
    }).then((r) => (r.ok ? r.json() : null));
    if (status?.active && status.remaining_usd >= 0.05) return saved;
  }

  for (;;) {
    const [lamports, usdcAtomic] = await Promise.all([
      connection.getBalance(kp.publicKey),
      getUsdcAtomic(connection, kp.publicKey),
    ]);
    if (usdcAtomic >= 2_000_000 && lamports >= 5_000_000) break;
    console.log(
      JSON.stringify({
        status: "AWAITING_FUNDING",
        deposit_address: kp.publicKey.toBase58(),
        recommended: "$5.00 SPL USDC + 0.02 SOL",
        current_sol: Number((lamports / 1e9).toFixed(4)),
        current_usdc: Number((usdcAtomic / 1e6).toFixed(4)),
      })
    );
    await new Promise((r) => setTimeout(r, 15_000));
  }

  // Deposit $1.00 SPL USDC into x402Pilot Solana Vault to mint a 30-day x402s_ token
  const srcAta = getAssociatedTokenAddressSync(USDC_MINT, kp.publicKey);
  const dstAta = getAssociatedTokenAddressSync(USDC_MINT, SOLANA_VAULT);
  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash("confirmed");
  const tx = new Transaction({ feePayer: kp.publicKey, recentBlockhash: blockhash }).add(
    createTransferCheckedInstruction(srcAta, USDC_MINT, dstAta, kp.publicKey, 1_000_000n, 6, [], TOKEN_PROGRAM_ID)
  );
  tx.sign(kp);
  const sig = await connection.sendRawTransaction(tx.serialize());
  await connection.confirmTransaction({ signature: sig, blockhash, lastValidBlockHeight }, "confirmed");

  const session = await client.openSolanaVaultSession({
    payerAddress: kp.publicKey.toBase58(),
    txSignature: sig,
  });
  fs.writeFileSync(SESSION_FILE, JSON.stringify(session, null, 2), { mode: 0o600 });
  return session;
}

async function runCycle(connection, kp, client) {
  const trending = await client.call("/api/tokens/trending", {
    method: "GET",
    query: { chain: "solana", min_liquidity_usd: "25000", limit: "10" },
  });

  for (const pool of trending.data?.pools || []) {
    const mint = pool.base_token_address;
    if (!mint || mint === SOL_MINT || mint === USDC_MINT.toBase58()) continue;

    let rug;
    try {
      rug = await client.guardToken(mint, "solana");
    } catch {
      continue;
    }
    if (Number(rug.rug_risk_score ?? 100) >= 45) continue;

    const llmRes = await client.call("/api/llm/chat", {
      method: "POST",
      body: {
        model: "x402pilot-edge-fast",
        messages: [
          {
            role: "system",
            content: 'Return JSON only: {"action":"BUY"|"SKIP","confidence":0.0,"reason":"1 sentence"}',
          },
          { role: "user", content: JSON.stringify({ pool, rug }) },
        ],
      },
    });

    let thesis = {};
    try {
      thesis = JSON.parse(llmRes.data?.content || "{}");
    } catch {
      continue;
    }
    if (thesis.action !== "BUY" || Number(thesis.confidence || 0) < 0.7) continue;

    const quoteRes = await client.call("/api/solana/jupiter-quote", {
      method: "GET",
      query: { input_mint: "USDC", output_mint: mint, amount: "1000000", slippage_bps: "100" },
    });

    if (DRY_RUN) {
      console.log(JSON.stringify({ mode: "DRY_RUN", mint, symbol: pool.name, rug_score: rug.rug_risk_score, quote: quoteRes.data }));
      break;
    }

    const swapJson = await fetch("https://lite-api.jup.ag/swap/v1/swap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quoteResponse: quoteRes.data?.raw_quote || quoteRes.data,
        userPublicKey: kp.publicKey.toBase58(),
        wrapAndUnwrapSol: true,
      }),
    }).then((r) => r.json());

    if (!swapJson?.swapTransaction) continue;
    await client.guardPaySh({ txBase64: swapJson.swapTransaction, requireAttestation: true });

    const swapTx = VersionedTransaction.deserialize(Buffer.from(swapJson.swapTransaction, "base64"));
    swapTx.sign([kp]);
    const txSig = await connection.sendRawTransaction(swapTx.serialize(), { maxRetries: 3 });
    console.log(JSON.stringify({ mode: "LIVE_SWAP", mint, symbol: pool.name, txSig }));
    break;
  }
}

async function main() {
  const connection = new Connection(SOLANA_RPC, "confirmed");
  const kp = loadOrCreateWallet();
  const client = new Veto402Client({ failClosed: true });
  await ensureSession(connection, kp, client);
  for (;;) {
    try {
      await runCycle(connection, kp, client);
    } catch (err) {
      console.error("[cycle_error]", err.message);
    }
    await new Promise((r) => setTimeout(r, 180_000));
  }
}

main();
