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

export interface BrowserStrings {
  homeTitle: string;
  incognitoTitle: string;
  newTab: string;
  newIncognito: string;
  newGroup: string;
  restoreTab: string;
  searchPlaceholder: string;
  quickAccess: string;
  addQuickDial: string;
  resetDefaults: string;
  servicesTitle: string;
  servicesSubtitle: string;
  bookmarks: string;
  history: string;
  groups: string;
  settings: string;
  openExternal: string;
  profile1: string;
  profile2: string;
  incognitoBadge: string;
  clearHistory: string;
  emptyBookmarks: string;
  emptyHistory: string;
  emptyGroups: string;
  groupNamePrompt: string;
  createGroup: string;
  ungroup: string;
  closeGroup: string;
  pinTab: string;
  unpinTab: string;
  addToGroup: string;
  removeFromGroup: string;
  themeLabel: string;
  languageLabel: string;
  searchEngineLabel: string;
  comingInNextPhase: string;
  save: string;
  cancel: string;
  titleLabel: string;
  urlLabel: string;
  ofogOfficialSite: string;
  quranMadinah: string;
  svcAi: string;
  svcVideoSub: string;
  svcModels: string;
  svcNews: string;
  svcSports: string;
  svcMovies: string;
  svcGames: string;
  svcShopping: string;
  svcDownloads: string;
  svcVpn: string;
  svcRate: string;
  svcAbout: string;
}

const AR: BrowserStrings = {
  homeTitle: "الصفحة الرئيسية",
  incognitoTitle: "تصفح خفي",
  newTab: "تبويب جديد",
  newIncognito: "تصفح خفي",
  newGroup: "مجموعة جديدة",
  restoreTab: "استعادة المغلق",
  searchPlaceholder: "ابحث أو أدخل عنوان موقع... (Ctrl+L)",
  quickAccess: "الوصول السريع",
  addQuickDial: "إضافة اختصار",
  resetDefaults: "استعادة الافتراضي",
  servicesTitle: "خدمات أُفق",
  servicesSubtitle: "كل الأدوات والمحتوى في مكان واحد",
  bookmarks: "المفضلة",
  history: "السجل",
  groups: "المجموعات",
  settings: "الإعدادات",
  openExternal: "فتح في متصفح النظام",
  profile1: "الحساب 1",
  profile2: "الحساب 2",
  incognitoBadge: "خفي",
  clearHistory: "مسح السجل",
  emptyBookmarks: "لا توجد صفحات محفوظة في المفضلة بعد.",
  emptyHistory: "سجل التصفح فارغ حالياً.",
  emptyGroups: "لا توجد مجموعات تبويبات بعد. أنشئ مجموعة أو أضف تبويباً إليها.",
  groupNamePrompt: "اسم المجموعة",
  createGroup: "إنشاء المجموعة",
  ungroup: "فك المجموعة",
  closeGroup: "إغلاق المجموعة",
  pinTab: "تثبيت التبويب",
  unpinTab: "إلغاء التثبيت",
  addToGroup: "إضافة إلى مجموعة",
  removeFromGroup: "إخراج من المجموعة",
  themeLabel: "المظهر (Theme)",
  languageLabel: "لغة الواجهة (16 لغة)",
  searchEngineLabel: "محرك البحث الافتراضي",
  comingInNextPhase: "سيتم تفعيل هذه الخدمة بالكامل في المراحل القادمة (3–7).",
  save: "حفظ",
  cancel: "إلغاء",
  titleLabel: "الاسم",
  urlLabel: "الرابط",
  ofogOfficialSite: "موقع أُفق الرسمي",
  quranMadinah: "مصحف المدينة",
  svcAi: "مساعد AI",
  svcVideoSub: "ترجمة فيديو",
  svcModels: "نماذج الترجمة",
  svcNews: "الأخبار",
  svcSports: "الرياضة",
  svcMovies: "أفلام وأنمي",
  svcGames: "الألعاب",
  svcShopping: "التسوق",
  svcDownloads: "التنزيلات",
  svcVpn: "أُفق VPN",
  svcRate: "قيّم أُفق",
  svcAbout: "عن المطور"
};

