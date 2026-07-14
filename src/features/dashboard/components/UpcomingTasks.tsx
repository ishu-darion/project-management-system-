"use client";

const tasks = [
  {
    title: "Finish Dashboard UI",
    priority: "High",
  },
  {
    title: "Deploy Backend",
    priority: "Medium",
  },
  {
    title: "Review Sprint",
    priority: "Low",
  },
];

export default function UpcomingTasks() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-5 text-lg font-semibold">
        Upcoming Tasks
      </h2>

      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.title}
            className="rounded-xl border p-4"
          >
            <h3 className="font-medium">
              {task.title}
            </h3>

            <span className="mt-2 inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">
              {task.priority}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}