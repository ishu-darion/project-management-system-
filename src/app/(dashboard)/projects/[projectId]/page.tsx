"use client";

import { useMemo, use, useState } from "react";
import type { Project } from "@/types/project";
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  Settings, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  FileText,
  Activity,
  Plus
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const resolvedParams = use(params);
  const projectId = resolvedParams.projectId;
  const [activeTab, setActiveTab] = useState<"overview" | "tasks" | "members">("overview");

  // Dynamic projects registry matching list page
  const projectsRegistry: Record<string, { name: string; desc: string; status: string; progress: number; members: number; dueDate: string }> = {
    hrms: { name: "Enterprise HRMS Portal", desc: "Redesigning the core human resource management panel with modern user flows.", status: "Active", progress: 68, members: 4, dueDate: "Aug 24, 2026" },
    customer: { name: "Customer Portal Redesign", desc: "Upgrading the client facing dashboard interface and notification system.", status: "Active", progress: 42, members: 3, dueDate: "Sep 10, 2026" },
    analytics: { name: "AI Analytics Dashboard", desc: "Building machine learning analytical modules and charting library tools.", status: "Completed", progress: 100, members: 5, dueDate: "Jul 05, 2026" },
    "mobile-app": { name: "Darion Mobile App Client", desc: "Constructing React Native mobile counterparts for iOS and Android.", status: "Active", progress: 15, members: 6, dueDate: "Nov 30, 2026" },
    "auth-service": { name: "Unified SSO System", desc: "Consolidating security infrastructure with OAuth2 authentication policies.", status: "On Hold", progress: 50, members: 2, dueDate: "Dec 15, 2026" },
  };

  const projectDetails = projectsRegistry[projectId] || {
    name: "Standard Project Workspace",
    desc: "A baseline project workspace container. Real data fetching is currently bypassed.",
    status: "Active",
    progress: 50,
    members: 3,
    dueDate: "Jan 01, 2027",
  };

  return (
    <div className="space-y-6">
      {/* Back button and actions */}
      <div className="flex-between">
        <Link 
          href="/projects" 
          className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-200 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        <div className="flex items-center gap-2">
          <button type="button" className="btn btn-secondary h-9 px-3 rounded-lg text-xs gap-1.5">
            <Settings size={14} />
            Configure
          </button>
          <button type="button" className="btn btn-primary h-9 px-4 rounded-lg text-xs">
            Invite
          </button>
        </div>
      </div>

      {/* Project Banner Card */}
      <div className="glass-card p-6 accent-top relative overflow-hidden">
        <div className="absolute top-6 right-6 flex items-center gap-2">
          <span className={`badge ${
            projectDetails.status === "Completed"
              ? "badge-success"
              : projectDetails.status === "On Hold"
              ? "badge-warning"
              : "badge-primary"
          }`}>
            {projectDetails.status}
          </span>
        </div>

        <h2 className="text-2xl font-bold text-white tracking-tight">{projectDetails.name}</h2>
        <p className="text-xs text-slate-500 mt-2 max-w-2xl leading-relaxed">{projectDetails.desc}</p>

        {/* Quick specs */}
        <div className="flex flex-wrap gap-5 mt-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-indigo-400" />
            Due: {projectDetails.dueDate}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-cyan-400" />
            {projectDetails.members} members assigned
          </span>
          <span className="flex items-center gap-1.5">
            <Activity size={14} className="text-emerald-400" />
            Completion status: {projectDetails.progress}%
          </span>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-white/[0.06] gap-6 text-xs">
        {["overview", "tasks", "members"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-3 font-semibold uppercase tracking-wider relative transition-colors ${
              activeTab === tab ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="project-tab-active"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-400"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tabs Viewport content */}
      <div className="grid gap-6 md:grid-cols-3">
        {activeTab === "overview" && (
          <>
            <div className="md:col-span-2 space-y-6">
              <section className="glass-card p-6">
                <h3 className="text-sm font-bold text-white mb-4">Milestone Overview</h3>
                <div className="space-y-4">
                  {[
                    { title: "Define Requirements & User flows", status: "completed", date: "Jul 10" },
                    { title: "Frontend High Fidelity Design mockups", status: "completed", date: "Jul 25" },
                    { title: "Core Integration of Database APIs", status: "in-progress", date: "Aug 12" },
                    { title: "Testing, QA reviews, & client release", status: "pending", date: "Sep 01" }
                  ].map((milestone) => (
                    <div key={milestone.title} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.01] border border-white/[0.03]">
                      <div className="flex items-center gap-3">
                        {milestone.status === "completed" ? (
                          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                        ) : milestone.status === "in-progress" ? (
                          <Clock size={16} className="text-indigo-400 shrink-0" />
                        ) : (
                          <div className="h-4 w-4 rounded-full border border-slate-600 shrink-0" />
                        )}
                        <span className={`text-xs ${milestone.status === "completed" ? "text-slate-500 line-through" : "text-slate-300"}`}>
                          {milestone.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold">{milestone.date}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <section className="glass-card p-6">
                <h3 className="text-sm font-bold text-white mb-4">Activity Log</h3>
                <div className="space-y-3.5">
                  {[
                    { action: "Pavan completed tasks Design Login API", time: "2 hrs ago" },
                    { action: "Admin added a new milestone item", time: "5 hrs ago" },
                    { action: "Project status changed to Active", time: "Yesterday" }
                  ].map((act, i) => (
                    <div key={i} className="text-[11px] leading-relaxed text-slate-400">
                      <p>{act.action}</p>
                      <span className="text-[10px] text-slate-600 font-semibold block mt-0.5">{act.time}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}

        {activeTab === "tasks" && (
          <div className="col-span-full glass-card p-6 flex flex-col items-center justify-center py-16 text-center">
            <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-slate-600 mb-4 animate-float">
              <FileText size={24} />
            </div>
            <h4 className="text-sm font-bold text-white">No tasks configured</h4>
            <p className="text-xs text-slate-500 mt-1">Setup project milestones and assign work tasks.</p>
            <Link href="/tasks" className="btn btn-primary text-xs mt-6 h-9 rounded-lg gap-1 px-4">
              <Plus size={14} />
              Add Tasks
            </Link>
          </div>
        )}

        {activeTab === "members" && (
          <div className="col-span-full glass-card p-6">
            <h3 className="text-sm font-bold text-white mb-4">Project Assignees</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { name: "Pavan", role: "Super Admin", initial: "PD", active: true },
                { name: "Jane Cooper", role: "Frontend Developer", initial: "JC", active: false },
                { name: "Alex Rivera", role: "Lead UI designer", initial: "AR", active: true }
              ].map((member) => (
                <div key={member.name} className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                  <div className="relative">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-white/[0.06]">
                      {member.initial}
                    </div>
                    {member.active && (
                      <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-slate-950" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{member.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
