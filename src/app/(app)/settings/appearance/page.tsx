"use client";

import { useTheme } from "next-themes";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { SectionCard } from "@/components/portal/Primitives";

export default function SettingsAppearancePage() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="space-y-4">
      <SectionCard title="화면 설정" description="테마와 화면 표시 옵션">
        <div className="max-w-sm space-y-3">
          <p className="text-sm text-[var(--muted-foreground)]">
            테마 모드 (현재: {resolvedTheme === "dark" ? "Dark" : "Light"})
          </p>
          <ThemeToggle />
        </div>
      </SectionCard>
    </div>
  );
}
