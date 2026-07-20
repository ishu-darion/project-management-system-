"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative w-[280px] lg:w-[320px]">
      <Search
        size={16}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 transition-colors"
      />
      <input
        type="text"
        placeholder="Search projects, tasks..."
        className="w-full h-10 rounded-xl border border-white/[0.06] bg-white/[0.02] pl-10 pr-10 text-xs text-slate-300 placeholder-slate-600 outline-none transition-all focus:border-indigo-500/50 focus:bg-indigo-500/[0.02] focus:ring-2 focus:ring-indigo-500/10"
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 rounded bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.5 text-[9px] font-medium text-slate-600">
        <span>⌘</span>
        <span>K</span>
      </div>
    </div>
  );
}