"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { login, type AuthState } from "@/actions/auth/login";

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 8.25v9A2.25 2.25 0 005.25 19.5h13.5A2.25 2.25 0 0021 17.25v-9A2.25 2.25 0 0018.75 6H5.25A2.25 2.25 0 003 8.25z" />
      <path d="M3 8.25l9 6 9-6" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="6" y="10.5" width="12" height="8.25" rx="2.25" />
      <path d="M8.25 10.5V7.125A3.375 3.375 0 0111.625 3.75h0.75A3.375 3.375 0 0116.125 7.125V10.5" />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1.5 12s4.5-7.5 10.5-7.5S22.5 12 22.5 12 18 19.5 12 19.5 1.5 12 1.5 12z" />
      <circle cx="12" cy="12" r="3.75" />
    </svg>
  );
}

function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 3l18 18" />
      <path d="M9.88 9.88A3.75 3.75 0 0114.12 14.12" />
      <path d="M14.12 9.88A3.75 3.75 0 009.88 14.12" />
      <path d="M2.88 12C4.9 7.77 8.97 5.25 12 5.25c2.09 0 4.06.85 5.56 2.19" />
      <path d="M21.12 12C19.1 16.23 15.03 18.75 12 18.75c-2.09 0-4.06-.85-5.56-2.19" />
    </svg>
  );
}

export default function LoginForm() {
  const [show, setShow] = useState(false);
  const [state, formAction, isPending] = useActionState<AuthState, FormData>(login, {
    success: true,
    message: "",
  });

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-cyan-300">FlowPilot</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-slate-400">Sign in to continue managing your product delivery.</p>
      </div>

      <form action={formAction} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm text-slate-300">Email</label>
          <div className="relative">
            <MailIcon className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              name="email"
              placeholder="name@company.com"
              type="email"
              autoComplete="email"
              className="w-full rounded-2xl border border-white/10 bg-slate-800/80 py-3 pl-12 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <div className="relative">
            <LockIcon className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              name="password"
              type={show ? "text" : "password"}
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full rounded-2xl border border-white/10 bg-slate-800/80 py-3 pl-12 pr-12 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-4 top-3 text-slate-400 transition hover:text-white"
            >
              {show ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {!state.success && state.message ? (
          <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-300">{state.message}</p>
        ) : null}

        <button
          className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Signing in..." : "Sign in"}
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <Link href="/forgot-password" className="text-cyan-300 transition hover:text-cyan-200">
            Forgot password?
          </Link>
          <Link href="/register" className="text-slate-300 transition hover:text-white">
            Create account
          </Link>
        </div>
      </form>
    </div>
  );
}