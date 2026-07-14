"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome back 👋
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          {today}
        </p>
      </div>

      <Button
        size="lg"
        className="gap-2 rounded-xl"
      >
        <Plus size={18} />

        New Project
      </Button>
    </div>
  );
}