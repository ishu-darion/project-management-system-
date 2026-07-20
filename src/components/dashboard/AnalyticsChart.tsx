"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { TrendingUp } from "lucide-react";

const taskData = [
  { name: "Jan", completed: 32, pending: 15 },
  { name: "Feb", completed: 48, pending: 12 },
  { name: "Mar", completed: 64, pending: 18 },
  { name: "Apr", completed: 84, pending: 10 },
  { name: "May", completed: 95, pending: 15 },
  { name: "Jun", completed: 110, pending: 8 },
];

const projectData = [
  { name: "Jan", completed: 2, pending: 4 },
  { name: "Feb", completed: 4, pending: 5 },
  { name: "Mar", completed: 5, pending: 6 },
  { name: "Apr", completed: 8, pending: 7 },
  { name: "May", completed: 10, pending: 5 },
  { name: "Jun", completed: 12, pending: 4 },
];

export default function AnalyticsChart() {
  const [activeTab, setActiveTab] = useState<"tasks" | "projects">("tasks");
  const data = activeTab === "tasks" ? taskData : projectData;
  const dataKey = activeTab === "tasks" ? "completed" : "completed";

  return (
    <div className="glass-card p-6 flex flex-col h-[400px]">
      <div className="flex-between mb-6">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <TrendingUp size={16} className="text-indigo-400" />
            Performance Insights
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Track completion rate trends across the workspace.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex rounded-lg bg-white/[0.03] border border-white/[0.06] p-0.5">
          <button
            onClick={() => setActiveTab("tasks")}
            className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
              activeTab === "tasks"
                ? "bg-indigo-600 text-white shadow"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            Tasks
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
              activeTab === "projects"
                ? "bg-indigo-600 text-white shadow"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            Projects
          </button>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
            <XAxis
              dataKey="name"
              stroke="#4a5060"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#4a5060"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(15, 17, 24, 0.95)",
                borderColor: "rgba(255,255,255,0.08)",
                borderRadius: "12px",
                color: "#fff",
                fontSize: "12px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              }}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke="#6366f1"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}