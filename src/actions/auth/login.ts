"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type AuthState = {
  success: boolean;
  message: string;
};

export async function login(_prevState: AuthState | null, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  if (!email || !password) {
    return { success: false, message: "Please enter your email and password." };
  }

  if (!email.includes("@") || !email.includes(".")) {
    return { success: false, message: "Please enter a valid email address." };
  }

  if (password.length < 6) {
    return { success: false, message: "Password must be at least 6 characters long." };
  }

  const cookieStore = await cookies();
  cookieStore.set(
    "flowpilot_session",
    JSON.stringify({ email, authenticated: true, name: email.split("@")[0] }),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    }
  );

  redirect("/dashboard");
}
