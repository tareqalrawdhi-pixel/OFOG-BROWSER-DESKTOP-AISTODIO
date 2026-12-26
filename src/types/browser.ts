export type ThemePreference =
  | "system"
  | "dark-horizon"
  | "light-elegance"
  | "modern-midnight";

export type ResolvedTheme =
  | "dark-horizon"
  | "light-elegance"
  | "modern-midnight";

export type LangCode =
  | "ar" | "en" | "es" | "fr" | "de" | "tr" | "ru" | "zh"
  | "ja" | "ko" | "pt" | "it" | "hi" | "id" | "nl" | "pl";

export interface RuntimeInfo {
  appName: string;
  version: string;
  profileDir: string;
  downloadsDir: string;
  vaultDir: string;
  webview2Ready: boolean;
}