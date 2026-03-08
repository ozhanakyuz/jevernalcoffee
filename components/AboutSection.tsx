import type { Dictionary } from "@/i18n/get-dictionary";

const FEATURES = [
  { icon: "local_cafe", titleKey: "qualityBeans", descKey: "qualityBeansDesc" },
  {
    icon: "precision_manufacturing",
    titleKey: "artisanalProcess",
    descKey: "artisanalProcessDesc",
  },
  {
    icon: "cloud",
    titleKey: "welcomingSpace",
    descKey: "welcomingSpaceDesc",
  },
] as const;

export function AboutSection({ t }: { t: Dictionary }) {
  return (
    <section className="min-h-screen flex flex-col justify-center bg-[#8b1811]/5 py-24" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#272856]">
            {t.about.title}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.about.description}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map(({ icon, titleKey, descKey }) => (
            <div
              key={titleKey}
              className="p-8 bg-white border border-[#8b1811]/10 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="material-symbols-outlined text-[#8b1811] text-4xl mb-4 block">
                {icon}
              </span>
              <h3 className="text-xl font-bold mb-2 text-[#272856]">
                {t.about[titleKey]}
              </h3>
              <p className="text-slate-500 text-sm">
                {t.about[descKey]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
