"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, LogOut } from "lucide-react";
import { Wordmark } from "@/components/brand/Wordmark";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/api/authlib";
import { isActive, NavItem, sidebarMain, sidebarWorkspace } from "@/types/config/dashboard-nav";



function NavList({ items, pathname }: { items: NavItem[]; pathname: string }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => {
        const active = isActive(pathname, item);
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-white/10 text-(--softWhite)"
                  : "text-(--slateGray) hover:bg-white/5 hover:text-(--softWhite)",
              )}
            >
              <Icon className={cn("h-4 w-4", active && "text-(--sunset)")} />
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onLogout() {
    setPending(true);
    await logout();
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-(--midnight) lg:flex">
      <div className="px-6 py-6">
        <Wordmark />
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        <NavList items={sidebarMain} pathname={pathname} />

        <p className="mb-2 mt-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-(--slateGray)">
          Workspace
        </p>
        <NavList items={sidebarWorkspace} pathname={pathname} />
      </nav>

      <div className="border-t border-white/10 p-3">
        <button
          type="button"
          onClick={onLogout}
          disabled={pending}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-(--slateGray) transition-colors hover:bg-white/5 hover:text-(--softWhite) disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
          Logout
        </button>
      </div>
    </aside>
  );
}