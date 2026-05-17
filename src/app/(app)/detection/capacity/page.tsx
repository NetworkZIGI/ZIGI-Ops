import { ModulePage } from "@/components/portal/ModulePage";

export default function DetectionCapacityPage() {
  return (
    <ModulePage
      title="용량 계획"
      subtitle="증설 대상 우선순위 및 비용 영향"
      stats={[
        { label: "Segments Near 80%", value: "3", tone: "warning" },
        { label: "Budget Impact", value: "$38k / quarter" },
        { label: "Planned Upgrades", value: "2" },
        { label: "Risk Reduced", value: "41%", tone: "success" },
      ]}
      rows={[
        { name: "Core Uplink", value: "Upgrade 10G -> 40G", status: "priority" },
        { name: "Branch WAN", value: "Add backup line", status: "planned" },
        { name: "VPN Cluster", value: "Scale out node +1", status: "planned" },
      ]}
    />
  );
}
