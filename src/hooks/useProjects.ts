"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase/client";

export interface Project {
  id: string;
  name: string;
  desc: string;
  status: "Active" | "Completed" | "On Hold";
  progress: number;
  members: number;
  dueDate: string;
  color: string;
}

const mapDbStatusToUi = (status: string): "Active" | "Completed" | "On Hold" => {
  if (status === "ACTIVE") return "Active";
  if (status === "COMPLETED") return "Completed";
  return "On Hold";
};

const mapUiStatusToDb = (status: string): string => {
  if (status === "Active") return "ACTIVE";
  if (status === "Completed") return "COMPLETED";
  return "ON_HOLD";
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${m[date.getMonth()]} ${String(date.getDate()).padStart(2, "0")}, ${date.getFullYear()}`;
};

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSingleProjectJoined = useCallback(async (id: string) => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("projects")
      .select(`
        id,
        name,
        description,
        status,
        progress,
        color,
        due_date,
        project_members (user_id)
      `)
      .eq("id", id)
      .single();

    if (error || !data) return null;
    return {
      id: data.id,
      name: data.name,
      desc: data.description || "",
      status: mapDbStatusToUi(data.status),
      progress: data.progress,
      color: data.color || "from-indigo-500 to-indigo-600",
      dueDate: data.due_date ? formatDate(data.due_date) : "No Due Date",
      members: data.project_members ? data.project_members.length : 0,
    } as Project;
  }, []);

  const fetchProjects = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("projects")
        .select(`
          id,
          name,
          description,
          status,
          progress,
          color,
          due_date,
          project_members (user_id)
        `)
        .order("created_at", { ascending: true });

      if (error) throw error;

      const mapped = (data || []).map((row) => ({
        id: row.id,
        name: row.name,
        desc: row.description || "",
        status: mapDbStatusToUi(row.status),
        progress: row.progress,
        color: row.color || "from-indigo-500 to-indigo-600",
        dueDate: row.due_date ? formatDate(row.due_date) : "No Due Date",
        members: row.project_members ? row.project_members.length : 0,
      }));

      setProjects(mapped);
    } catch (err: any) {
      console.error("Error fetching projects:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();

    if (!supabase) return;

    const channel = supabase
      .channel("projects-realtime-channel")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "projects" },
        async (payload) => {
          console.log("Realtime Project Change Received:", payload);
          if (payload.eventType === "INSERT") {
            const joinedProj = await fetchSingleProjectJoined(payload.new.id);
            if (joinedProj) {
              setProjects((prev) => {
                if (prev.some((p) => p.id === joinedProj.id)) return prev;
                return [...prev, joinedProj];
              });
            }
          } else if (payload.eventType === "UPDATE") {
            const joinedProj = await fetchSingleProjectJoined(payload.new.id);
            if (joinedProj) {
              setProjects((prev) =>
                prev.map((p) => (p.id === joinedProj.id ? joinedProj : p))
              );
            }
          } else if (payload.eventType === "DELETE") {
            setProjects((prev) => prev.filter((p) => p.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      if (supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, [fetchProjects, fetchSingleProjectJoined]);

  const createProject = useCallback(async (project: {
    name: string;
    description?: string;
    status: "Active" | "Completed" | "On Hold";
    progress: number;
    color?: string;
    dueDate?: string;
  }) => {
    if (!supabase) return;
    const nowStr = new Date().toISOString();
    const { data, error } = await supabase
      .from("projects")
      .insert({
        name: project.name,
        description: project.description || "",
        status: mapUiStatusToDb(project.status),
        progress: project.progress,
        color: project.color || "from-indigo-500 to-indigo-600",
        due_date: project.dueDate ? new Date(project.dueDate).toISOString() : null,
        workspace_id: "workspace_1",
        creator_id: "user_1",
        created_at: nowStr,
        updated_at: nowStr
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating project in DB:", error);
      throw error;
    }

    // Add user_1 as owner in project_members as well
    await supabase.from("project_members").insert({
      project_id: data.id,
      user_id: "user_1",
      role: "ADMIN",
      joined_at: nowStr
    });

    return data;
  }, []);

  return {
    projects,
    loading,
    error,
    createProject,
    refetch: fetchProjects
  };
}
