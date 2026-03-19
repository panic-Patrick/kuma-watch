"use client";

import { useState } from "react";
import type { GroupWithStatus, TimeRange } from "@/lib/types";
import { MonitorCard } from "@/components/monitor/MonitorCard";
import { CheckCircle2, XCircle, ChevronDown } from "lucide-react";

interface MonitorGroupProps {
  group: GroupWithStatus;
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
  monitorCount: string;
}

export function MonitorGroup({
  group,
  locale,
  timeRange,
  translations,
  monitorCount,
}: MonitorGroupProps) {
  const [open, setOpen] = useState(true);

  return (
    <section className="space-y-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between nm-raised-sm rounded-xl px-4 py-2.5 cursor-pointer transition-all hover:shadow-[var(--nm-raised)]"
      >
        <div className="flex items-center gap-2">
          {group.allUp ? (
            <CheckCircle2 size={18} className="text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
          ) : (
            <XCircle size={18} className="text-red-500 dark:text-red-400 flex-shrink-0" />
          )}
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            {group.name}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-secondary)]">
            {monitorCount}
          </span>
          <ChevronDown
            size={16}
            className={`text-[var(--text-secondary)] transition-transform duration-300 ${
              open ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
      </button>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-all duration-300 ${
          open ? "opacity-100" : "hidden"
        }`}
      >
        {group.monitors.map((monitor) => (
          <MonitorCard
            key={monitor.id}
            monitor={monitor}
            locale={locale}
            timeRange={timeRange}
            translations={translations}
          />
        ))}
      </div>
    </section>
  );
}
