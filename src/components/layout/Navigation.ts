import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  CalendarDays,
  Users,
  BarChart3,
  Settings,
  UserCircle,
  Bell,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
}

export interface NavigationGroup {
  label: string;
  items: NavigationItem[];
}

export const navigationGroups: NavigationGroup[] = [
  {
    label: "Main",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { title: "Projects", href: "/projects", icon: FolderKanban },
      { title: "Tasks", href: "/tasks", icon: CheckSquare, badge: 3 },
    ],
  },
  {
    label: "Workspace",
    items: [
      { title: "Teams", href: "/teams", icon: Users },
      { title: "Calendar", href: "/calendar", icon: CalendarDays },
      { title: "Reports", href: "/reports", icon: BarChart3 },
      { title: "Notifications", href: "/notifications", icon: Bell, badge: 5 },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Profile", href: "/profile", icon: UserCircle },
      { title: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

// Flat list for backward compatibility
export const navigation: NavigationItem[] = navigationGroups.flatMap((g) => g.items);