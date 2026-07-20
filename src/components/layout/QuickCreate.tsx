"use client";

import { Plus } from "lucide-react";

export default function QuickCreate() {
  return (
    <button
      type="button"
      className="btn btn-primary h-10 px-4 rounded-xl text-xs gap-1.5"
    >
      <Plus size={16} />
      <span className="hidden sm:inline">New Project</span>
    </button>
  );
}