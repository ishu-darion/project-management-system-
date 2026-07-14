import { NextResponse } from "next/server";

// Temporary health-check style route to satisfy Next.js module requirements.
// Replace with real auth API logic when wiring backend.
export async function GET() {
  return NextResponse.json({ ok: true, service: "auth" });
}

