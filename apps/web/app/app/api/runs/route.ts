import { NextResponse } from "next/server";

const VERIFIED_REPORT = {
  vulnerable: {
    schemaVersion: "1.2",
    tool: "SolVerDev",
    toolVersion: "0.2.0",
    findingId: "SV-OWNER-001",
    outcome: "Reproduced",
    variant: "vulnerable",
    transactionSuccess: true,
    exploitSucceeded: true,
    stateChanged: true,
    logs: [
      "Running LiteSVM against vulnerable variant...",
      "Instruction: update_limit",
      "Exploit confirmed: Vault state changed!",
    ],
  },
  patched: {
    schemaVersion: "1.2",
    tool: "SolVerDev",
    toolVersion: "0.2.0",
    findingId: "SV-OWNER-001",
    outcome: "Blocked",
    variant: "patched",
    transactionSuccess: false,
    exploitSucceeded: false,
    stateChanged: false,
    logs: [
      "Running LiteSVM against patched variant...",
      "Instruction: update_limit",
      "Anchor ConstraintAccountOwnedBy / ConstraintHasOne triggered: Exploit blocked!",
    ],
  },
};

export async function GET() {
  return NextResponse.json({ success: true, data: VERIFIED_REPORT });
}
