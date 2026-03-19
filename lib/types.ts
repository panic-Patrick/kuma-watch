export type MonitorStatusCode = 0 | 1 | 2 | 3;
// 0 = Down, 1 = Up, 2 = Pending, 3 = Maintenance

export type TimeRange = "24h" | "30d" | "365d";

export interface Heartbeat {
  status: MonitorStatusCode;
  time: string;
  msg: string;
  ping: number | null;
  duration: number;
}

export interface MonitorTag {
  id: number;
  monitor_id: number;
  tag_id: number;
  value: string;
  name: string;
  color: string;
}

export interface Monitor {
  id: number;
  name: string;
  url?: string;
  type: string;
  active: boolean;
  tags: MonitorTag[];
}

export interface MonitorGroup {
  id: number;
  name: string;
  weight: number;
  monitorList: Monitor[];
}

export interface StatusPageConfig {
  id: number;
  slug: string;
  title: string;
  description: string | null;
  theme: string;
  published: boolean;
  customCSS: string;
  googleAnalyticsId: string | null;
  showTags: boolean;
  domainNameList: string[];
}

export interface StatusPageData {
  publicGroupList: MonitorGroup[];
  incidents: Incident[];
  maintenanceList: unknown[];
  config: StatusPageConfig;
}

export interface Incident {
  id: number;
  title: string;
  content: string;
  style: "info" | "warning" | "danger" | "primary" | "light" | "dark";
  pin: boolean;
  active: boolean;
  createdDate: string;
  lastUpdatedDate: string | null;
  status_page_id: number;
}

export interface HeartbeatData {
  heartbeatList: Record<string, Heartbeat[]>;
  uptimeList: Record<string, number>;
}

export interface MonitorWithStatus extends Monitor {
  currentStatus: Heartbeat | null;
  uptime24h: number;
  uptime30d: number;
  uptime365d: number;
  avgPing30d: number | null;
  certDaysRemaining: number | null;
  certIsValid: boolean | null;
  heartbeats: Heartbeat[];
}

export interface GroupWithStatus {
  id: number;
  name: string;
  monitors: MonitorWithStatus[];
  allUp: boolean;
}

export interface DashboardData {
  groups: GroupWithStatus[];
  totalUp: number;
  totalDown: number;
  totalPending: number;
  totalMaintenance: number;
  totalMonitors: number;
  incidents: Incident[];
  config: StatusPageConfig;
  lastUpdated: string;
}
