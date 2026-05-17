export type Severity = "critical" | "warning" | "info" | "resolved";

export type DeviceStatus = "healthy" | "degraded" | "down" | "maintenance";

export type DeviceRole =
  | "core-switch"
  | "access-switch"
  | "router"
  | "firewall"
  | "wireless-ap"
  | "vpn-gateway";

export type NetworkDevice = {
  id: string;
  name: string;
  role: DeviceRole;
  site: string;
  ip: string;
  status: DeviceStatus;
  uptime: string;
  cpu: number;
  memory: number;
  interfaces: number;
  vendor: string;
};

export type NetworkAlert = {
  id: string;
  title: string;
  deviceId: string;
  deviceName: string;
  severity: Severity;
  status: "open" | "acknowledged" | "investigating" | "resolved";
  source: "snmp" | "syslog" | "netflow" | "synthetic" | "config";
  startedAt: string;
  assignee?: string;
  description: string;
};

export type MetricPoint = {
  time: string;
  traffic: number;
  latency: number;
  packetLoss: number;
  utilization: number;
};

export type TopologyNode = {
  id: string;
  label: string;
  role: DeviceRole;
  status: DeviceStatus;
  x: number;
  y: number;
};

export type TopologyEdge = {
  id: string;
  source: string;
  target: string;
  utilization: number;
};
