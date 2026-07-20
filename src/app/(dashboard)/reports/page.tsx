"use client";

import { useState } from "react";
import { BarChart3, TrendingUp, Calendar, ArrowUpRight, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "Week 1", completed: 12 },
  { name: "Week 2", completed: 19 },
  { name: "Week 3", completed: 15 },
  { name: "Week 4", completed: 24 },
  { name: "Week 5", completed: 22 },
  { name: "Week 6", completed: 30 },
];

export default function ReportsPage() {
  const [activeRange, setActiveRange] = useState("Last 30 Days");

  return (
    <div className="space-y-6">
      {/* Header action bar */}
      <div className="flex-between">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Productivity Reports</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex rounded-lg bg-white/[0.03] border border-white/[0.06] p-0.5">
            {["Last 7 Days", "Last 30 Days", "Quarterly"].map((range) => (
              <button
                key={range}
                onClick={() => setActiveRange(range)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  activeRange === range
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Overview Cards Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "Velocity Rate", value: "94.2%", desc: "+3.5% vs last month", icon: TrendingUp, color: "text-indigo-400" },
          { title: "Total Closed Tasks", value: "84 Completed", desc: "15 tasks remaining", icon: CheckCircle2, color: "text-emerald-400" },
          { title: "Avg. Cycle Time", value: "4.8 Days", desc: "-0.5 days vs last week", icon: Clock, color: "text-cyan-400" }
        ].map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="glass-card p-6 flex flex-col justify-between h-[135px]"
          >
            <div className="flex-between">
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.title}</span>
              <stat.icon size={16} className={stat.color} />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight mt-3">{stat.value}</h3>
              <p className="text-[10px] text-slate-500 mt-1">{stat.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Chart */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 glass-card p-6 h-[380px] flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 size={16} className="text-indigo-400" />
              Sprints Velocity
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Number of tasks completed per sprint week.</p>
          </div>

          <div className="flex-1 w-full min-h-0 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 0, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="#4a5060" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#4a5060" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(15, 17, 24, 0.95)",
                    borderColor: "rgba(255,255,255,0.08)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="completed" fill="#6366f1" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? "#22d3ee" : "#6366f1"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side summary card lists */}
        <div className="glass-card p-6 flex flex-col justify-between h-[380px]">
          <div>
            <h3 className="text-sm font-bold text-white">Project Workloads</h3>
            <p className="text-[11px] text-slate-500 mt-1">Weekly percentage allocation of engineering resources.</p>
          </div>

          <div className="space-y-4 flex-1 mt-6">
            {[
              { name: "Enterprise HRMS Portal", percent: 45, color: "bg-indigo-500" },
              { name: "Customer Portal Redesign", percent: 25, color: "bg-cyan-400" },
              { name: "AI Analytics Dashboard", percent: 20, color: "bg-emerald-500" },
              { name: "Other Tasks & Bug Fixes", percent: 10, color: "bg-slate-600" }
            ].map((proj) => (
              <div key={proj.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-400 truncate block max-w-[160px]">{proj.name}</span>
                  <span className="text-white">{proj.percent}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden">
                  <div className={`h-full ${proj.color} rounded-full`} style={{ width: `${proj.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}