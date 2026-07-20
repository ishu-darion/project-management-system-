"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase/client";

export interface Task {
  id: string;
  title: string;
  description: string;
  project: string;
  projectId: string;
  dueDate: string;
  assignee: string;
  assigneeId: string;
  priority: "High" | "Medium" | "Low";
  status: "todo" | "in-progress" | "review" | "done";
}

const mapDbPriorityToUi = (priority: string): "High" | "Medium" | "Low" => {
  if (priority === "URGENT" || priority === "HIGH") return "High";
  if (priority === "MEDIUM") return "Medium";
  return "Low";
};

const mapUiPriorityToDb = (priority: string): string => {
  if (priority === "High") return "HIGH";
  if (priority === "Medium") return "MEDIUM";
  return "LOW";
};

const mapDbStatusToUi = (status: string): "todo" | "in-progress" | "review" | "done" => {
  if (status === "TODO") return "todo";
  if (status === "IN_PROGRESS") return "in-progress";
  if (status === "REVIEW") return "review";
  return "done";
};

const mapUiStatusToDb = (status: string): string => {
  if (status === "todo") return "TODO";
  if (status === "in-progress") return "IN_PROGRESS";
  if (status === "review") return "REVIEW";
  return "DONE";
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const months = ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  // Let's use standard full formatting
  const m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${m[date.getMonth()]} ${String(date.getDate()).padStart(2, "0")}, ${date.getFullYear()}`;
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSingleTaskJoined = useCallback(async (id: string) => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("tasks")
      .select(`
        id,
        title,
        description,
        status,
        priority,
        due_date,
        project_id,
        assignee_id,
        projects:project_id (name),
        assignee:users!tasks_assignee_id_fkey (name)
      `)
      .eq("id", id)
      .single();

    if (error || !data) return null;
    return {
      id: data.id,
      title: data.title,
      description: data.description || "",
      project: (data.projects as any)?.name || "Unknown Project",
      projectId: data.project_id,
      dueDate: data.due_date ? formatDate(data.due_date) : "No Due Date",
      assignee: (data.assignee as any)?.name || "Unassigned",
      assigneeId: data.assignee_id || "",
      priority: mapDbPriorityToUi(data.priority),
      status: mapDbStatusToUi(data.status),
    } as Task;
  }, []);

  const fetchTasks = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("tasks")
        .select(`
          id,
          title,
          description,
          status,
          priority,
          due_date,
          project_id,
          assignee_id,
          projects:project_id (name),
          assignee:users!tasks_assignee_id_fkey (name)
        `)
        .order("created_at", { ascending: true });

      if (error) throw error;

      const mapped = (data || []).map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description || "",
        project: (row.projects as any)?.name || "Unknown Project",
        projectId: row.project_id,
        dueDate: row.due_date ? formatDate(row.due_date) : "No Due Date",
        assignee: (row.assignee as any)?.name || "Unassigned",
        assigneeId: row.assignee_id || "",
        priority: mapDbPriorityToUi(row.priority),
        status: mapDbStatusToUi(row.status),
      }));

      setTasks(mapped);
    } catch (err: any) {
      console.error("Error fetching tasks:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();

    if (!supabase) return;

    const channel = supabase
      .channel("tasks-realtime-channel")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tasks" },
        async (payload) => {
          console.log("Realtime Task Change Received:", payload);
          if (payload.eventType === "INSERT") {
            const joinedTask = await fetchSingleTaskJoined(payload.new.id);
            if (joinedTask) {
              setTasks((prev) => {
                if (prev.some((t) => t.id === joinedTask.id)) return prev;
                return [...prev, joinedTask];
              });
            }
          } else if (payload.eventType === "UPDATE") {
            const joinedTask = await fetchSingleTaskJoined(payload.new.id);
            if (joinedTask) {
              setTasks((prev) =>
                prev.map((t) => (t.id === joinedTask.id ? joinedTask : t))
              );
            }
          } else if (payload.eventType === "DELETE") {
            setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      if (supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, [fetchTasks, fetchSingleTaskJoined]);

  const createTask = useCallback(async (task: {
    title: string;
    description?: string;
    projectId: string;
    assigneeId?: string;
    priority: "High" | "Medium" | "Low";
    status: "todo" | "in-progress" | "review" | "done";
    dueDate?: string;
  }) => {
    if (!supabase) return;
    const nowStr = new Date().toISOString();
    const { data, error } = await supabase
      .from("tasks")
      .insert({
        title: task.title,
        description: task.description || "",
        project_id: task.projectId,
        assignee_id: task.assigneeId || null,
        priority: mapUiPriorityToDb(task.priority),
        status: mapUiStatusToDb(task.status),
        due_date: task.dueDate ? new Date(task.dueDate).toISOString() : null,
        creator_id: "user_1",
        position: 0,
        created_at: nowStr,
        updated_at: nowStr
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating task in DB:", error);
      throw error;
    }
    return data;
  }, []);

  const updateTaskStatus = useCallback(async (id: string, status: "todo" | "in-progress" | "review" | "done") => {
    if (!supabase) return;
    const { error } = await supabase
      .from("tasks")
      .update({
        status: mapUiStatusToDb(status),
        updated_at: new Date().toISOString()
      })
      .eq("id", id);

    if (error) {
      console.error("Error updating task status:", error);
      throw error;
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) {
      console.error("Error deleting task:", error);
      throw error;
    }
  }, []);

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTaskStatus,
    deleteTask,
    refetch: fetchTasks
  };
}
