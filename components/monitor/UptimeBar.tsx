import { formatUptime } from "@/lib/utils";

interface UptimeBarProps {
  uptime: number;
  uptimeLabel?: string;
  heartbeats?: Array<{ status: number }>;
}

export function UptimeBar({
  uptime,
  uptimeLabel = "24h",
  heartbeats = [],
}: UptimeBarProps) {
  function uptimeBarColor(ratio: number): string {
    if (ratio >= 0.999) return "bg-emerald-500 dark:bg-emerald-400";
    if (ratio >= 0.99) return "bg-amber-500 dark:bg-amber-400";
    return "bg-red-500 dark:bg-red-400";
  }

  function heartbeatColor(status: number): string {
    switch (status) {
      case 1: return "bg-emerald-500 dark:bg-emerald-400";
      case 0: return "bg-red-500 dark:bg-red-400";
      case 2: return "bg-amber-500 dark:bg-amber-400";
      case 3: return "bg-blue-500 dark:bg-blue-400";
      default: return "bg-slate-300 dark:bg-slate-700";
    }
  }

  const visibleHeartbeats = heartbeats.slice(0, 40).reverse();

  return (
    <div className="space-y-2">
      {visibleHeartbeats.length > 0 && (
        <div className="flex gap-0.5 items-end h-5 nm-inset-sm rounded-lg p-1">
          {visibleHeartbeats.map((hb, i) => (
            <div
              key={i}
              className={`flex-1 rounded-sm min-w-0 ${heartbeatColor(hb.status)} ${
                hb.status === 0 ? "h-5" : "h-3"
              }`}
              title={`Status: ${hb.status}`}
            />
          ))}
        </div>
      )}

      <div className="text-xs text-[var(--text-secondary)]">
        <span>
          {uptimeLabel}:{" "}
          <span className="font-medium text-[var(--foreground)]">
            {formatUptime(uptime)}
          </span>
        </span>
      </div>
    </div>
  );
}
