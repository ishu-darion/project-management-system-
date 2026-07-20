"use client";

import { motion } from "framer-motion";
import {
  FolderKanban,
  CheckCircle2,
  BarChart3,
  Zap,
  Shield,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const features = [
  {
    icon: FolderKanban,
    title: "Project Management",
    desc: "Organize and track all your projects with visual boards and timelines.",
  },
  {
    icon: CheckCircle2,
    title: "Task Tracking",
    desc: "Kanban boards, lists, and calendars to stay on top of every task.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    desc: "Real-time dashboards and exportable reports for stakeholders.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Invite members, assign roles, and communicate seamlessly.",
  },
];

export default function AuthLayout({ children }: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1fr]">
      {/* ─── Left: Branding Panel ─── */}
      <div className="relative hidden lg:flex flex-col justify-between overflow-hidden p-12">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-950 to-cyan-950" />

        {/* Decorative orbs */}
        <motion.div
          className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-indigo-600/20 blur-[100px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-cyan-500/15 blur-[80px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-40 w-40 rounded-full bg-violet-500/10 blur-[60px]"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 font-bold text-white text-lg shadow-lg shadow-indigo-500/20">
              D
            </div>
            <span className="text-2xl font-bold tracking-wider gradient-text">
              DARION
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-4 max-w-sm text-sm text-slate-400 leading-relaxed"
          >
            Enterprise project management platform built for teams that ship fast.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative z-10 space-y-5"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
            >
              <FeatureItem
                icon={<feature.icon size={20} />}
                title={feature.title}
                desc={feature.desc}
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="relative z-10 flex items-center gap-6"
        >
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Shield size={14} />
            <span>SOC 2 Compliant</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Zap size={14} />
            <span>99.9% Uptime</span>
          </div>
          <p className="text-xs text-slate-600">
            © 2026 Darion
          </p>
        </motion.div>
      </div>

      {/* ─── Right: Auth Form ─── */}
      <div className="relative flex items-center justify-center p-6 sm:p-8">
        {/* Subtle background texture */}
        <div className="absolute inset-0 bg-[var(--background)]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Mobile logo */}
        <div className="absolute top-6 left-6 flex items-center gap-2 lg:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 font-bold text-white text-sm shadow-lg shadow-indigo-500/20">
            D
          </div>
          <span className="text-lg font-bold tracking-wider gradient-text">
            DARION
          </span>
        </div>

        <div className="relative z-10 w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}

function FeatureItem({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl p-3 transition-colors hover:bg-white/[0.03]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-indigo-300 border border-white/[0.06]">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-200">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}