"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LocaleSwitcher } from "@/components/theme/LocaleSwitcher";
import { Link } from "@/i18n/navigation";

export function Navbar() {
  const t = useTranslations("dashboard");

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[var(--background)]/80 border-b border-[var(--foreground)]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo/kuma-watch-logo.svg"
              alt="Kuma Watch"
              width={36}
              height={36}
              className="flex-shrink-0 transition-transform group-hover:scale-105"
            />
            <span className="text-lg font-bold text-[var(--foreground)] tracking-tight">
              {t("title")}
            </span>
          </Link>
          <div className="flex items-center gap-1">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
