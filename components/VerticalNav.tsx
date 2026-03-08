"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";

const SECTIONS = [
  { id: "home" as const, key: "home" as const },
  { id: "about" as const, key: "about" as const },
  { id: "menu" as const, key: "menu" as const },
  { id: "location" as const, key: "location" as const },
];

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  el?.scrollIntoView({ behavior: "smooth" });
}

export function VerticalNav({ t }: { t: Dictionary }) {
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const sectionIds = SECTIONS.map((s) => s.id);

    const updateActiveSection = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestId = "home";
      let closestDist = Infinity;

      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const dist = Math.abs(sectionCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = id;
        }
      });

      setActiveSection(closestId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  return (
    <nav
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-4"
      aria-label="Section navigation"
    >
      {SECTIONS.map(({ id, key }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            className="group flex items-center justify-end"
            aria-current={isActive ? "true" : undefined}
            aria-label={t.nav[key]}
          >
            <span
              className={`size-2 rounded-full transition-all ${
                isActive
                  ? "bg-[#8b1811] scale-125"
                  : "bg-slate-300 group-hover:bg-slate-400"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
