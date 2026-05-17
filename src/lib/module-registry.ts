import type { LucideIcon } from "lucide-react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  Boxes,
  Cable,
  ChartSpline,
  ClipboardList,
  FileClock,
  Gauge,
  GitBranch,
  Globe2,
  HardDrive,
  LayoutDashboard,
  LineChart,
  ListChecks,
  LockKeyhole,
  Map,
  Network,
  Radio,
  Router,
  SearchCheck,
  ServerCog,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  TerminalSquare,
  Workflow,
} from "lucide-react";

export type ModuleCapability = "realtime" | "triage" | "forecast" | "export" | "configure";

export type NetOpsCategory = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export type NetOpsModule = {
  id: string;
  categoryId: string;
  label: string;
  description: string;
  path: string;
  icon: LucideIcon;
  capabilities: ModuleCapability[];
};

export const categories: NetOpsCategory[] = [
  { id: "dashboard", label: "Dashboard", description: "운영 현황 요약", icon: LayoutDashboard },
  { id: "monitoring", label: "Monitoring", description: "실시간 감지", icon: Activity },
  { id: "alerts", label: "Alerts & Incidents", description: "이슈 대응", icon: Bell },
  { id: "detection", label: "Detection & Analytics", description: "사전 감지", icon: SearchCheck },
  { id: "security", label: "Security", description: "보안 이벤트", icon: ShieldAlert },
  { id: "inventory", label: "Inventory", description: "자산과 구성", icon: Boxes },
  { id: "automation", label: "Automation", description: "운영 자동화", icon: Workflow },
  { id: "reports", label: "Reports", description: "SLA와 감사", icon: BarChart3 },
  { id: "settings", label: "Settings", description: "포탈 설정", icon: Settings },
];

