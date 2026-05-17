"use client";

import Link from "next/link";
import { Settings } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function SidebarFooter() {
  return (
    <div className="border-t border-[var(--border)] p-3">
      <ThemeToggle />
      <Link
        href="/settings"
        className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[var(--muted-foreground)] transition hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
      >
        <Settings className="h-4 w-4" />
        <span>Settings</span>
      </Link>
    </div>
  );
}
