import { LangCode } from "../types/browser";

export interface LanguageOption {
  code: LangCode;
  nativeName: string;
  dir: "rtl" | "ltr";
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "ar", nativeName: "العربية", dir: "rtl" },
  { code: "en", nativeName: "English", dir: "ltr" },
  { code: "es", nativeName: "Español", dir: "ltr" },
  { code: "fr", nativeName: "Français", dir: "ltr" },
  { code: "de", nativeName: "Deutsch", dir: "ltr" },
  { code: "tr", nativeName: "Türkçe", dir: "ltr" },
  { code: "ru", nativeName: "Русский", dir: "ltr" },
  { code: "zh", nativeName: "中文", dir: "ltr" },
  { code: "ja", nativeName: "日本語", dir: "ltr" },
  { code: "ko", nativeName: "한국어", dir: "ltr" },
  { code: "pt", nativeName: "Português", dir: "ltr" },
  { code: "it", nativeName: "Italiano", dir: "ltr" },
  { code: "hi", nativeName: "हिन्दी", dir: "ltr" },
  { code: "id", nativeName: "Bahasa Indonesia", dir: "ltr" },
  { code: "nl", nativeName: "Nederlands", dir: "ltr" },
  { code: "pl", nativeName: "Polski", dir: "ltr" }
];

export interface Phase1Strings {
  title: string;
  subtitle: string;
  phaseBadge: string;
  themeLabel: string;
  themeSystem: string;
  themeDarkHorizon: string;
  themeLightElegance: string;
  themeModernMidnight: string;
  languageLabel: string;
  directionLabel: string;
  coreStatusReady: string;
  pathsHeader: string;
  nextPhaseHint: string;
}

