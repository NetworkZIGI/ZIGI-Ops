import { ModulePage } from "@/components/portal/ModulePage";

export default function ReportsSlaPage() {
  return (
    <ModulePage
      title="SLA/가용성 리포트"
      subtitle="서비스 품질과 가용성 보고"
      stats={[
        { label: "Monthly SLA", value: "99.94%", tone: "success" },
        { label: "At Risk Services", value: "1", tone: "warning" },
        { label: "Downtime (MTD)", value: "13m" },
        { label: "Penalty Forecast", value: "$0", tone: "success" },
      ]}
      rows={[
        { name: "HQ Connectivity", value: "99.99%", status: "healthy" },
        { name: "Branch WAN", value: "99.82%", status: "warning" },
        { name: "Remote Access VPN", value: "99.93%", status: "healthy" },
      ]}
    />
  );
}
