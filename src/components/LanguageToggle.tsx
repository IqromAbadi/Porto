"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { Lang } from "@/i18n/ui";
import { cn } from "@/lib/utils";

const options: { value: Lang; label: string; full: string }[] = [
  { value: "en", label: "EN", full: "English" },
  { value: "id", label: "ID", full: "Bahasa Indonesia" },
];

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-line/70 bg-white/50 p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setLang(o.value)}
          aria-pressed={lang === o.value}
          aria-label={o.full}
          lang={o.value}
          className={cn(
            "min-h-9 min-w-10 rounded-full px-3 text-xs font-semibold tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            lang === o.value
              ? "bg-primary text-white"
              : "text-muted hover:text-primary",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
