import { ModulePage } from "@/components/portal/ModulePage";

export default function AlertsChannelsPage() {
  return (
    <ModulePage
      title="통지 채널"
      subtitle="Email, Slack, Teams, Webhook 알림 구성"
      stats={[
        { label: "Channels", value: "8" },
        { label: "Healthy", value: "7", tone: "success" },
        { label: "Failed Deliveries", value: "2", tone: "warning" },
        { label: "Mute Windows", value: "3" },
      ]}
      rows={[
        { name: "Slack #noc-critical", value: "P1 alerts", status: "healthy" },
        { name: "Email noc-team@corp", value: "P2/P3 alerts", status: "healthy" },
        { name: "Webhook Pager", value: "Rate limited", status: "degraded" },
      ]}
    />
  );
}
