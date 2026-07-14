"use client";

import React from "react";

import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: number;
  change: number;
  icon: LucideIcon;
  color: string;
};

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color,
}: StatCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="glass shadow-soft rounded-2xl p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-slate-600 dark:text-slate-300">
            {title}
          </div>
          <div className="mt-2 text-3xl font-semibold tracking-tight">
            {value}
          </div>
        </div>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${color} text-white`}
          aria-hidden
        >
          <Icon size={18} />
        </div>
      </div>

      <div
        className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs ${
          isPositive
            ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
        }`}
      >
        <span className="font-semibold">{isPositive ? "+" : ""}{change}%</span>
        <span className="opacity-80">vs last month</span>
      </div>
    </div>
  );
}

