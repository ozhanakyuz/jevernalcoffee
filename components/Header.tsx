import type { Dictionary } from "@/i18n/get-dictionary";
import Image from "next/image";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import { ScrollToLink } from "./ScrollToLink";

const NAV_LINKS = [
  { key: "home" as const, sectionId: "home" as const },
  { key: "about" as const, sectionId: "about" as const },
  { key: "menu" as const, sectionId: "menu" as const },
  { key: "location" as const, sectionId: "location" as const },
] as const;

export function Header({ t }: { t: Dictionary }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#8b1811]/10 bg-[#f8f7f6]/80 backdrop-blur-md px-6 md:px-20 py-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <ScrollToLink sectionId="home" className="flex items-center gap-2">
          <Image
            src="/image.png"
            alt="Jevernal Coffee"
            width={48}
            height={48}
            className="size-10 object-contain"
          />
          <h2 className="text-xl font-bold tracking-tight text-slate-900 uppercase">
            Jevernal Coffee
          </h2>
        </ScrollToLink>
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map(({ key, sectionId }) => (
            <ScrollToLink
              key={key}
              sectionId={sectionId}
              className="text-sm font-medium hover:text-[#8b1811] transition-colors"
            >
              {t.nav[key]}
            </ScrollToLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          <LanguageSwitcher />
          <MobileNav t={t} />
          
        </div>
      </div>
    </header>
  );
}
