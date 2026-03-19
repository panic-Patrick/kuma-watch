import { formatPing } from "@/lib/utils";
import { Activity } from "lucide-react";

interface ResponseTimeProps {
  ping: number | null;
  label?: string;
}

export function ResponseTime({ ping, label }: ResponseTimeProps) {
  function pingColor(ms: number | null): string {
    if (ms === null) return "text-[var(--text-secondary)]";
    if (ms < 200) return "text-emerald-600 dark:text-emerald-400";
    if (ms < 500) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  }

  return (
    <div className="flex items-center gap-1.5 text-xs">
      <Activity size={12} className="text-[var(--text-secondary)] flex-shrink-0" />
      {label && (
        <span className="text-[var(--text-secondary)]">{label}:</span>
      )}
      <span className={`font-medium ${pingColor(ping)}`}>
        {formatPing(ping)}
      </span>
    </div>
  );
}
