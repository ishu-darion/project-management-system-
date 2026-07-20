"use client";

import { useState } from "react";
import { FolderKanban, Plus, Search, Calendar, Users, ArrowUpRight, X, AlertCircle } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useProjects } from "@/hooks/useProjects";

const gradientOptions = [
  { name: "Indigo", value: "from-indigo-500 to-indigo-600" },
  { name: "Cyan", value: "from-cyan-400 to-cyan-500" },
  { name: "Emerald", value: "from-emerald-400 to-emerald-500" },
  { name: "Purple", value: "from-purple-500 to-purple-600" },
  { name: "Orange", value: "from-orange-500 to-orange-600" },
  { name: "Yellow", value: "from-yellow-500 to-yellow-600" },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const { projects, loading, error, createProject } = useProjects();

  // Create Project Modal State
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Completed" | "On Hold">("Active");
  const [progress, setProgress] = useState(0);
  const [color, setColor] = useState("from-indigo-500 to-indigo-600");
  const [dueDate, setDueDate] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setSubmitting(true);
      await createProject({
        name,
        description,
        status,
        progress,
        color,
        dueDate: dueDate || undefined,
      });

      // Reset
      setName("");
      setDescription("");
      setStatus("Active");
      setProgress(0);
      setColor("from-indigo-500 to-indigo-600");
      setDueDate("");
      setIsCreateOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.desc.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || project.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header action bar */}
      <div className="flex-between">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Company Projects</h2>
        </div>
        <button
          onClick={() => setIsCreateOpen(true)}
          type="button"
          className="btn btn-primary rounded-xl text-xs gap-1.5 h-10 px-4 flex items-center cursor-pointer"
        >
          <Plus size={16} />
          Create Project
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50 focus:bg-indigo-500/[0.01] w-full"
          />
        </div>

        {/* Status Filters */}
        <div className="flex rounded-lg bg-white/[0.03] border border-white/[0.06] p-0.5 self-start sm:self-auto">
          {["All", "Active", "Completed", "On Hold"].map((statusOption) => (
            <button
              key={statusOption}
              onClick={() => setFilter(statusOption)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-all ${
                filter === statusOption
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {statusOption}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 text-sm">
          Loading projects from database...
        </div>
      ) : error ? (
        <div className="py-10 text-center text-red-400 text-sm flex justify-center items-center gap-2">
          <AlertCircle size={18} />
          Error loading projects: {error}
        </div>
      ) : (
        /* Projects Card Grid */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card p-6 flex flex-col justify-between h-[230px] relative group overflow-hidden"
            >
              {/* Top decorative gradient indicator */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />

              <div>
                <div className="flex-between">
                  <span
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      project.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : project.status === "On Hold"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-indigo-500/10 text-indigo-400"
                    }`}
                  >
                    {project.status}
                  </span>

                  <Link
                    href={`/projects/${project.id}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:text-white hover:bg-white/[0.04] transition-colors"
                  >
                    <ArrowUpRight size={16} />
                  </Link>
                </div>

                <Link href={`/projects/${project.id}`}>
                  <h3 className="text-base font-bold text-white mt-3 group-hover:text-indigo-400 transition-colors truncate">
                    {project.name}
                  </h3>
                </Link>
                <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                  {project.desc}
                </p>
              </div>

              {/* Footer metrics */}
              <div className="border-t border-white/[0.04] pt-4 mt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-1.5 flex-1 bg-white/[0.04] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{project.progress}%</span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} className="text-slate-600" />
                    Due: {project.dueDate}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={12} className="text-slate-600" />
                    {project.members} assigned
                  </span>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full py-16 flex flex-col items-center justify-center text-center">
              <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-slate-600 mb-4">
                <FolderKanban size={24} />
              </div>
              <h4 className="text-sm font-bold text-white">No projects found</h4>
              <p className="text-xs text-slate-500 mt-1">Try expanding your search query or filter settings.</p>
            </div>
          )}
        </div>
      )}

      {/* Project Creation Modal */}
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
                <h3 className="text-base font-bold text-white">Create New Project</h3>
                <button
                  onClick={() => setIsCreateOpen(false)}
                  className="text-slate-500 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Project Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter project name..."
                    className="input-field h-9 text-xs rounded-lg w-full bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide a description..."
                    rows={3}
                    className="input-field py-2 text-xs rounded-lg w-full bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="input-field h-9 text-xs rounded-lg w-full bg-slate-900 border-white/[0.06] focus:border-indigo-500/50 text-slate-200"
                    >
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                      <option value="On Hold">On Hold</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Initial Progress ({progress}%)</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={progress}
                      onChange={(e) => setProgress(Number(e.target.value))}
                      className="w-full mt-3 h-1.5 bg-white/[0.04] rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Color Theme</label>
                  <div className="grid grid-cols-3 gap-2">
                    {gradientOptions.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setColor(opt.value)}
                        className={`text-[9px] font-bold py-1.5 px-2 rounded-lg border text-center transition-all ${
                          color === opt.value
                            ? "bg-indigo-600/20 border-indigo-500 text-white"
                            : "bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {opt.name}
                      </button>
                    ))}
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
                    {submitting ? "Creating..." : "Create Project"}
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