import type { Dictionary } from "@/i18n/get-dictionary";
import { HeroCarousel } from "./HeroCarousel";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAHwDYsCUF34bfHwFtU_st_zg3Is-77vn4StVD-Na5JzJLM2NarRpPPQEHVvKR8s76FB-s6Av2wonhCNfgskQXntWT9wVmOjp72DGAIMcfGRoawtjHUSH9zs1GJfStgzRFS3mo8uHpLe975mo1erXCu_UupRIKL_oPTsnpvNuNp69ddCITNn_hgO8WY6503W7vOB3F9ewGPvslLtRmu2SYbu078MDhQvTgaJo32CsjC6iGySUBLLXfG-nPX2ma3IzVg-lFp5WhTEJTq";

export function HeroSection({ t }: { t: Dictionary }) {
  return (
    <section
      className="min-h-screen flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-20 py-12 md:py-24 bg-[#f8f7f6]"
      id="home"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <div className="space-y-4">
            <span className="inline-block px-3 py-1 text-xs font-bold tracking-widest uppercase bg-[#8b1811]/10 text-[#8b1811] rounded-full">
              {t.hero.badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight text-slate-900">
              {t.hero.title} <br />
              <span className="text-[#8b1811]">{t.hero.titleHighlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-lg leading-relaxed">
              {t.hero.description}
            </p>
          </div>
          <div className="flex flex-nowrap gap-3 md:gap-4">
            <a
              href="#menu"
              className="flex-1 min-w-0 h-14 px-4 md:px-8 bg-[#8b1811] text-white rounded-lg font-bold text-sm md:text-lg hover:shadow-lg transition-all inline-flex items-center justify-center"
            >
              {t.hero.exploreMenu}
            </a>
            <a
              href="#about"
              className="flex-1 min-w-0 h-14 px-4 md:px-8 border-2 border-[#8b1811]/20 bg-transparent text-slate-900 rounded-lg font-bold text-sm md:text-lg hover:bg-[#8b1811]/5 transition-all inline-flex items-center justify-center"
            >
              {t.hero.ourStory}
            </a>
          </div>
        </div>
        <HeroCarousel
          images={[HERO_IMAGE, HERO_IMAGE, HERO_IMAGE]}
          overlayLabel={t.hero.interiorView}
        />
      </div>
    </section>
  );
}
