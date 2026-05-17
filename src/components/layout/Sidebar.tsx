"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Network, Search } from "lucide-react";
import type { NetOpsCategory } from "@/lib/module-registry";
import { getRuntimeCategories, getRuntimeModules } from "@/lib/runtime-modules";
import { SidebarCategory } from "@/components/layout/SidebarCategory";
import { SidebarFooter } from "@/components/layout/SidebarFooter";
import { SidebarItem } from "@/components/layout/SidebarItem";
import { useMenuStore } from "@/stores/menu-store";

export function Sidebar() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const pathname = usePathname();
  const {
    categoryOrder,
    hiddenCategories,
    hiddenModules,
    moduleOrder,
    customLabels,
    categoryIcons,
    moduleIcons,
    pinned,
    collapsed,
    customCategories,
    deletedBuiltInCategories,
    customModules,
    deletedBuiltInModules,
    toggleCollapsed,
    togglePinned,
  } = useMenuStore();
  if (!mounted) {
    return (
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[var(--border)] bg-[var(--card)] lg:flex lg:flex-col xl:w-80" />
    );
  }
  const runtimeCategories = getRuntimeCategories(
    customCategories,
    deletedBuiltInCategories,
    categoryIcons,
  );
  const runtimeModules = getRuntimeModules(
    customModules,
    deletedBuiltInModules,
    runtimeCategories,
    moduleIcons,
  );
  const visibleCategoryIds = new Set(
    runtimeCategories.filter((item) => !hiddenCategories.includes(item.id)).map((item) => item.id),
  );

  const activePath = pathname === "/" ? "/dashboard" : pathname;
  const visibleCategories = categoryOrder
    .map((id) => runtimeCategories.find((category) => category.id === id))
    .filter((category): category is NetOpsCategory =>
      Boolean(category && !hiddenCategories.includes(category.id)),
    );
  const pinnedModules = pinned
    .map((id) => runtimeModules.find((module) => module.id === id))
    .filter(
      (module): module is (typeof runtimeModules)[number] =>
        Boolean(
          module &&
            !hiddenModules.includes(module.id) &&
            visibleCategoryIds.has(module.categoryId),
        ),
    );

  return (
    <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[var(--border)] bg-[var(--card)] lg:flex lg:flex-col xl:w-80">
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <Network className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">ZIGI NetOps</p>
            <p className="text-xs text-[var(--muted-foreground)]">Detect. Triage. Resolve.</p>
          </div>
        </div>
        <label className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--muted)] px-3 py-2 text-sm text-[var(--muted-foreground)]">
          <Search className="h-4 w-4" />
          <input
            className="w-full bg-transparent outline-none placeholder:text-[var(--muted-foreground)]"
            placeholder="장비, IP, 알람 검색"
          />
        </label>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {pinnedModules.length > 0 && (
          <section>
            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
              Pinned
            </p>
            <div className="space-y-1">
              {pinnedModules.map((item) => (
                <SidebarItem
                  key={item.id}
                  module={item}
                  label={customLabels[item.id] ?? item.label}
                  active={activePath === item.path}
                  pinned
                  onTogglePinned={togglePinned}
                />
              ))}
            </div>
          </section>
        )}

        {visibleCategories.map((category) => {
          const orderedModules = (moduleOrder[category.id] ?? [])
            .map((id) => runtimeModules.find((module) => module.id === id))
            .filter(
              (module): module is (typeof runtimeModules)[number] =>
                Boolean(module && !hiddenModules.includes(module.id)),
            );

          return (
            <SidebarCategory
              key={category.id}
              category={category}
              modules={orderedModules}
              labels={customLabels}
              activePath={activePath}
              collapsed={collapsed.includes(category.id)}
              pinned={pinned}
              onToggleCollapsed={toggleCollapsed}
              onTogglePinned={togglePinned}
            />
          );
        })}
      </nav>

      <SidebarFooter />
    </aside>
  );
}
