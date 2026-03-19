"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Globe } from "lucide-react";
import { useState } from "react";

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("locale");
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const locales = [
    { code: "de" as const, label: t("de") },
    { code: "en" as const, label: t("en") },
  ];

  function switchLocale(newLocale: "de" | "en") {
    setOpen(false);
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        title={t("switch")}
        aria-label={t("switch")}
        className="nm-btn flex items-center gap-1.5 px-2.5 h-9 rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all text-sm font-medium"
      >
        <Globe size={16} />
        <span className="uppercase">{locale}</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-11 z-20 w-36 rounded-xl nm-raised py-1">
            {locales.map((l) => (
              <button
                key={l.code}
                onClick={() => switchLocale(l.code)}
                className={`w-full text-left px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors rounded-lg ${
                  locale === l.code
                    ? "text-[var(--accent)] font-medium"
                    : "text-[var(--foreground)]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
