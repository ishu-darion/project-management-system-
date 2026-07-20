"use client";

import { useEffect, useState, useCallback } from "react";
import { Users, Plus, Search, Mail, ShieldCheck, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase/client";

interface Member {
  id: string;
  name: string;
  role: string;
  accessRole: string;
  dept: string;
  email: string;
  initials: string;
  active: boolean;
}

export default function TeamsPage() {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMembers = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    try {
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .order("name", { ascending: true });

      if (error) throw error;

      const mapped = (data || []).map((u) => {
        // Map roles and depts based on emails or defaults
        let accessRole = "Member Read/Write";
        let dept = "Engineering";
        let role = "Software Engineer";

        if (u.email === "pavan@darion.dev") {
          accessRole = "Super Admin";
          dept = "Leadership";
          role = "Super Admin";
        } else if (u.email === "alex@darion.dev") {
          accessRole = "Admin Write";
          dept = "Design";
          role = "Lead Product Designer";
        } else if (u.email === "jane@darion.dev") {
          accessRole = "Member Read/Write";
          dept = "Engineering";
          role = "Frontend Engineer";
        } else if (u.email === "sarah@darion.dev") {
          accessRole = "Member Read/Write";
          dept = "Engineering";
          role = "DevOps Engineer";
        } else if (u.email === "john@darion.dev") {
          accessRole = "Member Read/Write";
          dept = "Engineering";
          role = "QA Engineer";
        } else if (u.email?.includes("admin")) {
          accessRole = "Admin Write";
          dept = "Leadership";
          role = "Workspace Admin";
        }

        return {
          id: u.id,
          name: u.name,
          role,
          accessRole,
          dept,
          email: u.email,
          initials: u.initials || u.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().substring(0, 2),
          active: u.is_active ?? true,
        };
      });

      setMembers(mapped);
    } catch (err) {
      console.error("Error fetching team members:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMembers();

    if (!supabase) return;
    const channel = supabase
      .channel("teams-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "users" },
        () => {
          fetchMembers();
        }
      )
      .subscribe();

    return () => {
      if (supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, [fetchMembers]);

  const filteredMembers = members.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "All" || m.dept === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* Header action bar */}
      <div className="flex-between">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Team Structure</h2>
        </div>
        <button type="button" className="btn btn-primary rounded-xl text-xs gap-1.5 h-10 px-4 cursor-pointer">
          <Plus size={16} />
          Invite Member
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search team by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50 focus:bg-indigo-500/[0.01]"
          />
        </div>

        {/* Dept Filters */}
        <div className="flex rounded-lg bg-white/[0.03] border border-white/[0.06] p-0.5 self-start sm:self-auto">
          {["All", "Leadership", "Engineering", "Design"].map((dept) => (
            <button
              key={dept}
              onClick={() => setDeptFilter(dept)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                deptFilter === dept
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-3">
          <Loader2 size={32} className="animate-spin text-indigo-500" />
          <span className="text-sm font-semibold">Loading team structure...</span>
        </div>
      ) : (
        /* Members Cards Grid */
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="glass-card p-6 flex flex-col justify-between h-[210px] relative group overflow-hidden"
              >
                <div>
                  {/* Header profile details */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-bold border border-white/[0.06]">
                          {member.initials}
                        </div>
                        {member.active && (
                          <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-slate-950" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white leading-none">{member.name}</h3>
                        <p className="text-[10px] text-slate-500 font-medium mt-1">{member.role}</p>
                      </div>
                    </div>

                    <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full border ${
                      member.dept === "Leadership"
                        ? "bg-purple-500/10 text-purple-400 border-purple-500/20"
                        : member.dept === "Design"
                        ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                        : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                    }`}>
                      {member.dept}
                    </span>
                  </div>

                  {/* Contact Specs */}
                  <div className="mt-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Mail size={13} className="text-slate-600 shrink-0" />
                      <span className="truncate">{member.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <ShieldCheck size={13} className="text-slate-600 shrink-0" />
                      <span>Access Tier: {member.accessRole}</span>
                    </div>
                  </div>
                </div>

                {/* Actions footer */}
                <div className="border-t border-white/[0.04] pt-3.5 mt-4 flex items-center justify-between text-[10px] text-slate-500">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={12} className="text-emerald-500" />
                    Verified
                  </span>
                  <button type="button" className="text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer">
                    Manage Roles
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredMembers.length === 0 && (
            <div className="col-span-full py-16 flex flex-col items-center justify-center text-center">
              <div className="h-12 w-12 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center text-slate-600 mb-4">
                <Users size={24} />
              </div>
              <h4 className="text-sm font-bold text-white">No members found</h4>
              <p className="text-xs text-slate-500 mt-1">Try expanding your search query.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}