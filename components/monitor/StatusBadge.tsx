import type { MonitorStatusCode } from "@/lib/types";
import { getStatusColor } from "@/lib/utils";

interface StatusBadgeProps {
  status: MonitorStatusCode | null | undefined;
  label: string;
  size?: "sm" | "md";
}

const colorMap: Record<string, { bg: string; text: string; dot: string }> = {
  emerald: {
    bg: "nm-inset-sm",
    text: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500 dark:bg-emerald-400",
  },
  red: {
    bg: "nm-inset-sm",
    text: "text-red-700 dark:text-red-400",
    dot: "bg-red-500 dark:bg-red-400",
  },
  amber: {
    bg: "nm-inset-sm",
    text: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500 dark:bg-amber-400",
  },
  blue: {
    bg: "nm-inset-sm",
    text: "text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500 dark:bg-blue-400",
  },
  slate: {
    bg: "nm-inset-sm",
    text: "text-slate-600 dark:text-slate-400",
    dot: "bg-slate-400 dark:bg-slate-500",
  },
};

export function StatusBadge({ status, label, size = "md" }: StatusBadgeProps) {
  const color = getStatusColor(status);
  const colors = colorMap[color] ?? colorMap.slate;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${colors.bg} ${colors.text} ${
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs"
      }`}
    >
      <span
        className={`rounded-full flex-shrink-0 ${colors.dot} ${
          size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2"
        } ${status === 1 ? "animate-pulse" : ""}`}
      />
      {label}
    </span>
  );
}
