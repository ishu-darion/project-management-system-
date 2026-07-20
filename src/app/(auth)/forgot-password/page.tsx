"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, ArrowRight, Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate sending
    setTimeout(() => {
      setIsLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div
            key="form"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
                Password reset
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
                Forgot your password?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                No worries. Enter your email and we&apos;ll send you a reset link.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">
                  Email address
                </label>
                <div className="relative group">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 transition-colors group-focus-within:text-indigo-400"
                  />
                  <input
                    name="email"
                    placeholder="name@company.com"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    className="input-field pl-12 h-12 rounded-xl bg-white/[0.03] border-white/[0.06] focus:border-indigo-500 focus:bg-indigo-500/[0.04] focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send reset link</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              {/* Back to Login */}
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 text-sm text-slate-500 transition hover:text-slate-300 pt-2"
              >
                <ArrowLeft size={14} />
                Back to sign in
              </Link>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            {/* Success Icon */}
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 border border-green-500/20">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 10 }}
              >
                <CheckCircle2 size={32} className="text-green-400" />
              </motion.div>
            </div>

            <h2 className="text-2xl font-bold text-white">
              Check your email
            </h2>
            <p className="mt-3 text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
              We&apos;ve sent a password reset link to{" "}
              <span className="text-slate-300 font-medium">{email}</span>
            </p>

            <div className="mt-8 space-y-3">
              <button
                onClick={() => setSent(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.05]"
              >
                Didn&apos;t receive it? Resend
              </button>
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 text-sm text-slate-500 transition hover:text-slate-300"
              >
                <ArrowLeft size={14} />
                Back to sign in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
