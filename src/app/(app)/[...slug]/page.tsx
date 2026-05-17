"use client";

import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { SectionCard } from "@/components/portal/Primitives";
import { getRuntimeCategories, getRuntimeModules } from "@/lib/runtime-modules";
import { useMenuStore } from "@/stores/menu-store";

export default function CustomModuleFallbackPage() {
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
  const active = runtimeModules.find((item) => item.path === pathname);

  if (!active) {
    return (
      <SectionCard title="페이지를 찾을 수 없습니다" description="경로에 맞는 메뉴가 존재하지 않습니다.">
        <p className="text-sm text-[var(--muted-foreground)]">설정 {" > "} 메뉴 구성에서 메뉴를 추가하거나 경로를 확인하세요.</p>
      </SectionCard>
    );
  }

  return (
    <div className="space-y-4">
      <SectionCard title={active.label} description={active.description}>
        <p className="text-sm text-[var(--muted-foreground)]">
          사용자 정의 메뉴 페이지입니다. 필요 시 이 경로에 전용 페이지를 구현해 기능을 확장하세요.
        </p>
        <p className="mt-2 text-xs text-[var(--muted-foreground)]">Path: {active.path}</p>
      </SectionCard>
    </div>
  );
}
