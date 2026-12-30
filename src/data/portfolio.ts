import type { Locale, PortfolioDictionary, ProfileConfig } from "@/types/portfolio";

/**
 * ============================================================================
 * CONFIGURACIÓN PERSONAL EDITABLE
 * ============================================================================
 * Reemplazá estos datos placeholder por tu información real.
 * Todos los textos, enlaces, botones de agenda y la tarjeta de LinkedIn
 * leen automáticamente desde aquí.
 */
export const PROFILE_CONFIG: ProfileConfig = {
  // EDITAR: Tu nombre o marca personal
  name: "Martín Valdés",
  // EDITAR: Iniciales (2 letras) para el logo y el ícono del navegador
  monogram: "MV",
  // EDITAR: Descripción corta y fácil de entender de lo que hacés
  role: {
    es: "Sistemas simples a medida para negocios",
    en: "Simple custom systems for growing businesses",
  },
  // EDITAR: Tu ciudad y disponibilidad
  location: {
    es: "Buenos Aires, Argentina · Atención remota (UTC\u20113)",
    en: "Buenos Aires, Argentina · Remote friendly (UTC\u20113)",
  },
  availability: {
    es: "Disponible para nuevos proyectos",
    en: "Available for new projects",
  },
  links: {
    // EDITAR: URL real de tu perfil de LinkedIn
    linkedin: "https://www.linkedin.com/in/martin-valdes-sistemas",
    // EDITAR: URL real de tu perfil de GitHub
    github: "https://github.com/martin-valdes-dev",
    // EDITAR: Tu correo de contacto
    email: "hola@martinvaldes.dev",
    // EDITAR: Link a tu agenda (Calendly, Cal.com o Google Calendar)
    calendar: "https://cal.com/martin-valdes/charla-inicial",
  },
  // EDITAR: URL pública final en Vercel (usada para compartir en LinkedIn)
  siteUrl: "https://martinvaldes.dev",
};

/**
 * ============================================================================
 * CONTENIDO BILINGÜE (ESPAÑOL / INGLÉS) — 4 SECCIONES CLARAS
 * ============================================================================
 * Redactado en lenguaje simple y directo para que cualquier dueño de negocio
 * o contacto de LinkedIn entienda qué resolvés sin necesidad de conocimientos técnicos.
 */
