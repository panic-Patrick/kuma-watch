"use client";

import type { TimeRange } from "@/lib/types";

interface TimeRangeFilterProps {
  value: TimeRange;
  onChange: (range: TimeRange) => void;
  labels: { h24: string; d30: string; d365: string };
}

export function TimeRangeFilter({ value, onChange, labels }: TimeRangeFilterProps) {
  const options: { key: TimeRange; label: string }[] = [
    { key: "24h", label: labels.h24 },
    { key: "30d", label: labels.d30 },
    { key: "365d", label: labels.d365 },
  ];

  return (
    <div
      className="flex rounded-2xl nm-inset-sm overflow-hidden text-xs font-medium"
      role="group"
      aria-label="Zeitraum"
    >
      {options.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`px-3 py-1.5 transition-all ${
            value === key
              ? "nm-btn-active text-[var(--accent)] font-bold"
              : "text-[var(--text-secondary)] hover:text-[var(--accent)]"
          }`}
          aria-pressed={value === key}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
