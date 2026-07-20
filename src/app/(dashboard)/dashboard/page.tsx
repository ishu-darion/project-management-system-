"use client";

import AnalyticsChart from "@/components/dashboard/AnalyticsChart";
import Performance from "@/components/dashboard/Performance";
import Deadlines from "@/components/dashboard/Deadlines";
import OverviewCard from "@/components/dashboard/OverviewCards";
import RecentProjects from "@/components/dashboard/RecentProjects";
import RecentTasks from "@/components/dashboard/RecentTasks";
import { FolderKanban, CheckSquare, Users, Calendar, Loader2 } from "lucide-react";
import { useDashboard } from "@/hooks/useDashboard";

export default function Dashboard() {
  const { stats, recentProjects, recentTasks, loading } = useDashboard();

  if (loading && recentProjects.length === 0) {
    return (
      <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overview Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <OverviewCard
          title="Active Projects"
          value={String(stats.activeProjects)}
          change="Live Sync"
          type="positive"
          description="Active projects in database"
          icon={FolderKanban}
        />
        <OverviewCard
          title="Tasks Completed"
          value={String(stats.tasksCompleted)}
          change="Live Sync"
          type="positive"
          description="Completed tasks"
          icon={CheckSquare}
        />
        <OverviewCard
          title="Team Members"
          value={String(stats.teamMembers)}
          change="Live Sync"
          type="neutral"
          description="Registered users"
          icon={Users}
        />
        <OverviewCard
          title="Upcoming Deadlines"
          value={String(stats.upcomingDeadlines)}
          change="Live Sync"
          type="negative"
          description="Tasks with active deadlines"
          icon={Calendar}
        />
      </div>

      {/* Analytics & Side Stack */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>

        <div className="flex flex-col gap-6">
          <Performance />
          <Deadlines />
        </div>
      </div>

      {/* Bottom Grid for Recent items */}
      <div className="grid gap-6 md:grid-cols-2">
        <RecentProjects projects={recentProjects} />
        <RecentTasks tasks={recentTasks} />
      </div>
    </div>
  );
}
