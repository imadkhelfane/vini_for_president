"use client";

import React from "react";
import { LOCALE_OPTIONS } from "@/data/i18n";
import { useLanguage } from "@/components/LanguageProvider";

export function LanguageSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Change language"
      className="inline-flex items-center border border-[#D6AD60]/70 bg-[#0B1527] p-0.5 shrink-0"
    >
      <span
        className="px-1.5 text-[#D6AD60] hidden sm:inline-flex items-center"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      </span>
      {LOCALE_OPTIONS.map((option) => {
        const active = locale === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLocale(option.code)}
            aria-pressed={active}
            aria-label={option.label}
            title={option.label}
            className={`cursor-pointer font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
              compact ? "px-2 py-1" : "px-2.5 py-1"
            } ${
              active
                ? "bg-[#D6AD60] text-[#101D35]"
                : "text-[#F6F1E8]/85 hover:text-[#D6AD60]"
            }`}
          >
            {option.shortLabel}
          </button>
        );
      })}
    </div>
  );
}

