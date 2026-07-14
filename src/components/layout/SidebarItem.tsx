"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavigationItem } from "./Navigation";

interface Props {
  item: NavigationItem;
  collapsed: boolean;
}

export default function SidebarItem({
  item,
  collapsed,
}: Props) {
  const pathname = usePathname();

  const active = pathname === item.href;

  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={`
      flex
      items-center
      gap-3
      rounded-xl
      px-4
      py-3
      transition-all
      duration-200

      ${
        active
          ? "bg-blue-600 text-white shadow-lg"
          : "hover:bg-slate-100 dark:hover:bg-slate-800"
      }
      `}
    >
      <Icon size={20} />

      {!collapsed && (
        <span className="font-medium">
          {item.title}
        </span>
      )}
    </Link>
  );
}