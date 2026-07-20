"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MobileSidebar from "./MobileSidebar";

export function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  // Close the mobile sidebar on route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-[var(--background)] text-slate-100 overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-screen sticky top-0 shrink-0 z-40">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      </div>

      {/* Mobile Drawer Sidebar */}
      <MobileSidebar open={mobileOpen} setOpen={setMobileOpen} />

      {/* Main Layout Area */}
      <div className="flex flex-col flex-1 min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <Header onMenuClick={() => setMobileOpen(true)} />

        {/* Content Viewport */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-8 bg-gradient-to-b from-[var(--background)] to-[var(--background-secondary)]">
          {children}
        </main>
      </div>
    </div>
  );
}