export const modules: NetOpsModule[] = [
  module("dashboard.overview", "dashboard", "종합 대시보드", "KPI, 주요 알람, 토폴로지 미니맵", "/dashboard", Gauge, ["realtime"]),
  module("dashboard.topology-mini", "dashboard", "토폴로지 미니맵", "핵심 장비 연결 상태 요약", "/dashboard/topology", Map, ["realtime"]),

  module("monitoring.topology", "monitoring", "네트워크 토폴로지", "장비와 링크 상태를 시각화", "/monitoring/topology", Network, ["realtime"]),
  module("monitoring.devices", "monitoring", "장비 상태", "스위치, 라우터, 방화벽, AP 상태", "/monitoring/devices", HardDrive, ["realtime", "export"]),
  module("monitoring.traffic", "monitoring", "트래픽/인터페이스", "인터페이스 사용률과 지연 추이", "/monitoring/traffic", LineChart, ["realtime"]),
  module("monitoring.vpn", "monitoring", "VPN 터널", "터널 상태, 사용자, 품질 지표", "/monitoring/vpn", LockKeyhole, ["realtime"]),
  module("monitoring.wifi", "monitoring", "Wi-Fi 클라이언트", "AP와 클라이언트 접속 품질", "/monitoring/wifi", Radio, ["realtime"]),
  module("monitoring.wan", "monitoring", "WAN/회선", "지점 회선과 SLA 상태", "/monitoring/wan", Cable, ["realtime"]),

  module("alerts.active", "alerts", "활성 알람", "심각도 기반 알람 Triage 보드", "/alerts/active", AlertTriangle, ["triage", "realtime"]),
  module("alerts.incidents", "alerts", "인시던트 티켓", "장애 대응 티켓과 타임라인", "/alerts/incidents", ClipboardList, ["triage"]),
  module("alerts.rules", "alerts", "알람 규칙", "임계치와 상관관계 규칙 관리", "/alerts/rules", SlidersHorizontal, ["configure"]),
  module("alerts.channels", "alerts", "통지 채널", "Email, Slack, Teams, Webhook", "/alerts/channels", Bell, ["configure"]),
  module("alerts.runbooks", "alerts", "런북", "이슈 유형별 대응 절차", "/alerts/runbooks", ListChecks, ["triage"]),

  module("detection.anomaly", "detection", "이상 탐지", "트래픽, 지연, 손실의 비정상 패턴", "/detection/anomaly", ChartSpline, ["forecast", "realtime"]),
  module("detection.forecast", "detection", "용량 예측", "회선과 장비 자원 임계 도달 예측", "/detection/forecast", LineChart, ["forecast"]),
  module("detection.capacity", "detection", "용량 계획", "증설 우선순위와 비용 영향", "/detection/capacity", ServerCog, ["forecast", "export"]),
  module("detection.logs", "detection", "로그 분석", "Syslog 이벤트와 변경 징후 탐색", "/detection/logs", FileClock, ["export"]),
  module("detection.flows", "detection", "Flow 분석", "NetFlow/sFlow 기반 상위 대화", "/detection/flows", GitBranch, ["realtime", "export"]),
  module("detection.packet", "detection", "Packet 분석", "pcap 파일 기반 패킷 분석 입력", "/detection/packet", Network, ["configure"]),

  module("security.firewall", "security", "방화벽 이벤트", "차단/허용 이벤트와 정책 변경", "/security/firewall", ShieldAlert, ["realtime"]),
  module("security.threats", "security", "위협 탐지", "의심 통신과 IOC 매칭", "/security/threats", AlertTriangle, ["triage"]),
  module("security.access", "security", "접근 로그", "VPN/802.1x/관리자 접근 감사", "/security/access", LockKeyhole, ["export"]),

  module("inventory.devices", "inventory", "장비 목록", "자산, 벤더, 위치, 상태", "/inventory/devices", Router, ["export"]),
  module("inventory.ipam", "inventory", "IPAM", "IP 대역과 사용 현황", "/inventory/ipam", Globe2, ["configure"]),
  module("inventory.vlans", "inventory", "VLAN/서브넷", "세그먼트와 게이트웨이 관리", "/inventory/vlans", Network, ["configure"]),
  module("inventory.configs", "inventory", "구성 백업/변경", "구성 백업과 변경 이력", "/inventory/configs", TerminalSquare, ["export"]),

  module("automation.workflows", "automation", "워크플로우", "트리거 기반 운영 자동화", "/automation/workflows", Workflow, ["configure"]),
  module("automation.schedules", "automation", "스케줄 작업", "정기 점검과 리포트 생성", "/automation/schedules", FileClock, ["configure"]),
  module("automation.changes", "automation", "변경 관리", "승인, 배포, 롤백 추적", "/automation/changes", GitBranch, ["triage"]),

  module("reports.sla", "reports", "SLA/가용성", "회선과 서비스별 가용성", "/reports/sla", BarChart3, ["export"]),
  module("reports.performance", "reports", "성능 리포트", "트래픽과 품질 추세", "/reports/performance", LineChart, ["export"]),
  module("reports.audit", "reports", "감사 로그", "운영 활동과 설정 변경 감사", "/reports/audit", ClipboardList, ["export"]),
  module("reports.builder", "reports", "커스텀 빌더", "운영자가 직접 만드는 리포트", "/reports/builder", SlidersHorizontal, ["configure", "export"]),

  module("settings.general", "settings", "일반 설정", "포탈 기본 동작 설정", "/settings", Settings, ["configure"]),
  module("settings.menu", "settings", "메뉴 구성", "사이드바 표시, 순서, 별칭 설정", "/settings/menu", SlidersHorizontal, ["configure"]),
  module("settings.appearance", "settings", "화면 설정", "테마와 밀도 설정", "/settings/appearance", LayoutDashboard, ["configure"]),
];

export function getModulesByCategory(categoryId: string) {
  return modules.filter((item) => item.categoryId === categoryId);
}

export function getModuleByPath(path: string) {
  const normalized = path === "/" ? "/dashboard" : path;
  return modules.find((item) => item.path === normalized);
}

function module(
  id: string,
  categoryId: string,
  label: string,
  description: string,
  path: string,
  icon: LucideIcon,
  capabilities: ModuleCapability[],
): NetOpsModule {
  return { id, categoryId, label, description, path, icon, capabilities };
}
