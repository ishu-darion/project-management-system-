"use client";

import { CalendarDays } from "lucide-react";

const tasks = [
  { name: "Finalize Product QA Testing", date: "Tomorrow", priority: "critical" },
  { name: "Submit Weekly Sprint Review", date: "In 2 days", priority: "high" },
  { name: "Deploy v2.4 Hotfix Release", date: "In 3 days", priority: "medium" },
  { name: "Coordinate Client Proposal Draft", date: "In 5 days", priority: "low" },
];

const priorityColors: Record<string, { dot: string; text: string; bg: string }> = {
  critical: { dot: "bg-red-500 shadow-red-500/50", text: "text-red-400", bg: "bg-red-500/10" },
  high: { dot: "bg-orange-500 shadow-orange-500/50", text: "text-orange-400", bg: "bg-orange-500/10" },
  medium: { dot: "bg-indigo-500 shadow-indigo-500/50", text: "text-indigo-400", bg: "bg-indigo-500/10" },
  low: { dot: "bg-slate-500 shadow-slate-500/50", text: "text-slate-400", bg: "bg-slate-500/10" },
};

export default function Deadlines() {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[215px]">
      <div>
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <CalendarDays size={16} className="text-indigo-400" />
          Upcoming Deadlines
        </h3>
        <p className="text-[11px] text-slate-500 mt-1">
          High priority deliverables due shortly.
        </p>
      </div>

      <div className="space-y-3 mt-4 overflow-y-auto pr-1">
        {tasks.map((task) => {
          const colors = priorityColors[task.priority] || priorityColors.medium;
          return (
            <div
              className="flex items-center justify-between gap-3 p-1.5 rounded-lg hover:bg-white/[0.02] transition-colors"
              key={task.name}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={`h-2 w-2 rounded-full shrink-0 shadow-sm ${colors.dot}`} />
                <span className="text-xs text-slate-300 font-medium truncate block">
                  {task.name}
                </span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${colors.text} ${colors.bg} shrink-0`}>
                {task.date}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}