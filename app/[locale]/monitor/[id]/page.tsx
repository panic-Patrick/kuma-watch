import { getDashboardData } from "@/lib/kuma";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { StatusBadge } from "@/components/monitor/StatusBadge";
import { UptimeBar } from "@/components/monitor/UptimeBar";
import { ResponseChart } from "@/components/monitor/ResponseChart";
import { ResponseTime } from "@/components/monitor/ResponseTime";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getStatusLabel, formatUptime } from "@/lib/utils";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function MonitorDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  const monitorId = parseInt(id, 10);

  if (isNaN(monitorId)) notFound();

  const t = await getTranslations({ locale });

  let monitor;
  try {
    const data = await getDashboardData();
    monitor = data.groups
      .flatMap((g) => g.monitors)
      .find((m) => m.id === monitorId);
  } catch {
    notFound();
  }

  if (!monitor) notFound();

  const statusLabel = getStatusLabel(monitor.currentStatus?.status, {
    online: t("monitor.online"),
    offline: t("monitor.offline"),
    pending: t("monitor.pending"),
    maintenance: t("monitor.maintenance"),
    paused: t("monitor.paused"),
  });

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        href={`/${locale}`}
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors nm-btn px-3 py-1.5 rounded-xl"
      >
        <ArrowLeft size={14} />
        {t("common.back")}
      </Link>

      {/* Header */}
      <div className="rounded-2xl nm-raised p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <h1 className="text-xl font-bold text-[var(--foreground)]">
              {monitor.name}
            </h1>
            {monitor.url && (
              <a
                href={monitor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[var(--accent)] hover:underline"
              >
                {monitor.url}
                <ExternalLink size={12} />
              </a>
            )}
          </div>
          <StatusBadge
            status={monitor.currentStatus?.status}
            label={statusLabel}
            size="md"
          />
        </div>

        <ResponseTime
          ping={monitor.currentStatus?.ping ?? null}
          label={t("monitor.responseTime")}
        />

        <UptimeBar
          uptime={monitor.uptime24h}
          uptimeLabel="24h"
          heartbeats={monitor.heartbeats}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Uptime 24h", value: formatUptime(monitor.uptime24h) },
          { label: "Uptime 30d", value: formatUptime(monitor.uptime30d) },
          { label: "Uptime 365d", value: formatUptime(monitor.uptime365d) },
          { label: t("monitor.responseTime"), value: monitor.currentStatus?.ping ? `${monitor.currentStatus.ping} ms` : "—" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl nm-raised px-4 py-3"
          >
            <p className="text-xs text-[var(--text-secondary)]">{stat.label}</p>
            <p className="text-xl font-bold text-[var(--foreground)] mt-0.5">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* TLS Cert */}
      {monitor.certDaysRemaining !== null && (
        <div className="rounded-2xl nm-raised px-4 py-3 flex items-center gap-4">
          <div>
            <p className="text-xs text-[var(--text-secondary)]">TLS-Zertifikat</p>
            <p className={`text-sm font-semibold mt-0.5 ${
              monitor.certIsValid
                ? monitor.certDaysRemaining > 14
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-amber-600 dark:text-amber-400"
                : "text-red-600 dark:text-red-400"
            }`}>
              {monitor.certIsValid
                ? `Gültig \u2013 läuft in ${monitor.certDaysRemaining} Tagen ab`
                : "Ungültig"}
            </p>
          </div>
        </div>
      )}

      {/* Response Time Chart */}
      {monitor.heartbeats.length > 0 && (
        <div className="rounded-2xl nm-raised p-6">
          <ResponseChart
            heartbeats={monitor.heartbeats}
            label={t("monitor.responseTime")}
          />
        </div>
      )}

    </main>
  );
}
