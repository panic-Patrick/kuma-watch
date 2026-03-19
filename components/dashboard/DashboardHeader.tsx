"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { marked } from "marked";
import type { Incident } from "@/lib/types";

interface DashboardHeaderProps {
  allOperational: boolean;
  statusLabel: string;
  lastUpdated: string;
  lastUpdatedLabel: string;
  incidents: Incident[];
}

export function DashboardHeader({
  allOperational,
  statusLabel,
  lastUpdated,
  lastUpdatedLabel,
  incidents,
}: DashboardHeaderProps) {
  const [formattedTime, setFormattedTime] = useState("");

  useEffect(() => {
    setFormattedTime(
      new Date(lastUpdated).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );
  }, [lastUpdated]);

  return (
    <header className="space-y-4">
      <div
        className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl nm-inset-sm ${
          allOperational ? "" : ""
        }`}
      >
        {allOperational ? (
          <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
        ) : (
          <AlertCircle size={18} className="text-red-600 dark:text-red-400 flex-shrink-0" />
        )}
        <span
          className={`font-medium text-sm ${
            allOperational
              ? "text-emerald-700 dark:text-emerald-300"
              : "text-red-700 dark:text-red-300"
          }`}
        >
          {statusLabel}
        </span>
        <span className="ml-auto text-xs text-[var(--text-secondary)]">
          {lastUpdatedLabel}: {formattedTime}
        </span>
      </div>

      {incidents.map((incident) => {
        const html = (marked.parse(incident.content ?? "") as string)
          .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
          .replace(/<script\b[^>]*\/>/gi, "");
        const colorClass =
          incident.style === "danger"
            ? "text-red-700 dark:text-red-300"
            : incident.style === "warning"
            ? "text-amber-700 dark:text-amber-300"
            : incident.style === "info"
            ? "text-sky-700 dark:text-sky-300"
            : "text-blue-700 dark:text-blue-300";

        return (
          <div key={incident.id} className={`px-4 py-3 rounded-2xl nm-raised text-sm ${colorClass}`}>
            <p className="font-semibold text-[var(--foreground)]">{incident.title}</p>
            {incident.content && (
              <div
                className="mt-2 prose prose-sm dark:prose-invert max-w-none [&_strong]:font-semibold [&_p]:my-1 [&_ul]:list-disc [&_ul]:pl-4 [&_h2]:font-semibold [&_h2]:mt-2 [&_hr]:opacity-30 text-[var(--foreground)]"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            )}
          </div>
        );
      })}
    </header>
  );
}
