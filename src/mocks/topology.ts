import type { TopologyEdge, TopologyNode } from "@/types/network";

export const topologyNodes: TopologyNode[] = [
  { id: "dev-fw-01", label: "SEO-FW-EDGE01", role: "firewall", status: "healthy", x: 120, y: 80 },
  { id: "dev-core-01", label: "SEO-CORE-SW01", role: "core-switch", status: "healthy", x: 360, y: 60 },
  { id: "dev-core-02", label: "SEO-CORE-SW02", role: "core-switch", status: "degraded", x: 360, y: 190 },
  { id: "dev-vpn-01", label: "SEO-VPN-GW01", role: "vpn-gateway", status: "degraded", x: 120, y: 230 },
  { id: "dev-ap-17", label: "SEO-AP-17", role: "wireless-ap", status: "down", x: 610, y: 70 },
  { id: "dev-bus-01", label: "BUS-RTR-WAN01", role: "router", status: "healthy", x: 610, y: 220 },
];

export const topologyEdges: TopologyEdge[] = [
  { id: "e-fw-core1", source: "dev-fw-01", target: "dev-core-01", utilization: 67 },
  { id: "e-fw-core2", source: "dev-fw-01", target: "dev-core-02", utilization: 91 },
  { id: "e-vpn-core2", source: "dev-vpn-01", target: "dev-core-02", utilization: 76 },
  { id: "e-core1-ap", source: "dev-core-01", target: "dev-ap-17", utilization: 0 },
  { id: "e-core2-bus", source: "dev-core-02", target: "dev-bus-01", utilization: 58 },
];
