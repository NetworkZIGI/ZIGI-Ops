import { ModulePage } from "@/components/portal/ModulePage";

export default function AutomationWorkflowsPage() {
  return (
    <ModulePage
      title="워크플로우"
      subtitle="트리거 기반 운영 자동화"
      stats={[
        { label: "Workflows", value: "14" },
        { label: "Success Rate", value: "98.4%", tone: "success" },
        { label: "Failed Runs", value: "3", tone: "warning" },
        { label: "Manual Saves", value: "27h/month", tone: "success" },
      ]}
      rows={[
        { name: "High util -> create incident", value: "enabled", status: "healthy" },
        { name: "AP down -> run diagnostics", value: "enabled", status: "healthy" },
        { name: "Config drift -> notify security", value: "enabled", status: "healthy" },
      ]}
    />
  );
}
