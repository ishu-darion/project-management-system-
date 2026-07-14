"use client";

import {
  FolderKanban,
  CheckCircle2,
  Clock3,
  Users,
} from "lucide-react";

import StatCard from "./StatCard";

const stats = [
  {
    title: "Projects",
    value: 24,
    change: 12,
    icon: FolderKanban,
    color: "bg-blue-600",
  },
  {
    title: "Completed",
    value: 186,
    change: 8,
    icon: CheckCircle2,
    color: "bg-green-600",
  },
  {
    title: "In Progress",
    value: 37,
    change: -3,
    icon: Clock3,
    color: "bg-orange-500",
  },
  {
    title: "Team Members",
    value: 18,
    change: 15,
    icon: Users,
    color: "bg-violet-600",
  },
];

export default function StatsGrid() {
  return (
    <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <StatCard
          key={item.title}
          {...item}
        />
      ))}
    </section>
  );
}