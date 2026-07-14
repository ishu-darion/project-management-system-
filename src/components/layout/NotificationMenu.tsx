"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotificationMenu() {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-xl"
    >
      <Bell className="h-5 w-5" />
    </Button>
  );
}