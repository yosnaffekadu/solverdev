# SolVerDev: Local-first Anchor Verification & On-Chain Proof Registry
Detect. Reproduce. Remediate. Verify.

## The Problem
Solana developers lose millions to simple Anchor account validation bugs. Existing linters just warn you—they do not prove the exploit, and standalone AI audit tools often hallucinate false positives or unsafe fixes.

## The Solution
SolVerDev is a full-stack security platform that:
1. Detects UncheckedAccount and missing constraint vulnerabilities using a deterministic Rust AST parser (SV rules).
2. Reproduces the exploit locally in-memory using deterministic LiteSVM A/B testing (vulnerable vs. patched).
3. Remediates with an Embedded AI Security Assistant that explains confirmed exploit paths and drafts copy-pasteable Anchor constraint patches.
4. Stores and Proves the fix by saving detailed audit evidence in Neon PostgreSQL and anchoring a compact ProofReceipt PDA (target_program + binary_sha256 + passed) on Solana Devnet.

## Embedded AI Security Assistant
- Proof-Gated Analysis: Runs on confirmed AST and LiteSVM findings rather than unverified guesses.
- Plain-English Exploit Walkthroughs: Translates low-level account validation flaws into clear attacker impact explanations.
- Idiomatic Anchor Patch Generation: Produces ready-to-apply Rust constraint fixes (Account, Signer, has_one, seeds) that can be re-verified in LiteSVM before deployment.

## Architecture
- Rust Engine (crates/): Static AST Analyzer (ast-analyzer) and LiteSVM A/B Proof Runner (proof-runner).
- Node CLI (apps/cli/): Orchestrates local scans, exploit runs, and JSON report generation.
- Next.js Platform (apps/web/app/): Security dashboard, AI Security Assistant (/api/explain-fix), and Neon PostgreSQL + Prisma audit history.
- Solana On-Chain Registry (apps/web/anchor/): Devnet Anchor program (2aNWbiaZ16zvD5XM4ok1VUNhGUDMKYn4hzioGUrsTGqG) storing immutable ProofReceipt PDAs.

## Quick Start
```bash
# 1. Run the Rust A/B Engine
npm run verify

# 2. Start the Dashboard & AI Security Assistant
cd apps/web/app
npm install
npm run dev
```

## Hackathon Originality Disclosure
- Pre-Existing Foundation: Core Rust AST scanner (crates/ast-analyzer), LiteSVM proof runner (crates/proof-runner), and CLI orchestrator (apps/cli).
- Built for Hackathon: Full-stack Next.js dashboard, Embedded AI Security Assistant, Neon PostgreSQL persistence, and Solana Devnet ProofReceipt PDA registry (apps/web/).
# solverdev
