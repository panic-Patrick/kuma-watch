import Link from "next/link";
import type { MonitorWithStatus, TimeRange } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";
import { UptimeBar } from "./UptimeBar";
import { ResponseTime } from "./ResponseTime";
import { ResponseChart } from "./ResponseChart";
import { getStatusLabel } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

interface MonitorCardProps {
  monitor: MonitorWithStatus;
  locale: string;
  timeRange: TimeRange;
  translations: {
    online: string;
    offline: string;
    pending: string;
    maintenance: string;
    paused: string;
    responseTime: string;
    details: string;
    graphOnly24h: string;
  };
}

export function MonitorCard({ monitor, locale, timeRange, translations }: MonitorCardProps) {
  const statusLabel = getStatusLabel(monitor.currentStatus?.status, translations);

  const activeUptime =
    timeRange === "30d" ? monitor.uptime30d
    : timeRange === "365d" ? monitor.uptime365d
    : monitor.uptime24h;

  const uptimeLabel =
    timeRange === "30d" ? "30d"
    : timeRange === "365d" ? "365d"
    : "24h";

  return (
    <Link
      href={`/${locale}/monitor/${monitor.id}`}
      className="group block rounded-2xl nm-raised nm-card-hover p-4 transition-all space-y-3"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="font-medium text-[var(--foreground)] text-sm group-hover:text-[var(--accent)] transition-colors">
              {monitor.name}
            </h3>
            {monitor.url && (
              <ExternalLink size={12} className="text-slate-600 flex-shrink-0" />
            )}
          </div>
          {monitor.url && (
            <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
              {monitor.url}
            </p>
          )}
        </div>
        <StatusBadge status={monitor.currentStatus?.status} label={statusLabel} />
      </div>

      <ResponseTime
        ping={monitor.currentStatus?.ping ?? null}
        label={translations.responseTime}
      />

      <UptimeBar
        uptime={activeUptime}
        uptimeLabel={uptimeLabel}
        heartbeats={monitor.heartbeats}
      />

      {monitor.heartbeats.length > 0 && timeRange === "24h" && (
        <div className="nm-inset-sm rounded-xl p-2">
          <ResponseChart heartbeats={monitor.heartbeats} />
        </div>
      )}
      {timeRange !== "24h" && (
        <p className="text-xs text-[var(--text-secondary)] text-center italic">
          {translations.graphOnly24h}
        </p>
      )}
    </Link>
  );
}
