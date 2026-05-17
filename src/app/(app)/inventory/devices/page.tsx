import { devices } from "@/mocks/devices";
import { ModulePage } from "@/components/portal/ModulePage";

export default function InventoryDevicesPage() {
  return (
    <ModulePage
      title="장비 목록"
      subtitle="자산, 벤더, 위치, 라이프사이클"
      stats={[
        { label: "Assets", value: String(devices.length) },
        { label: "Vendors", value: "5" },
        { label: "EOS < 12 months", value: "2", tone: "warning" },
        { label: "Covered by Support", value: "94%", tone: "success" },
      ]}
      rows={devices.map((device) => ({
        name: device.name,
        value: `${device.vendor} · ${device.site}`,
        status: device.status,
      }))}
    />
  );
}
