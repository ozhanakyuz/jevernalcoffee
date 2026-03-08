"use client";

import type { Dictionary } from "@/i18n/get-dictionary";
import Image from "next/image";
import { ScrollToLink } from "./ScrollToLink";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z" />
    </svg>
  );
}

export function Footer({ t }: { t: Dictionary }) {
  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Jevernal Coffee",
          url,
          text: t.footer.brand,
        });
      } catch (err) {
        if ((err as Error).name !== "AbortError" && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
        }
      }
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    }
  };
  return (
    <footer className="bg-[#f8f7f6] py-12 border-t border-[#8b1811]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-20 flex flex-col md:flex-row justify-between items-center gap-8">
        <ScrollToLink sectionId="home" className="flex items-center gap-3">
          <Image
            src="/image.png"
            alt={t.footer.brand}
            width={36}
            height={36}
            className="size-8 object-contain"
          />
          <h2 className="text-lg font-bold tracking-tight text-slate-900 uppercase">
            {t.footer.brand}
          </h2>
        </ScrollToLink>
        <p className="text-sm text-slate-500">{t.footer.copyright}</p>
        <div className="flex gap-6">
          <a
            href="https://www.instagram.com/jevernalcoffee/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#8b1811] transition-colors"
            aria-label="Instagram"
          >
            <InstagramIcon className="size-6" />
          </a>
          <button
            type="button"
            onClick={handleShare}
            className="text-slate-400 hover:text-[#8b1811] transition-colors p-0 border-0 bg-transparent cursor-pointer"
            aria-label={t.footer.share}
          >
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
