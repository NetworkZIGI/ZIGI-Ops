import { cn } from "@/lib/cn";

export function SectionCard({
  title,
  description,
  right,
  children,
  className,
}: {
  title: string;
  description?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4", className)}>
      <header className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {description ? <p className="text-sm text-[var(--muted-foreground)]">{description}</p> : null}
        </div>
        {right}
      </header>
      {children}
    </section>
  );
}

export function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "default" | "critical" | "warning" | "success";
}) {
  const toneClass =
    tone === "critical"
      ? "text-[var(--critical)]"
      : tone === "warning"
        ? "text-[var(--warning)]"
        : tone === "success"
          ? "text-[var(--success)]"
          : "text-[var(--foreground)]";

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
      <p className={cn("mt-1 text-2xl font-bold", toneClass)}>{value}</p>
      {hint ? <p className="mt-1 text-xs text-[var(--muted-foreground)]">{hint}</p> : null}
    </article>
  );
}

export function StatusPill({ value }: { value: string }) {
  const lower = value.toLowerCase();
  const tone =
    lower.includes("critical") || lower.includes("down")
      ? "bg-red-500/15 text-red-500"
      : lower.includes("warning") || lower.includes("degraded")
        ? "bg-amber-500/15 text-amber-500"
        : lower.includes("healthy") || lower.includes("resolved")
          ? "bg-emerald-500/15 text-emerald-500"
          : "bg-slate-500/15 text-slate-500";

  return <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-medium", tone)}>{value}</span>;
}

export function KeyValueRows({
  rows,
}: {
  rows: Array<{ label: string; value: string | number; tone?: "default" | "critical" | "warning" | "success" }>;
}) {
  return (
    <div className="space-y-2">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between rounded-lg bg-[var(--muted)] px-3 py-2 text-sm">
          <span className="text-[var(--muted-foreground)]">{row.label}</span>
          <span
            className={cn(
              "font-medium",
              row.tone === "critical" && "text-[var(--critical)]",
              row.tone === "warning" && "text-[var(--warning)]",
              row.tone === "success" && "text-[var(--success)]",
            )}
          >
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}
