"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  FolderKanban,
} from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function AuthLayout({
  children,
}: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-900 p-12 text-white">
        <div>
          <h1 className="text-4xl font-bold">
            PMS Enterprise
          </h1>

          <p className="mt-4 max-w-md text-blue-100">
            Enterprise Project Management
            Platform built with Next.js.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="space-y-8"
        >
          <Feature
            icon={<FolderKanban />}
            title="Projects"
            desc="Manage projects effortlessly."
          />

          <Feature
            icon={<CheckCircle2 />}
            title="Tasks"
            desc="Track work with Kanban."
          />

          <Feature
            icon={<BarChart3 />}
            title="Reports"
            desc="Visualize productivity."
          />
        </motion.div>

        <p className="text-sm text-blue-200">
          © 2026 Project Management System
        </p>
      </div>

      <div className="flex items-center justify-center p-8">
        {children}
      </div>
    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="rounded-xl bg-white/10 p-3">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold">
          {title}
        </h3>

        <p className="text-sm text-blue-100">
          {desc}
        </p>
      </div>
    </div>
  );
}