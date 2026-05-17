import { ModulePage } from "@/components/portal/ModulePage";

export default function AutomationSchedulesPage() {
  return (
    <ModulePage
      title="스케줄 작업"
      subtitle="정기 진단 및 보고서 작업"
      stats={[
        { label: "Scheduled Jobs", value: "26" },
        { label: "Missed Jobs", value: "1", tone: "warning" },
        { label: "On-time Rate", value: "99.1%", tone: "success" },
        { label: "Next Maintenance", value: "Sun 02:00" },
      ]}
      rows={[
        { name: "Nightly config backup", value: "02:00 daily", status: "healthy" },
        { name: "Weekly SLA report", value: "Mon 06:00", status: "healthy" },
        { name: "AP health probe", value: "every 5m", status: "healthy" },
      ]}
    />
  );
}
