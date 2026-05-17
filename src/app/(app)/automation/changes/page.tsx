import { ModulePage } from "@/components/portal/ModulePage";

export default function AutomationChangesPage() {
  return (
    <ModulePage
      title="변경 관리"
      subtitle="승인, 배포, 롤백 이력"
      stats={[
        { label: "Pending Approvals", value: "4", tone: "warning" },
        { label: "Emergency Changes", value: "1", tone: "critical" },
        { label: "Rollback Success", value: "100%", tone: "success" },
        { label: "Lead Time", value: "7h" },
      ]}
      rows={[
        { name: "CHG-3102", value: "Core QoS profile", status: "pending" },
        { name: "CHG-3105", value: "Firewall rule tune", status: "approved" },
        { name: "CHG-3098", value: "VPN cipher update", status: "deployed" },
      ]}
    />
  );
}
