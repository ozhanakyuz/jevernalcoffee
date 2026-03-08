"use client";

import { useEffect, useRef, useState } from "react";
import { locales, localeNames, localeFlags, type Locale } from "@/i18n/config";
import { useLocale } from "@/contexts/LocaleContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#8b1811]/20 bg-white/50 hover:bg-[#8b1811]/5 transition-colors text-sm font-medium text-slate-900"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Dil seçin"
      >
        <span className="text-lg leading-none" aria-hidden>
          {localeFlags[locale]}
        </span>
        <span>{localeNames[locale]}</span>
        <span className="material-symbols-outlined text-base text-slate-500">
          {open ? "expand_less" : "expand_more"}
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full mt-1 py-1 min-w-[140px] rounded-lg border border-[#8b1811]/20 bg-white shadow-lg z-50"
        >
          {locales.map((loc) => (
            <li key={loc} role="option" aria-selected={locale === loc}>
              <button
                type="button"
                onClick={() => {
                  setLocale(loc);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 text-left text-sm transition-colors hover:bg-[#8b1811]/10 ${
                  locale === loc ? "text-[#8b1811] font-bold bg-[#8b1811]/5" : "text-slate-700"
                }`}
              >
                <span className="text-lg leading-none" aria-hidden>
                  {localeFlags[loc]}
                </span>
                {localeNames[loc]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
