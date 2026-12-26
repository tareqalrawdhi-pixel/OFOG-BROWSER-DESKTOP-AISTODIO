import { useEffect, useMemo, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { CheckCircle2, FolderOpen, Globe, Layers, Palette } from "lucide-react";
import {
  getLangMeta,
  getPhase1Strings,
  SUPPORTED_LANGUAGES
} from "./i18n/languages";
import {
  LangCode,
  ResolvedTheme,
  RuntimeInfo,
  ThemePreference
} from "./types/browser";

function resolveTheme(pref: ThemePreference, systemDark: boolean): ResolvedTheme {
  if (pref === "system") {
    return systemDark ? "dark-horizon" : "light-elegance";
  }
  return pref;
}

export function App() {
  const [lang, setLang] = useState<LangCode>("ar");
  const [themePref, setThemePref] = useState<ThemePreference>("dark-horizon");
  const [systemDark, setSystemDark] = useState<boolean>(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  const [runtime, setRuntime] = useState<RuntimeInfo | null>(null);
  const [coreError, setCoreError] = useState<string | null>(null);

  const langMeta = useMemo(() => getLangMeta(lang), [lang]);
  const strings = useMemo(() => getPhase1Strings(lang), [lang]);
  const resolvedTheme = useMemo(
    () => resolveTheme(themePref, systemDark),
    [themePref, systemDark]
  );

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
    invoke<RuntimeInfo>("get_runtime_info")
      .then(setRuntime)
      .catch((err) => setCoreError(String(err)));
  }, []);

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "var(--bg-base)",
        color: "var(--text-primary)",
        padding: "28px",
        gap: "20px",
        overflowY: "auto"
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          padding: "18px 22px",
          borderRadius: "18px",
          background: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          boxShadow: "var(--shadow-soft)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "14px",
              display: "grid",
              placeItems: "center",
              background: "var(--accent-primary)",
              color: "#fff",
              fontWeight: 800,
              fontSize: "18px"
            }}
          >
            O
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>{strings.title}</h1>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--text-secondary)" }}>
              {strings.subtitle}
            </p>
          </div>
        </div>

        <span
          style={{
            padding: "6px 14px",
            borderRadius: "999px",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border-accent)",
            color: "var(--accent-secondary)",
            fontSize: "0.82rem",
            fontWeight: 700
          }}
        >
          {strings.phaseBadge}
        </span>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "16px"
        }}
      >
        <section
          style={{
            padding: "20px",
            borderRadius: "18px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
            <Palette size={18} color="var(--accent-gold)" />
            <span>{strings.themeLabel}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {(
              [
                ["dark-horizon", strings.themeDarkHorizon],
                ["light-elegance", strings.themeLightElegance],
                ["modern-midnight", strings.themeModernMidnight],
                ["system", strings.themeSystem]
              ] as [ThemePreference, string][]
            ).map(([id, label]) => {
              const active = themePref === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThemePref(id)}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.85rem",
                    background: active ? "var(--accent-primary)" : "var(--bg-surface)",
                    color: active ? "#ffffff" : "var(--text-primary)",
                    border: active
                      ? "1px solid var(--accent-primary)"
                      : "1px solid var(--border-subtle)"
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        <section
          style={{
            padding: "20px",
            borderRadius: "18px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
            <Globe size={18} color="var(--accent-secondary)" />
            <span>{strings.languageLabel}</span>
          </div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as LangCode)}
            style={{
              padding: "10px 12px",
              borderRadius: "12px",
              background: "var(--bg-input)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-accent)",
              fontSize: "0.92rem"
            }}
          >
            {SUPPORTED_LANGUAGES.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeName} ({opt.dir.toUpperCase()})
              </option>
            ))}
          </select>
          <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            {strings.directionLabel}:{" "}
            <strong style={{ color: "var(--accent-gold)" }}>
              {langMeta.dir.toUpperCase()}
            </strong>
          </div>
        </section>
      </div>

      <section
        style={{
          padding: "20px",
          borderRadius: "18px",
          background: "var(--bg-card)",
          border: "1px solid var(--border-subtle)",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
          <Layers size={18} color="var(--accent-success)" />
          <span>{strings.pathsHeader}</span>
        </div>

        {runtime ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.86rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--accent-success)", fontWeight: 700 }}>
              <CheckCircle2 size={16} />
              <span>
                {strings.coreStatusReady} — v{runtime.version}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)" }}>
              <FolderOpen size={15} />
              <span>Profiles: {runtime.profileDir}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)" }}>
              <FolderOpen size={15} />
              <span>Downloads: {runtime.downloadsDir}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-secondary)" }}>
              <FolderOpen size={15} />
              <span>Vault: {runtime.vaultDir}</span>
            </div>
          </div>
        ) : coreError ? (
          <div style={{ color: "var(--accent-danger)" }}>{coreError}</div>
        ) : (
          <div style={{ color: "var(--text-secondary)" }}>Loading core...</div>
        )}

        <p style={{ margin: "6px 0 0", fontSize: "0.85rem", color: "var(--accent-secondary)" }}>
          {strings.nextPhaseHint}
        </p>
      </section>
    </div>
  );
}

export default App;