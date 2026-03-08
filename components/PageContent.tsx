"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { MenuSection } from "./MenuSection";
import { LocationSection } from "./LocationSection";
import { Footer } from "./Footer";
import { VerticalNav } from "./VerticalNav";

type PageContentProps = {
  dicts: { en: Dictionary; tr: Dictionary };
};

export function PageContent({ dicts }: PageContentProps) {
  const { locale } = useLocale();
  const t = dicts[locale];

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header t={t} />
      <VerticalNav t={t} />
      <main className="flex-1">
        <HeroSection t={t} />
        <AboutSection t={t} />
        <MenuSection t={t} />
        <LocationSection t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
