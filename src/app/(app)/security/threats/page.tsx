import { ModulePage } from "@/components/portal/ModulePage";

export default function SecurityThreatsPage() {
  return (
    <ModulePage
      title="위협 탐지"
      subtitle="의심 통신, IOC 매칭, 우선 대응"
      stats={[
        { label: "Threat Events", value: "19" },
        { label: "High Severity", value: "3", tone: "critical" },
        { label: "Under Investigation", value: "5", tone: "warning" },
        { label: "Resolved", value: "11", tone: "success" },
      ]}
      rows={[
        { name: "Unknown TLS destination", value: "198.51.100.42", status: "critical" },
        { name: "Port scan pattern", value: "internal east-west", status: "warning" },
        { name: "IOC hash hit", value: "blocked endpoint", status: "resolved" },
      ]}
    />
  );
}
