"use client";

import Link from "next/link";
import { Pin, PinOff } from "lucide-react";
import type { NetOpsModule } from "@/lib/module-registry";
import { cn } from "@/lib/cn";

type SidebarItemProps = {
  module: NetOpsModule;
  label: string;
  active: boolean;
  pinned: boolean;
  compact?: boolean;
  onTogglePinned: (moduleId: string) => void;
};

export function SidebarItem({
  module,
  label,
  active,
  pinned,
  compact,
  onTogglePinned,
}: SidebarItemProps) {
  const Icon = module.icon;

  return (
    <div
      data-testid={`sidebar-module-${module.id}`}
      className={cn(
        "group flex items-center gap-1 rounded-xl",
        active && "bg-blue-500/10 text-[var(--primary)]",
      )}
    >
      <Link
        href={module.path}
        title={compact ? label : undefined}
        className={cn(
          "flex min-w-0 flex-1 items-center gap-2 rounded-xl px-2 py-2 text-sm text-[var(--muted-foreground)] transition hover:bg-blue-500/10 hover:text-[var(--foreground)]",
          active && "font-medium text-[var(--primary)]",
          compact && "justify-center px-0",
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
        {!compact && <span className="truncate">{label}</span>}
      </Link>
      {!compact && (
        <button
          type="button"
          onClick={() => onTogglePinned(module.id)}
          className="mr-1 hidden rounded-lg p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)] group-hover:block"
          aria-label={pinned ? "Unpin module" : "Pin module"}
        >
          {pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  );
}
