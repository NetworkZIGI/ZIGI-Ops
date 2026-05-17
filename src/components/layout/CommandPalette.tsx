"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getRuntimeCategories, getRuntimeModules } from "@/lib/runtime-modules";
import { useMenuStore } from "@/stores/menu-store";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const {
    customCategories,
    deletedBuiltInCategories,
    customModules,
    deletedBuiltInModules,
    categoryIcons,
    moduleIcons,
    hiddenCategories,
    hiddenModules,
  } = useMenuStore();
  const runtimeModules = useMemo(
    () => {
      const runtimeCategories = getRuntimeCategories(
        customCategories,
        deletedBuiltInCategories,
        categoryIcons,
      );
      const visibleCategoryIds = new Set(
        runtimeCategories.filter((item) => !hiddenCategories.includes(item.id)).map((item) => item.id),
      );
      return getRuntimeModules(customModules, deletedBuiltInModules, runtimeCategories, moduleIcons).filter(
        (item) => !hiddenModules.includes(item.id) && visibleCategoryIds.has(item.categoryId),
      );
    },
    [
      customCategories,
      deletedBuiltInCategories,
      customModules,
      deletedBuiltInModules,
      categoryIcons,
      moduleIcons,
      hiddenCategories,
      hiddenModules,
    ],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return runtimeModules.slice(0, 8);
    const text = query.toLowerCase();
    return runtimeModules.filter((item) => `${item.label} ${item.description}`.toLowerCase().includes(text)).slice(0, 8);
  }, [query, runtimeModules]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/35 p-4 pt-28" onClick={() => setOpen(false)}>
      <div className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--muted-foreground)]" />
          <input
            autoFocus
            className="w-full bg-transparent outline-none placeholder:text-[var(--muted-foreground)]"
            placeholder="모듈, 기능, 설명 검색"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-[var(--muted)]"
              >
                <Icon className="h-4 w-4 text-[var(--muted-foreground)]" />
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
