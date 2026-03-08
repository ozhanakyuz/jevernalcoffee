import type { Locale } from "./config";

export type Dictionary = typeof import("@/messages/en.json");

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const dict = await import(`@/messages/${locale}.json`);
  return dict.default as Dictionary;
}
