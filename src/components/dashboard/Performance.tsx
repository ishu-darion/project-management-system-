"use client";

import { Activity } from "lucide-react";
import { motion } from "framer-motion";

const members = [
  { role: "Engineering Team", score: "92%", color: "from-indigo-500 to-indigo-600" },
  { role: "Product Design", score: "86%", color: "from-cyan-400 to-cyan-500" },
  { role: "Growth Marketing", score: "78%", color: "from-purple-500 to-purple-600" },
  { role: "Customer Operations", score: "90%", color: "from-emerald-400 to-emerald-500" },
];

export default function Performance() {
  return (
    <div className="glass-card p-6 flex flex-col justify-between h-[215px]">
      <div>
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Activity size={16} className="text-indigo-400" />
          Team Velocity
        </h3>
        <p className="text-[11px] text-slate-500 mt-1">
          Weekly sprint target completion rates.
        </p>
      </div>

      <div className="space-y-3.5 mt-4">
        {members.map((member) => (
          <div key={member.role} className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-medium">{member.role}</span>
              <span className="text-white font-bold">{member.score}</span>
            </div>
            
            {/* Custom progress track */}
            <div className="h-1.5 w-full rounded-full bg-white/[0.04] overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: member.score }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`h-full rounded-full bg-gradient-to-r ${member.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}