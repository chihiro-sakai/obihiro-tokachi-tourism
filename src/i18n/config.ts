export const locales = ["ja", "en", "zh-CN", "zh-TW", "ko"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ja";

export const localeLabels: Record<Locale, string> = {
  ja: "日本語",
  en: "English",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  ko: "한국어",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
