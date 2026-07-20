"use client";

import { useState } from "react";
import { Settings, Bell, Shield, Keyboard, ToggleLeft, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [mfa, setMfa] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Preferences & Settings</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Navigation Sidebar */}
        <div className="glass-card p-4 space-y-1 h-fit">
          {[
            { label: "General & Branding", active: true },
            { label: "Security & Keys", active: false },
            { label: "Integrations", active: false },
            { label: "Billing plan", active: false }
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                item.active
                  ? "bg-indigo-600/15 text-indigo-300 border border-indigo-500/20"
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="md:col-span-2 space-y-6">
          {/* Notifications config */}
          <section className="glass-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Bell size={16} className="text-indigo-400" />
              Notifications
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Choose how you want to be notified of updates, mentions, and project changes.
            </p>

            <div className="flex-between border-t border-white/[0.04] pt-4 mt-4">
              <div>
                <p className="text-xs font-bold text-slate-300">Email Alerts</p>
                <p className="text-[10px] text-slate-500 mt-1">Send summary logs once per day.</p>
              </div>
              <button
                type="button"
                onClick={() => setNotifications(!notifications)}
                className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                  notifications ? "bg-indigo-600" : "bg-white/[0.08]"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    notifications ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Security Config */}
          <section className="glass-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield size={16} className="text-indigo-400" />
              Security
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Configure multi-factor authentication (MFA) and single sign-on constraints.
            </p>

            <div className="flex-between border-t border-white/[0.04] pt-4 mt-4">
              <div>
                <p className="text-xs font-bold text-slate-300">Two-Factor Authentication (2FA)</p>
                <p className="text-[10px] text-slate-500 mt-1">Require mobile authenticator verification.</p>
              </div>
              <button
                type="button"
                onClick={() => setMfa(!mfa)}
                className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                  mfa ? "bg-indigo-600" : "bg-white/[0.08]"
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                    mfa ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}