import { ModulePage } from "@/components/portal/ModulePage";

export default function AlertsIncidentsPage() {
  return (
    <ModulePage
      title="인시던트 티켓"
      subtitle="이슈 대응 티켓 상태 및 타임라인"
      stats={[
        { label: "Open Tickets", value: "12" },
        { label: "P1 Incidents", value: "2", tone: "critical" },
        { label: "MTTR (7d)", value: "22m" },
        { label: "Escalated", value: "3", tone: "warning" },
      ]}
      rows={[
        { name: "INC-4821", value: "Core uplink congestion", status: "investigating" },
        { name: "INC-4823", value: "AP outage 7F", status: "open" },
        { name: "INC-4799", value: "VPN loss spike", status: "acknowledged" },
      ]}
    />
  );
}
