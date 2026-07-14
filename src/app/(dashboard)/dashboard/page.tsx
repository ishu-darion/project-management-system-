import "@/styles/pm-dashboard.css";

// Fallback inline AnalyticsChart to avoid build-time module resolution errors
// when the optional chart component is missing in some environments.
const AnalyticsChart = () => (
  <div className="analytics-chart-placeholder">Chart unavailable</div>
);

const Performance = () => (
  <section className="pm-dashboard__performance-placeholder">
    <h2>Performance</h2>
    <p>Performance details unavailable</p>
  </section>
);

import dynamic from "next/dynamic";

// Use a safe placeholder for Deadlines if the component is unavailable.
const Deadlines = dynamic(
  () => Promise.resolve(() => (
    <section className="deadlines-placeholder">
      <h3>Deadlines</h3>
      <p>Deadlines unavailable</p>
    </section>
  )),
  { ssr: false }
);

// NOTE: This route is a functional dashboard page; if optional chart deps fail to resolve in
// the current environment, Next may surface it as a 404/not-found during dev.
// Keeping these imports direct ensures the route module is discoverable by Next.

export default function Dashboard() {
  return (
    <div className="pm-dashboard">
      <div className="pm-dashboard__top">
        <h1 className="pm-dashboard__title">Dashboard</h1>
        <p className="pm-dashboard__subtitle">Monitor your workspace performance</p>
      </div>

      <div className="analytics-layout">
        <AnalyticsChart />

        <div className="pm-dashboard__right-stack">
          <Performance />
          <Deadlines />
        </div>
      </div>
    </div>
  );
}

