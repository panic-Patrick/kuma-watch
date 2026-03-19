import type { MonitorStatusCode } from "./types";

export function getStatusLabel(
  status: MonitorStatusCode | null | undefined,
  translations: { online: string; offline: string; pending: string; maintenance: string; paused: string }
): string {
  if (status === null || status === undefined) return translations.paused;
  const map: Record<MonitorStatusCode, string> = {
    0: translations.offline,
    1: translations.online,
    2: translations.pending,
    3: translations.maintenance,
  };
  return map[status] ?? translations.paused;
}

export function getStatusColor(status: MonitorStatusCode | null | undefined): string {
  switch (status) {
    case 1: return "emerald";
    case 0: return "red";
    case 2: return "amber";
    case 3: return "blue";
    default: return "slate";
  }
}

export function formatUptime(ratio: number): string {
  return `${(ratio * 100).toFixed(2)}%`;
}

export function formatPing(ping: number | null): string {
  if (ping === null || ping === undefined) return "—";
  return `${ping} ms`;
}

export function formatRelativeTime(isoString: string): string {
  const now = new Date();
  const date = new Date(isoString);
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);

  if (diffSec < 60) return `vor ${diffSec}s`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `vor ${diffMin}m`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `vor ${diffHour}h`;
  const diffDay = Math.floor(diffHour / 24);
  return `vor ${diffDay}d`;
}
