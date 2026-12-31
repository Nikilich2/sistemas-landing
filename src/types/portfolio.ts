export type Locale = "es" | "en";

export type Theme = "light" | "dark";

export type SystemCategory = "cafe" | "beauty" | "investments" | "custom";

export interface ProfileConfig {
  /** Nombre completo o nombre de marca */
  name: string;
  /** Iniciales (2 letras) para el monograma y el favicon */
  monogram: string;
  /** Rol principal corto y claro */
  role: Record<Locale, string>;
  /** Ubicación y modalidad */
  location: Record<Locale, string>;
  /** Disponibilidad actual */
  availability: Record<Locale, string>;
  /** Links reales de contacto y perfiles */
  links: {
    linkedin: string;
    github: string;
    /** Opcional: dejalo vacío mientras no tengas un correo específico del proyecto */
    email?: string;
    /** Enlaces directos a WhatsApp con mensaje prearmado por idioma */
    whatsapp: Record<Locale, string>;
    /** Número legible para mostrar como referencia */
    whatsappDisplay: string;
  };
  /** URL final en producción en Vercel (para preview de LinkedIn) */
  siteUrl: string;
}

export interface HeroHighlight {
  title: string;
  description: string;
}

export type CaseTabIcon =
  | "orders"
  | "tables"
  | "menu"
  | "cash"
  | "stock"
  | "calendar"
  | "clients"
  | "treatments"
  | "payouts"
  | "dashboard"
  | "portfolio"
  | "assets"
  | "activity"
  | "history"
  | "wealth";

export interface DesktopHotspot {
  /** Posición y tamaño en porcentaje (%) respecto a la captura de PC */
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface CaseAppTab {
  id: string;
  label: string;
  icon: CaseTabIcon;
  /** Opcional: ruta en public/cases/... para mostrar captura real en modo Móvil */
  mobileImage?: string;
  /** Opcional: ruta en public/cases/... para mostrar captura real en modo PC */
  desktopImage?: string;
  /** Opcional: rectángulo interactivo en % sobre la barra de navegación real en modo PC */
  desktopHotspot?: DesktopHotspot;
}

export interface CaseStudy {
  id: string;
  category: string;
  domainLabel: string;
  title: string;
  summary: string;
  metrics: {
    value: string;
    label: string;
  }[];
  tabs: CaseAppTab[];
  /** Si es true, oculta la tab bar sintética en móvil y superpone hotspots interactivos sobre la barra nativa de la captura */
  hasNativeMobileNav?: boolean;
  /** Color de fondo del status bar superior del teléfono para fundirse con el header real de la app */
  nativeStatusBarBg?: string;
  /** Color de texto del status bar superior del teléfono (oscuro para apps claras, claro para apps oscuras) */
  nativeStatusBarInk?: string;
  /** Tono predominante de la app nativa para adaptar hover sutil de hotspots */
  nativeSurfaceTone?: "light" | "dark";
  /** Si es true, oculta la sidebar sintética en PC y superpone hotspots interactivos sobre la navegación real de la captura */
  hasNativeDesktopNav?: boolean;
  /** Color de fondo del contenedor nativo en modo PC */
  nativeDesktopBg?: string;
}

export interface StackItem {
  id: "react" | "firebase" | "vercel";
  name: string;
  role: string;
  plainBenefit: string;
  details: string[];
}

export interface PortfolioDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    cases: string;
    stack: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    themeLabel: string;
    lightMode: string;
    darkMode: string;
    languageLabel: string;
    switchThemeToLight: string;
    switchThemeToDark: string;
    switchLanguage: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    contactNote: string;
    highlights: HeroHighlight[];
  };
  cases: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    mobileModeLabel: string;
    desktopModeLabel: string;
    viewToggleAria: string;
    appSelectorAria: string;
    items: CaseStudy[];
  };
  stack: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    items: StackItem[];
  };
  contact: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    whatsappCard: {
      eyebrow: string;
      title: string;
      description: string;
      button: string;
      trackedHint: string;
      availabilityLine: string;
    };
    directLinksTitle: string;
    linkedinCta: string;
    githubCta: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: Record<SystemCategory, string>;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      submittingButton: string;
      privacyNote: string;
      successTitle: string;
      successBodyFirestore: string;
      successBodyPreview: string;
      newMessageButton: string;
      genericError: string;
      rateLimitError: string;
      storageFirestoreBadge: string;
      storagePreviewBadge: string;
      referencePrefix: string;
      validation: {
        nameMin: string;
        emailInvalid: string;
        messageMin: string;
      };
    };
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  systemType: SystemCategory;
  message: string;
  locale: Locale;
  website?: string; // Honeypot field
}

export interface ContactApiResponse {
  ok: boolean;
  id?: string;
  storage?: "firestore" | "preview";
  notified?: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof LeadSubmissionPayload, string>>;
}
