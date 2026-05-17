import { devices } from "@/mocks/devices";
import { ModulePage } from "@/components/portal/ModulePage";

export default function MonitoringDevicesPage() {
  return (
    <ModulePage
      title="장비 상태"
      subtitle="스위치, 라우터, 방화벽, AP 상태 모니터링"
      stats={[
        { label: "Total Devices", value: String(devices.length) },
        { label: "Healthy", value: String(devices.filter((d) => d.status === "healthy").length), tone: "success" },
        {
          label: "Degraded/Down",
          value: String(devices.filter((d) => d.status === "degraded" || d.status === "down").length),
          tone: "warning",
        },
        { label: "Avg CPU", value: `${Math.round(devices.reduce((a, c) => a + c.cpu, 0) / devices.length)}%` },
      ]}
      rows={devices.map((device) => ({
        name: device.name,
        value: `${device.ip} / CPU ${device.cpu}%`,
        status: device.status,
      }))}
    />
  );
}
