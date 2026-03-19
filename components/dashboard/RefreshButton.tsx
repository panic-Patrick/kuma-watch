"use client";

import { RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface RefreshButtonProps {
  onRefresh: () => Promise<void>;
  intervalSeconds?: number;
}

export function RefreshButton({ onRefresh, intervalSeconds = 30 }: RefreshButtonProps) {
  const t = useTranslations("dashboard");
  const [loading, setLoading] = useState(false);

  async function handleRefresh() {
    setLoading(true);
    try {
      await onRefresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleRefresh}
      disabled={loading}
      title={`${t("refresh")} (${t("autoRefresh")}: ${intervalSeconds}s)`}
      className="nm-btn flex items-center gap-2 px-3 h-9 rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all disabled:opacity-50"
    >
      <RefreshCw
        size={15}
        className={loading ? "animate-spin" : ""}
      />
      <span className="hidden sm:inline">{t("refresh")}</span>
    </button>
  );
}
