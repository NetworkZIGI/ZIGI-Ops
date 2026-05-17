import { ModulePage } from "@/components/portal/ModulePage";

export default function MonitoringWanPage() {
  return (
    <ModulePage
      title="WAN/회선 상태"
      subtitle="회선 품질, SLA, 장애 구간 확인"
      stats={[
        { label: "Total Circuits", value: "9" },
        { label: "SLA Risk", value: "2", tone: "warning" },
        { label: "Avg Latency", value: "17 ms" },
        { label: "Packet Loss >1%", value: "1", tone: "warning" },
      ]}
      rows={[
        { name: "Seoul-Busan MPLS", value: "Util 78%", status: "degraded" },
        { name: "Seoul-Cloud Direct", value: "Util 56%", status: "healthy" },
        { name: "Internet DIA", value: "Util 49%", status: "healthy" },
      ]}
    />
  );
}
