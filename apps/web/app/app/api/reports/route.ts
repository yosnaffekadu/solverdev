import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { PrismaClient } from "@prisma/client";
import { readFile } from "fs/promises";
import path from "path";
import { authOptions } from "@/lib/auth";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// GET: Read real LiteSVM proof JSONs
export async function GET() {
  try {
    const pipelineDir = path.join(process.cwd(), "../../../.solverdev/runs");
    const vuln = JSON.parse(
      await readFile(path.join(pipelineDir, "vulnerable-proof.json"), "utf8")
    );
    const patch = JSON.parse(
      await readFile(path.join(pipelineDir, "patched-proof.json"), "utf8")
    );
    return NextResponse.json({ vulnerable: vuln, patched: patch });
  } catch {
    // ✅ Warning fixed: Removed the unused 'error' variable
    return NextResponse.json({ error: "Proof files not found" }, { status: 404 });
  }
}

// POST: Save a new scan to PostgreSQL
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const userId = (session.user as { id?: string }).id;
    const projectName = body.projectName || "Vulnerable Vault";

    let projectId: string | undefined;
    if (userId) {
      let project = await prisma.project.findFirst({
        where: { userId, name: projectName },
      });

      if (!project) {
        project = await prisma.project.create({
          data: { name: projectName, userId },
        });
      }
      projectId = project.id;
    }

    const newScan = await prisma.scan.create({
      data: {
        projectId,
        status: body.status || "completed",
        txSignature: body.txSignature ?? null,
        reportJson: {
          projectName,
          ruleId: body.ruleId || "SV-OWNER-001",
          exploitSucceeded: Boolean(body.exploitSucceeded),
          logs: body.logs ?? [],
        },
      },
    });

    return NextResponse.json({ success: true, scan: newScan });
  } catch (error) { 
    // ✅ This is perfectly fine because you are USING the error variable here
    console.error("Failed to save scan:", error);
    return NextResponse.json({ error: "Failed to save scan" }, { status: 500 });
  }
}