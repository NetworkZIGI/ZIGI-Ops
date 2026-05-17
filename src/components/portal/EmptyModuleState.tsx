export function EmptyModuleState({
  title = "준비 중",
  description = "이 영역은 추후 실제 데이터/기능으로 구현 예정입니다.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-10">
      <div className="mx-auto max-w-2xl space-y-3 text-center">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-[var(--muted-foreground)]">{description}</p>
        <div className="h-48 rounded-xl bg-[var(--muted)]" />
      </div>
    </section>
  );
}
