"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { createDbUserAfterSignup } from "@/actions/auth/db-actions";
import { motion } from "framer-motion";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError("Please fill in all the fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (!supabase) {
      setError("Supabase client is not initialized.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // 1. Sign up user on Supabase Auth
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password: password.trim(),
        options: {
          data: {
            name: name.trim(),
          },
        },
      });

      if (signUpError) {
        throw signUpError;
      }

      if (!data?.user) {
        throw new Error("Failed to register. Please check your details.");
      }

      // 2. Call server-side action to create DB records (User, Workspace, WorkspaceMember)
      const dbRes = await createDbUserAfterSignup({
        authId: data.user.id,
        email: email.trim(),
        name: name.trim(),
      });

      if (!dbRes.success) {
        throw new Error(dbRes.message || "Database sync failed.");
      }

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      console.error("Signup failed:", err);
      setError(err.message || "An error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">FlowPilot</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Create your workspace</h2>
        <p className="mt-2 text-sm text-slate-400">Set up your team and start shipping faster.</p>
      </div>

      <form onSubmit={handleRegister} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Full name</label>
          <input
            name="name"
            type="text"
            required
            placeholder="Jane Doe"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Email</label>
          <input
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <input
            name="password"
            type="password"
            required
            placeholder="••••••••"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />
        </div>

        {error ? (
          <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{error}</p>
        ) : null}

        <button
          className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
          type="submit"
          disabled={loading}
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <Link href="/login" className="text-cyan-300 transition hover:text-cyan-200">Back to login</Link>
          <Link href="/" className="text-slate-300 transition hover:text-white">Home</Link>
        </div>
      </form>
    </div>
  );
}
