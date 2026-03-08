"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { ScrollToLink } from "./ScrollToLink";

const NAV_LINKS = [
  { key: "home" as const, sectionId: "home" as const },
  { key: "about" as const, sectionId: "about" as const },
  { key: "menu" as const, sectionId: "menu" as const },
  { key: "location" as const, sectionId: "location" as const },
] as const;

export function MobileNav({ t }: { t: Dictionary }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-center size-10 rounded-lg hover:bg-[#8b1811]/10 transition-colors"
        aria-expanded={open}
        aria-label="Menu"
      >
        <span className="material-symbols-outlined">
          {open ? "close" : "menu"}
        </span>
      </button>
      <div
        className={`absolute left-0 right-0 top-full overflow-hidden transition-all duration-300 ease-out border-b border-[#8b1811]/10 bg-[#f8f7f6] shadow-lg ${
          open
            ? "max-h-96 opacity-100 translate-y-0"
            : "max-h-0 opacity-0 -translate-y-2 border-transparent shadow-none pointer-events-none"
        }`}
      >
        <div className="px-6 py-4 flex flex-col items-center gap-2">
          {NAV_LINKS.map(({ key, sectionId }) => (
            <ScrollToLink
              key={key}
              sectionId={sectionId}
              onClick={() => setOpen(false)}
              className="text-sm font-medium hover:text-[#8b1811] transition-colors py-2 text-center w-full"
            >
              {t.nav[key]}
            </ScrollToLink>
          ))}
        </div>
      </div>
    </div>
  );
}
