"use client";

import { ArrowUpRight, ArrowDownRight, Minus, TrendingUp, TrendingDown, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface OverviewCardProps {
  title: string;
  value: string;
  change: string;
  type?: "positive" | "negative" | "neutral";
  description?: string;
  icon?: LucideIcon;
}

export default function OverviewCard({
  title,
  value,
  change,
  type = "positive",
  description,
  icon: Icon,
}: OverviewCardProps) {
  const isPositive = type === "positive";
  const isNegative = type === "negative";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="glass-card p-6 flex flex-col justify-between h-full group"
    >
      <div className="flex-between mb-4">
        <span className="text-xs font-semibold text-slate-500 tracking-wider uppercase">
          {title}
        </span>
        {Icon ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.03] text-indigo-400 border border-white/[0.04] group-hover:scale-110 transition-transform">
            <Icon size={15} />
          </div>
        ) : (
          <button
            type="button"
            aria-label="Open details"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 hover:text-slate-300 hover:bg-white/[0.04] transition-colors"
          >
            <ArrowUpRight size={16} />
          </button>
        )}
      </div>

      <div>
        <h3 className="text-3xl font-extrabold text-white tracking-tight">
          {value}
        </h3>

        <div className="flex items-center gap-2 mt-3">
          <div
            className={`badge ${
              isPositive
                ? "badge-success"
                : isNegative
                ? "badge-danger"
                : "badge-neutral"
            }`}
          >
            {isPositive ? (
              <TrendingUp size={12} />
            ) : isNegative ? (
              <TrendingDown size={12} />
            ) : (
              <Minus size={12} />
            )}
            <span>{change}</span>
          </div>

          {description && (
            <span className="text-xs text-slate-600 truncate">
              {description}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
