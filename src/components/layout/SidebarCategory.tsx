"use client";

import { ChevronDown } from "lucide-react";
import type { NetOpsCategory, NetOpsModule } from "@/lib/module-registry";
import { SidebarItem } from "@/components/layout/SidebarItem";
import { cn } from "@/lib/cn";

type SidebarCategoryProps = {
  category: NetOpsCategory;
  modules: NetOpsModule[];
  labels: Record<string, string>;
  activePath: string;
  collapsed: boolean;
  pinned: string[];
  compact?: boolean;
  onToggleCollapsed: (categoryId: string) => void;
  onTogglePinned: (moduleId: string) => void;
};

export function SidebarCategory({
  category,
  modules,
  labels,
  activePath,
  collapsed,
  pinned,
  compact,
  onToggleCollapsed,
  onTogglePinned,
}: SidebarCategoryProps) {
  const Icon = category.icon;

  if (modules.length === 0) return null;

  return (
    <section data-testid={`sidebar-category-${category.id}`}>
      <button
        type="button"
        onClick={() => onToggleCollapsed(category.id)}
        className={cn(
          "mb-1 flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)] hover:bg-[var(--muted)]",
          compact && "justify-center px-0",
        )}
        title={compact ? category.label : undefined}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {!compact && (
          <>
            <span className="flex-1 truncate">{category.label}</span>
            <ChevronDown className={cn("h-3.5 w-3.5 transition", collapsed && "-rotate-90")} />
          </>
        )}
      </button>
      {!collapsed && !compact && (
        <div className="space-y-1 pl-2">
          {modules.map((item) => (
            <SidebarItem
              key={item.id}
              module={item}
              label={labels[item.id] ?? item.label}
              active={activePath === item.path}
              pinned={pinned.includes(item.id)}
              onTogglePinned={onTogglePinned}
            />
          ))}
        </div>
      )}
    </section>
  );
}
