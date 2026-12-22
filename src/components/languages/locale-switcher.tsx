"use client";

import { Globe } from "lucide-react";
import type { Locale } from "@/lib/languages/types";
import { useLocale } from "./locale-provider";

const OPTIONS: { value: Locale; label: string }[] = [
  { value: "ar", label: "العربية" },
  { value: "en", label: "English" },
];

export function LocaleSwitcher({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className={`lx-locale lx-locale-${tone}`} role="group" aria-label={t.localeSwitcher.label}>
      <Globe size={16} aria-hidden="true" />
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.value}
          className="lx-locale-btn"
          aria-pressed={locale === option.value}
          onClick={() => setLocale(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
