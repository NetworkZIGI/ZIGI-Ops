import { ModulePage } from "@/components/portal/ModulePage";

export default function SecurityAccessPage() {
  return (
    <ModulePage
      title="접근 로그"
      subtitle="VPN/802.1x/관리자 접근 감사"
      stats={[
        { label: "Total Auth Events", value: "4,821" },
        { label: "Failed Logins", value: "53", tone: "warning" },
        { label: "Privileged Sessions", value: "14" },
        { label: "Anomalous Access", value: "1", tone: "critical" },
      ]}
      rows={[
        { name: "admin-fw", value: "outside maintenance window", status: "warning" },
        { name: "vpn-user-332", value: "multiple failed attempts", status: "warning" },
        { name: "noc-l2", value: "normal", status: "healthy" },
      ]}
    />
  );
}
