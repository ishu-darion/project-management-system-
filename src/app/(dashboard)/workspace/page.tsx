"use client";

import { useState } from "react";
import { Folder, Key, Network, ShieldAlert, Sparkles, Database, Plus } from "lucide-react";

export default function WorkspacePage() {
  const [name, setName] = useState("Darion Devs");

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex-between">
        <div>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Settings</p>
          <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Workspace Configuration</h2>
        </div>
        <button type="button" className="btn btn-primary h-10 px-4 rounded-xl text-xs gap-1.5">
          <Plus size={16} />
          Add Integration
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Workspace Card info */}
        <div className="glass-card p-6 flex flex-col justify-between h-[180px]">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles size={16} className="text-indigo-400" />
              Workspace Identity
            </h3>
            <p className="text-[11px] text-slate-500 mt-1">Configure company title and logo tags.</p>
          </div>

          <div className="space-y-1.5 mt-4">
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Company name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field h-9 text-xs rounded-lg bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
            />
          </div>
        </div>

        {/* Workspace integrations card */}
        <div className="md:col-span-2 glass-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Database size={16} className="text-indigo-400" />
            Active Integrations & Databases
          </h3>

          <div className="space-y-3.5 border-t border-white/[0.04] pt-4">
            {[
              { provider: "Supabase DB Service", detail: "Connected to PostgreSQL production cluster", status: "Active", icon: Key },
              { provider: "GitHub Organization hooks", detail: "Sync repository commits and issues", status: "Connected", icon: Network }
            ].map((srv) => (
              <div key={srv.provider} className="flex items-center justify-between p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.06] text-slate-400">
                    <srv.icon size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-none">{srv.provider}</h4>
                    <p className="text-[10px] text-slate-500 mt-1">{srv.detail}</p>
                  </div>
                </div>

                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {srv.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}