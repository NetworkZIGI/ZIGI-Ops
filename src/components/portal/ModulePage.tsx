import { EmptyModuleState } from "@/components/portal/EmptyModuleState";

type ModulePageProps = {
  title: string;
  subtitle: string;
  stats: Array<{ label: string; value: string; hint?: string; tone?: "default" | "critical" | "warning" | "success" }>;
  rows?: Array<{ name: string; value: string; status: string }>;
};

export function ModulePage({ title, subtitle, stats, rows = [] }: ModulePageProps) {
  return (
    <div className="space-y-4">
      <section>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-sm text-[var(--muted-foreground)]">{subtitle}</p>
      </section>
      <EmptyModuleState />
    </div>
  );
}
