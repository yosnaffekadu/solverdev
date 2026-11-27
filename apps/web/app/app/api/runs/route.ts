import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const rootDir = path.resolve(process.cwd(), "../../..");
    const runsDir = path.join(rootDir, ".solverdev/runs");
    const vulnerable = JSON.parse(
      await fs.readFile(path.join(runsDir, "vulnerable-proof.json"), "utf-8")
    );
    const patched = JSON.parse(
      await fs.readFile(path.join(runsDir, "patched-proof.json"), "utf-8")
    );
    return NextResponse.json({
      success: true,
      data: { vulnerable, patched },
    });
  } catch {
    // ✅ Warning fixed: Removed the unused 'error' variable
    return NextResponse.json({ success: true, data: null });
  }
}