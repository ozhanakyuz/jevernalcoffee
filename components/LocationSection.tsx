"use client";

import type { Dictionary } from "@/i18n/get-dictionary";

const ADDRESS_QUERY =
  "Meşrutiyet+Mah.+Atatürk+Bulvarı+Sanlıhan+10,+Kat+No:+105,+06450+Çankaya+Ankara";
const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${ADDRESS_QUERY}`;
const GOOGLE_MAPS_EMBED = `https://maps.google.com/maps?q=${ADDRESS_QUERY}&z=16&output=embed`;

export function LocationSection({ t }: { t: Dictionary }) {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 bg-[#8b1811]/5" id="location">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-8 text-[#272856]">
              {t.location.title}
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-[#8b1811] shrink-0">
                  location_on
                </span>
                <div>
                  <p className="font-bold text-lg text-[#272856]">
                    {t.location.addressTitle}
                  </p>
                  <p className="text-slate-500">{t.location.address}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-[#8b1811] shrink-0">
                  schedule
                </span>
                <div>
                  <p className="font-bold text-lg text-[#272856]">
                    {t.location.hoursTitle}
                  </p>
                  <p className="text-slate-500">{t.location.hoursWeekday}</p>
                  <p className="text-slate-500">{t.location.hoursWeekend}</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="material-symbols-outlined text-[#8b1811] shrink-0">
                  campaign
                </span>
                <div>
                  <p className="font-bold text-lg text-[#272856]">
                    {t.location.followTitle}
                  </p>
                  <a
                    href={t.location.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-[#8b1811] transition-colors"
                  >
                    {t.location.followCta}
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white flex flex-col">
            <div className="aspect-video min-h-[200px] w-full relative flex-1">
              <iframe
                src={GOOGLE_MAPS_EMBED}
                title={t.location.address}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center justify-center gap-2 h-14 bg-[#8b1811] text-white font-bold text-base hover:opacity-90 transition-opacity"
            >
              {t.location.goToJevernal}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
