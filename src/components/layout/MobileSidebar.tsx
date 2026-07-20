"use client";

import { X } from "lucide-react";
import Sidebar from "./Sidebar";
import { motion, AnimatePresence } from "framer-motion";

interface MobileSidebarProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function MobileSidebar({ open, setOpen }: MobileSidebarProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="relative h-full w-[280px] bg-slate-950 shadow-2xl border-r border-white/[0.06]"
          >
            {/* Close button inside sidebar logo area header */}
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-5 z-50 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] text-slate-500 hover:text-white hover:bg-white/[0.05] transition-colors"
              aria-label="Close sidebar"
            >
              <X size={16} />
            </button>

            {/* Sidebar content (always expanded inside mobile drawer) */}
            <Sidebar collapsed={false} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}