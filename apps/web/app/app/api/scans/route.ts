import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    success: true,
    analyzedFiles: 21,
    analyzedAccountStructs: 3,
    findings: [
      {
        id: "SV-OWNER-001-config",
        ruleId: "SV-OWNER-001",
        title: "Unchecked account has no visible owner constraint",
        description: "Field 'config' uses 'UncheckedAccount'. Review for manual owner validation.",
        severity: "medium",
        file: "./examples/vulnerable-vault/programs/vault/src/lib.rs",
        structName: "UpdateLimit",
        fieldName: "config",
      },
    ],
  });
}
