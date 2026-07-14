"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function QuickCreate() {
  return (
    <Button
      className="rounded-xl"
      size="sm"
    >
      <Plus className="mr-2 h-4 w-4" />
      New
    </Button>
  );
}