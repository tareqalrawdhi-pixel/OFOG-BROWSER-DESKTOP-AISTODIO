import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FolderPlus,
  Home,
  LayoutGrid,
  Lock,
  Palette,
  Pin,
  Plus,
  RotateCcw,
  RotateCw,
  Settings,
  Shield,
  Star,
  UserCheck,
  VenetianMask,
  X
} from "lucide-react";
import { HomeScreen } from "./components/HomeScreen";
import { OfogLogo } from "./components/OfogLogo";
import { SettingsModal } from "./components/SettingsModal";
import { SidePanel } from "./components/SidePanel";
import { getLangMeta, getStrings } from "./i18n/languages";
import {
  BrowserSettings,
  BrowserTab,
  PersistentAppData,
  ProfileId,
  QuickDialItem,
  ResolvedTheme,
  SidePanelTab,
  TabGroup,
  ThemePreference,
  ViewportRect
} from "./types/browser";

const TAB_GROUP_COLORS = ["#38BDF8", "#F59E0B", "#34D399", "#A855F7", "#FF6B2C", "#F43F5E"];

const DEFAULT_QUICK_DIALS: QuickDialItem[] = [
  { id: "qd-quran", title: "مصحف المدينة", url: "https://quran-madinah-site.vercel.app/", badge: "Q" },
  { id: "qd-google", title: "Google", url: "https://www.google.com", badge: "G" },
  { id: "qd-youtube", title: "YouTube", url: "https://www.youtube.com", badge: "YT" },
  { id: "qd-facebook", title: "Facebook", url: "https://www.facebook.com", badge: "f" },
  { id: "qd-ofog", title: "متصفح أُفق", url: "https://ofog-apps.vercel.app/", badge: "OF" }
];

const DEFAULT_SETTINGS: BrowserSettings = {
  theme: "dark-horizon",
  language: "ar",
  searchEngine: "GOOGLE",
  activeProfile: "default"
};

function makeTab(overrides?: Partial<BrowserTab>): BrowserTab {
  const isIncog = overrides?.isIncognito ?? false;
  return {
    id: crypto.randomUUID(),
    title: isIncog ? "تصفح خفي" : "الصفحة الرئيسية",
    url: "",
    isIncognito: isIncog,
    isPinned: false,
    groupId: null,
    isLoading: false,
    profileId: "default",
    lastActiveAt: Date.now(),
    ...overrides
  };
}

function buildSearchUrl(input: string, engine: BrowserSettings["searchEngine"]): string {
  const t = input.trim();
  if (t.startsWith("http://") || t.startsWith("https://")) return t;
  if (t.includes(".") && !t.includes(" ")) return `https://${t}`;
  const q = encodeURIComponent(t);
  if (engine === "DUCKDUCKGO") return `https://duckduckgo.com/?q=${q}`;
  if (engine === "BING") return `https://www.bing.com/search?q=${q}`;
  return `https://www.google.com/search?q=${q}`;
}

function resolveTheme(pref: ThemePreference, systemDark: boolean): ResolvedTheme {
  if (pref === "system") return systemDark ? "dark-horizon" : "light-elegance";
  return pref;
}

