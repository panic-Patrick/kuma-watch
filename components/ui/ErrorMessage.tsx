"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  const t = useTranslations("common");

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div className="flex items-center justify-center w-14 h-14 rounded-full nm-raised">
        <AlertCircle className="text-red-500 dark:text-red-400" size={28} />
      </div>
      <div className="space-y-1">
        <p className="text-[var(--foreground)] font-medium">
          {t("error")}
        </p>
        {message && (
          <p className="text-sm text-[var(--text-secondary)] max-w-sm">
            {message}
          </p>
        )}
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="nm-btn flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--accent)] text-sm font-medium transition-all"
        >
          <RefreshCw size={14} />
          {t("retry")}
        </button>
      )}
    </div>
  );
}
