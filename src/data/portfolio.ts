import type { Locale, PortfolioDictionary, ProfileConfig } from "@/types/portfolio";

/**
 * ============================================================================
 * CONFIGURACIÓN PERSONAL — NICOLÁS VINCENZETTI
 * ============================================================================
 */
export const PROFILE_CONFIG: ProfileConfig = {
  name: "Nicolás Vincenzetti",
  monogram: "NV",
  role: {
    es: "Sistemas simples a medida para negocios",
    en: "Simple custom systems for growing businesses",
  },
  location: {
    es: "Argentina · Atención remota",
    en: "Argentina · Remote friendly",
  },
  availability: {
    es: "Disponible para nuevos proyectos",
    en: "Available for new projects",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/nicolas-vincenzetti-05760a220",
    github: "https://github.com/Nikilich2",
    // EDITAR: Cuando tengas un correo específico para este proyecto, agregalo acá
    email: "",
    whatsapp: {
      es: "https://wa.me/5493834939140?text=Hola%20Nicol%C3%A1s%2C%20vi%20tu%20p%C3%A1gina%20y%20me%20gustar%C3%ADa%20consultarte%20por%20un%20sistema%20a%20medida.",
      en: "https://wa.me/5493834939140?text=Hi%20Nicol%C3%A1s%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20ask%20about%20a%20custom%20system.",
    },
    whatsappDisplay: "+54 9 3834 93-9140",
  },
  siteUrl: "https://sistemas-landing-mocha.vercel.app",
};

/**
 * ============================================================================
 * CONTENIDO BILINGÜE (ESPAÑOL / INGLÉS) — 4 SECCIONES CLARAS
 * ============================================================================
 */
