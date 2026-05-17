import { ModulePage } from "@/components/portal/ModulePage";

export default function InventoryVlansPage() {
  return (
    <ModulePage
      title="VLAN/서브넷"
      subtitle="세그먼트와 게이트웨이 구성"
      stats={[
        { label: "VLANs", value: "27" },
        { label: "Gateway Drift", value: "1", tone: "warning" },
        { label: "Unused VLANs", value: "3" },
        { label: "Segmentation Health", value: "Good", tone: "success" },
      ]}
      rows={[
        { name: "VLAN 10 (Infra)", value: "10.10.10.0/24", status: "healthy" },
        { name: "VLAN 30 (Guest)", value: "10.10.30.0/24", status: "warning" },
        { name: "VLAN 50 (Voice)", value: "10.10.50.0/24", status: "healthy" },
      ]}
    />
  );
}
