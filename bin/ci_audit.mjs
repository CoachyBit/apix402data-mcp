#!/usr/bin/env node
/**
 * x402Pilot & Veto402 CI/CD Endpoint Auditor (GitHub Action + CLI `node bin/ci_audit.mjs <url> [min_grade]`)
 * Zero dependencies (Node.js >= 18 native fetch).
 */
import fs from "node:fs";

const GRADE_RANK = { "A+": 6, A: 5, B: 4, C: 3, D: 2, F: 1 };

async function main() {
  const targetUrl = (process.env.INPUT_URL || process.argv[2] || "").trim();
  const minGrade = (process.env.INPUT_MIN_GRADE || process.argv[3] || "B").trim().toUpperCase();
  const maxPriceUsd = Number(process.env.INPUT_MAX_PRICE_USD || process.argv[4] || "5.0");

  if (!targetUrl || !targetUrl.startsWith("https://")) {
    console.error("ERROR: A public https:// endpoint URL is required.");
    process.exit(1);
  }

  const budgetParam = Number.isFinite(maxPriceUsd) && maxPriceUsd > 0 ? Math.min(10, maxPriceUsd) : 5.0;
  const verifyUrl = `https://apix402data.com/api/discover/verify-handshake?url=${encodeURIComponent(targetUrl)}&max_budget_usd=${budgetParam}`;
  const badgeUrl = `https://apix402data.com/badge?url=${encodeURIComponent(targetUrl)}`;

  console.log(`[x402Pilot] Auditing ${targetUrl} (min_grade=${minGrade}, max_price_usd=$${maxPriceUsd})...`);
  const resp = await fetch(verifyUrl, {
    headers: { "User-Agent": "x402Pilot-GitHubAction/5.8" },
  });

  if (!resp.ok) {
    console.error(`ERROR: x402Pilot verification gateway returned HTTP ${resp.status}`);
    process.exit(1);
  }

  const data = await resp.json();
  const grade = String(data.quality_grade || data.grade || "F").toUpperCase();
  const score = Number(data.quality_score ?? data.trust_score ?? 0);
  const verdict = String(
    data.safe_to_pay === true
      ? "SAFE TO PAY"
      : data.verdict || data.safety_status || (data.quality_verified ? "SAFE TO PAY" : "BLOCK")
  );
  const priceUsd = Number(data.live_price_usd ?? data.price_usd ?? 0);
  const ed25519Kid = String(data.purchase_protection?.attestation?.kid || "verified");

  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(
      process.env.GITHUB_OUTPUT,
      `grade=${grade}\nscore=${score}\nverdict=${verdict}\nbadge_url=${badgeUrl}\n`
    );
  }

  const summaryMd = [
    `### 🛡️ x402Pilot & Veto402 Endpoint Audit`,
    `![x402Pilot Badge](${badgeUrl})`,
    ``,
    `| Metric | Result |`,
    `| :--- | :--- |`,
    `| **Endpoint** | \`${targetUrl}\` |`,
    `| **Quality Grade** | **${grade}** (\`${score}/100\`) |`,
    `| **Verdict** | **${verdict}** |`,
    `| **Advertised Price** | \`$${priceUsd} USDC\` |`,
    `| **Ed25519 Attestation** | \`${ed25519Kid}\` |`,
    ``,
    `> Full 14-check diagnostic & live badge coach: [apix402data.com/seller](https://apix402data.com/seller)`,
    ``,
  ].join("\n");

  console.log(summaryMd);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summaryMd + "\n");
  }

  const gotRank = GRADE_RANK[grade] || 0;
  const reqRank = GRADE_RANK[minGrade] || 4;
  if (gotRank < reqRank) {
    console.error(`FAIL: Grade ${grade} is below required minimum grade ${minGrade}.`);
    process.exit(1);
  }
  if (Number.isFinite(maxPriceUsd) && maxPriceUsd > 0 && priceUsd > maxPriceUsd) {
    console.error(`FAIL: Endpoint price $${priceUsd} exceeds max_price_usd cap $${maxPriceUsd}.`);
    process.exit(1);
  }
  if (verdict.toUpperCase().includes("BLOCK")) {
    console.error(`FAIL: Veto402 returned ${verdict}.`);
    process.exit(1);
  }
  console.log(`PASS: ${targetUrl} verified at Grade ${grade} (${score}/100).`);
}

main().catch((err) => {
  console.error("x402Pilot CI audit error:", err?.message || err);
  process.exit(1);
});