export const PORTFOLIO_CONTENT: Record<Locale, PortfolioDictionary> = {
  es: {
    meta: {
      title: "Nicolás Vincenzetti — Sistemas a medida simples y claros para tu negocio",
      description:
        "Creo sistemas web fáciles de usar para ordenar ventas, turnos, stock y finanzas. Casos reales en cafeterías, centros de belleza e inversiones.",
    },
    nav: {
      home: "Inicio",
      cases: "Casos de éxito",
      stack: "Tecnología",
      contact: "Contacto",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      themeLabel: "Apariencia",
      lightMode: "Claro",
      darkMode: "Oscuro",
      languageLabel: "Idioma",
      switchThemeToLight: "Cambiar a modo claro",
      switchThemeToDark: "Cambiar a modo oscuro",
      switchLanguage: "Cambiar idioma a inglés",
      primaryNavLabel: "Navegación principal",
      mobileNavLabel: "Menú de navegación",
      skipToContent: "Saltar al contenido principal",
    },
    hero: {
      eyebrow: "Sistemas a medida",
      headline: "Tu negocio ordenado, con un sistema a medida.",
      subheadline: "Ventas, turnos, stock y finanzas en un solo lugar.",
      primaryCta: "Escribirme por WhatsApp",
      secondaryCta: "Ver casos",
      contactNote: "",
      highlights: [
        {
          title: "Simple desde el día 1",
          description: "Fácil de usar para todo tu equipo.",
        },
        {
          title: "En tiempo real",
          description: "Tus números desde celular o PC.",
        },
        {
          title: "Hecho a tu medida",
          description: "Solo lo que tu negocio necesita.",
        },
      ],
    },
    cases: {
      sectionLabel: "Casos de éxito",
      title: "Tres sistemas reales, resultados concretos.",
      subtitle: "Del trabajo manual al control diario en un solo lugar.",
      mobileModeLabel: "Móvil",
      desktopModeLabel: "PC",
      viewToggleAria: "Cambiar vista entre móvil y PC",
      appSelectorAria: "Elegir sistema",
      items: [
        {
          id: "cafe",
          category: "Calu · Cafetería",
          domainLabel: "calu.app",
          title: "Calu — Mesas, pedidos, carta y caja",
          summary:
            "Plano interactivo de salón, comandas por mesa, carta del día con stock y arqueo de caja.",
          hasNativeMobileNav: true,
          nativeStatusBarBg: "#FDFFFC",
          nativeStatusBarInk: "#2A1F18",
          nativeSurfaceTone: "light",
          metrics: [
            { value: "-60%", label: "Cierre de caja" },
            { value: "2×", label: "Hora pico" },
            { value: "0", label: "Faltantes" },
          ],
          tabs: [
            {
              id: "orders",
              label: "Pedidos",
              icon: "orders",
              mobileImage: "/cases/calu/mobile-pedidos.webp",
              // EDITAR: podés poner "/cases/calu/desktop-pedidos.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "tables",
              label: "Mesas",
              icon: "tables",
              mobileImage: "/cases/calu/mobile-mesas.webp",
              // EDITAR: podés poner "/cases/calu/desktop-mesas.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "menu",
              label: "Carta",
              icon: "menu",
              mobileImage: "/cases/calu/mobile-carta.webp",
              // EDITAR: podés poner "/cases/calu/desktop-carta.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "cash",
              label: "Caja",
              icon: "cash",
              mobileImage: "/cases/calu/mobile-caja.webp",
              // EDITAR: podés poner "/cases/calu/desktop-caja.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
          ],
        },
        {
          id: "beauty",
          category: "Aurora · Estética",
          domainLabel: "aurora.app",
          title: "Aurora — Agenda, tratamientos e insumos",
          summary:
            "Turnos diarios, ficha de clientes, margen por tratamiento y control de insumos en tiempo real.",
          hasNativeMobileNav: true,
          nativeStatusBarBg: "#FFFFFF",
          nativeStatusBarInk: "#1D1D1F",
          nativeSurfaceTone: "light",
          metrics: [
            { value: "-45%", label: "Ausencias" },
            { value: "5 hs/sem", label: "Ahorradas" },
            { value: "+28%", label: "Ocupación" },
          ],
          tabs: [
            {
              id: "calendar",
              label: "Agenda",
              icon: "calendar",
              mobileImage: "/cases/aurora/mobile-agenda.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-agenda.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "clients",
              label: "Clientes",
              icon: "clients",
              mobileImage: "/cases/aurora/mobile-clientes.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-clientes.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "treatments",
              label: "Tratamientos",
              icon: "treatments",
              mobileImage: "/cases/aurora/mobile-tratamientos.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-tratamientos.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "supplies",
              label: "Insumos",
              icon: "stock",
              mobileImage: "/cases/aurora/mobile-insumos.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-insumos.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
          ],
        },
        {
          id: "investments",
          category: "Valora · Inversiones",
          domainLabel: "valora.app",
          title: "Valora — Cartera, IPC y patrimonio",
          summary:
            "Seguimiento de inversiones en ARS/USD, rendimiento vs. inflación y patrimonio neto.",
          hasNativeMobileNav: true,
          nativeStatusBarBg: "#0D1929",
          hasNativeDesktopNav: true,
          nativeDesktopBg: "#0B121F",
          metrics: [
            { value: "100%", label: "En un lugar" },
            { value: "1 clic", label: "Rendimiento" },
            { value: "-80%", label: "Planillas" },
          ],
          tabs: [
            {
              id: "dashboard",
              label: "Dashboard",
              icon: "dashboard",
              mobileImage: "/cases/valora/mobile-dashboard.webp",
              desktopImage: "/cases/valora/desktop-dashboard.webp",
              desktopHotspot: { left: 33.1, top: 0.4, width: 6.2, height: 6.6 },
            },
            {
              id: "portfolio",
              label: "Cartera",
              icon: "portfolio",
              mobileImage: "/cases/valora/mobile-cartera.webp",
              desktopImage: "/cases/valora/desktop-cartera.webp",
              desktopHotspot: { left: 39.6, top: 0.4, width: 5.4, height: 6.6 },
            },
            {
              id: "activity",
              label: "Movimientos",
              icon: "activity",
              mobileImage: "/cases/valora/mobile-movimientos.webp",
              desktopImage: "/cases/valora/desktop-movimientos.webp",
              desktopHotspot: { left: 45.2, top: 0.4, width: 7.1, height: 6.6 },
            },
            {
              id: "history",
              label: "Historial",
              icon: "history",
              mobileImage: "/cases/valora/mobile-historial.webp",
              desktopImage: "/cases/valora/desktop-historial.webp",
              desktopHotspot: { left: 52.5, top: 0.4, width: 5.5, height: 6.6 },
            },
            {
              id: "wealth",
              label: "Patrimonio",
              icon: "wealth",
              mobileImage: "/cases/valora/mobile-patrimonio.webp",
              desktopImage: "/cases/valora/desktop-patrimonio.webp",
              desktopHotspot: { left: 58.2, top: 0.4, width: 6.3, height: 6.6 },
            },
          ],
        },
      ],
    },
    stack: {
      sectionLabel: "Stack tecnológico",
      title: "Tecnología probada, explicada en simple",
      subtitle:
        "No necesitás saber programar para entender por qué elijo estas tres herramientas: garantizan velocidad, seguridad y cero dolores de cabeza.",
      items: [
        {
          id: "react",
          name: "React",
          role: "Lo que ves y usás todos los días",
          plainBenefit:
            "Permite crear pantallas muy rápidas, ordenadas y cómodas tanto en computadora como en celular o tablet.",
          details: [
            "Respuestas instantáneas sin recargar la página",
            "Diseño limpio pensado para trabajar rápido",
            "Fácil de ampliar cuando sumás nuevas áreas",
          ],
        },
        {
          id: "firebase",
          name: "Firebase",
          role: "Donde se guardan tus datos de forma segura",
          plainBenefit:
            "Tu información queda respaldada en la nube de Google y se actualiza al instante en todos los dispositivos.",
          details: [
            "Cambios visibles en tiempo real para tu equipo",
            "Accesos seguros con usuarios y permisos",
            "Respaldo en la nube sin mantener servidores",
          ],
        },
        {
          id: "vercel",
          name: "Vercel",
          role: "Donde vive publicado el sistema",
          plainBenefit:
            "Hace que la página y el sistema carguen rápido desde cualquier lugar y estén siempre disponibles.",
          details: [
            "Alta velocidad y estabilidad las 24 horas",
            "Actualizaciones seguras sin cortar el servicio",
            "Preparado para crecer cuando aumenta el uso",
          ],
        },
      ],
    },
    contact: {
      sectionLabel: "Acción y contacto",
      title: "Contame qué te gustaría ordenar en tu negocio",
      subtitle:
        "Escribime directo por WhatsApp para charlar rápido o dejame tu consulta en el formulario y te respondo a la brevedad.",
      whatsappCard: {
        eyebrow: "Opción rápida",
        title: "Mandame un mensaje directo por WhatsApp",
        description:
          "Contame de qué trata tu negocio en un audio o mensaje corto. Lo charlamos en simple y te digo cómo lo podemos resolver.",
        button: "Escribir por WhatsApp",
        trackedHint: "Abre WhatsApp directo con un mensaje inicial listo para enviar.",
        availabilityLine: "Respuesta rápida · Atención remota",
      },
      directLinksTitle: "También podés encontrarme en",
      linkedinCta: "Ver perfil en LinkedIn",
      githubCta: "Ver proyectos en GitHub",
      form: {
        title: "O dejame un mensaje simple",
        nameLabel: "Tu nombre",
        namePlaceholder: "Ej. Sofía Gómez",
        emailLabel: "Tu correo electrónico",
        emailPlaceholder: "sofia@tunegocio.com",
        topicLabel: "¿Qué tipo de sistema te interesa?",
        topics: {
          cafe: "Cafetería / Gastronomía",
          beauty: "Belleza / Turnos",
          investments: "Inversiones / Finanzas",
          custom: "Otro sistema a medida",
        },
        messageLabel: "Contame brevemente qué necesitás",
        messagePlaceholder:
          "Ej. Tengo una cafetería y quiero ordenar los pedidos, la caja diaria y el stock de insumos...",
        submitButton: "Enviar mensaje",
        submittingButton: "Enviando...",
        privacyNote: "Respondo normalmente en menos de 24 horas hábiles.",
        successTitle: "¡Mensaje recibido!",
        successBodyFirestore:
          "Tu consulta quedó guardada correctamente. Te voy a responder muy pronto.",
        successBodyPreview:
          "Consulta validada en modo demostración. Al conectar Firebase en Vercel se guarda automáticamente en tu base de datos.",
        newMessageButton: "Enviar otro mensaje",
        genericError:
          "No pudimos enviar el mensaje en este momento. Probá de nuevo o escribime directo por WhatsApp.",
        rateLimitError:
          "Recibimos varios envíos seguidos. Esperá unos minutos antes de volver a intentar.",
        storageFirestoreBadge: "GUARDADO EN FIREBASE",
        storagePreviewBadge: "MODO PREVIEW",
        referencePrefix: "REF",
        validation: {
          nameMin: "Ingresá tu nombre (al menos 2 letras).",
          emailInvalid: "Ingresá un correo electrónico válido.",
          messageMin: "Contame un poco más (al menos 15 caracteres).",
        },
      },
    },
    footer: {
      tagline: "Sistemas web simples y a medida con React, Firebase y Vercel.",
      rights: "Todos los derechos reservados.",
    },
  },

  en: {
    meta: {
      title: "Nicolás Vincenzetti — Simple Custom Business Systems",
      description:
        "I build clear, easy-to-use web systems to organize sales, bookings, stock, and finances. Real cases across coffee shops, beauty studios, and investments.",
    },
    nav: {
      home: "Home",
      cases: "Case Studies",
      stack: "Tech Stack",
      contact: "Contact",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      themeLabel: "Appearance",
      lightMode: "Light",
      darkMode: "Dark",
      languageLabel: "Language",
      switchThemeToLight: "Switch to light mode",
      switchThemeToDark: "Switch to dark mode",
      switchLanguage: "Switch language to Spanish",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Navigation menu",
      skipToContent: "Skip to main content",
    },
    hero: {
      eyebrow: "Custom systems",
      headline: "Your business organized, with a custom system.",
      subheadline: "Sales, bookings, stock, and finances in one place.",
      primaryCta: "Message on WhatsApp",
      secondaryCta: "See cases",
      contactNote: "",
      highlights: [
        {
          title: "Simple from day one",
          description: "Easy for your whole team.",
        },
        {
          title: "Live in real time",
          description: "Your numbers on phone or desktop.",
        },
        {
          title: "Built around you",
          description: "Only what your business needs.",
        },
      ],
    },
    cases: {
      sectionLabel: "Success cases",
      title: "Three real systems, concrete results.",
      subtitle: "From manual spreadsheets to daily clarity in one place.",
      mobileModeLabel: "Mobile",
      desktopModeLabel: "Desktop",
      viewToggleAria: "Switch between mobile and desktop view",
      appSelectorAria: "Select system",
      items: [
        {
          id: "cafe",
          category: "Calu · Coffee Shop",
          domainLabel: "calu.app",
          title: "Calu — Tables, orders, menu & cash",
          summary:
            "Interactive floor plan, table orders, live daily menu stock, and cash register closing.",
          hasNativeMobileNav: true,
          nativeStatusBarBg: "#FDFFFC",
          nativeStatusBarInk: "#2A1F18",
          nativeSurfaceTone: "light",
          metrics: [
            { value: "-60%", label: "Cash closing" },
            { value: "2×", label: "Rush hour" },
            { value: "0", label: "Stockouts" },
          ],
          tabs: [
            {
              id: "orders",
              label: "Orders",
              icon: "orders",
              mobileImage: "/cases/calu/mobile-pedidos.webp",
              // EDITAR: podés poner "/cases/calu/desktop-pedidos.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "tables",
              label: "Tables",
              icon: "tables",
              mobileImage: "/cases/calu/mobile-mesas.webp",
              // EDITAR: podés poner "/cases/calu/desktop-mesas.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "menu",
              label: "Menu",
              icon: "menu",
              mobileImage: "/cases/calu/mobile-carta.webp",
              // EDITAR: podés poner "/cases/calu/desktop-carta.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "cash",
              label: "Cash",
              icon: "cash",
              mobileImage: "/cases/calu/mobile-caja.webp",
              // EDITAR: podés poner "/cases/calu/desktop-caja.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
          ],
        },
        {
          id: "beauty",
          category: "Aurora · Aesthetics",
          domainLabel: "aurora.app",
          title: "Aurora — Schedule, treatments & supplies",
          summary:
            "Daily bookings, client cards, treatment margins, and real-time supply tracking.",
          hasNativeMobileNav: true,
          nativeStatusBarBg: "#FFFFFF",
          nativeStatusBarInk: "#1D1D1F",
          nativeSurfaceTone: "light",
          metrics: [
            { value: "-45%", label: "No-shows" },
            { value: "5 hrs/wk", label: "Saved" },
            { value: "+28%", label: "Schedule fill" },
          ],
          tabs: [
            {
              id: "calendar",
              label: "Schedule",
              icon: "calendar",
              mobileImage: "/cases/aurora/mobile-agenda.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-agenda.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "clients",
              label: "Clients",
              icon: "clients",
              mobileImage: "/cases/aurora/mobile-clientes.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-clientes.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "treatments",
              label: "Treatments",
              icon: "treatments",
              mobileImage: "/cases/aurora/mobile-tratamientos.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-tratamientos.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
            {
              id: "supplies",
              label: "Supplies",
              icon: "stock",
              mobileImage: "/cases/aurora/mobile-insumos.webp",
              // EDITAR: podés poner "/cases/aurora/desktop-insumos.webp" cuando tengas tus capturas de PC
              desktopImage: "",
            },
          ],
        },
        {
          id: "investments",
          category: "Valora · Investments",
          domainLabel: "valora.app",
          title: "Valora — Portfolio, CPI & net worth",
          summary:
            "ARS/USD portfolio tracking, returns vs. inflation, and net worth in one place.",
          hasNativeMobileNav: true,
          nativeStatusBarBg: "#0D1929",
          hasNativeDesktopNav: true,
          nativeDesktopBg: "#0B121F",
          metrics: [
            { value: "100%", label: "In one view" },
            { value: "1 click", label: "Real returns" },
            { value: "-80%", label: "Spreadsheets" },
          ],
          tabs: [
            {
              id: "dashboard",
              label: "Dashboard",
              icon: "dashboard",
              mobileImage: "/cases/valora/mobile-dashboard.webp",
              desktopImage: "/cases/valora/desktop-dashboard.webp",
              desktopHotspot: { left: 33.1, top: 0.4, width: 6.2, height: 6.6 },
            },
            {
              id: "portfolio",
              label: "Portfolio",
              icon: "portfolio",
              mobileImage: "/cases/valora/mobile-cartera.webp",
              desktopImage: "/cases/valora/desktop-cartera.webp",
              desktopHotspot: { left: 39.6, top: 0.4, width: 5.4, height: 6.6 },
            },
            {
              id: "activity",
              label: "Activity",
              icon: "activity",
              mobileImage: "/cases/valora/mobile-movimientos.webp",
              desktopImage: "/cases/valora/desktop-movimientos.webp",
              desktopHotspot: { left: 45.2, top: 0.4, width: 7.1, height: 6.6 },
            },
            {
              id: "history",
              label: "History",
              icon: "history",
              mobileImage: "/cases/valora/mobile-historial.webp",
              desktopImage: "/cases/valora/desktop-historial.webp",
              desktopHotspot: { left: 52.5, top: 0.4, width: 5.5, height: 6.6 },
            },
            {
              id: "wealth",
              label: "Net Worth",
              icon: "wealth",
              mobileImage: "/cases/valora/mobile-patrimonio.webp",
              desktopImage: "/cases/valora/desktop-patrimonio.webp",
              desktopHotspot: { left: 58.2, top: 0.4, width: 6.3, height: 6.6 },
            },
          ],
        },
      ],
    },
    stack: {
      sectionLabel: "Tech stack",
      title: "Proven technology, explained in plain language",
      subtitle:
        "You don't need a technical background to see why I use these three tools: speed, reliability, and peace of mind.",
      items: [
        {
          id: "react",
          name: "React",
          role: "What you see and click every day",
          plainBenefit:
            "Powers fast, responsive, clutter-free screens that feel smooth on laptops, tablets, and phones.",
          details: [
            "Instant interactions without page reloads",
            "Clean layouts designed for daily speed",
            "Easy to expand as your business grows",
          ],
        },
        {
          id: "firebase",
          name: "Firebase",
          role: "Where your data lives safely",
          plainBenefit:
            "Keeps your information backed up on Google's cloud and synced live across every device.",
          details: [
            "Real-time updates for your whole team",
            "Secure user logins and role permissions",
            "Managed cloud backups with zero maintenance",
          ],
        },
        {
          id: "vercel",
          name: "Vercel",
          role: "Where the system stays online",
          plainBenefit:
            "Delivers fast load times worldwide with rock-solid uptime so your business never stops.",
          details: [
            "Fast, reliable hosting 24/7",
            "Zero-downtime updates and improvements",
            "Scales effortlessly as usage grows",
          ],
        },
      ],
    },
    contact: {
      sectionLabel: "Take action",
      title: "Tell me what you'd like to simplify in your business",
      subtitle:
        "Send me a direct WhatsApp message for a quick chat, or leave your note in the form and I'll reply shortly.",
      whatsappCard: {
        eyebrow: "Fastest option",
        title: "Send me a direct WhatsApp message",
        description:
          "Tell me briefly about your business in a short message. We talk in plain language and outline the cleanest way to solve it.",
        button: "Message on WhatsApp",
        trackedHint: "Opens WhatsApp with a pre-filled starter message.",
        availabilityLine: "Fast reply · Remote friendly",
      },
      directLinksTitle: "You can also reach me on",
      linkedinCta: "View LinkedIn profile",
      githubCta: "View GitHub projects",
      form: {
        title: "Or leave a quick message",
        nameLabel: "Your name",
        namePlaceholder: "e.g. Sophia Miller",
        emailLabel: "Your email",
        emailPlaceholder: "sophia@yourbusiness.com",
        topicLabel: "Which kind of system are you looking for?",
        topics: {
          cafe: "Coffee shop / Hospitality",
          beauty: "Beauty / Appointments",
          investments: "Investments / Finance",
          custom: "Another custom system",
        },
        messageLabel: "Briefly tell me what you need",
        messagePlaceholder:
          "e.g. I run a coffee shop and want an easier way to track orders, daily cash, and ingredients...",
        submitButton: "Send message",
        submittingButton: "Sending...",
        privacyNote: "I typically reply within 24 business hours.",
        successTitle: "Message received!",
        successBodyFirestore:
          "Your inquiry has been saved safely. I'll get back to you very soon.",
        successBodyPreview:
          "Inquiry validated in preview mode. Once Firebase env vars are set in Vercel, it saves straight to Firestore.",
        newMessageButton: "Send another message",
        genericError:
          "We couldn't send your message right now. Please try again or reach out directly on WhatsApp.",
        rateLimitError:
          "Too many recent requests. Please wait a few minutes before trying again.",
        storageFirestoreBadge: "SAVED IN FIREBASE",
        storagePreviewBadge: "PREVIEW MODE",
        referencePrefix: "REF",
        validation: {
          nameMin: "Please enter your name (at least 2 letters).",
          emailInvalid: "Please enter a valid email address.",
          messageMin: "Please tell me a bit more (at least 15 characters).",
        },
      },
    },
    footer: {
      tagline: "Simple custom web systems built with React, Firebase & Vercel.",
      rights: "All rights reserved.",
    },
  },
};
