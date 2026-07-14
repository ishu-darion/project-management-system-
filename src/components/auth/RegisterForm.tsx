"use client";

import Link from "next/link";
import { useActionState } from "react";
import { register, type AuthState } from "@/actions/auth/register";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState<AuthState, FormData>(register, {
    success: true,
    message: "",
  });
  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">FlowPilot</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Create your workspace</h2>
        <p className="mt-2 text-sm text-slate-400">Set up your team and start shipping faster.</p>
      </div>

      <form action={formAction} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Full name</label>
          <input name="name" type="text" placeholder="Jane Doe" autoComplete="name" className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400" />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Email</label>
          <input name="email" type="email" placeholder="name@company.com" autoComplete="email" className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400" />
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <input name="password" type="password" placeholder="••••••••" autoComplete="new-password" className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400" />
        </div>

        {!state.success && state.message ? (
          <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{state.message}</p>
        ) : null}

        <button className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={isPending}>
          {isPending ? "Creating account..." : "Create account"}
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <Link href="/login" className="text-cyan-300 transition hover:text-cyan-200">Back to login</Link>
          <Link href="/" className="text-slate-300 transition hover:text-white">Home</Link>
        </div>
      </form>
    </div>
  );
}
