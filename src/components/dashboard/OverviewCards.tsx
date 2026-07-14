"use client";

import { ArrowUpRight, TrendingDown, TrendingUp } from "lucide-react";

interface OverviewCardProps {
  title: string;
  value: string;
  change: string;
  type?: "positive" | "negative";
  description?: string;
}

export default function OverviewCard({
  title,
  value,
  change,
  type = "positive",
  description,
}: OverviewCardProps) {
  const isPositive = type === "positive";

  return (
    <div className="overview-card glass shadow-soft">
      <div className="overview-header">
        <p className="overview-title">{title}</p>

        <button
          type="button"
          aria-label="Open details"
          className="overview-action"
        >
          <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="overview-value">
        <h2 className="overview-metric">{value}</h2>

        <div className={isPositive ? "growth positive" : "growth negative"}>
          {isPositive ? (
            <TrendingUp size={16} />
          ) : (
            <TrendingDown size={16} />
          )}
          <span>{change}</span>
        </div>
      </div>

      {description ? (
        <p className="overview-description">{description}</p>
      ) : null}
    </div>
  );
}

