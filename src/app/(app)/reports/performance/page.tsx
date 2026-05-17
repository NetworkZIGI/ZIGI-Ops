import { ModulePage } from "@/components/portal/ModulePage";

export default function ReportsPerformancePage() {
  return (
    <ModulePage
      title="성능 리포트"
      subtitle="트래픽, 지연, 손실 추세 보고"
      stats={[
        { label: "Avg Utilization", value: "67%" },
        { label: "Peak Latency", value: "37ms", tone: "warning" },
        { label: "Packet Loss Avg", value: "1.3%" },
        { label: "Trend", value: "Stable", tone: "success" },
      ]}
      rows={[
        { name: "Core East-West", value: "78% avg", status: "healthy" },
        { name: "VPN Segment", value: "loss 2.1%", status: "warning" },
        { name: "Branch Circuit", value: "stable", status: "healthy" },
      ]}
    />
  );
}
