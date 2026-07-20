"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase/client";

export function useDashboard() {
  const [stats, setStats] = useState({
    activeProjects: 0,
    tasksCompleted: 0,
    teamMembers: 0,
    upcomingDeadlines: 0,
  });
  const [recentProjects, setRecentProjects] = useState<any[]>([]);
  const [recentTasks, setRecentTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);

      const [projectsRes, tasksRes, membersRes] = await Promise.all([
        supabase.from("projects").select("id, name, status, progress, color, created_at"),
        supabase.from("tasks").select("id, title, status, priority, due_date, created_at"),
        supabase.from("users").select("id"),
      ]);

      if (projectsRes.error) throw projectsRes.error;
      if (tasksRes.error) throw tasksRes.error;
      if (membersRes.error) throw membersRes.error;

      const allProjects = projectsRes.data || [];
      const allTasks = tasksRes.data || [];
      const totalMembers = membersRes.data?.length || 0;

      const activeProjectsCount = allProjects.filter((p) => p.status === "ACTIVE").length;
      const completedTasksCount = allTasks.filter((t) => t.status === "DONE").length;
      const upcomingDeadlinesCount = allTasks.filter((t) => t.status !== "DONE" && t.due_date).length;

      setStats({
        activeProjects: activeProjectsCount,
        tasksCompleted: completedTasksCount,
        teamMembers: totalMembers,
        upcomingDeadlines: upcomingDeadlinesCount,
      });

      // Recent Projects (3 latest by created_at)
      const mappedRecentProjects = [...allProjects]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 3)
        .map((p) => ({
          id: p.id,
          name: p.name,
          progress: p.progress,
          status: p.status === "ACTIVE" ? "Active" : p.status === "COMPLETED" ? "Completed" : "On Hold",
          color: p.color || "border-indigo-500",
        }));

      setRecentProjects(mappedRecentProjects);

      // Recent Tasks (3 latest by created_at)
      const mappedRecentTasks = [...allTasks]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 3)
        .map((t) => ({
          id: t.id,
          name: t.title,
          priority: t.priority === "URGENT" || t.priority === "HIGH" ? "High" : t.priority === "MEDIUM" ? "Medium" : "Low",
          done: t.status === "DONE",
        }));

      setRecentTasks(mappedRecentTasks);
    } catch (err: any) {
      console.error("Error loading dashboard data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();

    if (!supabase) return;

    const projectsChannel = supabase
      .channel("dashboard-projects-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "projects" },
        () => {
          console.log("Dashboard Projects Change detected, refreshing dashboard...");
          fetchDashboardData();
        }
      )
      .subscribe();

    const tasksChannel = supabase
      .channel("dashboard-tasks-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tasks" },
        () => {
          console.log("Dashboard Tasks Change detected, refreshing dashboard...");
          fetchDashboardData();
        }
      )
      .subscribe();

    return () => {
      if (supabase) {
        supabase.removeChannel(projectsChannel);
        supabase.removeChannel(tasksChannel);
      }
    };
  }, [fetchDashboardData]);

  return {
    stats,
    recentProjects,
    recentTasks,
    loading,
    error,
    refetch: fetchDashboardData,
  };
}
