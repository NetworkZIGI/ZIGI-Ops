import { ModulePage } from "@/components/portal/ModulePage";

export default function MonitoringWifiPage() {
  return (
    <ModulePage
      title="Wi-Fi 클라이언트"
      subtitle="AP 상태 및 사용자 품질"
      stats={[
        { label: "Connected Clients", value: "512" },
        { label: "AP Down", value: "1", tone: "critical" },
        { label: "Average SNR", value: "31 dB" },
        { label: "Roaming Failures", value: "7", tone: "warning" },
      ]}
      rows={[
        { name: "SEO-AP-17", value: "Heartbeat missing", status: "down" },
        { name: "SEO-AP-21", value: "Clients 34", status: "healthy" },
        { name: "SEO-AP-11", value: "Clients 29", status: "healthy" },
      ]}
    />
  );
}
