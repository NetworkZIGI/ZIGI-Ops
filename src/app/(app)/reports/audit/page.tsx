import { ModulePage } from "@/components/portal/ModulePage";

export default function ReportsAuditPage() {
  return (
    <ModulePage
      title="감사 로그"
      subtitle="운영 활동 및 설정 변경 감사"
      stats={[
        { label: "Audit Events", value: "1,208" },
        { label: "Policy Violations", value: "2", tone: "warning" },
        { label: "Privileged Actions", value: "17" },
        { label: "Exported Reports", value: "11" },
      ]}
      rows={[
        { name: "NOC-L2", value: "Incident acknowledgement", status: "healthy" },
        { name: "SecOps", value: "Firewall deny policy edit", status: "warning" },
        { name: "NetEng", value: "Core QoS update", status: "healthy" },
      ]}
    />
  );
}
