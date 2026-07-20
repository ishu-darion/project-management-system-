"use client";

import { usePathname } from "next/navigation";
import { Menu, ChevronRight } from "lucide-react";
import SearchBar from "./SearchBar";
import NotificationMenu from "./NotificationMenu";
import UserMenu from "./UserMenu";
import QuickCreate from "./QuickCreate";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();

  // Generate dynamic title and breadcrumbs based on pathname
  const segments = pathname.split("/").filter(Boolean);
  const pageTitle = segments.length > 0 
    ? segments[segments.length - 1].charAt(0).toUpperCase() + segments[segments.length - 1].slice(1)
    : "Dashboard";

  return (
    <header 
      className="sticky top-0 z-30 flex h-20 items-center justify-between border-b px-6 lg:px-8 glass-panel"
      style={{
        borderColor: "var(--border)",
      }}
    >
      {/* Left section: Hamburger (mobile only) & Breadcrumbs */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="flex flex-col">
          {/* Breadcrumbs */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-1">
            <span>Workspace</span>
            {segments.map((segment, index) => {
              const label = segment.charAt(0).toUpperCase() + segment.slice(1);
              return (
                <div key={segment} className="flex items-center gap-1.5">
                  <ChevronRight size={12} className="text-slate-700" />
                  <span className={index === segments.length - 1 ? "text-indigo-400 font-semibold" : ""}>
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <h1 className="text-xl lg:text-2xl font-bold text-white tracking-tight">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Right section: Actions */}
      <div className="flex items-center gap-3 lg:gap-4">
        <div className="hidden md:block">
          <SearchBar />
        </div>
        <QuickCreate />
        <NotificationMenu />
        <UserMenu />
      </div>
    </header>
  );
}