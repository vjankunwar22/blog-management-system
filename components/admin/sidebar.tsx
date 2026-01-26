"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Session } from "next-auth";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Images,
  BarChart3,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Posts",
    href: "/admin/posts",
    icon: FileText,
  },
  {
    label: "Comments",
    href: "/admin/comments",
    icon: MessageSquare,
  },
  {
    label: "Media",
    href: "/admin/media",
    icon: Images,
  },
  {
    label: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
];

interface AdminSidebarProps {
  user: Session["user"];
}

export default function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();

  const adminMenuItems = [
    ...menuItems,
    ...(user?.role === "ADMIN"
      ? [
          {
            label: "Users",
            href: "/admin/users",
            icon: Users,
          },
          {
            label: "Settings",
            href: "/admin/settings",
            icon: Settings,
          },
        ]
      : []),
  ];

  return (
    <aside className="w-64 border-r border-border bg-card">
      <div className="p-6">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
            B
          </div>
          <span className="text-lg font-bold">BlogHub</span>
        </Link>
      </div>

      <nav className="space-y-1 px-3">
        {adminMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4 mt-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-muted-foreground px-3">
            USER
          </div>
          <div className="px-3 py-2">
            <p className="text-sm font-medium text-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