export function App() {
  const [settings, setSettings] = useState<BrowserSettings>(DEFAULT_SETTINGS);
  const [quickDials, setQuickDials] = useState<QuickDialItem[]>(DEFAULT_QUICK_DIALS);
  const [bookmarks, setBookmarks] = useState<PersistentAppData["bookmarks"]>([]);
  const [history, setHistory] = useState<PersistentAppData["history"]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);

  const [tabs, setTabs] = useState<BrowserTab[]>(() => [makeTab()]);
  const [activeTabId, setActiveTabId] = useState<string>(() => "");
  const [closedTabs, setClosedTabs] = useState<BrowserTab[]>([]);
  const [tabGroups, setTabGroups] = useState<TabGroup[]>([]);

  const [addressInput, setAddressInput] = useState("");
  const [sidePanel, setSidePanel] = useState<SidePanelTab>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showGroupDialog, setShowGroupDialog] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupColor, setNewGroupColor] = useState(TAB_GROUP_COLORS[0]);
  const [toast, setToast] = useState<string | null>(null);
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const addressRef = useRef<HTMLInputElement>(null);
  const saveTimerRef = useRef<number | null>(null);

  const effectiveActiveTab = useMemo(() => {
    return tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  }, [tabs, activeTabId]);

  useEffect(() => {
    if (!activeTabId && tabs.length > 0) {
      setActiveTabId(tabs[0].id);
    }
  }, [activeTabId, tabs]);

  const langMeta = useMemo(() => getLangMeta(settings.language), [settings.language]);
  const strings = useMemo(() => getStrings(settings.language), [settings.language]);
  const resolvedTheme = useMemo(
    () => resolveTheme(settings.theme, systemDark),
    [settings.theme, systemDark]
  );

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2600);
  }, []);

  // Load persisted data once on boot
  useEffect(() => {
    invoke<PersistentAppData>("load_app_data")
      .then((d) => {
        if (d.settings) setSettings({ ...DEFAULT_SETTINGS, ...d.settings });
        if (d.bookmarks) setBookmarks(d.bookmarks);
        if (d.history) setHistory(d.history);
        if (d.quickDials && d.quickDials.length > 0) setQuickDials(d.quickDials);
        setDataLoaded(true);
      })
      .catch(() => setDataLoaded(true));
  }, []);

  // Persist data debounced
  useEffect(() => {
    if (!dataLoaded) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(() => {
      const payload: PersistentAppData = { bookmarks, history, quickDials, settings };
      invoke("save_app_data", { data: payload }).catch(() => {});
    }, 350);
  }, [bookmarks, history, quickDials, settings, dataLoaded]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (ev: MediaQueryListEvent) => setSystemDark(ev.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", resolvedTheme);
  }, [resolvedTheme]);

  useEffect(() => {
    document.documentElement.lang = langMeta.code;
    document.documentElement.dir = langMeta.dir;
  }, [langMeta]);

  useEffect(() => {
    setAddressInput(effectiveActiveTab?.url ?? "");
  }, [effectiveActiveTab?.id, effectiveActiveTab?.url]);

  const activeGroup = useMemo(
    () => tabGroups.find((g) => g.id === effectiveActiveTab?.groupId) ?? null,
    [tabGroups, effectiveActiveTab?.groupId]
  );

  // Sync WebView2 Viewport Rect whenever top bars, side panel, direction, or modals change
  const hasGroupStrip = Boolean(activeGroup && !activeGroup.isCollapsed);
  const topInset = hasGroupStrip ? 114 : 82;
  const sideWidth = sidePanel ? 340 : 0;
  const isOverlayOpen = showSettings || showGroupDialog || !effectiveActiveTab?.url;

  useEffect(() => {
    const rect: ViewportRect = {
      top: topInset,
      left: langMeta.dir === "rtl" ? sideWidth : 0,
      right: langMeta.dir === "ltr" ? sideWidth : 0,
      bottom: 0,
      overlayOpen: isOverlayOpen
    };
    invoke("update_viewport", { viewport: rect }).catch(() => {});
  }, [topInset, sideWidth, langMeta.dir, isOverlayOpen]);

  const navigateTab = useCallback(
    async (rawInput: string, targetTabId?: string) => {
      const targetId = targetTabId ?? effectiveActiveTab?.id;
      if (!targetId) return;
      const url = buildSearchUrl(rawInput, settings.searchEngine);
      const tabObj = tabs.find((t) => t.id === targetId);
      const prof = tabObj?.profileId ?? settings.activeProfile;
      const incog = tabObj?.isIncognito ?? false;

      setTabs((prev) =>
        prev.map((t) =>
          t.id === targetId ? { ...t, url, isLoading: true, lastActiveAt: Date.now() } : t
        )
      );
      setAddressInput(url);

      try {
        await invoke("tab_navigate", {
          tabId: targetId,
          url,
          profileId: prof,
          isIncognito: incog
        });
      } catch (err) {
        showToast(String(err));
      }
    },
    [effectiveActiveTab?.id, settings.searchEngine, settings.activeProfile, tabs, showToast]
  );

  const openNewTab = useCallback(
    (url = "", isIncognito = false, groupId: string | null = null) => {
      const tab = makeTab({
        url,
        isIncognito,
        groupId,
        title: isIncognito ? strings.incognitoTitle : strings.homeTitle,
        profileId: settings.activeProfile
      });
      setTabs((prev) => [...prev, tab]);
      setActiveTabId(tab.id);
      if (url) {
        invoke("tab_navigate", {
          tabId: tab.id,
          url,
          profileId: tab.profileId,
          isIncognito: tab.isIncognito
        }).catch(() => {});
      } else {
        invoke("tab_activate", { tabId: tab.id, isHome: true }).catch(() => {});
      }
    },
    [settings.activeProfile, strings.homeTitle, strings.incognitoTitle]
  );

  const selectTab = useCallback(
    (tabId: string) => {
      const target = tabs.find((t) => t.id === tabId);
      if (!target) return;
      setActiveTabId(tabId);
      setTabs((prev) =>
        prev.map((t) => (t.id === tabId ? { ...t, lastActiveAt: Date.now() } : t))
      );
      invoke("tab_activate", { tabId, isHome: !target.url }).catch(() => {});
    },
    [tabs]
  );

  const closeTab = useCallback(
    (tabId: string) => {
      const target = tabs.find((t) => t.id === tabId);
      if (target && !target.isIncognito && target.url) {
        setClosedTabs((prev) => [target, ...prev].slice(0, 15));
      }
      invoke("tab_close", { tabId }).catch(() => {});

      setTabs((prev) => {
        const remaining = prev.filter((t) => t.id !== tabId);
        if (remaining.length === 0) {
          const fresh = makeTab({
            title: strings.homeTitle,
            profileId: settings.activeProfile
          });
          setActiveTabId(fresh.id);
          invoke("tab_activate", { tabId: fresh.id, isHome: true }).catch(() => {});
          return [fresh];
        }
        if (tabId === activeTabId) {
          const next = remaining[remaining.length - 1];
          setActiveTabId(next.id);
          invoke("tab_activate", { tabId: next.id, isHome: !next.url }).catch(() => {});
        }
        return remaining;
      });
    },
    [tabs, activeTabId, settings.activeProfile, strings.homeTitle]
  );

  const reopenClosedTab = useCallback(() => {
    const [latest, ...rest] = closedTabs;
    if (!latest) return;
    setClosedTabs(rest);
    openNewTab(latest.url, false, latest.groupId);
  }, [closedTabs, openNewTab]);

  const toggleBookmark = useCallback(() => {
    if (!effectiveActiveTab?.url) return;
    const exists = bookmarks.some((b) => b.url === effectiveActiveTab.url);
    if (exists) {
      setBookmarks((prev) => prev.filter((b) => b.url !== effectiveActiveTab.url));
    } else {
      setBookmarks((prev) => [
        {
          id: crypto.randomUUID(),
          title: effectiveActiveTab.title || effectiveActiveTab.url,
          url: effectiveActiveTab.url,
          createdAt: Date.now()
        },
        ...prev
      ]);
    }
  }, [effectiveActiveTab, bookmarks]);

  // Listen to WebView2 events from Rust
  useEffect(() => {
    const unlistenLoad = listen<{ tabId: string; event: string; url: string }>(
      "ofog://page-load",
      (ev) => {
        const { tabId, event, url } = ev.payload;
        setTabs((prev) =>
          prev.map((t) =>
            t.id === tabId
              ? { ...t, url, isLoading: event === "started" }
              : t
          )
        );
        if (event === "finished" && url.startsWith("http")) {
          setTabs((prev) => {
            const tab = prev.find((t) => t.id === tabId);
            if (tab && !tab.isIncognito) {
              setHistory((hPrev) => {
                if (hPrev[0]?.url === url) return hPrev;
                return [
                  {
                    id: crypto.randomUUID(),
                    title: tab.title || url,
                    url,
                    visitedAt: Date.now()
                  },
                  ...hPrev
                ].slice(0, 300);
              });
            }
            return prev;
          });
        }
      }
    );

    const unlistenTitle = listen<{ tabId: string; title: string }>(
      "ofog://title-changed",
      (ev) => {
        const { tabId, title } = ev.payload;
        if (!title) return;
        setTabs((prev) =>
          prev.map((t) => (t.id === tabId ? { ...t, title } : t))
        );
      }
    );

    const unlistenNewTab = listen<{ url: string; openerTabId: string }>(
      "ofog://open-new-tab",
      (ev) => {
        const opener = tabs.find((t) => t.id === ev.payload.openerTabId);
        openNewTab(ev.payload.url, opener?.isIncognito ?? false, opener?.groupId ?? null);
      }
    );

    const unlistenStatus = listen<string>("ofog://status", (ev) => {
      showToast(ev.payload);
    });

    return () => {
      unlistenLoad.then((f) => f());
      unlistenTitle.then((f) => f());
      unlistenNewTab.then((f) => f());
      unlistenStatus.then((f) => f());
    };
  }, [tabs, openNewTab, showToast]);

  // Desktop Keyboard Shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        openNewTab("", false);
      } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "n") {
        e.preventDefault();
        openNewTab("", true);
      } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        reopenClosedTab();
      } else if (e.ctrlKey && e.key.toLowerCase() === "w") {
        e.preventDefault();
        if (effectiveActiveTab) closeTab(effectiveActiveTab.id);
      } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        addressRef.current?.focus();
        addressRef.current?.select();
      } else if (e.ctrlKey && e.key.toLowerCase() === "d") {
        e.preventDefault();
        toggleBookmark();
      } else if (e.ctrlKey && e.key.toLowerCase() === "h") {
        e.preventDefault();
        setSidePanel((p) => (p === "history" ? null : "history"));
      } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidePanel((p) => (p === "bookmarks" ? null : "bookmarks"));
      } else if (e.key === "F5" || (e.ctrlKey && e.key.toLowerCase() === "r")) {
        e.preventDefault();
        if (effectiveActiveTab?.url) {
          invoke("tab_reload", { tabId: effectiveActiveTab.id }).catch(() => {});
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openNewTab, reopenClosedTab, effectiveActiveTab, closeTab, toggleBookmark]);

  const isBookmarked = Boolean(
    effectiveActiveTab?.url && bookmarks.some((b) => b.url === effectiveActiveTab.url)
  );

  const cycleTheme = () => {
    const order: ThemePreference[] = ["dark-horizon", "light-elegance", "modern-midnight"];
    const idx = order.indexOf(settings.theme === "system" ? "dark-horizon" : settings.theme);
    const next = order[(idx + 1) % order.length];
    setSettings((s) => ({ ...s, theme: next }));
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "var(--bg-base)",
        color: "var(--text-primary)"
      }}
    >
      {/* ROW 1: Tab Strip + Tab Groups (38px) */}
      <div
        style={{
          height: "38px",
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          paddingInline: "8px",
          gap: "6px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            flex: 1,
            overflowX: "auto",
            height: "100%",
            paddingTop: "4px"
          }}
        >
          {tabs.map((tab) => {
            const active = tab.id === effectiveActiveTab?.id;
            const grp = tabGroups.find((g) => g.id === tab.groupId);
            return (
              <div
                key={tab.id}
                onClick={() => selectTab(tab.id)}
                style={{
                  height: "30px",
                  minWidth: tab.isPinned ? "40px" : "130px",
                  maxWidth: tab.isPinned ? "44px" : "210px",
                  paddingInline: "10px",
                  borderRadius: "10px 10px 0 0",
                  background: active ? "var(--bg-card)" : "transparent",
                  borderTop: grp
                    ? `2px solid ${grp.color}`
                    : active
                    ? "2px solid var(--accent-primary)"
                    : "2px solid transparent",
                  borderInline: active ? "1px solid var(--border-subtle)" : "1px solid transparent",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                  flexShrink: 0
                }}
              >
                {tab.isIncognito ? (
                  <VenetianMask size={13} color="var(--accent-purple)" />
                ) : (
                  <OfogLogo size={14} />
                )}
                {!tab.isPinned && (
                  <span
                    style={{
                      flex: 1,
                      fontSize: "0.78rem",
                      fontWeight: active ? 700 : 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {tab.isLoading ? "..." : tab.title}
                  </span>
                )}
                <button
                  type="button"
                  title={tab.isPinned ? strings.unpinTab : strings.pinTab}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTabs((prev) =>
                      prev.map((t) => (t.id === tab.id ? { ...t, isPinned: !t.isPinned } : t))
                    );
                  }}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: tab.isPinned ? "var(--accent-gold)" : "var(--text-secondary)",
                    padding: "1px",
                    cursor: "pointer",
                    display: active || tab.isPinned ? "grid" : "none",
                    placeItems: "center"
                  }}
                >
                  <Pin size={11} />
                </button>
                {!tab.isPinned && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(tab.id);
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "var(--text-secondary)",
                      padding: "1px",
                      cursor: "pointer",
                      display: "grid",
                      placeItems: "center"
                    }}
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            );
          })}
          <button
            type="button"
            title={strings.newTab}
            onClick={() => openNewTab("", false)}
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              border: "none",
              background: "var(--bg-card)",
              color: "var(--text-primary)",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              flexShrink: 0
            }}
          >
            <Plus size={15} />
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <button
            type="button"
            title={strings.newGroup}
            onClick={() => setShowGroupDialog(true)}
            style={{
              height: "26px",
              paddingInline: "8px",
              borderRadius: "7px",
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-card)",
              color: "var(--accent-gold)",
              fontSize: "0.73rem",
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer"
            }}
          >
            <FolderPlus size={13} />
            <span>{strings.groups}</span>
          </button>
          <button
            type="button"
            title={strings.newIncognito}
            onClick={() => openNewTab("", true)}
            style={{
              height: "26px",
              paddingInline: "8px",
              borderRadius: "7px",
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-card)",
              color: "var(--accent-purple)",
              fontSize: "0.73rem",
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer"
            }}
          >
            <VenetianMask size={13} />
            <span>{strings.incognitoBadge}</span>
          </button>
          {closedTabs.length > 0 && (
            <button
              type="button"
              title={strings.restoreTab}
              onClick={reopenClosedTab}
              style={{
                height: "26px",
                paddingInline: "8px",
                borderRadius: "7px",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-card)",
                color: "var(--accent-secondary)",
                fontSize: "0.73rem",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px"
              }}
            >
              <RotateCcw size={12} />
            </button>
          )}
        </div>
      </div>

      {/* ROW 2: Address & Action Toolbar (44px) */}
      <div
        style={{
          height: "44px",
          background: "var(--bg-card)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          paddingInline: "10px",
          gap: "6px"
        }}
      >
        <button
          type="button"
          onClick={() => effectiveActiveTab?.url && invoke("tab_go_back", { tabId: effectiveActiveTab.id })}
          style={navBtnStyle}
        >
          {langMeta.dir === "rtl" ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
        </button>
        <button
          type="button"
          onClick={() => effectiveActiveTab?.url && invoke("tab_go_forward", { tabId: effectiveActiveTab.id })}
          style={navBtnStyle}
        >
          {langMeta.dir === "rtl" ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
        </button>
        <button
          type="button"
          onClick={() => effectiveActiveTab?.url && invoke("tab_reload", { tabId: effectiveActiveTab.id })}
          style={navBtnStyle}
        >
          <RotateCw size={15} />
        </button>
        <button
          type="button"
          onClick={() => {
            if (!effectiveActiveTab) return;
            setTabs((prev) =>
              prev.map((t) =>
                t.id === effectiveActiveTab.id
                  ? { ...t, url: "", title: t.isIncognito ? strings.incognitoTitle : strings.homeTitle }
                  : t
              )
            );
            invoke("tab_activate", { tabId: effectiveActiveTab.id, isHome: true }).catch(() => {});
          }}
          style={navBtnStyle}
        >
          <Home size={15} color="var(--accent-secondary)" />
        </button>

        {/* Address Bar */}
        <div
          style={{
            flex: 1,
            height: "32px",
            background: "var(--bg-input)",
            border: "1px solid var(--border-accent)",
            borderRadius: "999px",
            display: "flex",
            alignItems: "center",
            paddingInline: "12px",
            gap: "8px"
          }}
        >
          <Lock size={13} color={addressInput.startsWith("https") ? "var(--accent-success)" : "var(--text-secondary)"} />
          <input
            ref={addressRef}
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") navigateTab(addressInput);
            }}
            placeholder={strings.searchPlaceholder}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "0.84rem",
              direction: "ltr",
              textAlign: "left"
            }}
          />
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.72rem",
              color: "var(--accent-gold)",
              paddingInline: "6px"
            }}
          >
            <Shield size={13} />
          </span>
          <button
            type="button"
            onClick={toggleBookmark}
            style={{
              background: "transparent",
              border: "none",
              color: isBookmarked ? "var(--accent-gold)" : "var(--text-secondary)",
              cursor: "pointer",
              padding: "2px",
              display: "grid",
              placeItems: "center"
            }}
          >
            <Star size={14} fill={isBookmarked ? "currentColor" : "none"} />
          </button>
        </div>

        {/* Open External Browser (Safe OAuth / Compatibility Fallback) */}
        {effectiveActiveTab?.url && (
          <button
            type="button"
            title={strings.openExternal}
            onClick={() => invoke("open_in_system_browser", { url: effectiveActiveTab.url })}
            style={navBtnStyle}
          >
            <ExternalLink size={15} color="var(--accent-secondary)" />
          </button>
        )}

        {/* Profile Selector */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            background: "var(--bg-surface)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "999px",
            paddingInline: "8px",
            height: "30px"
          }}
        >
          <UserCheck size={13} color="var(--accent-success)" />
          <select
            value={settings.activeProfile}
            onChange={(e) => {
              const prof = e.target.value as ProfileId;
              setSettings((s) => ({ ...s, activeProfile: prof }));
              openNewTab("", false);
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-primary)",
              fontSize: "0.76rem",
              outline: "none",
              cursor: "pointer"
            }}
          >
            <option value="default" style={{ background: "var(--bg-card)" }}>{strings.profile1}</option>
            <option value="profile2" style={{ background: "var(--bg-card)" }}>{strings.profile2}</option>
          </select>
        </div>

        <button type="button" onClick={cycleTheme} title={strings.themeLabel} style={navBtnStyle}>
          <Palette size={15} color="var(--accent-gold)" />
        </button>

        <button
          type="button"
          title={strings.servicesTitle}
          onClick={() => setSidePanel((p) => (p === "services" ? null : "services"))}
          style={{
            ...navBtnStyle,
            background: sidePanel ? "var(--accent-primary)" : "var(--bg-surface)",
            color: sidePanel ? "#fff" : "var(--accent-secondary)"
          }}
        >
          <LayoutGrid size={15} />
        </button>

        <button type="button" title={strings.settings} onClick={() => setShowSettings(true)} style={navBtnStyle}>
          <Settings size={15} />
        </button>
      </div>

      {/* OPTIONAL ROW 3: Active Tab Group Strip (32px) */}
      {hasGroupStrip && activeGroup && (
        <div
          style={{
            height: "32px",
            background: "var(--bg-surface)",
            borderBottom: `1px solid ${activeGroup.color}`,
            display: "flex",
            alignItems: "center",
            paddingInline: "10px",
            gap: "6px"
          }}
        >
          <span
            style={{
              padding: "2px 10px",
              borderRadius: "999px",
              background: activeGroup.color,
              color: "#041016",
              fontSize: "0.73rem",
              fontWeight: 800
            }}
          >
            {activeGroup.title}
          </span>
          <div style={{ display: "flex", gap: "5px", flex: 1, overflowX: "auto" }}>
            {tabs
              .filter((t) => t.groupId === activeGroup.id)
              .map((gt) => (
                <button
                  key={gt.id}
                  type="button"
                  onClick={() => selectTab(gt.id)}
                  style={{
                    padding: "3px 10px",
                    borderRadius: "8px",
                    border: gt.id === effectiveActiveTab?.id ? `1px solid ${activeGroup.color}` : "1px solid var(--border-subtle)",
                    background: gt.id === effectiveActiveTab?.id ? "var(--bg-elevated)" : "var(--bg-card)",
                    color: "var(--text-primary)",
                    fontSize: "0.74rem",
                    cursor: "pointer",
                    maxWidth: "160px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}
                >
                  {gt.title}
                </button>
              ))}
          </div>
          <button
            type="button"
            onClick={() => openNewTab("", false, activeGroup.id)}
            style={{
              background: "var(--bg-card)",
              border: `1px solid ${activeGroup.color}`,
              color: activeGroup.color,
              borderRadius: "7px",
              padding: "2px 8px",
              fontSize: "0.74rem",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            +
          </button>
        </div>
      )}

      {/* MAIN BODY: Side Panel + Home / WebView2 Viewport */}
      <div style={{ flex: 1, display: "flex", minHeight: 0, position: "relative" }}>
        <div style={{ flex: 1, minWidth: 0, height: "100%" }}>
          {!effectiveActiveTab?.url ? (
            <HomeScreen
              strings={strings}
              isIncognito={effectiveActiveTab?.isIncognito ?? false}
              searchEngine={settings.searchEngine}
              quickDials={quickDials}
              history={history}
              bookmarks={bookmarks}
              onNavigate={(input) => navigateTab(input)}
              onSearchEngineChange={(eng) => setSettings((s) => ({ ...s, searchEngine: eng }))}
              onAddQuickDial={(title, url) => {
                const normalized = url.startsWith("http") ? url : `https://${url}`;
                setQuickDials((prev) => [
                  ...prev,
                  { id: crypto.randomUUID(), title, url: normalized, badge: title.slice(0, 2) }
                ]);
              }}
              onDeleteQuickDial={(id) => setQuickDials((prev) => prev.filter((q) => q.id !== id))}
              onResetQuickDials={() => setQuickDials(DEFAULT_QUICK_DIALS)}
              onOpenSidePanel={(panel) => setSidePanel(panel)}
              onOpenSettings={() => setShowSettings(true)}
              onNotifySoon={(label) => showToast(`${label}: ${strings.comingInNextPhase}`)}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "grid",
                placeItems: "center",
                color: "var(--text-secondary)",
                fontSize: "0.85rem"
              }}
            >
              WebView2 ({effectiveActiveTab.url})
            </div>
          )}
        </div>

        {sidePanel && (
          <SidePanel
            activePanel={sidePanel}
            strings={strings}
            bookmarks={bookmarks}
            history={history}
            groups={tabGroups}
            tabs={tabs}
            onClose={() => setSidePanel(null)}
            onSwitchPanel={(panel) => setSidePanel(panel)}
            onNavigate={(url) => navigateTab(url)}
            onDeleteBookmark={(id) => setBookmarks((prev) => prev.filter((b) => b.id !== id))}
            onClearHistory={() => setHistory([])}
            onSelectTab={selectTab}
            onCreateGroup={() => setShowGroupDialog(true)}
            onUngroup={(gid) => {
              setTabs((prev) => prev.map((t) => (t.groupId === gid ? { ...t, groupId: null } : t)));
              setTabGroups((prev) => prev.filter((g) => g.id !== gid));
            }}
            onCloseGroup={(gid) => {
              tabs.filter((t) => t.groupId === gid).forEach((t) => closeTab(t.id));
              setTabGroups((prev) => prev.filter((g) => g.id !== gid));
            }}
            onOpenSettings={() => setShowSettings(true)}
            onNotifySoon={(label) => showToast(`${label}: ${strings.comingInNextPhase}`)}
          />
        )}
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          strings={strings}
          settings={settings}
          onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* Create Tab Group Modal */}
      {showGroupDialog && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 85,
            background: "rgba(2,6,20,0.72)",
            display: "grid",
            placeItems: "center"
          }}
          onClick={() => setShowGroupDialog(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(380px, 92%)",
              background: "var(--bg-card)",
              border: "1px solid var(--border-accent)",
              borderRadius: "18px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <h3 style={{ margin: 0 }}>{strings.newGroup}</h3>
            <input
              type="text"
              placeholder={strings.groupNamePrompt}
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              style={{
                padding: "9px 12px",
                borderRadius: "10px",
                background: "var(--bg-input)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-subtle)"
              }}
            />
            <div style={{ display: "flex", gap: "8px" }}>
              {TAB_GROUP_COLORS.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => setNewGroupColor(col)}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: col,
                    border: newGroupColor === col ? "2px solid #fff" : "2px solid transparent",
                    cursor: "pointer"
                  }}
                />
              ))}
            </div>
            <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={() => setShowGroupDialog(false)}
                style={{
                  background: "transparent",
                  color: "var(--text-secondary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "10px",
                  padding: "7px 14px",
                  cursor: "pointer"
                }}
              >
                {strings.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = newGroupName.trim() || `${strings.groups} ${tabGroups.length + 1}`;
                  const grp: TabGroup = {
                    id: crypto.randomUUID(),
                    title,
                    color: newGroupColor,
                    isCollapsed: false
                  };
                  setTabGroups((prev) => [...prev, grp]);
                  if (effectiveActiveTab && !effectiveActiveTab.isIncognito) {
                    setTabs((prev) =>
                      prev.map((t) =>
                        t.id === effectiveActiveTab.id ? { ...t, groupId: grp.id } : t
                      )
                    );
                  }
                  setNewGroupName("");
                  setShowGroupDialog(false);
                }}
                style={{
                  background: newGroupColor,
                  color: "#041016",
                  border: "none",
                  borderRadius: "10px",
                  padding: "7px 14px",
                  fontWeight: 800,
                  cursor: "pointer"
                }}
              >
                {strings.createGroup}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: "18px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 100,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-accent)",
            color: "var(--text-primary)",
            padding: "9px 18px",
            borderRadius: "999px",
            fontSize: "0.84rem",
            fontWeight: 600,
            boxShadow: "var(--shadow-soft)"
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

const navBtnStyle: React.CSSProperties = {
  width: "30px",
  height: "30px",
  borderRadius: "8px",
  border: "1px solid var(--border-subtle)",
  background: "var(--bg-surface)",
  color: "var(--text-primary)",
  display: "grid",
  placeItems: "center",
  cursor: "pointer",
  flexShrink: 0
};

export default App;