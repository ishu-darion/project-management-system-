"use client";

import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">
      <div className="glass shadow-soft w-full max-w-md rounded-3xl p-10">
        <h1 className="text-3xl font-bold">Reset your password</h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your email and we\u2019ll send you a reset link.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm">Email</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="rounded-2xl pl-4"
            />
          </div>

          <button className="btn-primary w-full" type="submit">
            Send reset link
          </button>

          <div className="flex justify-between text-sm">
            <Link href="/login" className="text-indigo-600 hover:underline">
              Back to login
            </Link>
            <Link
              href="/register"
              className="text-indigo-600 hover:underline"
            >
              Create account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

