"use client";

import { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Heartbeat } from "@/lib/types";

interface ResponseChartProps {
  heartbeats: Heartbeat[];
  label?: string;
}

export function ResponseChart({ heartbeats, label }: ResponseChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const data = heartbeats
    .slice(0, 50)
    .reverse()
    .map((hb) => ({
      time: mounted
        ? new Date(hb.time).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })
        : "",
      ping: hb.ping ?? 0,
      status: hb.status,
    }));

  if (data.length === 0) return null;

  return (
    <div className="space-y-2">
      {label && (
        <p className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wide">
          {label}
        </p>
      )}
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="pingGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#26A6A6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#26A6A6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-800" stroke="" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: "currentColor" }}
            className="text-slate-600 dark:text-slate-600"
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 10, fill: "currentColor" }}
            className="text-slate-600 dark:text-slate-600"
            tickLine={false}
            axisLine={false}
            unit="ms"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--background)",
              border: "none",
              borderRadius: "12px",
              fontSize: "12px",
              color: "var(--foreground)",
              boxShadow: "var(--nm-raised)",
            }}
            formatter={(value) => [`${value ?? 0} ms`, "Ping"]}
          />
          <Area
            type="monotone"
            dataKey="ping"
            stroke="#26A6A6"
            strokeWidth={2}
            fill="url(#pingGradient)"
            dot={false}
            activeDot={{ r: 4, fill: "#26A6A6" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
