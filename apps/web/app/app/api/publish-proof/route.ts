import { NextRequest, NextResponse } from "next/server";
import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  TransactionInstruction,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";

const PROGRAM_ID = new PublicKey(
  process.env.NEXT_PUBLIC_SOLVERDEV_PROGRAM_ID ||
    "j68kzwBUhqegXgvPsqQmU5yWdVduVU1H89xdhtEFfr6"
);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const ruleId = String(body.ruleId || "SV-OWNER-001").slice(0, 32);
    const passed = body.passed !== false;

    const keypairPath = path.join(os.homedir(), ".config", "solana", "id.json");
    const secretKey = Uint8Array.from(
      JSON.parse(fs.readFileSync(keypairPath, "utf-8"))
    );
    const payer = Keypair.fromSecretKey(secretKey);

    const reportHash = crypto
      .createHash("sha256")
      .update(JSON.stringify({ ruleId, passed, ts: Date.now() }))
      .digest();

    const [pdaAddress] = PublicKey.findProgramAddressSync(
      [Buffer.from("proof"), payer.publicKey.toBuffer(), reportHash],
      PROGRAM_ID
    );

    const discriminator = crypto
      .createHash("sha256")
      .update("global:record_proof")
      .digest()
      .subarray(0, 8);

    const ruleIdBytes = Buffer.from(ruleId, "utf-8");
    const dataBuffer = Buffer.alloc(8 + 32 + 4 + ruleIdBytes.length + 1);
    let offset = 0;
    discriminator.copy(dataBuffer, offset);
    offset += 8;
    reportHash.copy(dataBuffer, offset);
    offset += 32;
    dataBuffer.writeUInt32LE(ruleIdBytes.length, offset);
    offset += 4;
    ruleIdBytes.copy(dataBuffer, offset);
    offset += ruleIdBytes.length;
    dataBuffer.writeUInt8(passed ? 1 : 0, offset);

    const ix = new TransactionInstruction({
      keys: [
        { pubkey: pdaAddress, isSigner: false, isWritable: true },
        { pubkey: payer.publicKey, isSigner: true, isWritable: true },
        { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
      ],
      programId: PROGRAM_ID,
      data: dataBuffer,
    });

    // FIXED: Changed from https://solana.com to the Devnet RPC
    const connection = new Connection("https://api.devnet.solana.com", "confirmed");
    const tx = new Transaction().add(ix);
    const txSignature = await sendAndConfirmTransaction(connection, tx, [payer], {
      commitment: "confirmed",
    });

    return NextResponse.json({
      success: true,
      txSignature,
      receiptPda: pdaAddress.toBase58(),
      authority: payer.publicKey.toBase58(),
      // FIXED: Corrected the explorer URL format
      explorerUrl: `https://explorer.solana.com/tx/${txSignature}?cluster=devnet`,
    });
  } catch (err: unknown) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Devnet publish failed",
      },
      { status: 500 }
    );
  }
}