"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, ChevronsLeft, ChevronsRight } from "lucide-react";
import { logout } from "@/actions/auth/logout";
import { navigationGroups } from "./Navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase/client";

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    await logout();
  };

  return (
    <aside
      className={`flex h-full flex-col justify-between border-r transition-all duration-300 ease-in-out ${
        collapsed ? "w-[var(--sidebar-collapsed)]" : "w-[var(--sidebar-width)]"
      }`}
      style={{
        background: "var(--sidebar-bg)",
        borderColor: "var(--sidebar-border)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
      }}
    >
      <div className="flex flex-col gap-1 overflow-y-auto overflow-x-hidden">
        {/* Logo */}
        <div className={`flex items-center justify-between px-4 py-5 ${collapsed ? "px-3" : "px-5"}`}>
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 font-bold text-white text-sm shadow-lg shadow-indigo-500/20">
              D
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-lg font-bold tracking-wider gradient-text overflow-hidden whitespace-nowrap"
                >
                  DARION
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {onToggle && (
            <button
              type="button"
              onClick={onToggle}
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg text-slate-600 hover:text-slate-300 hover:bg-white/[0.04] transition-colors"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
            </button>
          )}
        </div>

        {/* Navigation Groups */}
        <nav className={`flex flex-col gap-6 ${collapsed ? "px-2" : "px-3"} pb-4`}>
          {navigationGroups.map((group) => (
            <div key={group.label}>
              <AnimatePresence>
                {!collapsed && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600"
                  >
                    {group.label}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                        collapsed ? "justify-center" : ""
                      } ${
                        active
                          ? "bg-[var(--sidebar-active)] text-indigo-300"
                          : "text-slate-500 hover:bg-[var(--sidebar-hover)] hover:text-slate-300"
                      }`}
                      title={collapsed ? item.title : undefined}
                    >
                      {/* Active indicator bar */}
                      {active && (
                        <motion.div
                          layoutId="sidebar-active"
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-indigo-400"
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                      )}

                      <Icon size={18} className={`shrink-0 ${active ? "text-indigo-400" : ""}`} />

                      <AnimatePresence>
                        {!collapsed && (
                          <motion.span
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            className="overflow-hidden whitespace-nowrap"
                          >
                            {item.title}
                          </motion.span>
                        )}
                      </AnimatePresence>

                      {/* Badge */}
                      {item.badge && !collapsed && (
                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500/20 px-1.5 text-[10px] font-bold text-indigo-300">
                          {item.badge}
                        </span>
                      )}

                      {/* Tooltip for collapsed mode */}
                      {collapsed && (
                        <div className="absolute left-full ml-2 hidden group-hover:flex items-center z-50">
                          <div className="rounded-lg bg-slate-800 border border-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200 shadow-lg whitespace-nowrap">
                            {item.title}
                            {item.badge ? (
                              <span className="ml-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-500/20 px-1 text-[9px] font-bold text-indigo-300">
                                {item.badge}
                              </span>
                            ) : null}
                          </div>
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* User Profile & Logout */}
      <div className={`border-t p-3 ${collapsed ? "px-2" : "px-4"}`} style={{ borderColor: "var(--sidebar-border)" }}>
        <div className={`flex items-center ${collapsed ? "justify-center" : "justify-between"} gap-3`}>
          <div className={`flex items-center gap-3 ${collapsed ? "" : ""}`}>
            <div className="relative">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-indigo-300 text-xs font-bold border border-white/[0.06]">
                {user?.initials || "AD"}
              </div>
              {/* Online indicator */}
              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-400 border-2 border-[var(--background)]" />
            </div>

            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden"
                >
                  <h4 className="text-sm font-semibold leading-none text-slate-200 whitespace-nowrap">{user?.name || "Admin"}</h4>
                  <p className="text-[11px] text-slate-600 mt-1 whitespace-nowrap">{user?.email || "admin@darion.dev"}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!collapsed && (
            <button
              type="button"
              onClick={handleLogout}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] text-slate-600 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-colors"
              title="Sign out"
            >
              <LogOut size={14} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
