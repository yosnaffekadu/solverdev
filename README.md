# SolVerDev — Closed-Loop Solana Security Verification & On-Chain Proof Registry

**Live Web App:** https://solverdev.vercel.app | **Devnet Program ID:** `j68kzwBUhqegXgvPsqQmU5yWdVduVU1H89xdhtEFfr6`


**SolVerDev** is an end-to-end security verification platform for Solana Anchor programs that combines static AST vulnerability detection, deterministic LiteSVM A/B exploit reproduction, an AI Security Assistant, and verifiable on-chain `ProofReceipt` PDAs on Solana Devnet.

## Live Devnet Deployment
- **Program Name:** `solverdev_registry`
- **Network:** Solana Devnet
- **Program ID:** `j68kzwBUhqegXgvPsqQmU5yWdVduVU1H89xdhtEFfr6`

## Architecture
1. **Static AST Analyzer (`crates/ast-analyzer`):** Scans Rust/Anchor source files for critical Solana vulnerabilities (`SV-OWNER-001` missing owner/discriminator checks, `SV-SIGNER-002` missing signer verification, `SV-CPI-003` arbitrary CPI targets).
2. **LiteSVM Deterministic Proof Runner (`crates/proof-runner`):** Executes automated A/B exploit simulations comparing the vulnerable SBF binary (`Exploit Succeeded: YES`) against the patched binary (`Exploit Succeeded: NO`).
3. **AI Security Assistant & Web Platform (`apps/web/app`):** Next.js + Neon PostgreSQL dashboard with plain-English exploit walkthroughs, Anchor Rust patch generation, and Phantom wallet integration.
4. **On-Chain Proof Registry (`apps/web/anchor/programs/solverdev_registry`):** Anchor smart contract storing immutable `ProofReceipt` PDAs tying the verified report hash to the auditor wallet on Solana Devnet.

## Quick Start
1. Run Rust static analyzer & LiteSVM A/B proof runner:
   `cargo run -p solverdev-ast-analyzer && cargo run -p solverdev-proof-runner`
2. Start Next.js web application:
   `cd apps/web/app && npm install && npm run dev`
