import { NextRequest, NextResponse } from "next/server";

interface RuleKnowledge {
  severity: string;
  exploitWalkthrough: string;
  patchedCode: string;
  patchSummary: string;
}

const DETERMINISTIC_KNOWLEDGE: Record<string, RuleKnowledge> = {
  "SV-OWNER-001": {
    severity: "CRITICAL",
    exploitWalkthrough:
      "Because `vault_state` / `config` is declared as a raw `AccountInfo<'info>` without an Anchor owner or 8-byte discriminator check, an attacker can pass a forged account owned by a malicious program with arbitrary `authority` bytes and drain the vault.",
    patchedCode: `#[derive(Accounts)]
pub struct Withdraw<'info> {
    #[account(mut)]
    pub authority: Signer<'info>,
    #[account(mut, has_one = authority)]
    pub vault_state: Account<'info, VaultState>,
}`,
    patchSummary:
      "Replaced raw `AccountInfo` with typed `Account<'info, VaultState>` and `has_one = authority` to enforce Anchor owner and discriminator verification.",
  },
  "SV-SIGNER-002": {
    severity: "HIGH",
    exploitWalkthrough:
      "The privileged `authority` account is accepted without cryptographic signature verification (`Signer<'info>`), allowing any caller to pass the victim's public key and execute restricted admin instructions.",
    patchedCode: `#[derive(Accounts)]
pub struct UpdateAdmin<'info> {
    #[account(mut, has_one = admin)]
    pub config: Account<'info, ProgramConfig>,
    pub admin: Signer<'info>,
}`,
    patchSummary:
      "Enforced `Signer<'info>` on the authority account so the Solana runtime verifies ed25519 signature presence.",
  },
  "SV-CPI-003": {
    severity: "HIGH",
    exploitWalkthrough:
      "An unvalidated `AccountInfo<'info>` is passed as the target program in `invoke()` / `invoke_signed()`, enabling arbitrary CPI redirection to an attacker-controlled program.",
    patchedCode: `#[derive(Accounts)]
pub struct ProxyTransfer<'info> {
    pub token_program: Program<'info, Token>,
}`,
    patchSummary:
      "Constrained the CPI target with typed `Program<'info, Token>` so Anchor validates the executable program ID.",
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const ruleId = String(body.ruleId || "SV-OWNER-001").toUpperCase();
    const fallback =
      DETERMINISTIC_KNOWLEDGE[ruleId] ?? DETERMINISTIC_KNOWLEDGE["SV-OWNER-001"];

    if (process.env.OPENAI_API_KEY) {
      const res = await fetch("https://openai.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content:
                "You are SolVerDev AI, a Solana security auditor. Return JSON with keys: severity, exploitWalkthrough, patchedCode, patchSummary.",
            },
            {
              role: "user",
              content: `Rule: ${ruleId}\nVulnerable Rust:\n${body.vulnerableCode ?? body.description ?? ""}`,
            },
          ],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const parsed = JSON.parse(data.choices?.at(0)?.message?.content ?? "{}");
        if (parsed.exploitWalkthrough) {
          return NextResponse.json({
            source: "live-llm",
            ruleId,
            ...parsed,
            explanation: parsed.exploitWalkthrough,
            patch: parsed.patchedCode,
          });
        }
      }
    }

    return NextResponse.json({
      source: "deterministic-fallback",
      ruleId,
      ...fallback,
      explanation: fallback.exploitWalkthrough,
      patch: fallback.patchedCode,
    });
  } catch {
    const fallback = DETERMINISTIC_KNOWLEDGE["SV-OWNER-001"];
    return NextResponse.json({
      source: "deterministic-fallback",
      ruleId: "SV-OWNER-001",
      ...fallback,
      explanation: fallback.exploitWalkthrough,
      patch: fallback.patchedCode,
    });
  }
}
