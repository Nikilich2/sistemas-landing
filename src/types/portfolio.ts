export type Locale = "es" | "en";

export type Theme = "light" | "dark";

export type SystemCategory =
  | "erp"
  | "stock"
  | "crm"
  | "billing"
  | "custom";

export interface ProfileConfig {
  /** Reemplazá por tu nombre completo o nombre de estudio */
  name: string;
  /** Iniciales para el monograma del header */
  monogram: string;
  /** Rol principal visible en subtítulos y metadatos */
  role: Record<Locale, string>;
  /** Ubicación / zona horaria */
  location: Record<Locale, string>;
  /** Disponibilidad actual */
  availability: Record<Locale, string>;
  /** Links reales de tu perfil */
  links: {
    linkedin: string;
    github: string;
    email: string;
    cvUrl: string;
  };
  /** URL base en producción (usada para OpenGraph/LinkedIn) */
  siteUrl: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  code: string;
  sector: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: {
    metric: string;
    label: string;
  }[];
  modules: string[];
  stack: string[];
  architectureNotes: string[];
  year: string;
  deliveryTime: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface StockDemoItem {
  sku: string;
  name: string;
  warehouse: string;
  quantity: number;
  minStock: number;
  unitCost: number;
  unit: string;
}

export interface BillingDemoLine {
  id: string;
  code: string;
  description: string;
  quantity: number;
  unitPrice: number;
  selected: boolean;
}

export interface BillingDemoClient {
  id: string;
  name: string;
  taxId: string;
  taxCondition: string;
  defaultInvoiceType: "A" | "B";
}

export type CrmStage = "discovery" | "proposal" | "negotiation" | "closed";

export interface CrmDemoDeal {
  id: string;
  company: string;
  systemScope: string;
  amount: number;
  stage: CrmStage;
  owner: string;
  updatedAgo: string;
}

export interface PortfolioDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    demo: string;
    cases: string;
    capabilities: string;
    process: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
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
    linkedinLabel: string;
    metrics: HeroMetric[];
  };
  demo: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    tabs: {
      stock: { label: string; short: string };
      billing: { label: string; short: string };
      crm: { label: string; short: string };
    };
    stock: {
      searchPlaceholder: string;
      filterAll: string;
      filterCritical: string;
      filterOptimal: string;
      skuCol: string;
      itemCol: string;
      warehouseCol: string;
      levelCol: string;
      statusCol: string;
      actionsCol: string;
      statusCritical: string;
      statusOptimal: string;
      valuationLabel: string;
      criticalCountLabel: string;
      totalUnitsLabel: string;
      resetLabel: string;
      emptyState: string;
      reorderBanner: string;
      items: StockDemoItem[];
    };
    billing: {
      clientLabel: string;
      invoiceTypeLabel: string;
      itemsTitle: string;
      previewTitle: string;
      receiptNumberLabel: string;
      dateLabel: string;
      subtotalLabel: string;
      taxLabel: string;
      totalLabel: string;
      issueButton: string;
      issuedStatus: string;
      draftStatus: string;
      resetButton: string;
      emptyState: string;
      clients: BillingDemoClient[];
      lines: BillingDemoLine[];
    };
    crm: {
      totalPipelineLabel: string;
      weightedForecastLabel: string;
      wonRevenueLabel: string;
      advanceAction: string;
      completedLabel: string;
      resetLabel: string;
      stages: Record<CrmStage, { label: string; probability: number }>;
      deals: CrmDemoDeal[];
    };
  };
  cases: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    inspectButton: string;
    challengeLabel: string;
    solutionLabel: string;
    impactLabel: string;
    modulesLabel: string;
    architectureLabel: string;
    stackLabel: string;
    deliveryLabel: string;
    closeModalLabel: string;
    items: CaseStudy[];
  };
  capabilities: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    items: CapabilityItem[];
  };
  process: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    deliverablePrefix: string;
    steps: ProcessStep[];
  };
  contact: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    directChannelsTitle: string;
    responseTimeLabel: string;
    responseTimeValue: string;
    linkedinCta: string;
    githubCta: string;
    emailCta: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      systemTypeLabel: string;
      systemTypes: Record<SystemCategory, string>;
      budgetLabel: string;
      budgetOptions: { value: string; label: string }[];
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
        companyMax: string;
        systemTypeInvalid: string;
        messageMin: string;
      };
    };
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    connectTitle: string;
    builtWith: string;
    rights: string;
  };
}

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  company?: string;
  systemType: SystemCategory;
  budget?: string;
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
