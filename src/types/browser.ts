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

export type SearchEngineId = "GOOGLE" | "DUCKDUCKGO" | "BING";
export type ProfileId = "default" | "profile2";

export interface BrowserTab {
  id: string;
  title: string;
  url: string;
  isIncognito: boolean;
  isPinned: boolean;
  groupId: string | null;
  isLoading: boolean;
  profileId: ProfileId;
  lastActiveAt: number;
}

export interface TabGroup {
  id: string;
  title: string;
  color: string;
  isCollapsed: boolean;
}

export interface BookmarkItem {
  id: string;
  title: string;
  url: string;
  createdAt: number;
}

export interface HistoryItem {
  id: string;
  title: string;
  url: string;
  visitedAt: number;
}

export interface QuickDialItem {
  id: string;
  title: string;
  url: string;
  badge: string;
}

export interface BrowserSettings {
  theme: ThemePreference;
  language: LangCode;
  searchEngine: SearchEngineId;
  activeProfile: ProfileId;
}

export interface PersistentAppData {
  bookmarks: BookmarkItem[];
  history: HistoryItem[];
  quickDials: QuickDialItem[];
  settings: BrowserSettings;
}

export interface ViewportRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
  overlayOpen: boolean;
}

export interface RuntimeInfo {
  appName: string;
  version: string;
  profileDir: string;
  downloadsDir: string;
  vaultDir: string;
  webview2Ready: boolean;
}

export type SidePanelTab = "services" | "bookmarks" | "history" | "groups" | null;