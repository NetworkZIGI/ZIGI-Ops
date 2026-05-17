import { ModulePage } from "@/components/portal/ModulePage";

export default function InventoryIpamPage() {
  return (
    <ModulePage
      title="IPAM"
      subtitle="IP 대역 할당 및 사용률 추적"
      stats={[
        { label: "Subnets", value: "42" },
        { label: "Utilization > 80%", value: "6", tone: "warning" },
        { label: "Conflicts", value: "0", tone: "success" },
        { label: "Reserved Blocks", value: "9" },
      ]}
      rows={[
        { name: "10.10.0.0/16", value: "Core/Infra", status: "healthy" },
        { name: "10.21.0.0/16", value: "Wi-Fi Clients", status: "warning" },
        { name: "10.30.0.0/16", value: "Branch WAN", status: "healthy" },
      ]}
    />
  );
}
