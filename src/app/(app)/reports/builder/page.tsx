import { ModulePage } from "@/components/portal/ModulePage";

export default function ReportsBuilderPage() {
  return (
    <ModulePage
      title="커스텀 리포트 빌더"
      subtitle="운영자가 직접 리포트 정의/저장"
      stats={[
        { label: "Saved Templates", value: "9" },
        { label: "Scheduled Exports", value: "6" },
        { label: "Active Consumers", value: "21" },
        { label: "Draft Templates", value: "2" },
      ]}
      rows={[
        { name: "Weekly NOC Summary", value: "PDF + Email", status: "healthy" },
        { name: "Capacity Watchlist", value: "CSV export", status: "healthy" },
        { name: "Security Exceptions", value: "Draft", status: "warning" },
      ]}
    />
  );
}
