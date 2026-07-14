"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "./Navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="logo">DARION</div>

      <nav>
        {navigation
          // Keep sidebar scope aligned with what the old sidebar showed.
          .filter((item) =>
            [
              "Dashboard",
              "Projects",
              "Tasks",
              "Teams",
              "Reports",
              "Settings",
            ].includes(item.title)
          )
          .map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? "active" : undefined}
              >
                {item.title}
              </Link>
            );
          })}
      </nav>

      <div className="profile">
        <div className="avatar">U</div>

        <div>
          <h4>Administrator</h4>
          <p>Workspace</p>
        </div>
      </div>
    </aside>
  );
}

