import { ModulePage } from "@/components/portal/ModulePage";

export default function MonitoringVpnPage() {
  return (
    <ModulePage
      title="VPN 터널 모니터링"
      subtitle="터널 상태와 원격 접속 품질"
      stats={[
        { label: "Active Tunnels", value: "18" },
        { label: "Tunnel Down", value: "1", tone: "critical" },
        { label: "Avg RTT", value: "24 ms" },
        { label: "Connected Users", value: "143" },
      ]}
      rows={[
        { name: "SEO-HQ to BUS-Branch", value: "Loss 2.8%", status: "degraded" },
        { name: "SEO-HQ to DAE-Branch", value: "Loss 0.2%", status: "healthy" },
        { name: "Remote Workforce", value: "Users 143", status: "healthy" },
      ]}
    />
  );
}
