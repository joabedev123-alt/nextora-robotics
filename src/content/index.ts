import { en, type SiteCopy } from "./en";
import { showLanguageSelector, siteConfig } from "@/config/site";

export const dictionaries: Record<string, SiteCopy | undefined> = {
  "en-US": en,
};

export function getCopy(locale: string = siteConfig.defaultLocale): SiteCopy {
  return dictionaries[locale] ?? en;
}

export function availableLocales() {
  return siteConfig.completeLocales.filter((locale) => Boolean(dictionaries[locale]));
}

export { showLanguageSelector };
export type { SiteCopy };
