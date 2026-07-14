"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

export default function UserMenu() {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-background px-3 py-2">
      <Avatar>
        <AvatarImage src="" />

        <AvatarFallback>PD</AvatarFallback>
      </Avatar>

      <div className="hidden md:block">
        <p className="font-medium">
          Pavan
        </p>

        <p className="text-xs text-muted-foreground">
          Super Admin
        </p>
      </div>
    </div>
  );
}