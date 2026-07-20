"use client";

import { useState, useEffect } from "react";
import { Plus, Search, Calendar, Users, Folder, CheckSquare, Trash2, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTasks, Task } from "@/hooks/useTasks";
import { useProjects } from "@/hooks/useProjects";
import { supabase } from "@/lib/supabase/client";

const priorityColors = {
  High: "bg-red-500/10 text-red-400 border-red-500/20",
  Medium: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Low: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
};

export default function TasksPage() {
  const [search, setSearch] = useState("");
  const { tasks, loading, error, createTask, updateTaskStatus, deleteTask } = useTasks();
  const { projects } = useProjects();
  const [dbUsers, setDbUsers] = useState<any[]>([]);

  // Create Task Form State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [status, setStatus] = useState<"todo" | "in-progress" | "review" | "done">("todo");
  const [dueDate, setDueDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Fetch users for assignee select
  useEffect(() => {
    async function loadUsers() {
      if (!supabase) return;
      const { data } = await supabase.from("users").select("id, name");
      if (data) setDbUsers(data);
    }
    loadUsers();
  }, []);

  // Set default project when projects load
  useEffect(() => {
    if (projects.length > 0 && !projectId) {
      setProjectId(projects[0].id);
    }
  }, [projects, projectId]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !projectId) return;

    try {
      setSubmitting(true);
      await createTask({
        title,
        description,
        projectId,
        assigneeId: assigneeId || undefined,
        priority,
        status,
        dueDate: dueDate || undefined
      });
      // Reset form
      setTitle("");
      setDescription("");
      setAssigneeId("");
      setPriority("Medium");
      setStatus("todo");
      setDueDate("");
      setIsCreateOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()) ||
    task.project.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { id: "todo" as const, title: "To Do", color: "border-slate-500/30" },
    { id: "in-progress" as const, title: "In Progress", color: "border-indigo-500/50" },
    { id: "review" as const, title: "In Review", color: "border-orange-500/50" },
    { id: "done" as const, title: "Completed", color: "border-emerald-500/50" },
  ];

  return (
    <div className="space-y-6">
      {/* Header action bar */}
      <div className="flex-between">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Kanban Task Board</h2>
        </div>
        <button
          onClick={() => setIsCreateOpen(true)}
          type="button"
          className="btn btn-primary rounded-xl text-xs gap-1.5 h-10 px-4 flex items-center cursor-pointer"
        >
          <Plus size={16} />
          Create Task
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search tasks or projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50 focus:bg-indigo-500/[0.01] w-full"
          />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm">
          Loading tasks from database...
        </div>
      ) : error ? (
        <div className="py-10 text-center text-red-400 text-sm flex justify-center items-center gap-2">
          <AlertCircle size={18} />
          Error loading tasks: {error}
        </div>
      ) : (
        /* Kanban Board Grid */
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 items-start">
          {columns.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.status === col.id);

            return (
              <div key={col.id} className="flex flex-col gap-4">
                {/* Column Header */}
                <div className={`flex-between pb-2 border-b-2 ${col.color}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">{col.title}</span>
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/[0.04] border border-white/[0.06] px-1 text-[10px] font-bold text-slate-400">
                      {colTasks.length}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setStatus(col.id);
                      setIsCreateOpen(true);
                    }}
                    type="button"
                    className="text-slate-600 hover:text-slate-300"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Task Cards Container */}
                <div className="flex flex-col gap-3 min-h-[300px] rounded-xl bg-white/[0.01] border border-dashed border-white/[0.03] p-2">
                  {colTasks.map((task, i) => (
                    <motion.div
                      key={task.id}
                      layoutId={`task-${task.id}`}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.04 }}
                      className="glass-card p-4 flex flex-col justify-between h-[165px] hover:border-white/[0.12] transition-colors relative group"
                    >
                      <div>
                        <div className="flex-between">
                          <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
                            <Folder size={11} className="text-slate-600 shrink-0" />
                            <span className="truncate max-w-[110px]">{task.project}</span>
                          </span>

                          <div className="flex items-center gap-1">
                            <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full border ${priorityColors[task.priority]}`}>
                              {task.priority}
                            </span>
                            
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="text-slate-600 hover:text-red-400 p-0.5 rounded transition-colors opacity-0 group-hover:opacity-100"
                              title="Delete Task"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>

                        <h4 className="text-xs font-bold text-white mt-3 group-hover:text-indigo-400 transition-colors line-clamp-2 leading-relaxed">
                          {task.title}
                        </h4>
                      </div>

                      <div className="border-t border-white/[0.04] pt-3 mt-3 flex-between text-[9px] text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <Calendar size={11} className="text-slate-600 shrink-0" />
                          {task.dueDate}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {/* Quick Column Selector */}
                          <select
                            value={task.status}
                            onChange={(e) => updateTaskStatus(task.id, e.target.value as any)}
                            className="bg-transparent text-slate-400 border border-white/[0.06] rounded px-1 py-0.5 text-[8px] font-bold focus:outline-none focus:border-indigo-500/50 cursor-pointer"
                          >
                            <option value="todo" className="bg-slate-900 text-slate-300">To Do</option>
                            <option value="in-progress" className="bg-slate-900 text-slate-300">In Progress</option>
                            <option value="review" className="bg-slate-900 text-slate-300">Review</option>
                            <option value="done" className="bg-slate-900 text-slate-300">Completed</option>
                          </select>

                          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 text-[8px] font-bold border border-white/[0.06]">
                            {task.assignee.substring(0, 2).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {colTasks.length === 0 && (
                    <div className="flex-1 py-12 flex flex-col items-center justify-center text-center">
                      <CheckSquare size={16} className="text-slate-700 mb-2" />
                      <span className="text-[10px] text-slate-600 font-semibold">No tasks in column</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Task Creation Modal */}
      <AnimatePresence>
        {isCreateOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreateOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md glass-card p-6 border border-white/[0.08] shadow-2xl rounded-2xl z-10"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-bold text-white">Create New Task</h3>
                <button
                  onClick={() => setIsCreateOpen(false)}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Task Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter task title..."
                    className="input-field h-9 text-xs rounded-lg w-full bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Description (Optional)</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the task..."
                    rows={2}
                    className="input-field py-2 text-xs rounded-lg w-full bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Project</label>
                    <select
                      value={projectId}
                      onChange={(e) => setProjectId(e.target.value)}
                      className="input-field h-9 text-xs rounded-lg w-full bg-slate-900 border-white/[0.06] focus:border-indigo-500/50 text-slate-200"
                    >
                      {projects.map((proj) => (
                        <option key={proj.id} value={proj.id}>
                          {proj.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Assignee</label>
                    <select
                      value={assigneeId}
                      onChange={(e) => setAssigneeId(e.target.value)}
                      className="input-field h-9 text-xs rounded-lg w-full bg-slate-900 border-white/[0.06] focus:border-indigo-500/50 text-slate-200"
                    >
                      <option value="">Unassigned</option>
                      {dbUsers.map((usr) => (
                        <option key={usr.id} value={usr.id}>
                          {usr.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="input-field h-9 text-xs rounded-lg w-full bg-slate-900 border-white/[0.06] focus:border-indigo-500/50 text-slate-200"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="input-field h-9 text-xs rounded-lg w-full bg-slate-900 border-white/[0.06] focus:border-indigo-500/50 text-slate-200"
                    >
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="review">Review</option>
                      <option value="done">Completed</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Due Date</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="input-field h-9 text-xs rounded-lg w-full bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50 text-slate-200"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(false)}
                    className="rounded-xl border border-white/[0.06] px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary rounded-xl text-xs px-4 py-2 font-semibold flex items-center gap-1.5"
                  >
                    {submitting ? "Creating..." : "Create Task"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}