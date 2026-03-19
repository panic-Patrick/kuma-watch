"use client";

import { useState } from "react";
import { useMonitors } from "@/hooks/useMonitors";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatusSummary } from "@/components/dashboard/StatusSummary";
import { MonitorGrid } from "@/components/dashboard/MonitorGrid";
import { RefreshButton } from "@/components/dashboard/RefreshButton";
import { TimeRangeFilter } from "@/components/dashboard/TimeRangeFilter";
import { ErrorMessage } from "@/components/ui/ErrorMessage";
import { DashboardSkeleton } from "@/components/ui/Skeleton";
import type { DashboardData, TimeRange } from "@/lib/types";
import { useTranslations } from "next-intl";

interface DashboardClientProps {
  initialData: DashboardData;
  locale: string;
}

export function DashboardClient({ initialData, locale }: DashboardClientProps) {
  const t = useTranslations();
  const [timeRange, setTimeRange] = useState<TimeRange>("24h");
  const refreshInterval = parseInt(
    process.env.NEXT_PUBLIC_REFRESH_INTERVAL ?? "30",
    10
  );

  const { data, error, loading, refresh } = useMonitors({
    initialData,
    intervalSeconds: refreshInterval,
  });

  if (!data && loading) return <DashboardSkeleton />;
  if (!data && error)
    return <ErrorMessage message={error} onRetry={refresh} />;
  if (!data) return <DashboardSkeleton />;

  const allOperational = data.totalDown === 0 && data.totalPending === 0;
  const statusLabel = allOperational
    ? t("dashboard.allSystems")
    : t("dashboard.someDown", { count: data.totalDown + data.totalPending });

  const monitorTranslations = {
    online: t("monitor.online"),
    offline: t("monitor.offline"),
    pending: t("monitor.pending"),
    maintenance: t("monitor.maintenance"),
    paused: t("monitor.paused"),
    responseTime: t("monitor.responseTime"),
    details: t("monitor.details"),
    graphOnly24h: t("monitor.graphOnly24h"),
    monitors: (count: number) => t("group.monitors", { count }),
  };

  return (
    <div className="space-y-6">
      <DashboardHeader
        allOperational={allOperational}
        statusLabel={statusLabel}
        lastUpdated={data.lastUpdated}
        lastUpdatedLabel={t("dashboard.lastUpdated")}
        incidents={data.incidents}
      />

      <div className="flex items-center justify-end gap-3">
        <TimeRangeFilter
          value={timeRange}
          onChange={setTimeRange}
          labels={{
            h24: t("timeRange.h24"),
            d30: t("timeRange.d30"),
            d365: t("timeRange.d365"),
          }}
        />
        <RefreshButton onRefresh={refresh} intervalSeconds={refreshInterval} />
      </div>

      <StatusSummary
        totalUp={data.totalUp}
        totalDown={data.totalDown}
        totalPending={data.totalPending}
        totalMaintenance={data.totalMaintenance}
        totalMonitors={data.totalMonitors}
      />

      {error && (
        <div className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-lg border border-amber-200 dark:border-amber-900">
          {error}
        </div>
      )}

      <MonitorGrid
        groups={data.groups}
        locale={locale}
        timeRange={timeRange}
        translations={monitorTranslations}
      />
    </div>
  );
}
