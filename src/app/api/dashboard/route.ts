import { NextResponse } from "next/server";

// Temporary route to satisfy Next.js module requirements.
export async function GET() {
  return NextResponse.json({ ok: true, service: "dashboard" });
}