const DICT: Record<LangCode, Phase1Strings> = {
  ar: {
    title: "متصفح أُفق للكمبيوتر — OFOG Browser",
    subtitle: "الهندسة الأساسية جاهزة (Tauri v2 + Rust + WebView2)",
    phaseBadge: "المرحلة 1: البنية الأساسية",
    themeLabel: "المظهر (Theme)",
    themeSystem: "تلقائي (نظام Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "اللغة (16 لغة)",
    directionLabel: "اتجاه الواجهة",
    coreStatusReady: "النواة المحلية والملفات جاهزة ✓",
    pathsHeader: "مسارات البيئة المحلية",
    nextPhaseHint: "بعد التأكد من الثيمات واللغات والبناء، ننتقل للمرحلة 2 (التبويبات والمجموعات ومحرك WebView2)."
  },
  en: {
    title: "OFOG Browser for Windows",
    subtitle: "Core architecture ready (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Phase 1: Foundation",
    themeLabel: "Theme",
    themeSystem: "System (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Language (16 Languages)",
    directionLabel: "Layout Direction",
    coreStatusReady: "Rust core & storage paths ready ✓",
    pathsHeader: "Local Environment Paths",
    nextPhaseHint: "Once verified, we proceed to Phase 2 (Tabs, Tab Groups & WebView2 integration)."
  },
  es: {
    title: "OFOG Browser para Windows",
    subtitle: "Arquitectura base lista (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Fase 1: Arquitectura Base",
    themeLabel: "Tema",
    themeSystem: "Sistema (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Idioma (16 Idiomas)",
    directionLabel: "Dirección",
    coreStatusReady: "Núcleo Rust y rutas listos ✓",
    pathsHeader: "Rutas locales",
    nextPhaseHint: "Listo para avanzar a la Fase 2 (Pestañas y motor WebView2)."
  },
  fr: {
    title: "OFOG Browser pour Windows",
    subtitle: "Architecture de base prête (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Phase 1 : Fondation",
    themeLabel: "Thème",
    themeSystem: "Système (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Langue (16 langues)",
    directionLabel: "Direction",
    coreStatusReady: "Noyau Rust et chemins prêts ✓",
    pathsHeader: "Chemins locaux",
    nextPhaseHint: "Prêt pour la Phase 2 (Onglets, groupes et WebView2)."
  },
  de: {
    title: "OFOG Browser für Windows",
    subtitle: "Basisarchitektur bereit (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Phase 1: Fundament",
    themeLabel: "Design",
    themeSystem: "System (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Sprache (16 Sprachen)",
    directionLabel: "Ausrichtung",
    coreStatusReady: "Rust-Kern & Pfade bereit ✓",
    pathsHeader: "Lokale Pfade",
    nextPhaseHint: "Bereit für Phase 2 (Tabs, Gruppen & WebView2)."
  },
  tr: {
    title: "Windows için OFOG Browser",
    subtitle: "Temel mimari hazır (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Aşama 1: Temel Yapı",
    themeLabel: "Tema",
    themeSystem: "Sistem (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Dil (16 Dil)",
    directionLabel: "Yön",
    coreStatusReady: "Rust çekirdeği ve yollar hazır ✓",
    pathsHeader: "Yerel Dizinler",
    nextPhaseHint: "Aşama 2'ye (Sekmeler ve WebView2) geçmeye hazır."
  },
  ru: {
    title: "OFOG Browser для Windows",
    subtitle: "Базовая архитектура готова (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Этап 1: Основа",
    themeLabel: "Тема",
    themeSystem: "Система (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Язык (16 языков)",
    directionLabel: "Направление",
    coreStatusReady: "Ядро Rust и пути готовы ✓",
    pathsHeader: "Локальные пути",
    nextPhaseHint: "Готово к Этапу 2 (Вкладки, группы и WebView2)."
  },
  zh: {
    title: "OFOG Browser Windows 版",
    subtitle: "核心架构已就绪 (Tauri v2 + Rust + WebView2)",
    phaseBadge: "第 1 阶段：基础架构",
    themeLabel: "主题",
    themeSystem: "跟随 Windows 系统",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "语言（16 种语言）",
    directionLabel: "布局方向",
    coreStatusReady: "Rust 内核与本地目录已就绪 ✓",
    pathsHeader: "本地环境路径",
    nextPhaseHint: "验证完成后进入第 2 阶段（标签页、分组与 WebView2 集成）。"
  },
  ja: {
    title: "OFOG Browser Windows版",
    subtitle: "基本アーキテクチャ準備完了 (Tauri v2 + Rust + WebView2)",
    phaseBadge: "フェーズ 1: 基盤構築",
    themeLabel: "テーマ",
    themeSystem: "システム (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "言語 (16言語)",
    directionLabel: "表示方向",
    coreStatusReady: "Rust コア＆パス準備完了 ✓",
    pathsHeader: "ローカルパス",
    nextPhaseHint: "確認後、フェーズ 2（タブ管理・WebView2統合）へ進みます。"
  },
  ko: {
    title: "OFOG Browser Windows",
    subtitle: "핵심 아키텍처 준비 완료 (Tauri v2 + Rust + WebView2)",
    phaseBadge: "1단계: 기본 구조",
    themeLabel: "테마",
    themeSystem: "시스템 (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "언어 (16개 언어)",
    directionLabel: "레이아웃 방향",
    coreStatusReady: "Rust 코어 및 경로 준비 완료 ✓",
    pathsHeader: "로컬 경로",
    nextPhaseHint: "확인 후 2단계(탭, 그룹 및 WebView2 통합)로 진행합니다."
  },
  pt: {
    title: "OFOG Browser para Windows",
    subtitle: "Arquitetura base pronta (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Fase 1: Fundação",
    themeLabel: "Tema",
    themeSystem: "Sistema (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Idioma (16 idiomas)",
    directionLabel: "Direção",
    coreStatusReady: "Núcleo Rust e caminhos prontos ✓",
    pathsHeader: "Caminhos locais",
    nextPhaseHint: "Pronto para a Fase 2 (Abas, grupos e WebView2)."
  },
  it: {
    title: "OFOG Browser per Windows",
    subtitle: "Architettura di base pronta (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Fase 1: Fondamenta",
    themeLabel: "Tema",
    themeSystem: "Sistema (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Lingua (16 lingue)",
    directionLabel: "Direzione",
    coreStatusReady: "Core Rust e percorsi pronti ✓",
    pathsHeader: "Percorsi locali",
    nextPhaseHint: "Pronto per la Fase 2 (Schede, gruppi e WebView2)."
  },
  hi: {
    title: "OFOG Browser Windows",
    subtitle: "मुख्य आर्किटेक्चर तैयार (Tauri v2 + Rust + WebView2)",
    phaseBadge: "चरण 1: आधारभूत संरचना",
    themeLabel: "थीम",
    themeSystem: "सिस्टम (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "भाषा (16 भाषाएँ)",
    directionLabel: "दिशा",
    coreStatusReady: "Rust कोर और पथ तैयार ✓",
    pathsHeader: "स्थानीय पथ",
    nextPhaseHint: "सत्यापन के बाद चरण 2 (टैब और WebView2) शुरू होगा।"
  },
  id: {
    title: "OFOG Browser untuk Windows",
    subtitle: "Arsitektur inti siap (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Tahap 1: Fondasi",
    themeLabel: "Tema",
    themeSystem: "Sistem (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Bahasa (16 Bahasa)",
    directionLabel: "Arah Tata Letak",
    coreStatusReady: "Inti Rust & folder siap ✓",
    pathsHeader: "Lokasi Lokal",
    nextPhaseHint: "Siap lanjut ke Tahap 2 (Tab, Grup & WebView2)."
  },
  nl: {
    title: "OFOG Browser voor Windows",
    subtitle: "Basisarchitectuur gereed (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Fase 1: Basis",
    themeLabel: "Thema",
    themeSystem: "Systeem (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Taal (16 talen)",
    directionLabel: "Richting",
    coreStatusReady: "Rust-kern en mappen gereed ✓",
    pathsHeader: "Lokale paden",
    nextPhaseHint: "Klaar voor Fase 2 (Tabbladen, groepen en WebView2)."
  },
  pl: {
    title: "OFOG Browser dla Windows",
    subtitle: "Architektura bazowa gotowa (Tauri v2 + Rust + WebView2)",
    phaseBadge: "Etap 1: Fundament",
    themeLabel: "Motyw",
    themeSystem: "System (Windows)",
    themeDarkHorizon: "Dark Horizon",
    themeLightElegance: "Light Elegance",
    themeModernMidnight: "Modern Midnight",
    languageLabel: "Język (16 języków)",
    directionLabel: "Kierunek",
    coreStatusReady: "Rdzeń Rust i ścieżki gotowe ✓",
    pathsHeader: "Ścieżki lokalne",
    nextPhaseHint: "Gotowe do Etapu 2 (Karty, grupy i WebView2)."
  }
};

export function getLangMeta(code: LangCode): LanguageOption {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0];
}

export function getPhase1Strings(code: LangCode): Phase1Strings {
  return DICT[code] ?? DICT.en;
}