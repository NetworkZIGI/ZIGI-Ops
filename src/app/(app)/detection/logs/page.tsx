import { ModulePage } from "@/components/portal/ModulePage";

export default function DetectionLogsPage() {
  return (
    <ModulePage
      title="로그 분석"
      subtitle="Syslog 기반 이벤트 상관 분석"
      stats={[
        { label: "Events/min", value: "1,284" },
        { label: "Error Spike", value: "2", tone: "warning" },
        { label: "Pattern Matches", value: "14" },
        { label: "Dropped Logs", value: "0", tone: "success" },
      ]}
      rows={[
        { name: "AUTH_FAIL burst", value: "FW + VPN", status: "warning" },
        { name: "Interface flaps", value: "Core-02 Gi1/0/48", status: "critical" },
        { name: "Config commit", value: "FW policy update", status: "info" },
      ]}
    />
  );
}
