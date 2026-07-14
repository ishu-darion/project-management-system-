"use client";

import Link from "next/link";

export default function RegisterLandingPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">
      <div className="glass shadow-soft w-full max-w-md rounded-3xl p-10">
        <h1 className="text-3xl font-bold">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500">
          Register to manage projects, tasks, and teams.
        </p>

        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-sm">Full name</label>
            <input type="text" placeholder="Jane Doe" className="rounded-2xl pl-4" />
          </div>

          <div>
            <label className="mb-2 block text-sm">Email</label>
            <input
              type="email"
              placeholder="name@company.com"
              className="rounded-2xl pl-4"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="rounded-2xl pl-4"
            />
          </div>

          <button className="btn-primary w-full" type="submit">
            Create account
          </button>

          <div className="flex justify-between text-sm">
            <Link href="/login" className="text-indigo-600 hover:underline">
              Back to login
            </Link>
            <Link href="/" className="text-indigo-600 hover:underline">
              Home
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

