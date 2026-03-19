import type {
  DashboardData,
  GroupWithStatus,
  HeartbeatData,
  MonitorWithStatus,
  StatusPageData,
} from "./types";

interface MonitorMetrics {
  uptime1d: number;
  uptime30d: number;
  uptime365d: number;
  avgPing1d: number | null;
  avgPing30d: number | null;
  certDaysRemaining: number | null;
  certIsValid: boolean | null;
}

function getBaseUrl(): URL {
  const rawUrl = process.env.UPTIME_KUMA_URL;
  if (!rawUrl) throw new Error("Missing UPTIME_KUMA_URL environment variable");
  return new URL(rawUrl);
}

function statusPageHeaders(): HeadersInit {
  const apiKey = process.env.UPTIME_KUMA_API_KEY;
  const headers: HeadersInit = { "Content-Type": "application/json" };
  if (apiKey) {
    headers["Authorization"] = `Basic ${Buffer.from(`:${apiKey}`).toString("base64")}`;
  }
  return headers;
}

function metricsHeaders(): HeadersInit {
  const apiKey = process.env.UPTIME_KUMA_API_KEY;
  if (!apiKey) return {};
  return { Authorization: `Basic ${Buffer.from(`apikey:${apiKey}`).toString("base64")}` };
}

export async function getStatusPage(): Promise<StatusPageData> {
  const slug = process.env.UPTIME_KUMA_STATUS_PAGE;
  if (!slug) throw new Error("Missing UPTIME_KUMA_STATUS_PAGE environment variable");
  const url = new URL(`/api/status-page/${encodeURIComponent(slug)}`, getBaseUrl());
  const res = await fetch(url, { headers: statusPageHeaders(), cache: "no-store" });
  if (!res.ok) throw new Error(`Uptime Kuma status endpoint returned ${res.status}`);
  return res.json() as Promise<StatusPageData>;
}

export async function getHeartbeats(): Promise<HeartbeatData> {
  const slug = process.env.UPTIME_KUMA_STATUS_PAGE;
  if (!slug) throw new Error("Missing UPTIME_KUMA_STATUS_PAGE environment variable");
  const url = new URL(`/api/status-page/heartbeat/${encodeURIComponent(slug)}`, getBaseUrl());
  const res = await fetch(url, { headers: statusPageHeaders(), cache: "no-store" });
  if (!res.ok) throw new Error(`Uptime Kuma heartbeat endpoint returned ${res.status}`);
  return res.json() as Promise<HeartbeatData>;
}

async function getMetrics(): Promise<Map<number, MonitorMetrics>> {
  try {
    const url = new URL("/metrics", getBaseUrl());
    const res = await fetch(url, { headers: metricsHeaders(), cache: "no-store" });
    if (!res.ok) return new Map();
    return parsePrometheusMetrics(await res.text());
  } catch {
    return new Map();
  }
}

function parsePrometheusMetrics(text: string): Map<number, MonitorMetrics> {
  const result = new Map<number, MonitorMetrics>();

  for (const line of text.split("\n")) {
    if (line.startsWith("#") || !line.trim()) continue;

    const idMatch = line.match(/monitor_id="(\d+)"/);
    if (!idMatch) continue;
    const id = parseInt(idMatch[1], 10);

    if (!result.has(id)) {
      result.set(id, {
        uptime1d: 1, uptime30d: 1, uptime365d: 1,
        avgPing1d: null, avgPing30d: null,
        certDaysRemaining: null, certIsValid: null,
      });
    }

    const m = result.get(id)!;
    const valueMatch = line.match(/\}\s+([\d.]+)/);
    if (!valueMatch) continue;
    const value = parseFloat(valueMatch[1]);

    const windowMatch = line.match(/window="([^"]+)"/);
    const window = windowMatch?.[1];

    if (line.startsWith("monitor_uptime_ratio")) {
      if (window === "1d") m.uptime1d = value;
      else if (window === "30d") m.uptime30d = value;
      else if (window === "365d") m.uptime365d = value;
    } else if (line.startsWith("monitor_response_time_seconds")) {
      if (window === "1d") m.avgPing1d = Math.round(value * 1000);
      else if (window === "30d") m.avgPing30d = Math.round(value * 1000);
    } else if (line.startsWith("monitor_cert_days_remaining")) {
      m.certDaysRemaining = Math.round(value);
    } else if (line.startsWith("monitor_cert_is_valid")) {
      m.certIsValid = value === 1;
    }
  }

  return result;
}

export async function getDashboardData(): Promise<DashboardData> {
  const [statusData, heartbeatData, metricsMap] = await Promise.all([
    getStatusPage(),
    getHeartbeats(),
    getMetrics(),
  ]);

  const groups: GroupWithStatus[] = statusData.publicGroupList.map((group) => {
    const monitors: MonitorWithStatus[] = group.monitorList.map((monitor) => {
      const heartbeats = heartbeatData.heartbeatList[monitor.id] ?? [];
      const currentStatus = heartbeats[0] ?? null;
      const hbUptime24h = heartbeatData.uptimeList[`${monitor.id}_24`] ?? 0;
      const metrics = metricsMap.get(monitor.id);

      return {
        ...monitor,
        currentStatus,
        uptime24h: metrics?.uptime1d ?? hbUptime24h,
        uptime30d: metrics?.uptime30d ?? 0,
        uptime365d: metrics?.uptime365d ?? 0,
        avgPing30d: metrics?.avgPing30d ?? null,
        certDaysRemaining: metrics?.certDaysRemaining ?? null,
        certIsValid: metrics?.certIsValid ?? null,
        heartbeats,
      };
    });

    const allUp = monitors.every((m) => m.currentStatus?.status === 1);
    return { id: group.id, name: group.name, monitors, allUp };
  });

  const allMonitors = groups.flatMap((g) => g.monitors);
  const totalUp = allMonitors.filter((m) => m.currentStatus?.status === 1).length;
  const totalDown = allMonitors.filter((m) => m.currentStatus?.status === 0).length;
  const totalPending = allMonitors.filter((m) => m.currentStatus?.status === 2).length;
  const totalMaintenance = allMonitors.filter((m) => m.currentStatus?.status === 3).length;

  return {
    groups,
    totalUp,
    totalDown,
    totalPending,
    totalMaintenance,
    totalMonitors: allMonitors.length,
    incidents: statusData.incidents ?? [],
    config: statusData.config,
    lastUpdated: new Date().toISOString(),
  };
}

