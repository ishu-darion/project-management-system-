"use client";

import { ChevronDown, Sparkles } from "lucide-react";

export default function UserMenu() {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] pl-2.5 pr-3 py-1.5 hover:bg-white/[0.04] transition-colors cursor-pointer group">
      {/* Avatar with status indicator */}
      <div className="relative">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-white text-[10px] font-bold">
          AD
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-green-500 ring-2 ring-slate-950" />
      </div>

      {/* Admin Name & Role */}
      <div className="hidden sm:block text-left">
        <p className="text-xs font-semibold text-slate-200 leading-none">
          P4v4n&A1shu!
        </p>
        <p className="text-[9px] text-slate-500 font-medium mt-0.5 flex items-center gap-0.5">
          <Sparkles size={8} className="text-indigo-400" />
          Super Admin
        </p>
      </div>

      <ChevronDown size={14} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
    </div>
  );
}