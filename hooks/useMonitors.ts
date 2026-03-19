"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { DashboardData } from "@/lib/types";

interface UseMonitorsOptions {
  initialData?: DashboardData;
  intervalSeconds?: number;
}

interface UseMonitorsResult {
  data: DashboardData | null;
  error: string | null;
  loading: boolean;
  refresh: () => Promise<void>;
  lastRefreshed: Date | null;
}

export function useMonitors({
  initialData,
  intervalSeconds = 30,
}: UseMonitorsOptions = {}): UseMonitorsResult {
  const [data, setData] = useState<DashboardData | null>(initialData ?? null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(
    initialData ? new Date() : null
  );
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/monitors", { cache: "no-store" });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? `HTTP ${res.status}`);
      }
      const json: DashboardData = await res.json();
      setData(json);
      setLastRefreshed(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (intervalSeconds > 0) {
      intervalRef.current = setInterval(fetchData, intervalSeconds * 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchData, intervalSeconds]);

  return { data, error, loading, refresh: fetchData, lastRefreshed };
}
