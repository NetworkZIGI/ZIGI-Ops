import { ModulePage } from "@/components/portal/ModulePage";

export default function SecurityFirewallPage() {
  return (
    <ModulePage
      title="방화벽 이벤트"
      subtitle="정책/차단 이벤트와 구성 변경 추적"
      stats={[
        { label: "Blocked Sessions", value: "2,184" },
        { label: "Critical Signatures", value: "2", tone: "critical" },
        { label: "Policy Changes", value: "4", tone: "warning" },
        { label: "Config Drift", value: "1", tone: "warning" },
      ]}
      rows={[
        { name: "Outbound deny spike", value: "DMZ -> Internet", status: "warning" },
        { name: "Threat signature 40192", value: "blocked", status: "critical" },
        { name: "Policy commit", value: "after-hours", status: "warning" },
      ]}
    />
  );
}
