import { ModulePage } from "@/components/portal/ModulePage";

export default function AlertsRunbooksPage() {
  return (
    <ModulePage
      title="런북"
      subtitle="반복 장애 대응 절차 표준화"
      stats={[
        { label: "Runbooks", value: "31" },
        { label: "Auto-Linked", value: "18", tone: "success" },
        { label: "Needs Update", value: "5", tone: "warning" },
        { label: "Last Review", value: "3d ago" },
      ]}
      rows={[
        { name: "Core Congestion Playbook", value: "v2.3", status: "healthy" },
        { name: "AP Outage Isolation", value: "v1.9", status: "healthy" },
        { name: "VPN Loss Recovery", value: "v1.2 draft", status: "warning" },
      ]}
    />
  );
}
