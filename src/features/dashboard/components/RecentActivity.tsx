"use client";

const activity = [
  "New project created",
  "Task completed",
  "Sprint updated",
  "Meeting scheduled",
  "New member joined",
];

export default function RecentActivity() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-6 text-lg font-semibold">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activity.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3"
          >
            <div className="h-3 w-3 rounded-full bg-blue-600" />

            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
