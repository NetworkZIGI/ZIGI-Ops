import { ModulePage } from "@/components/portal/ModulePage";

export default function InventoryConfigsPage() {
  return (
    <ModulePage
      title="구성 백업/변경 이력"
      subtitle="구성 스냅샷과 승인 이력"
      stats={[
        { label: "Daily Backups", value: "100%" },
        { label: "Unapproved Changes", value: "1", tone: "warning" },
        { label: "Rollback Points", value: "84" },
        { label: "Drift Detected", value: "2", tone: "warning" },
      ]}
      rows={[
        { name: "SEO-FW-EDGE01", value: "Policy object update", status: "warning" },
        { name: "SEO-CORE-SW01", value: "No change", status: "healthy" },
        { name: "BUS-RTR-WAN01", value: "QoS queue tuning", status: "healthy" },
      ]}
    />
  );
}
