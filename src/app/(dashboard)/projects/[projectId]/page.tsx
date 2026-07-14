"use client";

import { useMemo } from "react";

import type { Project } from "@/types/project";

export default function ProjectDetailsPage({
  params,
}: {
  params: { projectId: string };
}) {
  const projectId = params.projectId;

  // Placeholder UI until real data fetching is wired.
  const project: Project = useMemo(
    () => ({
      id: projectId,
      name: "Project",
      description: "",
      createdAt: new Date().toISOString(),
    }),
    [projectId]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
          <p className="mt-1 text-sm text-slate-500">Project details (ID: {projectId})</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge">Active</span>
        </div>
      </div>

      <div className="grid-auto">
        <section className="card glass shadow-soft">
          <h2 className="text-lg font-semibold">Overview</h2>
          <p className="mt-2 text-sm text-slate-600">
            Add members, tasks, and analytics here.
          </p>
        </section>

        <section className="card glass shadow-soft">
          <h2 className="text-lg font-semibold">Upcoming deadlines</h2>
          <p className="mt-2 text-sm text-slate-600">No deadlines yet.</p>
        </section>
      </div>
    </div>
  );
}

