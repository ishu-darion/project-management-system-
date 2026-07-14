"use client";

const projects = [
  {
    name: "Darion PMS",
    progress: 82,
  },
  {
    name: "EmployPath",
    progress: 56,
  },
  {
    name: "Index0 AI",
    progress: 34,
  },
  {
    name: "Darion Cloud",
    progress: 69,
  },
];

export default function ProjectProgress() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-6 text-lg font-semibold">
        Project Progress
      </h2>

      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.name}>
            <div className="mb-2 flex justify-between">
              <span>{project.name}</span>

              <span>{project.progress}%</span>
            </div>

            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-3 rounded-full bg-blue-600"
                style={{
                  width: `${project.progress}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}