const EN: BrowserStrings = {
  homeTitle: "Home",
  incognitoTitle: "Incognito",
  newTab: "New Tab",
  newIncognito: "Incognito Tab",
  newGroup: "New Group",
  restoreTab: "Reopen Closed",
  searchPlaceholder: "Search or enter URL... (Ctrl+L)",
  quickAccess: "Quick Access",
  addQuickDial: "Add Shortcut",
  resetDefaults: "Reset Defaults",
  servicesTitle: "OFOG Services",
  servicesSubtitle: "All tools & hubs in one place",
  bookmarks: "Bookmarks",
  history: "History",
  groups: "Tab Groups",
  settings: "Settings",
  openExternal: "Open in System Browser",
  profile1: "Profile 1",
  profile2: "Profile 2",
  incognitoBadge: "Private",
  clearHistory: "Clear History",
  emptyBookmarks: "No bookmarks saved yet.",
  emptyHistory: "Browsing history is empty.",
  emptyGroups: "No tab groups yet. Create one to organize tabs.",
  groupNamePrompt: "Group Name",
  createGroup: "Create Group",
  ungroup: "Ungroup",
  closeGroup: "Close Group",
  pinTab: "Pin Tab",
  unpinTab: "Unpin Tab",
  addToGroup: "Add to Group",
  removeFromGroup: "Remove from Group",
  themeLabel: "Appearance Theme",
  languageLabel: "Interface Language (16)",
  searchEngineLabel: "Default Search Engine",
  comingInNextPhase: "This module will be activated in Phases 3–7.",
  save: "Save",
  cancel: "Cancel",
  titleLabel: "Title",
  urlLabel: "URL",
  ofogOfficialSite: "OFOG Official",
  quranMadinah: "Quran Madinah",
  svcAi: "AI Assistant",
  svcVideoSub: "Video Translate",
  svcModels: "Local Models",
  svcNews: "News",
  svcSports: "Sports",
  svcMovies: "Movies & Anime",
  svcGames: "Games",
  svcShopping: "Shopping",
  svcDownloads: "Downloads",
  svcVpn: "OFOG VPN",
  svcRate: "Rate OFOG",
  svcAbout: "About"
};