export const PORTFOLIO_CONTENT: Record<Locale, PortfolioDictionary> = {
  es: {
    meta: {
      title: "Martín Valdés — Sistemas a medida simples y claros para tu negocio",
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
      eyebrow: "Sistemas a medida · Claros, rápidos y sin complicaciones",
      headline:
        "Dejá atrás los cuadernos y planillas sueltas: ordená tu negocio con un sistema hecho a tu medida.",
      subheadline:
        "Diseño y construyo herramientas web fáciles de usar para controlar ventas, turnos, insumos o finanzas desde la computadora o el celular, sin funciones de más que nadie usa.",
      primaryCta: "Agendar una charla gratis",
      secondaryCta: "Ver casos reales",
      calendarNote: "Charla de 15 minutos · Sin compromiso",
      highlights: [
        {
          title: "Simple de usar desde el día 1",
          description:
            "Pantallas claras que tu equipo entiende en minutos, sin capacitaciones eternas.",
        },
        {
          title: "Tus números siempre al día",
          description:
            "Caja, stock, turnos o rendimientos actualizados en el momento desde cualquier lugar.",
        },
        {
          title: "Hecho para tu forma de trabajar",
          description:
            "En vez de adaptarte a un programa rígido, el sistema se adapta a tu negocio.",
        },
      ],
    },
    cases: {
      sectionLabel: "Casos de éxito",
      title: "Tres sistemas reales y el impacto concreto en cada negocio",
      subtitle:
        "Ejemplos claros de cómo pasar del trabajo manual y el desorden a tener todo bajo control.",
      beforeLabel: "El problema",
      afterLabel: "Lo que se logró",
      includesLabel: "Qué incluye",
      items: [
        {
          id: "cafe",
          category: "Cafetería",
          title: "Pedidos rápidos, caja diaria y control de insumos",
          problem:
            "En hora pico se demoraban los pedidos, se perdían anotaciones y cerrar la caja al final del día llevaba más de una hora con diferencias.",
          solution:
            "Sistema ágil de toma de pedidos y caja conectado al descuento automático de café, leche e insumos con alertas cuando falta stock.",
          metrics: [
            { value: "-60%", label: "Tiempo al cerrar caja" },
            { value: "2×", label: "Más rápido en hora pico" },
            { value: "0", label: "Quiebres sorpresa de stock" },
          ],
          includes: [
            "Toma de pedidos y cobro en 3 clics",
            "Aviso automático de insumos bajos",
            "Resumen diario de ventas y ganancia",
          ],
        },
        {
          id: "beauty",
          category: "Belleza y Estética",
          title: "Agenda de turnos, clientes y comisiones del equipo",
          problem:
            "Turnos superpuestos por WhatsApp, clientes que olvidaban su cita y horas perdidas calculando a mano qué cobraba cada profesional.",
          solution:
            "Agenda visual por profesional, recordatorios automáticos antes del turno, ficha de cada cliente y cálculo automático de caja y comisiones.",
          metrics: [
            { value: "-45%", label: "Ausencias de clientes" },
            { value: "5 hs", label: "Ahorradas por semana" },
            { value: "+28%", label: "Turnos mejor aprovechados" },
          ],
          includes: [
            "Agenda clara por día y profesional",
            "Historial de servicios de cada cliente",
            "Liquidación automática de comisiones",
          ],
        },
        {
          id: "investments",
          category: "Inversiones",
          title: "Seguimiento claro de cartera, movimientos y rendimientos",
          problem:
            "Inversiones repartidas en distintas cuentas y planillas que había que actualizar a mano, sin ver rápido cuánto se ganaba o perdía realmente.",
          solution:
            "Panel ordenado que reúne activos, aportes, retiros y evolución mensual en un solo lugar, con reportes listos para revisar en segundos.",
          metrics: [
            { value: "100%", label: "Visibilidad en un solo lugar" },
            { value: "1 clic", label: "Para ver el rendimiento real" },
            { value: "-80%", label: "Tiempo cargando planillas" },
          ],
          includes: [
            "Resumen claro de cartera y evolución",
            "Registro ordenado de aportes y retiros",
            "Reportes simples listos para compartir",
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
        "Podés escribirme en 30 segundos o reservar directamente una charla breve en mi agenda para ver cómo lo resolvemos.",
      calendarCard: {
        eyebrow: "Opción rápida",
        title: "Reservá una charla de 15 minutos",
        description:
          "Elegí el día y horario que te quede cómodo. Conversamos sobre tu negocio, sin términos raros, y te llevás una idea clara de cómo encararlo.",
        button: "Abrir mi agenda",
        trackedHint: "Abre la agenda en una pestaña nueva y registra tu solicitud.",
        duration: "15 min · Videollamada o llamada",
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
          "Tu consulta quedó guardada correctamente. Te voy a responder muy pronto a tu correo.",
        successBodyPreview:
          "Consulta validada en modo demostración. Al conectar Firebase en Vercel se guarda automáticamente en tu base de datos.",
        newMessageButton: "Enviar otro mensaje",
        genericError:
          "No pudimos enviar el mensaje en este momento. Probá de nuevo o escribime directo por correo.",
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
      title: "Martín Valdés — Simple Custom Business Systems",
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
      eyebrow: "Custom systems · Clear, fast, and hassle-free",
      headline:
        "Leave scattered spreadsheets behind: run your business with a system built around you.",
      subheadline:
        "I design and build easy-to-use web tools to manage orders, appointments, inventory, or finances from desktop or mobile—without bloated features nobody uses.",
      primaryCta: "Book a free intro call",
      secondaryCta: "See real cases",
      calendarNote: "15-minute chat · No commitment",
      highlights: [
        {
          title: "Easy from day one",
          description:
            "Clean screens your team learns in minutes, with zero steep learning curve.",
        },
        {
          title: "Numbers always up to date",
          description:
            "Sales, bookings, stock, or portfolio results live from anywhere.",
        },
        {
          title: "Built around your workflow",
          description:
            "Instead of forcing your team into rigid software, the system fits how you work.",
        },
      ],
    },
    cases: {
      sectionLabel: "Success cases",
      title: "Three real systems and their measurable impact",
      subtitle:
        "Straightforward examples of turning manual work and chaos into daily clarity.",
      beforeLabel: "The problem",
      afterLabel: "The outcome",
      includesLabel: "What it includes",
      items: [
        {
          id: "cafe",
          category: "Coffee Shop",
          title: "Fast ordering, daily cash register & ingredient tracking",
          problem:
            "Rush hours created order bottlenecks, lost tickets, and over an hour of manual cash reconciliation every evening.",
          solution:
            "Streamlined order & register system linked to automatic ingredient deduction with low-stock alerts before items run out.",
          metrics: [
            { value: "-60%", label: "Cash closing time" },
            { value: "2×", label: "Faster rush-hour flow" },
            { value: "0", label: "Surprise stockouts" },
          ],
          includes: [
            "3-click order entry and checkout",
            "Automatic low-ingredient alerts",
            "Daily sales and margin summary",
          ],
        },
        {
          id: "beauty",
          category: "Beauty & Wellness",
          title: "Appointment calendar, client cards & staff commissions",
          problem:
            "Double-booked WhatsApp appointments, frequent no-shows, and hours spent manually calculating team commissions.",
          solution:
            "Visual calendar per specialist, automatic reminders before appointments, client history, and instant commission payouts.",
          metrics: [
            { value: "-45%", label: "Client no-shows" },
            { value: "5 hrs", label: "Saved every week" },
            { value: "+28%", label: "Better schedule fill" },
          ],
          includes: [
            "Clear daily calendar per specialist",
            "Service history for every client",
            "Automated staff commission totals",
          ],
        },
        {
          id: "investments",
          category: "Investments",
          title: "Clear portfolio tracking, cash flows & performance",
          problem:
            "Holdings spread across accounts and manual spreadsheets made it slow to see real returns at a glance.",
          solution:
            "Clean dashboard uniting holdings, deposits, withdrawals, and monthly performance in one place with instant reports.",
          metrics: [
            { value: "100%", label: "All accounts in one view" },
            { value: "1 click", label: "To check real returns" },
            { value: "-80%", label: "Less manual spreadsheet work" },
          ],
          includes: [
            "Clear portfolio & performance overview",
            "Structured deposit & withdrawal log",
            "Simple share-ready summaries",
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
        "Send a quick note in 30 seconds or book a short call directly on my calendar to map out the best solution.",
      calendarCard: {
        eyebrow: "Fastest option",
        title: "Book a 15-minute intro call",
        description:
          "Pick a time that works for you. We talk through your workflow in plain language and outline a clear path forward.",
        button: "Open my calendar",
        trackedHint: "Opens calendar in a new tab and logs your booking click.",
        duration: "15 min · Video or phone call",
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
          "Your inquiry has been saved safely. I'll get back to you by email very soon.",
        successBodyPreview:
          "Inquiry validated in preview mode. Once Firebase env vars are set in Vercel, it saves straight to Firestore.",
        newMessageButton: "Send another message",
        genericError:
          "We couldn't send your message right now. Please try again or reach out directly via email.",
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
