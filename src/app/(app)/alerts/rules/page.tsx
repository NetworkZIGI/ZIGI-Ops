import { ModulePage } from "@/components/portal/ModulePage";

export default function AlertsRulesPage() {
  return (
    <ModulePage
      title="알람 규칙"
      subtitle="임계치/상관관계 규칙을 관리"
      stats={[
        { label: "Rules", value: "46" },
        { label: "Enabled", value: "39", tone: "success" },
        { label: "Noisy Rules", value: "4", tone: "warning" },
        { label: "Suppressed", value: "3" },
      ]}
      rows={[
        { name: "If utilization > 90%", value: "5m sustained", status: "enabled" },
        { name: "If tunnel loss > 2%", value: "10m sustained", status: "enabled" },
        { name: "AP heartbeat missed", value: "2 checks", status: "enabled" },
      ]}
    />
  );
}
