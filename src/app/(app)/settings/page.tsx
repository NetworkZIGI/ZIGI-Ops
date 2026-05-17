import Link from "next/link";
import { SectionCard } from "@/components/portal/Primitives";

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <SectionCard title="설정">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href="/settings/menu"
            className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-4 transition hover:bg-blue-500/10"
          >
            <h3 className="font-semibold">메뉴 구성</h3>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">사이드바 메뉴 표시/순서/별칭/핀 설정</p>
          </Link>
          <Link
            href="/settings/appearance"
            className="rounded-xl border border-[var(--border)] bg-[var(--muted)] p-4 transition hover:bg-blue-500/10"
          >
            <h3 className="font-semibold">화면 설정</h3>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">테마 및 화면 밀도 설정</p>
          </Link>
        </div>
      </SectionCard>
    </div>
  );
}