const OVERRIDES: Partial<Record<LangCode, Partial<BrowserStrings>>> = {
  es: {
    homeTitle: "Inicio", newTab: "Nueva pestaña", newIncognito: "Incógnito", newGroup: "Nuevo grupo",
    searchPlaceholder: "Buscar o escribir URL... (Ctrl+L)", quickAccess: "Acceso rápido",
    servicesTitle: "Servicios OFOG", bookmarks: "Marcadores", history: "Historial",
    groups: "Grupos", settings: "Ajustes", openExternal: "Abrir en navegador del sistema",
    themeLabel: "Tema", languageLabel: "Idioma", searchEngineLabel: "Buscador"
  },
  fr: {
    homeTitle: "Accueil", newTab: "Nouvel onglet", newIncognito: "Privé", newGroup: "Nouveau groupe",
    searchPlaceholder: "Rechercher ou saisir une URL... (Ctrl+L)", quickAccess: "Accès rapide",
    servicesTitle: "Services OFOG", bookmarks: "Favoris", history: "Historique",
    groups: "Groupes", settings: "Paramètres", openExternal: "Ouvrir dans le navigateur système",
    themeLabel: "Thème", languageLabel: "Langue", searchEngineLabel: "Moteur de recherche"
  },
  de: {
    homeTitle: "Start", newTab: "Neuer Tab", newIncognito: "Inkognito", newGroup: "Neue Gruppe",
    searchPlaceholder: "Suchen oder URL eingeben... (Ctrl+L)", quickAccess: "Schnellzugriff",
    servicesTitle: "OFOG-Dienste", bookmarks: "Lesezeichen", history: "Verlauf",
    groups: "Gruppen", settings: "Einstellungen", openExternal: "Im Systembrowser öffnen",
    themeLabel: "Design", languageLabel: "Sprache", searchEngineLabel: "Suchmaschine"
  },
  tr: {
    homeTitle: "Ana Sayfa", newTab: "Yeni Sekme", newIncognito: "Gizli", newGroup: "Yeni Grup",
    searchPlaceholder: "Ara veya URL gir... (Ctrl+L)", quickAccess: "Hızlı Erişim",
    servicesTitle: "OFOG Hizmetleri", bookmarks: "Yer İmleri", history: "Geçmiş",
    groups: "Gruplar", settings: "Ayarlar", openExternal: "Sistem Tarayıcısında Aç",
    themeLabel: "Tema", languageLabel: "Dil", searchEngineLabel: "Arama Motoru"
  },
  ru: {
    homeTitle: "Главная", newTab: "Новая вкладка", newIncognito: "Инкогнито", newGroup: "Новая группа",
    searchPlaceholder: "Поиск или адрес сайта... (Ctrl+L)", quickAccess: "Быстрый доступ",
    servicesTitle: "Сервисы OFOG", bookmarks: "Закладки", history: "История",
    groups: "Группы", settings: "Настройки", openExternal: "Открыть в системном браузере",
    themeLabel: "Тема", languageLabel: "Язык", searchEngineLabel: "Поиск"
  },
  zh: {
    homeTitle: "主页", newTab: "新建标签页", newIncognito: "无痕模式", newGroup: "新建分组",
    searchPlaceholder: "搜索或输入网址... (Ctrl+L)", quickAccess: "快速访问",
    servicesTitle: "OFOG 服务中心", bookmarks: "书签", history: "历史记录",
    groups: "标签分组", settings: "设置", openExternal: "在系统浏览器中打开",
    themeLabel: "主题", languageLabel: "语言", searchEngineLabel: "搜索引擎"
  },
  ja: {
    homeTitle: "ホーム", newTab: "新しいタブ", newIncognito: "シークレット", newGroup: "新規グループ",
    searchPlaceholder: "検索またはURLを入力... (Ctrl+L)", quickAccess: "クイックアクセス",
    servicesTitle: "OFOG サービス", bookmarks: "ブックマーク", history: "履歴",
    groups: "グループ", settings: "設定", openExternal: "既定のブラウザで開く",
    themeLabel: "テーマ", languageLabel: "言語", searchEngineLabel: "検索エンジン"
  },
  ko: {
    homeTitle: "홈", newTab: "새 탭", newIncognito: "시크릿", newGroup: "새 그룹",
    searchPlaceholder: "검색 또는 URL 입력... (Ctrl+L)", quickAccess: "빠른 실행",
    servicesTitle: "OFOG 서비스", bookmarks: "북마크", history: "방문 기록",
    groups: "탭 그룹", settings: "설정", openExternal: "시스템 브라우저에서 열기",
    themeLabel: "테마", languageLabel: "언어", searchEngineLabel: "검색 엔진"
  },
  pt: {
    homeTitle: "Início", newTab: "Nova aba", newIncognito: "Anônima", newGroup: "Novo grupo",
    searchPlaceholder: "Pesquisar ou digitar URL... (Ctrl+L)", quickAccess: "Acesso rápido",
    servicesTitle: "Serviços OFOG", bookmarks: "Favoritos", history: "Histórico",
    groups: "Grupos", settings: "Configurações", openExternal: "Abrir no navegador do sistema",
    themeLabel: "Tema", languageLabel: "Idioma", searchEngineLabel: "Buscador"
  },
  it: {
    homeTitle: "Home", newTab: "Nuova scheda", newIncognito: "Incognito", newGroup: "Nuovo gruppo",
    searchPlaceholder: "Cerca o inserisci URL... (Ctrl+L)", quickAccess: "Accesso rapido",
    servicesTitle: "Servizi OFOG", bookmarks: "Segnalibri", history: "Cronologia",
    groups: "Gruppi", settings: "Impostazioni", openExternal: "Apri nel browser di sistema"
  },
  hi: {
    homeTitle: "होम", newTab: "नया टैब", newIncognito: "गुप्त टैब", newGroup: "नया समूह",
    searchPlaceholder: "खोजें या URL दर्ज करें... (Ctrl+L)", quickAccess: "त्वरित पहुँच",
    servicesTitle: "OFOG सेवाएँ", bookmarks: "बुकमार्क", history: "इतिहास",
    groups: "टैब समूह", settings: "सेटिंग्स", openExternal: "सिस्टम ब्राउज़र में खोलें"
  },
  id: {
    homeTitle: "Beranda", newTab: "Tab Baru", newIncognito: "Penyamaran", newGroup: "Grup Baru",
    searchPlaceholder: "Cari atau masukkan URL... (Ctrl+L)", quickAccess: "Akses Cepat",
    servicesTitle: "Layanan OFOG", bookmarks: "Bookmark", history: "Riwayat",
    groups: "Grup Tab", settings: "Pengaturan", openExternal: "Buka di Browser Sistem"
  },
  nl: {
    homeTitle: "Start", newTab: "Nieuw tabblad", newIncognito: "Incognito", newGroup: "Nieuwe groep",
    searchPlaceholder: "Zoeken of URL invoeren... (Ctrl+L)", quickAccess: "Snelle toegang",
    servicesTitle: "OFOG-diensten", bookmarks: "Bladwijzers", history: "Geschiedenis",
    groups: "Groepen", settings: "Instellingen", openExternal: "Openen in systeembrowser"
  },
  pl: {
    homeTitle: "Start", newTab: "Nowa karta", newIncognito: "Incognito", newGroup: "Nowa grupa",
    searchPlaceholder: "Szukaj lub wpisz adres... (Ctrl+L)", quickAccess: "Szybki dostęp",
    servicesTitle: "Usługi OFOG", bookmarks: "Zakładki", history: "Historia",
    groups: "Grupy", settings: "Ustawienia", openExternal: "Otwórz w przeglądarce systemu"
  }
};

export function getLangMeta(code: LangCode): LanguageOption {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0];
}

export function getStrings(code: LangCode): BrowserStrings {
  if (code === "ar") return AR;
  return { ...EN, ...(OVERRIDES[code] ?? {}) };
}