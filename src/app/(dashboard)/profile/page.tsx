"use client";

import { useState, useEffect } from "react";
import { User, Mail, Save, Camera, Loader2, Phone } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export default function ProfilePage() {
  const { user, refetchProfile, loading } = useAuth();
  
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Sync inputs with user context profile once loaded
  useEffect(() => {
    if (user) {
      setNameInput(user.name || "");
      setEmailInput(user.email || "");
      setPhoneInput(user.phone || "");
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !supabase) return;

    try {
      setSaving(true);
      setError(null);
      setSuccessMsg(null);

      // Recalculate initials
      const initials = nameInput
        .trim()
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .substring(0, 2);

      const { error: dbError } = await supabase
        .from("users")
        .update({
          name: nameInput.trim(),
          phone: phoneInput.trim() || null,
          initials: initials || null,
        })
        .eq("id", user.id);

      if (dbError) throw dbError;

      // Update name in Supabase auth metadata as well (optional but good practice)
      await supabase.auth.updateUser({
        data: { name: nameInput.trim() }
      });

      setSuccessMsg("Profile details updated successfully.");
      
      // Force AuthProvider to refetch the updated profile so the Sidebar syncs instantly
      await refetchProfile();
    } catch (err: any) {
      console.error("Update profile failed:", err);
      setError(err.message || "Failed to save profile changes.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-3">
        <Loader2 size={32} className="animate-spin text-indigo-500" />
        <span className="text-sm font-semibold">Loading profile...</span>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Account</p>
        <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Profile Details</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Avatar Card */}
        <div className="glass-card p-6 flex flex-col items-center text-center h-fit">
          <div className="relative group cursor-pointer">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-white text-2xl font-bold border-2 border-white/10 group-hover:opacity-75 transition-opacity">
              {user?.initials || "AD"}
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={18} className="text-white" />
            </div>
          </div>
          <h3 className="text-sm font-bold text-white mt-4">{user?.name || "Admin"}</h3>
          <p className="text-[10px] text-slate-500 font-medium mt-1">Super Admin</p>
        </div>

        {/* Form Fields Card */}
        <div className="md:col-span-2 glass-card p-6 space-y-5">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <User size={16} className="text-indigo-400" />
            General Information
          </h3>

          <form onSubmit={handleSave} className="space-y-4 border-t border-white/[0.04] pt-4">
            {/* Name field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400">Full Name</label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="input-field h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
              />
            </div>

            {/* Email field (Disabled/Readonly) */}
            <div className="space-y-1.5 opacity-70">
              <label className="block text-xs font-semibold text-slate-400">Email address (cannot be changed)</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  disabled
                  value={emailInput}
                  className="input-field pl-9 h-10 text-xs rounded-xl bg-white/[0.01] border-white/[0.04] cursor-not-allowed"
                />
              </div>
            </div>

            {/* Phone field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-400">Phone Number</label>
              <div className="relative">
                <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="e.g. +1 (555) 000-0000"
                  className="input-field pl-9 h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                />
              </div>
            </div>

            {error && (
              <div className="text-xs text-red-400 font-medium bg-red-500/10 border border-red-500/20 p-3 rounded-xl">
                {error}
              </div>
            )}

            {successMsg && (
              <div className="text-xs text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl">
                {successMsg}
              </div>
            )}

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary h-10 px-4 rounded-xl text-xs gap-1.5 self-end flex ml-auto cursor-pointer"
            >
              {saving ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={14} />
                  Save Details
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}