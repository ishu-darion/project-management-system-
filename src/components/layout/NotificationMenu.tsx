"use client";

import { Bell } from "lucide-react";

export default function NotificationMenu() {
  const unreadCount = 5;

  return (
    <button
      type="button"
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors"
      aria-label="View notifications"
    >
      <Bell size={18} />
      
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-500 px-1 text-[9px] font-bold text-white ring-2 ring-slate-950">
          {unreadCount}
        </span>
      )}
    </button>
  );
}