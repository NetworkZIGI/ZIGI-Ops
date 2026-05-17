"use client";

import { Bell, Command, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { getRuntimeCategories, getRuntimeModules } from "@/lib/runtime-modules";
import { useMenuStore } from "@/stores/menu-store";

export function Topbar() {
  const pathname = usePathname();
  const {
    customCategories,
    deletedBuiltInCategories,
    customModules,
    deletedBuiltInModules,
    categoryIcons,
    moduleIcons,
  } = useMenuStore();
  const runtimeCategories = useMemo(
    () => getRuntimeCategories(customCategories, deletedBuiltInCategories, categoryIcons),
    [customCategories, deletedBuiltInCategories, categoryIcons],
  );
  const runtimeModules = useMemo(
    () => getRuntimeModules(customModules, deletedBuiltInModules, runtimeCategories, moduleIcons),
    [customModules, deletedBuiltInModules, runtimeCategories, moduleIcons],
  );
  const normalizedPath = pathname === "/" ? "/dashboard" : pathname;
  const activeModule = runtimeModules.find((item) => item.path === normalizedPath);
  const criticalCount = 0;

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/85 px-4 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-xl border border-[var(--border)] p-2 lg:hidden" aria-label="Open menu">
          <Menu className="h-4 w-4" />
        </button>
        <div>
          <p className="text-xs text-[var(--muted-foreground)]">Network Operations Portal</p>
          <h1 className="text-lg font-semibold">{activeModule?.label ?? "종합 대시보드"}</h1>
        </div>
      </div>

      <div className="hidden w-full max-w-md items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm text-[var(--muted-foreground)] md:flex">
        <Search className="h-4 w-4" />
        <span className="flex-1">장비명, IP, 알람 ID 검색</span>
        <kbd className="flex items-center gap-1 rounded-md bg-[var(--muted)] px-1.5 py-0.5 text-xs">
          <Command className="h-3 w-3" />K
        </kbd>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-xl border border-[var(--border)] bg-[var(--card)] p-2" aria-label="Alerts">
          <Bell className="h-4 w-4" />
          {criticalCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-semibold text-white">
              {criticalCount}
            </span>
          )}
        </button>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium">NOC Operator</p>
          <p className="text-xs text-[var(--muted-foreground)]">L2 Response</p>
        </div>
      </div>
    </header>
  );
}
