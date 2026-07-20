"use client";

import { useEffect, useState, useCallback } from "react";
import { Bell, Check, Trash2, CheckSquare, Folder, MessageSquare, AlertCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Notification {
  id: string;
  title: string;
  desc: string;
  time: string;
  read: boolean;
  type: "task" | "project" | "comment" | "alert";
}

const icons = {
  task: CheckSquare,
  project: Folder,
  comment: MessageSquare,
  alert: AlertCircle,
};

const iconColors = {
  task: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  project: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  comment: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  alert: "text-red-400 bg-red-500/10 border-red-500/20",
};

const formatRelativeTime = (dateStr: string) => {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

export default function NotificationsPage() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = useCallback(async () => {
    if (!user || !supabase) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const mapped = (data || []).map((n) => {
        // Map db type to UI type
        let uiType: "task" | "project" | "comment" | "alert" = "alert";
        if (n.type === "TASK") uiType = "task";
        else if (n.type === "PROJECT") uiType = "project";
        else if (n.type === "COMMENT") uiType = "comment";

        return {
          id: n.id,
          title: n.title,
          desc: n.description || "",
          time: formatRelativeTime(n.created_at),
          read: n.read ?? false,
          type: uiType,
        };
      });

      setNotifications(mapped);
    } catch (err) {
      console.error("Error loading notifications:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    fetchNotifications();

    if (!supabase) return;
    const channel = supabase
      .channel("notifications-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchNotifications();
        }
      )
      .subscribe();

    return () => {
      if (supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, [user, fetchNotifications]);

  const markAllRead = async () => {
    if (!user || !supabase) return;
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ read: true })
        .eq("user_id", user.id);

      if (error) throw error;
      fetchNotifications();
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const clearAll = async () => {
    if (!user || !supabase) return;
    try {
      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("user_id", user.id);

      if (error) throw error;
      fetchNotifications();
    } catch (err) {
      console.error("Failed to clear notifications:", err);
    }
  };

  const toggleRead = async (id: string, currentRead: boolean) => {
    if (!supabase) return;
    try {
      const { error } = await supabase
        .from("notifications")
        .update({ read: !currentRead })
        .eq("id", id);

      if (error) throw error;
      fetchNotifications();
    } catch (err) {
      console.error("Failed to toggle notification status:", err);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header action bar */}
      <div className="flex-between">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Notifications</h2>
        </div>

        {notifications.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={markAllRead}
              className="btn btn-secondary h-9 px-3 rounded-lg text-xs gap-1.5 cursor-pointer"
            >
              <Check size={14} />
              Mark all as read
            </button>
            <button
              onClick={clearAll}
              className="btn btn-danger h-9 px-3 rounded-lg text-xs gap-1.5 cursor-pointer"
            >
              <Trash2 size={14} />
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Notification Lists */}
      <div className="glass-card p-6 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-3">
            <Loader2 size={28} className="animate-spin text-indigo-500" />
            <span className="text-xs">Loading notifications...</span>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {notifications.map((notif) => {
              const Icon = icons[notif.type] || AlertCircle;
              return (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    notif.read
                      ? "bg-transparent border-white/[0.03] opacity-60"
                      : "bg-white/[0.01] border-white/[0.06] hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Visual type icon badge */}
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconColors[notif.type] || iconColors.alert}`}>
                    <Icon size={18} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex-between">
                      <h4 className="text-xs font-bold text-white leading-none">{notif.title}</h4>
                      <span className="text-[10px] text-slate-600 font-semibold">{notif.time}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{notif.desc}</p>
                  </div>

                  {/* Read indicator toggle */}
                  <button
                    onClick={() => toggleRead(notif.id, notif.read)}
                    className={`h-6 w-6 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      notif.read
                        ? "bg-white/[0.04] border-white/[0.06] text-slate-500 hover:text-white"
                        : "bg-indigo-500/10 border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/20"
                    }`}
                    title={notif.read ? "Mark as unread" : "Mark as read"}
                  >
                    <Check size={12} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}

        {!loading && notifications.length === 0 && (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-slate-600 mb-4 animate-pulse">
              <Bell size={24} />
            </div>
            <h4 className="text-sm font-bold text-white">No notifications</h4>
            <p className="text-xs text-slate-500 mt-1">You are completely caught up with your workspace alert logs.</p>
          </div>
        )}
      </div>
    </div>
  );
}