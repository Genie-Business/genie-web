"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Newspaper,
  Quote,
  Briefcase,
  Mail,
  Image as ImageIcon,
  Settings,
  Users,
  ScrollText,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/server/actions";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products & services", icon: Package },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/testimonials", label: "Testimonials", icon: Quote },
  { href: "/admin/careers", label: "Careers", icon: Briefcase },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/media", label: "Media", icon: ImageIcon },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/users", label: "Users & roles", icon: Users },
  { href: "/admin/audit-log", label: "Audit log", icon: ScrollText },
];

export function AdminSidebar({ userName }: { userName: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-slate-heading/8 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-heading/8 px-6 py-5">
        <span className="font-display text-[15px] font-bold text-slate-heading">GenieApps</span>
        <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-teal-600">
          Admin
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "mb-0.5 flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium transition-colors",
                isActive ? "bg-teal-50 text-teal-700" : "text-slate-heading/70 hover:bg-paper hover:text-slate-heading"
              )}
            >
              <item.icon className="size-[18px] shrink-0" strokeWidth={1.8} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-heading/8 p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium text-slate-heading/60 hover:bg-paper hover:text-slate-heading"
        >
          <ExternalLink className="size-4" strokeWidth={1.8} />
          View live site
        </Link>
        <div className="mt-1 flex items-center justify-between rounded-lg px-3 py-2">
          <span className="truncate text-[13px] text-slate-heading/50">{userName}</span>
          <form action={logoutAction}>
            <button
              type="submit"
              aria-label="Sign out"
              className="flex size-7 items-center justify-center rounded-full text-slate-heading/50 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="size-3.5" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
