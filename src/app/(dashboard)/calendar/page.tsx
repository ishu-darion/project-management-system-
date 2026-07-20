"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, MapPin, Loader2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase/client";
import { useAuth } from "@/hooks/useAuth";

interface Event {
  id: string;
  title: string;
  project: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: "deadline" | "meeting" | "milestone";
  location?: string;
  description?: string;
}

interface ProjectDropdownItem {
  id: string;
  name: string;
}

export default function CalendarPage() {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date()); // Defaults to current month/date
  const [events, setEvents] = useState<Event[]>([]);
  const [projects, setProjects] = useState<ProjectDropdownItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalDesc, setModalDesc] = useState("");
  const [modalDate, setModalDate] = useState("");
  const [modalTime, setModalTime] = useState("");
  const [modalLocation, setModalLocation] = useState("");
  const [modalProjectId, setModalProjectId] = useState("");
  const [modalType, setModalType] = useState<"meeting" | "milestone">("meeting");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Selected Day Agenda Detail
  const [selectedDay, setSelectedDay] = useState<number>(currentDate.getDate());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Days in current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Day of week of 1st day of month (0 = Sun, 1 = Mon, ..., 6 = Sat)
  const startDayOffset = new Date(year, month, 1).getDay();

  const monthYearString = currentDate.toLocaleString("default", { month: "long", year: "numeric" });

  const fetchCalendarData = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      // 1. Fetch Calendar Events
      const { data: calData, error: calError } = await supabase
        .from("calendar_events")
        .select("*, project:projects(name)");

      if (calError) throw calError;

      // 2. Fetch Tasks (to show as deadlines)
      const { data: taskData, error: taskError } = await supabase
        .from("tasks")
        .select("*, project:projects(name)")
        .not("due_date", "is", null);

      if (taskError) throw taskError;

      // 3. Fetch Projects for dropdown selection
      const { data: projData } = await supabase
        .from("projects")
        .select("id, name");

      if (projData) {
        setProjects(projData);
      }

      // Map Supabase events to local format
      const mappedCalEvents: Event[] = (calData || []).map((e) => {
        const startDateObj = new Date(e.start_time);
        return {
          id: e.id,
          title: e.title,
          project: e.project?.name || "General",
          date: e.start_time.split("T")[0],
          time: startDateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          type: e.description?.toLowerCase().includes("milestone") ? "milestone" : "meeting",
          location: e.location || "",
          description: e.description || "",
        };
      });

      const mappedTaskDeadlines: Event[] = (taskData || []).map((t) => {
        const dueDateObj = new Date(t.due_date);
        return {
          id: t.id,
          title: `Deadline: ${t.title}`,
          project: t.project?.name || "General",
          date: t.due_date.split("T")[0],
          time: t.due_date.includes("T")
            ? dueDateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            : "All Day",
          type: "deadline",
        };
      });

      setEvents([...mappedCalEvents, ...mappedTaskDeadlines]);
    } catch (err) {
      console.error("Error loading calendar details:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCalendarData();

    if (!supabase) return;
    const calChannel = supabase
      .channel("calendar-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "calendar_events" },
        () => {
          fetchCalendarData();
        }
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "tasks" },
        () => {
          fetchCalendarData();
        }
      )
      .subscribe();

    return () => {
      if (supabase) {
        supabase.removeChannel(calChannel);
      }
    };
  }, [fetchCalendarData]);

  const getEventsForDay = (day: number) => {
    const formattedDate = `${year}-${String(month + 1).padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
    return events.filter((event) => event.date === formattedDate);
  };

  const selectedFormattedDate = `${year}-${String(month + 1).padStart(2, "0")}-${selectedDay.toString().padStart(2, "0")}`;
  const selectedDayEvents = events.filter((e) => e.date === selectedFormattedDate);

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalTitle || !modalDate || !modalTime) {
      setSaveError("Title, Date, and Time are required.");
      return;
    }
    if (!user) {
      setSaveError("You must be logged in to create events.");
      return;
    }
    if (!supabase) return;

    try {
      setSaving(true);
      setSaveError(null);

      // Create start & end ISO strings
      const startDateTimeStr = `${modalDate}T${modalTime}:00`;
      const startDateTime = new Date(startDateTimeStr);
      // Default end time to 1 hour later
      const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000);

      const descriptionSuffix = modalType === "milestone" ? " [milestone]" : "";

      const insertPayload = {
        title: modalTitle.trim(),
        description: (modalDesc.trim() + descriptionSuffix).trim(),
        start_time: startDateTime.toISOString(),
        end_time: endDateTime.toISOString(),
        location: modalLocation.trim() || null,
        project_id: modalProjectId || null,
        creator_id: user.id,
        color: modalType === "milestone" ? "#10b981" : "#6366f1",
      };

      const { error } = await supabase.from("calendar_events").insert(insertPayload);

      if (error) throw error;

      // Reset modal fields & close
      setModalTitle("");
      setModalDesc("");
      setModalDate("");
      setModalTime("");
      setModalLocation("");
      setModalProjectId("");
      setIsModalOpen(false);
      fetchCalendarData();
    } catch (err: any) {
      console.error("Save event failed:", err);
      setSaveError(err.message || "Failed to create calendar event.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      {/* Calendar Grid */}
      <div className="lg:col-span-3 space-y-4">
        {/* Header month year selector */}
        <div className="flex-between">
          <div>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Workspace</p>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-1">Calendar Schedule</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex rounded-lg bg-white/[0.03] border border-white/[0.06] p-0.5">
              <button
                type="button"
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
                onClick={() => {
                  setCurrentDate(new Date(year, month - 1, 1));
                  setSelectedDay(1);
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
                onClick={() => {
                  setCurrentDate(new Date(year, month + 1, 1));
                  setSelectedDay(1);
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setModalDate(`${year}-${String(month + 1).padStart(2, "0")}-${selectedDay.toString().padStart(2, "0")}`);
                setIsModalOpen(true);
              }}
              className="btn btn-primary rounded-xl text-xs gap-1.5 h-10 px-4 cursor-pointer"
            >
              <Plus size={16} />
              Add Event
            </button>
          </div>
        </div>

        {/* Days of week */}
        <div className="glass-card p-6">
          <div className="flex-between mb-4">
            <h3 className="text-sm font-bold text-white">{monthYearString}</h3>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500 mb-2">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          {/* Monthly Days Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-2">
              <Loader2 size={24} className="animate-spin text-indigo-500" />
              <span className="text-xs">Loading dates...</span>
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-2">
              {/* Blank offsets */}
              {Array.from({ length: startDayOffset }).map((_, i) => (
                <div key={`blank-${i}`} className="h-16 sm:h-20 rounded-lg bg-transparent" />
              ))}

              {/* Calendar dates */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dayEvents = getEventsForDay(day);
                const isSelected = day === selectedDay;
                const isTodayObj = new Date();
                const isToday =
                  day === isTodayObj.getDate() &&
                  month === isTodayObj.getMonth() &&
                  year === isTodayObj.getFullYear();

                return (
                  <div
                    key={`day-${day}`}
                    onClick={() => setSelectedDay(day)}
                    className={`h-16 sm:h-20 rounded-xl border p-2 flex flex-col justify-between transition-all relative group cursor-pointer ${
                      isSelected
                        ? "bg-indigo-600/20 border-indigo-500"
                        : isToday
                        ? "bg-indigo-600/10 border-indigo-500/40 hover:bg-white/[0.03]"
                        : "bg-white/[0.01] border-white/[0.04] hover:bg-white/[0.03]"
                    }`}
                  >
                    <span className={`text-xs font-bold leading-none ${isSelected ? "text-indigo-300" : isToday ? "text-indigo-400" : "text-slate-400"}`}>
                      {day}
                    </span>

                    {/* Event indicators */}
                    {dayEvents.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {dayEvents.map((event) => (
                          <div
                            key={event.id}
                            className={`h-1.5 w-1.5 rounded-full ${
                              event.type === "deadline"
                                ? "bg-red-500 shadow-sm shadow-red-500/50"
                                : event.type === "meeting"
                                ? "bg-indigo-500 shadow-sm shadow-indigo-500/50"
                                : "bg-emerald-500 shadow-sm shadow-emerald-500/50"
                            }`}
                            title={`${event.project}: ${event.title}`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Sidebar agenda detail list */}
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mt-1.5">
            <CalendarIcon size={16} className="text-indigo-400" />
            Schedule Agenda
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">
            Events scheduled for {new Date(year, month, selectedDay).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}.
          </p>
        </div>

        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
          {selectedDayEvents.map((event) => (
            <div
              key={event.id}
              className="glass-card p-4 flex flex-col gap-3 relative overflow-hidden"
            >
              {/* Visual type tag bar indicator */}
              <div className={`absolute top-0 bottom-0 left-0 w-1 ${
                event.type === "deadline"
                  ? "bg-red-500"
                  : event.type === "meeting"
                  ? "bg-indigo-500"
                  : "bg-emerald-500"
              }`} />

              <div>
                <div className="flex-between">
                  <span className="text-[9px] text-slate-500 font-semibold">{event.project}</span>
                  <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                    event.type === "deadline"
                      ? "bg-red-500/10 text-red-400"
                      : event.type === "meeting"
                      ? "bg-indigo-500/10 text-indigo-400"
                      : "bg-emerald-500/10 text-emerald-400"
                  }`}>
                    {event.type}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white mt-2 leading-relaxed">{event.title}</h4>
                {event.description && (
                  <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                    {event.description.replace(" [milestone]", "")}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-1 text-[10px] text-slate-400 border-t border-white/[0.03] pt-2">
                <div className="flex items-center gap-1">
                  <Clock size={11} className="text-slate-600" />
                  <span>{event.time}</span>
                </div>
                {event.location && (
                  <div className="flex items-center gap-1">
                    <MapPin size={11} className="text-slate-600" />
                    <span className="truncate max-w-[100px]">{event.location}</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {selectedDayEvents.length === 0 && (
            <div className="py-12 text-center border border-dashed border-white/[0.04] rounded-2xl p-4">
              <p className="text-xs text-slate-600 font-medium">No events for this date</p>
              <button
                type="button"
                onClick={() => {
                  setModalDate(`${year}-${String(month + 1).padStart(2, "0")}-${selectedDay.toString().padStart(2, "0")}`);
                  setIsModalOpen(true);
                }}
                className="mt-2 text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
              >
                Create an Event
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md glass-card p-6 relative border border-white/10"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute right-4 top-4 p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>

              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <CalendarIcon size={18} className="text-indigo-400" />
                Schedule New Event
              </h3>

              <form onSubmit={handleAddEvent} className="space-y-4">
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold">Title</label>
                  <input
                    type="text"
                    required
                    value={modalTitle}
                    onChange={(e) => setModalTitle(e.target.value)}
                    placeholder="e.g. Sprint Planning Session"
                    className="input-field h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold">Description</label>
                  <textarea
                    value={modalDesc}
                    onChange={(e) => setModalDesc(e.target.value)}
                    placeholder="Provide details about the meeting..."
                    rows={2}
                    className="w-full p-3 rounded-xl border border-white/[0.06] bg-slate-900/60 text-xs text-white outline-none focus:border-indigo-500/50"
                  />
                </div>

                {/* Row: Date + Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-semibold">Date</label>
                    <input
                      type="date"
                      required
                      value={modalDate}
                      onChange={(e) => setModalDate(e.target.value)}
                      className="input-field h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-semibold">Time</label>
                    <input
                      type="time"
                      required
                      value={modalTime}
                      onChange={(e) => setModalTime(e.target.value)}
                      className="input-field h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                    />
                  </div>
                </div>

                {/* Type Selection */}
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold block mb-1">Type</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                      <input
                        type="radio"
                        name="eventType"
                        checked={modalType === "meeting"}
                        onChange={() => setModalType("meeting")}
                        className="accent-indigo-500"
                      />
                      Meeting
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-300">
                      <input
                        type="radio"
                        name="eventType"
                        checked={modalType === "milestone"}
                        onChange={() => setModalType("milestone")}
                        className="accent-emerald-500"
                      />
                      Milestone
                    </label>
                  </div>
                </div>

                {/* Project selector */}
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold">Related Project (Optional)</label>
                  <select
                    value={modalProjectId}
                    onChange={(e) => setModalProjectId(e.target.value)}
                    className="w-full h-10 rounded-xl border border-white/[0.06] bg-slate-900 text-xs text-white outline-none px-3 focus:border-indigo-500/50"
                  >
                    <option value="">General (No project)</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold">Location / Link</label>
                  <input
                    type="text"
                    value={modalLocation}
                    onChange={(e) => setModalLocation(e.target.value)}
                    placeholder="e.g. Google Meet, Room 402"
                    className="input-field h-10 text-xs rounded-xl bg-white/[0.02] border-white/[0.06] focus:border-indigo-500/50"
                  />
                </div>

                {saveError && (
                  <p className="text-xs text-red-400 font-medium">{saveError}</p>
                )}

                {/* Save button */}
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full btn btn-primary h-10 rounded-xl text-xs gap-1.5 font-bold cursor-pointer"
                >
                  {saving ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Event"
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}