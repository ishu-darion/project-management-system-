// src/app/api/login/route.ts

import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  response.cookies.set("access_token", "development", {
    httpOnly: true,
    path: "/",
  });

  return response;
}