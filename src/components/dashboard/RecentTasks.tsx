"use client";

import { CheckSquare, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Task {
  id: string;
  name: string;
  priority: string;
  done: boolean;
}

interface RecentTasksProps {
  tasks: Task[];
}

export default function RecentTasks({ tasks }: RecentTasksProps) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[300px]">
      <div className="flex-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <CheckSquare size={16} className="text-indigo-400" />
            Recent Tasks
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            Current tasks assigned to your profile.
          </p>
        </div>
        <Link
          href="/tasks"
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 transition-colors"
        >
          View all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="space-y-3.5 mt-4 flex-1">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className={`h-4 w-4 rounded-md border flex items-center justify-center shrink-0 ${
                task.done
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "border-white/10"
              }`}>
                {task.done && (
                  <svg className="h-2.5 w-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className={`text-xs font-medium truncate ${task.done ? "text-slate-600 line-through" : "text-slate-300"}`}>
                {task.name}
              </span>
            </div>

            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
              task.priority === "High"
                ? "bg-red-500/10 text-red-400"
                : task.priority === "Medium"
                ? "bg-orange-500/10 text-orange-400"
                : "bg-indigo-500/10 text-indigo-400"
            }`}>
              {task.priority}
            </span>
          </div>
        ))}

        {tasks.length === 0 && (
          <div className="py-12 text-center text-slate-600 text-xs font-semibold">
            No tasks found
          </div>
        )}
      </div>
    </div>
  );
}