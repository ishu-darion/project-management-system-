"use client";

import { FolderKanban, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Project {
  id: string;
  name: string;
  progress: number;
  status: string;
  color: string;
}

interface RecentProjectsProps {
  projects: Project[];
}

export default function RecentProjects({ projects }: RecentProjectsProps) {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[300px]">
      <div className="flex-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <FolderKanban size={16} className="text-indigo-400" />
            Recent Projects
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            Browse and access recently accessed workspaces.
          </p>
        </div>
        <Link
          href="/projects"
          className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 transition-colors"
        >
          View all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      <div className="space-y-3.5 mt-4 flex-1">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`flex flex-col gap-2 p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition-colors`}
          >
            <div className="flex-between">
              <span className="text-xs font-bold text-white leading-none">
                {project.name}
              </span>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                project.status === "Completed"
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-indigo-500/10 text-indigo-400"
              }`}>
                {project.status}
              </span>
            </div>

            {/* Custom progress tracker with bar */}
            <div className="flex items-center gap-3">
              <div className="h-1 flex-1 bg-white/[0.04] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <span className="text-[10px] font-bold text-slate-500">{project.progress}%</span>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <div className="py-12 text-center text-slate-600 text-xs font-semibold">
            No projects found
          </div>
        )}
      </div>
    </div>
  );
}