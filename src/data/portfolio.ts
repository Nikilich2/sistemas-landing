import type { Locale, PortfolioDictionary, ProfileConfig } from "@/types/portfolio";

/**
 * ============================================================================
 * CONFIGURACIÓN PERSONAL EDITABLE
 * ============================================================================
 * Centralizá aquí tus datos reales de contacto y marca personal.
 * Todos los componentes (Header, Hero, Contacto, Footer y metadatos)
 * leen automáticamente de este objeto.
 */
export const PROFILE_CONFIG: ProfileConfig = {
  // EDITAR: Tu nombre completo o el nombre de tu estudio de desarrollo
  name: "Martín Valdés",
  // EDITAR: Iniciales (2 letras) para el monograma del header
  monogram: "MV",
  // EDITAR: Tu rol principal en Español e Inglés
  role: {
    es: "Arquitecto de Sistemas de Gestión a Medida",
    en: "Custom Business Systems Architect",
  },
  // EDITAR: Tu ubicación y zona horaria de referencia
  location: {
    es: "Buenos Aires, Argentina · Remoto LATAM / US (UTC\u20113)",
    en: "Buenos Aires, Argentina · Remote LATAM / US (UTC\u20113)",
  },
  // EDITAR: Tu disponibilidad comercial actual
  availability: {
    es: "Agenda abierta para proyectos Q2 / Q3",
    en: "Booking new builds for Q2 / Q3",
  },
  links: {
    // EDITAR: URL real de tu perfil de LinkedIn
    linkedin: "https://www.linkedin.com/in/martin-valdes-sistemas",
    // EDITAR: URL real de tu perfil de GitHub
    github: "https://github.com/martin-valdes-dev",
    // EDITAR: Tu correo profesional de contacto
    email: "hola@martinvaldes.dev",
    // EDITAR: Enlace a tu CV en PDF o perfil descargable (puede quedar en #contact)
    cvUrl: "#contact",
  },
  // EDITAR: Dominio final en producción (usado para OpenGraph y previews en LinkedIn)
  siteUrl: "https://martinvaldes.dev",
};

/**
 * ============================================================================
 * CONTENIDO BILINGÜE (ESPAÑOL / INGLÉS)
 * ============================================================================
 * Todo el copy de la landing, casos de estudio, capacidades, proceso,
 * etiquetas de formulario y datasets del simulador interactivo.
 */
export const PORTFOLIO_CONTENT: Record<Locale, PortfolioDictionary> = {
  es: {
    meta: {
      title: "Martín Valdés — Sistemas de Gestión a Medida (ERP, Stock, CRM y Facturación)",
      description:
        "Diseño y desarrollo de software operativo a medida para pymes y empresas industriales: ERP modular, control de stock multi-depósito, facturación electrónica y CRM comercial.",
    },
    nav: {
      demo: "Simulador",
      cases: "Casos",
      capabilities: "Capacidades",
      process: "Proceso",
      contact: "Contacto",
      menuOpen: "Abrir menú de navegación",
      menuClose: "Cerrar menú de navegación",
      switchThemeToLight: "Cambiar a modo claro",
      switchThemeToDark: "Cambiar a modo oscuro",
      switchLanguage: "Cambiar idioma a inglés",
      primaryNavLabel: "Navegación principal",
      mobileNavLabel: "Navegación móvil",
      skipToContent: "Saltar al contenido principal",
    },
    hero: {
      eyebrow: "Ingeniería de software operativo · ERP · Stock · CRM · Facturación",
      headline: "Sistemas de gestión diseñados para la operación real de tu empresa.",
      subheadline:
        "Reemplazo planillas dispersas y software enlatado rígido por plataformas web a medida: inventario multi-depósito, facturación electrónica integrada y trazabilidad comercial con datos confiables en tiempo real.",
      primaryCta: "Agendar diagnóstico técnico",
      secondaryCta: "Probar simulador interactivo",
      linkedinLabel: "Ver perfil en LinkedIn",
      metrics: [
        {
          value: "18+",
          label: "Sistemas en producción",
          detail: "ERP modulares, control de inventario y facturación B2B operando a diario.",
        },
        {
          value: "-68%",
          label: "Tiempo de cierre operativo",
          detail: "Reducción promedio en conciliación de stock, pedidos y comprobantes.",
        },
        {
          value: "99.9%",
          label: "Continuidad y trazabilidad",
          detail: "Auditoría por usuario, permisos por rol y arquitectura lista para escalar.",
        },
      ],
    },
    demo: {
      sectionLabel: "01 / Demostración interactiva",
      title: "Arquitectura operativa en acción",
      subtitle:
        "Explorá cómo estructuro interfaces limpias y rápidas para equipos que operan cientos de movimientos diarios. Cada pestaña ejecuta lógica real en vivo.",
      tabs: {
        stock: {
          label: "Stock & Depósitos",
          short: "Stock",
        },
        billing: {
          label: "Facturación & Comprobantes",
          short: "Facturación",
        },
        crm: {
          label: "CRM & Pipeline Comercial",
          short: "CRM",
        },
      },
      stock: {
        searchPlaceholder: "Buscar por SKU, artículo o depósito...",
        filterAll: "Todos",
        filterCritical: "Críticos",
        filterOptimal: "Óptimos",
        skuCol: "SKU",
        itemCol: "Artículo",
        warehouseCol: "Depósito",
        levelCol: "Nivel / Mínimo",
        statusCol: "Estado",
        actionsCol: "Ajuste rápido",
        statusCritical: "Bajo mínimo",
        statusOptimal: "En rango",
        valuationLabel: "Valuación en stock",
        criticalCountLabel: "Alertas de reposición",
        totalUnitsLabel: "Unidades totales",
        resetLabel: "Restablecer",
        emptyState: "No se encontraron artículos con los filtros aplicados.",
        reorderBanner:
          "Atención: existen artículos por debajo del punto de pedido. Sugerencia automática lista para orden de compra.",
        items: [
          {
            sku: "VAL-4020",
            name: "Válvula solenoide bronce 1\" 24V",
            warehouse: "Depósito Central",
            quantity: 14,
            minStock: 20,
            unitCost: 48.5,
            unit: "u.",
          },
          {
            sku: "ROD-6205",
            name: "Rodamiento blindado SKF 6205-2RS",
            warehouse: "Planta Norte",
            quantity: 145,
            minStock: 60,
            unitCost: 12.4,
            unit: "u.",
          },
          {
            sku: "CAB-3X25",
            name: "Cable subterráneo 3x2.5mm (rollo 100m)",
            warehouse: "Logística Sur",
            quantity: 6,
            minStock: 10,
            unitCost: 165.0,
            unit: "rollos",
          },
          {
            sku: "SEN-PT100",
            name: "Sensor térmico industrial PT100",
            warehouse: "Depósito Central",
            quantity: 38,
            minStock: 25,
            unitCost: 74.0,
            unit: "u.",
          },
          {
            sku: "FIL-HID90",
            name: "Filtro hidráulico alta presión 90µ",
            warehouse: "Planta Norte",
            quantity: 52,
            minStock: 30,
            unitCost: 39.0,
            unit: "u.",
          },
          {
            sku: "TAB-IP65",
            name: "Gabinete estanco chapa IP65 600x400",
            warehouse: "Logística Sur",
            quantity: 22,
            minStock: 15,
            unitCost: 118.0,
            unit: "u.",
          },
        ],
      },
      billing: {
        clientLabel: "Cliente receptor",
        invoiceTypeLabel: "Tipo de comprobante",
        itemsTitle: "Ítems incluidos en el comprobante",
        previewTitle: "Vista previa del comprobante",
        receiptNumberLabel: "Comprobante N°",
        dateLabel: "Fecha de emisión",
        subtotalLabel: "Subtotal neto",
        taxLabel: "IVA (21%)",
        totalLabel: "Total a facturar",
        issueButton: "Emitir comprobante",
        issuedStatus: "Emitido · Autorizado",
        draftStatus: "Borrador editable",
        resetButton: "Reiniciar",
        emptyState: "Seleccioná al menos un ítem para calcular y emitir el comprobante.",
        clients: [
          {
            id: "cli-metalurgica",
            name: "Metalúrgica del Litoral S.A.",
            taxId: "30-71428910-4",
            taxCondition: "IVA Responsable Inscripto",
            defaultInvoiceType: "A",
          },
          {
            id: "cli-agro",
            name: "Agroinsumos Pampa S.R.L.",
            taxId: "30-69845122-9",
            taxCondition: "IVA Responsable Inscripto",
            defaultInvoiceType: "A",
          },
          {
            id: "cli-estudio",
            name: "Estudio Técnico Pellegrini",
            taxId: "20-32458190-7",
            taxCondition: "Responsable Monotributo",
            defaultInvoiceType: "B",
          },
        ],
        lines: [
          {
            id: "line-erp",
            code: "MOD-INV",
            description: "Módulo de inventario multi-depósito + trazabilidad de lotes",
            quantity: 1,
            unitPrice: 1850,
            selected: true,
          },
          {
            id: "line-afip",
            code: "INT-FIS",
            description: "Integración de facturación electrónica y cuentas corrientes",
            quantity: 1,
            unitPrice: 1200,
            selected: true,
          },
          {
            id: "line-users",
            code: "CAP-OPS",
            description: "Jornada de migración de datos y capacitación operativa",
            quantity: 2,
            unitPrice: 320,
            selected: true,
          },
          {
            id: "line-bi",
            code: "RPT-GER",
            description: "Tablero gerencial de márgenes y rotación de mercadería",
            quantity: 1,
            unitPrice: 780,
            selected: false,
          },
          {
            id: "line-sla",
            code: "SOP-MNS",
            description: "Soporte evolutivo mensual y monitoreo preventivo",
            quantity: 1,
            unitPrice: 450,
            selected: false,
          },
        ],
      },
      crm: {
        totalPipelineLabel: "Pipeline activo",
        weightedForecastLabel: "Forecast ponderado",
        wonRevenueLabel: "Cerrado ganado",
        advanceAction: "Avanzar etapa",
        completedLabel: "Cerrado",
        resetLabel: "Restablecer pipeline",
        stages: {
          discovery: { label: "Relevamiento", probability: 25 },
          proposal: { label: "Propuesta técnica", probability: 55 },
          negotiation: { label: "Negociación", probability: 80 },
          closed: { label: "Ganado", probability: 100 },
        },
        deals: [
          {
            id: "deal-1",
            company: "Distribuidora Norte S.A.",
            systemScope: "ERP Stock + 4 depósitos",
            amount: 14500,
            stage: "negotiation",
            owner: "M. Valdés",
            updatedAgo: "Hace 2 h",
          },
          {
            id: "deal-2",
            company: "Laboratorios Cuyo",
            systemScope: "Trazabilidad de lotes + Facturación",
            amount: 18200,
            stage: "proposal",
            owner: "M. Valdés",
            updatedAgo: "Hace 5 h",
          },
          {
            id: "deal-3",
            company: "Logística Austral SRL",
            systemScope: "CRM Comercial + Cotizador B2B",
            amount: 9600,
            stage: "discovery",
            owner: "L. Gómez",
            updatedAgo: "Ayer",
          },
          {
            id: "deal-4",
            company: "Ferretería Industrial Sur",
            systemScope: "Integración E-commerce + ERP",
            amount: 11400,
            stage: "proposal",
            owner: "M. Valdés",
            updatedAgo: "Hace 1 d",
          },
          {
            id: "deal-5",
            company: "Textil San Martín",
            systemScope: "Módulo de producción y costos",
            amount: 12800,
            stage: "closed",
            owner: "M. Valdés",
            updatedAgo: "Hace 3 d",
          },
        ],
      },
    },
    cases: {
      sectionLabel: "02 / Casos de estudio",
      title: "Sistemas construidos sobre problemas reales",
      subtitle:
        "Proyectos donde la arquitectura de datos, las reglas fiscales y la velocidad operativa definieron el retorno de inversión.",
      inspectButton: "Ver arquitectura",
      challengeLabel: "Desafío operativo",
      solutionLabel: "Solución implementada",
      impactLabel: "Impacto medible",
      modulesLabel: "Módulos entregados",
      architectureLabel: "Decisiones de arquitectura",
      stackLabel: "Stack técnico",
      deliveryLabel: "Tiempo de entrega",
      closeModalLabel: "Cerrar detalle del caso",
      items: [
        {
          id: "erp-stock-industrial",
          code: "SYS-01",
          sector: "Manufactura & Distribución Industrial",
          title: "ERP de Producción y Control de Stock Multi-Depósito",
          summary:
            "Plataforma unificada para 4 plantas y 3 depósitos regionales que reemplazó 14 planillas críticas de inventario, órdenes de fabricación y remitos.",
          challenge:
            "La empresa sufría quiebres de stock imprevistos, diferencias de inventario superiores al 11% entre sucursales y demoras de hasta 48 horas para conocer la disponibilidad real de insumos antes de comprometer entregas.",
          solution:
            "Diseñé un núcleo transaccional de inventario basado en libro mayor de movimientos (ledger inmutable) con reservas automáticas por orden de producción, alertas de punto de pedido y lectura por código de barras desde terminales móviles.",
          impact: [
            { metric: "99.4%", label: "Precisión de inventario" },
            { metric: "-72%", label: "Tiempo de preparación de pedidos" },
            { metric: "0", label: "Quiebres en insumos críticos" },
          ],
          modules: [
            "Libro mayor de stock multi-depósito",
            "Órdenes de producción y explosión de materiales (BOM)",
            "Transferencias internas con remito digital",
            "Alertas de reposición y sugerencias de compra",
          ],
          stack: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Node.js", "Redis"],
          architectureNotes: [
            "Saldo calculado a partir de movimientos auditables con bloqueo optimista para evitar sobregiros concurrentes.",
            "Separación clara entre vistas operativas de alta densidad y reportes analíticos materializados.",
            "Control de permisos granular por depósito, rol y monto de ajuste permitido.",
          ],
          year: "2025",
          deliveryTime: "10 semanas",
        },
        {
          id: "facturacion-cuentas-corrientes",
          code: "SYS-02",
          sector: "Comercio Mayorista B2B",
          title: "Plataforma de Facturación Electrónica y Cuentas Corrientes",
          summary:
            "Sistema administrativo-contable con emisión masiva de comprobantes fiscales, notas de crédito, gestión de cobranzas y conciliación bancaria.",
          challenge:
            "El equipo administrativo emitía más de 900 facturas mensuales cargando manualmente datos desde el sistema de pedidos hacia el portal fiscal, generando errores de alícuotas y retrasos en el seguimiento de saldos vencidos.",
          solution:
            "Construí un motor de facturación automatizado conectado por API al servicio fiscal con emisión por lotes, generación de PDF y envío automático por correo, integrado en tiempo real al módulo de cuentas corrientes y recibos.",
          impact: [
            { metric: "4 min", label: "Emisión de lote mensual (antes 2 días)" },
            { metric: "-35%", label: "Mora promedio en cobranzas" },
            { metric: "100%", label: "Conciliación fiscal automatizada" },
          ],
          modules: [
            "Facturación electrónica A/B y notas de crédito/débito",
            "Cuentas corrientes de clientes y proveedores",
            "Imputación parcial de pagos y recibos digitales",
            "Exportación contable compatible con estudios impositivos",
          ],
          stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Web Services AFIP/ARCA", "PDFKit"],
          architectureNotes: [
            "Cola de emisión idempotente con reintentos seguros ante caídas temporales del web service fiscal.",
            "Almacenamiento inmutable de CAE, XML de respuesta y trazabilidad completa por comprobante.",
            "Cálculo determinístico en centavos enteros para eliminar errores de redondeo flotante.",
          ],
          year: "2024",
          deliveryTime: "8 semanas",
        },
        {
          id: "crm-cotizaciones-b2b",
          code: "SYS-03",
          sector: "Equipamiento Técnico & Logística",
          title: "CRM Comercial y Motor de Cotizaciones B2B",
          summary:
            "Herramienta comercial a medida para 22 ejecutivos de cuenta con listas de precios dinámicas, aprobaciones de descuentos y seguimiento de pipeline.",
          challenge:
            "Cada vendedor armaba presupuestos en hojas de cálculo distintas con precios desactualizados y sin visibilidad gerencial sobre márgenes ni tasa de cierre por línea de producto.",
          solution:
            "Implementé un CRM enfocado en velocidad de cotización: reglas automáticas de listas de precios multi-moneda, flujo de aprobación de márgenes excepcionales y conversión directa de presupuesto aprobado a pedido en el ERP.",
          impact: [
            { metric: "3.4x", label: "Velocidad para emitir presupuestos" },
            { metric: "+19%", label: "Tasa de conversión comercial" },
            { metric: "+4.2 pp", label: "Mejora en margen bruto protegido" },
          ],
          modules: [
            "Pipeline comercial con forecast ponderado",
            "Motor de cotizaciones con versionado y PDF",
            "Reglas de descuento y aprobación gerencial",
            "Sincronización bidireccional con ERP de ventas",
          ],
          stack: ["TypeScript", "Next.js", "PostgreSQL", "CSS Modules", "REST / Webhooks"],
          architectureNotes: [
            "Versionado inmutable de cada presupuesto emitido para auditoría histórica de precios y condiciones.",
            "Cálculo de tipo de cambio y listas escalonadas por volumen desacoplado en motor de reglas.",
            "Notificaciones automáticas por correo ante vencimiento de presupuestos sin seguimiento.",
          ],
          year: "2024",
          deliveryTime: "7 semanas",
        },
      ],
    },
    capabilities: {
      sectionLabel: "03 / Capacidades técnicas",
      title: "Ingeniería pensada para durar en producción",
      subtitle:
        "No desarrollo prototipos descartables: diseño bases de datos consistentes, reglas de negocio explícitas e interfaces claras para el trabajo diario.",
      items: [
        {
          id: "cap-erp",
          index: "01",
          title: "Arquitectura ERP y Reglas de Negocio",
          description:
            "Modelado preciso de procesos internos: compras, ventas, producción, aprobaciones y permisos por rol sin fricción operativa.",
          highlights: [
            "Diseño modular que crece por etapas sin reescrituras",
            "Auditoría completa de acciones, usuarios y cambios",
            "Control de acceso granular (RBAC) por sucursal y área",
          ],
        },
        {
          id: "cap-stock",
          index: "02",
          title: "Control de Stock y Trazabilidad",
          description:
            "Inventarios multi-depósito exactos mediante libros mayores de movimientos, control de lotes, reservas y alertas tempranas.",
          highlights: [
            "Conciliación en tiempo real entre depósitos y ventas",
            "Soporte para lectores de código de barras y QR",
            "Valuación de inventario (FIFO / PPP) y puntos de pedido",
          ],
        },
        {
          id: "cap-billing",
          index: "03",
          title: "Facturación, Impuestos y Cuentas Corrientes",
          description:
            "Automatización de comprobantes electrónicos, cálculos fiscales determinísticos, recibos y reportes listos para administración.",
          highlights: [
            "Integración con APIs fiscales (AFIP / ARCA y pasarelas)",
            "Cuentas corrientes, vencimientos y alertas de cobranza",
            "Generación de PDFs y exportación contable estructurada",
          ],
        },
        {
          id: "cap-integrations",
          index: "04",
          title: "Integraciones y Migración Segura",
          description:
            "Conexión limpia con tus sistemas existentes (e-commerce, contabilidad, logística) y migración ordenada desde Excel o software legado.",
          highlights: [
            "Importación validada de catálogos, clientes y saldos",
            "APIs documentadas, webhooks y colas tolerantes a fallos",
            "Despliegue en la nube con respaldos automáticos diarios",
          ],
        },
      ],
    },
    process: {
      sectionLabel: "04 / Metodología de trabajo",
      title: "De la operación actual a un sistema en marcha",
      subtitle:
        "Un proceso transparente, con entregas verificables cada semana y sin sorpresas al momento de salir a producción.",
      deliverablePrefix: "Entregable",
      steps: [
        {
          number: "01",
          title: "Diagnóstico y Mapeo Operativo",
          duration: "1 semana",
          description:
            "Analizamos tus circuitos reales de stock, ventas, facturación y reportes para detectar cuellos de botella y definir alcance prioritario.",
          deliverable: "Mapa de procesos, alcance por fases y presupuesto cerrado",
        },
        {
          number: "02",
          title: "Arquitectura y Prototipo Navegable",
          duration: "1–2 semanas",
          description:
            "Diseñamos el modelo de datos, reglas fiscales y pantallas clave para validar la experiencia con los usuarios que operarán el sistema.",
          deliverable: "Esquema técnico, base de datos y prototipo validado",
        },
        {
          number: "03",
          title: "Desarrollo Iterativo por Módulos",
          duration: "4–8 semanas",
          description:
            "Construimos el sistema en ciclos semanales con entorno de pruebas activo para que tu equipo valide cada módulo sobre casos reales.",
          deliverable: "Módulos funcionales desplegados en ambiente de pruebas",
        },
        {
          number: "04",
          title: "Migración, Capacitación y Salida",
          duration: "1 semana",
          description:
            "Importamos tus datos maestros, capacitamos a cada área y acompañamos los primeros días de operación en vivo con soporte directo.",
          deliverable: "Sistema en producción, documentación y plan evolutivo",
        },
      ],
    },
    contact: {
      sectionLabel: "05 / Contacto",
      title: "Conversemos sobre el sistema que necesita tu operación",
      subtitle:
        "Contame brevemente qué proceso querés ordenar o modernizar. Respondo personalmente con una evaluación inicial clara y sin compromiso.",
      directChannelsTitle: "Canales directos",
      responseTimeLabel: "Tiempo estimado de respuesta",
      responseTimeValue: "Menos de 24 horas hábiles",
      linkedinCta: "Conectar en LinkedIn",
      githubCta: "Ver código en GitHub",
      emailCta: "Escribir por correo",
      form: {
        nameLabel: "Nombre y apellido",
        namePlaceholder: "Ej. Laura Méndez",
        emailLabel: "Correo laboral",
        emailPlaceholder: "laura@empresa.com",
        companyLabel: "Empresa / Organización (opcional)",
        companyPlaceholder: "Ej. Distribuidora Central S.A.",
        systemTypeLabel: "Tipo de sistema requerido",
        systemTypes: {
          erp: "ERP / Gestión integral",
          stock: "Control de stock y depósitos",
          crm: "CRM comercial y cotizaciones",
          billing: "Facturación y cuentas corrientes",
          custom: "Sistema a medida / Integración",
        },
        budgetLabel: "Inversión estimada (opcional)",
        budgetOptions: [
          { value: "", label: "A definir en diagnóstico" },
          { value: "3k-7k", label: "USD 3.000 – 7.000" },
          { value: "7k-15k", label: "USD 7.000 – 15.000" },
          { value: "15k+", label: "Más de USD 15.000" },
        ],
        messageLabel: "Resumen del desafío operativo",
        messagePlaceholder:
          "Describí cantidad aproximada de usuarios, depósitos o volumen mensual de comprobantes y qué te gustaría resolver primero...",
        submitButton: "Enviar consulta técnica",
        submittingButton: "Enviando consulta...",
        privacyNote:
          "Tus datos se utilizan únicamente para responder esta consulta. Sin listas de correo ni terceros.",
        successTitle: "Consulta registrada correctamente",
        successBodyFirestore:
          "Recibí tu mensaje y quedó guardado en mi sistema de seguimiento. Te responderé a la brevedad por correo.",
        successBodyPreview:
          "Consulta validada en modo demostración local. Para contacto inmediato podés escribirme por LinkedIn o correo directo.",
        newMessageButton: "Enviar otra consulta",
        genericError:
          "No pudimos procesar la consulta en este momento. Intentá nuevamente o escribime por correo directo.",
        rateLimitError:
          "Detectamos varios envíos recientes. Por favor aguardá unos minutos antes de volver a intentar.",
        storageFirestoreBadge: "FIRESTORE",
        storagePreviewBadge: "MODO PREVIEW",
        referencePrefix: "REF",
        validation: {
          nameMin: "Ingresá tu nombre (mínimo 2 caracteres).",
          emailInvalid: "Ingresá un correo electrónico válido.",
          companyMax: "El nombre de la empresa es demasiado largo.",
          systemTypeInvalid: "Seleccioná un tipo de sistema válido.",
          messageMin: "Contame un poco más sobre tu necesidad (mínimo 15 caracteres).",
        },
      },
    },
    footer: {
      tagline:
        "Ingeniería de sistemas de gestión a medida: ERP, stock multi-depósito, facturación electrónica y CRM.",
      navigationTitle: "Navegación",
      connectTitle: "Contacto y perfiles",
      builtWith: "Diseñado y desarrollado con foco en claridad operativa.",
      rights: "Todos los derechos reservados.",
    },
  },

  en: {
    meta: {
      title: "Martín Valdés — Custom Business Systems (ERP, Inventory, CRM & Invoicing)",
      description:
        "Architecture and development of bespoke operational software for growing businesses: modular ERP, multi-warehouse inventory control, electronic invoicing, and B2B CRM.",
    },
    nav: {
      demo: "Live Demo",
      cases: "Case Studies",
      capabilities: "Capabilities",
      process: "Process",
      contact: "Contact",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      switchThemeToLight: "Switch to light mode",
      switchThemeToDark: "Switch to dark mode",
      switchLanguage: "Switch language to Spanish",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Mobile navigation",
      skipToContent: "Skip to main content",
    },
    hero: {
      eyebrow: "Operational software engineering · ERP · Inventory · CRM · Invoicing",
      headline: "Management systems engineered around how your business actually operates.",
      subheadline:
        "I replace scattered spreadsheets and rigid off-the-shelf software with custom web platforms: multi-warehouse stock control, integrated invoicing, and commercial traceability backed by reliable real-time data.",
      primaryCta: "Book a technical discovery",
      secondaryCta: "Explore interactive demo",
      linkedinLabel: "View LinkedIn profile",
      metrics: [
        {
          value: "18+",
          label: "Systems in production",
          detail: "Modular ERPs, inventory engines, and B2B billing platforms running daily.",
        },
        {
          value: "-68%",
          label: "Operational closing time",
          detail: "Average reduction across inventory reconciliation, orders, and invoicing.",
        },
        {
          value: "99.9%",
          label: "Auditability & uptime",
          detail: "User-level audit trails, role-based access, and clean architecture built to scale.",
        },
      ],
    },
    demo: {
      sectionLabel: "01 / Interactive showcase",
      title: "Operational architecture in action",
      subtitle:
        "Test how I design crisp, high-density interfaces for teams handling hundreds of daily transactions. Every tab runs live domain logic.",
      tabs: {
        stock: {
          label: "Inventory & Warehouses",
          short: "Inventory",
        },
        billing: {
          label: "Invoicing & Documents",
          short: "Invoicing",
        },
        crm: {
          label: "CRM & Sales Pipeline",
          short: "CRM",
        },
      },
      stock: {
        searchPlaceholder: "Search by SKU, item, or warehouse...",
        filterAll: "All",
        filterCritical: "Critical",
        filterOptimal: "Healthy",
        skuCol: "SKU",
        itemCol: "Item",
        warehouseCol: "Warehouse",
        levelCol: "Level / Min",
        statusCol: "Status",
        actionsCol: "Quick adjust",
        statusCritical: "Below min",
        statusOptimal: "In range",
        valuationLabel: "Inventory valuation",
        criticalCountLabel: "Reorder alerts",
        totalUnitsLabel: "Total units",
        resetLabel: "Reset",
        emptyState: "No inventory items match the current filters.",
        reorderBanner:
          "Attention: one or more SKUs are below their reorder point. Automated purchase suggestion ready.",
        items: [
          {
            sku: "VAL-4020",
            name: "1\" Bronze Solenoid Valve 24V",
            warehouse: "Central Hub",
            quantity: 14,
            minStock: 20,
            unitCost: 48.5,
            unit: "u.",
          },
          {
            sku: "ROD-6205",
            name: "Sealed Ball Bearing SKF 6205-2RS",
            warehouse: "North Plant",
            quantity: 145,
            minStock: 60,
            unitCost: 12.4,
            unit: "u.",
          },
          {
            sku: "CAB-3X25",
            name: "Underground Power Cable 3x2.5mm (100m)",
            warehouse: "South Logistics",
            quantity: 6,
            minStock: 10,
            unitCost: 165.0,
            unit: "reels",
          },
          {
            sku: "SEN-PT100",
            name: "Industrial PT100 Thermal Sensor",
            warehouse: "Central Hub",
            quantity: 38,
            minStock: 25,
            unitCost: 74.0,
            unit: "u.",
          },
          {
            sku: "FIL-HID90",
            name: "High-Pressure Hydraulic Filter 90µ",
            warehouse: "North Plant",
            quantity: 52,
            minStock: 30,
            unitCost: 39.0,
            unit: "u.",
          },
          {
            sku: "TAB-IP65",
            name: "IP65 Steel Enclosure Cabinet 600x400",
            warehouse: "South Logistics",
            quantity: 22,
            minStock: 15,
            unitCost: 118.0,
            unit: "u.",
          },
        ],
      },
      billing: {
        clientLabel: "Billing client",
        invoiceTypeLabel: "Document type",
        itemsTitle: "Line items included",
        previewTitle: "Fiscal document preview",
        receiptNumberLabel: "Document No.",
        dateLabel: "Issue date",
        subtotalLabel: "Net subtotal",
        taxLabel: "VAT (21%)",
        totalLabel: "Total due",
        issueButton: "Issue invoice",
        issuedStatus: "Issued · Authorized",
        draftStatus: "Editable draft",
        resetButton: "Reset",
        emptyState: "Select at least one line item to calculate and issue the invoice.",
        clients: [
          {
            id: "cli-metalurgica",
            name: "Litoral Metallurgy Corp.",
            taxId: "30-71428910-4",
            taxCondition: "VAT Registered Corporate",
            defaultInvoiceType: "A",
          },
          {
            id: "cli-agro",
            name: "Pampa Agro Supplies LLC",
            taxId: "30-69845122-9",
            taxCondition: "VAT Registered Corporate",
            defaultInvoiceType: "A",
          },
          {
            id: "cli-estudio",
            name: "Pellegrini Technical Studio",
            taxId: "20-32458190-7",
            taxCondition: "Simplified Tax Regime",
            defaultInvoiceType: "B",
          },
        ],
        lines: [
          {
            id: "line-erp",
            code: "MOD-INV",
            description: "Multi-warehouse inventory module + lot traceability",
            quantity: 1,
            unitPrice: 1850,
            selected: true,
          },
          {
            id: "line-afip",
            code: "INT-FIS",
            description: "Electronic invoicing integration & client ledgers",
            quantity: 1,
            unitPrice: 1200,
            selected: true,
          },
          {
            id: "line-users",
            code: "CAP-OPS",
            description: "Data migration & hands-on team onboarding sessions",
            quantity: 2,
            unitPrice: 320,
            selected: true,
          },
          {
            id: "line-bi",
            code: "RPT-GER",
            description: "Executive margin & inventory turnover dashboard",
            quantity: 1,
            unitPrice: 780,
            selected: false,
          },
          {
            id: "line-sla",
            code: "SOP-MNS",
            description: "Monthly evolutionary support & proactive monitoring",
            quantity: 1,
            unitPrice: 450,
            selected: false,
          },
        ],
      },
      crm: {
        totalPipelineLabel: "Active pipeline",
        weightedForecastLabel: "Weighted forecast",
        wonRevenueLabel: "Closed won",
        advanceAction: "Advance stage",
        completedLabel: "Closed",
        resetLabel: "Reset pipeline",
        stages: {
          discovery: { label: "Discovery", probability: 25 },
          proposal: { label: "Technical Proposal", probability: 55 },
          negotiation: { label: "Negotiation", probability: 80 },
          closed: { label: "Closed Won", probability: 100 },
        },
        deals: [
          {
            id: "deal-1",
            company: "North Wholesale Distribution",
            systemScope: "ERP Stock + 4 warehouses",
            amount: 14500,
            stage: "negotiation",
            owner: "M. Valdés",
            updatedAgo: "2h ago",
          },
          {
            id: "deal-2",
            company: "Cuyo Laboratories",
            systemScope: "Batch Traceability + Invoicing",
            amount: 18200,
            stage: "proposal",
            owner: "M. Valdés",
            updatedAgo: "5h ago",
          },
          {
            id: "deal-3",
            company: "Austral Logistics Group",
            systemScope: "B2B CRM + Quoting Engine",
            amount: 9600,
            stage: "discovery",
            owner: "L. Gómez",
            updatedAgo: "Yesterday",
          },
          {
            id: "deal-4",
            company: "South Industrial Hardware",
            systemScope: "E-commerce + ERP Sync",
            amount: 11400,
            stage: "proposal",
            owner: "M. Valdés",
            updatedAgo: "1d ago",
          },
          {
            id: "deal-5",
            company: "San Martín Textiles",
            systemScope: "Production & Costing Module",
            amount: 12800,
            stage: "closed",
            owner: "M. Valdés",
            updatedAgo: "3d ago",
          },
        ],
      },
    },
    cases: {
      sectionLabel: "02 / Case studies",
      title: "Systems engineered around real bottlenecks",
      subtitle:
        "Selected engagements where clean data architecture, tax accuracy, and operational speed delivered measurable ROI.",
      inspectButton: "Inspect architecture",
      challengeLabel: "Operational challenge",
      solutionLabel: "Implemented solution",
      impactLabel: "Measurable impact",
      modulesLabel: "Delivered modules",
      architectureLabel: "Architecture notes",
      stackLabel: "Technical stack",
      deliveryLabel: "Delivery timeline",
      closeModalLabel: "Close case study details",
      items: [
        {
          id: "erp-stock-industrial",
          code: "SYS-01",
          sector: "Industrial Manufacturing & Distribution",
          title: "Production ERP & Multi-Warehouse Inventory Engine",
          summary:
            "Unified web platform for 4 plants and 3 regional warehouses that replaced 14 mission-critical spreadsheets for stock, work orders, and dispatch notes.",
          challenge:
            "The company experienced frequent stockouts, inventory discrepancies above 11% across branches, and up to 48-hour delays just to verify real material availability before committing delivery dates.",
          solution:
            "Engineered a transactional inventory core backed by an immutable stock ledger with automatic reservations per work order, reorder-point alerts, and barcode scanning from handheld terminals.",
          impact: [
            { metric: "99.4%", label: "Inventory accuracy" },
            { metric: "-72%", label: "Order fulfillment prep time" },
            { metric: "0", label: "Critical raw-material stockouts" },
          ],
          modules: [
            "Multi-warehouse stock ledger",
            "Work orders & Bill of Materials (BOM) explosion",
            "Inter-branch transfers with digital dispatch slips",
            "Reorder alerts & automated purchase suggestions",
          ],
          stack: ["TypeScript", "Next.js", "PostgreSQL", "Prisma", "Node.js", "Redis"],
          architectureNotes: [
            "Balances derived from auditable ledger entries with optimistic locking to prevent concurrent overselling.",
            "Strict separation between high-density operational screens and materialized analytical reports.",
            "Granular role-based access control scoped by warehouse, role, and maximum adjustment threshold.",
          ],
          year: "2025",
          deliveryTime: "10 weeks",
        },
        {
          id: "facturacion-cuentas-corrientes",
          code: "SYS-02",
          sector: "B2B Wholesale & Distribution",
          title: "Electronic Invoicing & Accounts Receivable Platform",
          summary:
            "Administrative and billing system supporting batch fiscal document issuance, credit notes, payment allocation, and bank reconciliation.",
          challenge:
            "Back-office staff issued 900+ monthly invoices by manually re-keying order data into the tax authority portal, leading to tax-rate errors and blind spots on overdue customer balances.",
          solution:
            "Built an automated invoicing engine integrated directly with the tax web service for batch issuance, PDF generation, and automatic email delivery—synced in real time with customer ledgers and receipts.",
          impact: [
            { metric: "4 min", label: "Monthly batch billing (down from 2 days)" },
            { metric: "-35%", label: "Average overdue receivables" },
            { metric: "100%", label: "Automated tax reconciliation" },
          ],
          modules: [
            "Electronic A/B invoicing and credit/debit notes",
            "Customer & supplier current account ledgers",
            "Partial payment allocation & digital receipts",
            "Structured accounting exports for external CPAs",
          ],
          stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Tax Authority APIs", "PDFKit"],
          architectureNotes: [
            "Idempotent issuance queue with safe retries to withstand intermittent tax-service downtime.",
            "Immutable storage of authorization codes, XML responses, and full per-document audit logs.",
            "Deterministic integer-cent arithmetic to eliminate floating-point rounding discrepancies.",
          ],
          year: "2024",
          deliveryTime: "8 weeks",
        },
        {
          id: "crm-cotizaciones-b2b",
          code: "SYS-03",
          sector: "Technical Equipment & Logistics",
          title: "Commercial CRM & B2B Quoting Engine",
          summary:
            "Bespoke sales platform for 22 account executives featuring dynamic multi-currency price lists, margin approvals, and pipeline forecasting.",
          challenge:
            "Sales reps built quotes in disconnected spreadsheets with outdated pricing, leaving management without visibility into protected margins or close rates by product line.",
          solution:
            "Delivered a speed-focused CRM with automated multi-currency price lists, exception-based discount approvals, and one-click conversion from approved quotes directly into ERP sales orders.",
          impact: [
            { metric: "3.4x", label: "Faster quote turnaround" },
            { metric: "+19%", label: "Commercial conversion rate" },
            { metric: "+4.2 pp", label: "Protected gross margin gain" },
          ],
          modules: [
            "Sales pipeline with weighted revenue forecast",
            "Versioned quoting engine with branded PDF output",
            "Tiered discount rules & executive approval workflow",
            "Bidirectional sync with sales ERP",
          ],
          stack: ["TypeScript", "Next.js", "PostgreSQL", "CSS Modules", "REST / Webhooks"],
          architectureNotes: [
            "Immutable quote versioning for full historical auditing of offered prices and terms.",
            "Decoupled rules engine handling exchange rates and volume-tier pricing calculations.",
            "Automated follow-up alerts triggered before high-value proposals expire.",
          ],
          year: "2024",
          deliveryTime: "7 weeks",
        },
      ],
    },
    capabilities: {
      sectionLabel: "03 / Technical capabilities",
      title: "Engineering built for daily production load",
      subtitle:
        "I don't ship throwaway prototypes—I architect consistent databases, explicit business rules, and calm interfaces built for real teams.",
      items: [
        {
          id: "cap-erp",
          index: "01",
          title: "ERP Architecture & Core Domain Logic",
          description:
            "Accurate modeling of internal workflows—purchasing, sales, manufacturing, approvals, and role permissions—without operational friction.",
          highlights: [
            "Modular design that expands in phases without rewrites",
            "Complete audit trails across users, records, and edits",
            "Granular RBAC scoped by branch, warehouse, and department",
          ],
        },
        {
          id: "cap-stock",
          index: "02",
          title: "Multi-Warehouse Inventory & Traceability",
          description:
            "Exact stock visibility powered by movement ledgers, batch tracking, reservations, and automated replenishment triggers.",
          highlights: [
            "Real-time reconciliation across warehouses and sales channels",
            "Barcode and QR scanning support for warehouse floor teams",
            "Inventory valuation (FIFO / weighted avg) and reorder points",
          ],
        },
        {
          id: "cap-billing",
          index: "03",
          title: "Invoicing, Tax Rules & Client Ledgers",
          description:
            "Automated electronic documents, deterministic tax calculations, payment receipts, and accounting-ready financial reporting.",
          highlights: [
            "Direct integration with fiscal APIs and payment gateways",
            "Customer/supplier ledgers, aging reports, and collection alerts",
            "Branded PDF generation and clean accountant exports",
          ],
        },
        {
          id: "cap-integrations",
          index: "04",
          title: "Integrations & Safe Data Migration",
          description:
            "Reliable links to your existing stack (e-commerce, accounting, logistics) and structured migration off spreadsheets or legacy tools.",
          highlights: [
            "Validated imports for SKU catalogs, clients, and open balances",
            "Documented APIs, webhooks, and fault-tolerant background queues",
            "Cloud deployment with automated daily backups and monitoring",
          ],
        },
      ],
    },
    process: {
      sectionLabel: "04 / Working process",
      title: "From current friction to a live operational system",
      subtitle:
        "A transparent cadence with verifiable weekly milestones and zero surprises at go-live.",
      deliverablePrefix: "Deliverable",
      steps: [
        {
          number: "01",
          title: "Operational Discovery & Mapping",
          duration: "1 week",
          description:
            "We walk through your actual stock, sales, invoicing, and reporting flows to pinpoint bottlenecks and prioritize high-leverage modules.",
          deliverable: "Process map, phased roadmap, and fixed-scope estimate",
        },
        {
          number: "02",
          title: "Architecture & Clickable Prototype",
          duration: "1–2 weeks",
          description:
            "We define the data model, tax/business rules, and core screens so your team can validate the workflow before full engineering starts.",
          deliverable: "Technical blueprint, database schema, and validated prototype",
        },
        {
          number: "03",
          title: "Iterative Modular Engineering",
          duration: "4–8 weeks",
          description:
            "Weekly builds deployed to a staging environment so your operators can test each module with realistic scenarios and give early feedback.",
          deliverable: "Working modules deployed continuously to staging",
        },
        {
          number: "04",
          title: "Migration, Training & Go-Live",
          duration: "1 week",
          description:
            "We migrate master data and balances, train each department, and stay hands-on during the first live days to guarantee a smooth cutover.",
          deliverable: "Production launch, technical docs, and evolutionary support plan",
        },
      ],
    },
    contact: {
      sectionLabel: "05 / Contact",
      title: "Let's discuss the system your operation needs",
      subtitle:
        "Share a brief summary of the workflow you want to streamline or modernize. I reply personally with an honest initial technical assessment.",
      directChannelsTitle: "Direct channels",
      responseTimeLabel: "Expected response time",
      responseTimeValue: "Under 24 business hours",
      linkedinCta: "Connect on LinkedIn",
      githubCta: "Inspect code on GitHub",
      emailCta: "Send a direct email",
      form: {
        nameLabel: "Full name",
        namePlaceholder: "e.g. Laura Méndez",
        emailLabel: "Work email",
        emailPlaceholder: "laura@company.com",
        companyLabel: "Company / Organization (optional)",
        companyPlaceholder: "e.g. Central Distribution Inc.",
        systemTypeLabel: "Primary system needed",
        systemTypes: {
          erp: "ERP / End-to-end management",
          stock: "Inventory & warehouse control",
          crm: "Commercial CRM & quoting",
          billing: "Invoicing & accounts receivable",
          custom: "Bespoke system / Integration",
        },
        budgetLabel: "Estimated budget (optional)",
        budgetOptions: [
          { value: "", label: "To be defined in discovery" },
          { value: "3k-7k", label: "USD 3,000 – 7,000" },
          { value: "7k-15k", label: "USD 7,000 – 15,000" },
          { value: "15k+", label: "USD 15,000+" },
        ],
        messageLabel: "Operational context",
        messagePlaceholder:
          "Briefly share approximate team size, number of warehouses or monthly invoices, and the first bottleneck you want solved...",
        submitButton: "Send technical inquiry",
        submittingButton: "Sending inquiry...",
        privacyNote:
          "Your information is used strictly to reply to this inquiry. No mailing lists or third-party sharing.",
        successTitle: "Inquiry received",
        successBodyFirestore:
          "Your message has been logged in my tracking system. I will get back to you via email shortly.",
        successBodyPreview:
          "Inquiry validated in local preview mode. For immediate contact, reach out directly on LinkedIn or email.",
        newMessageButton: "Send another inquiry",
        genericError:
          "We could not process your inquiry right now. Please try again or reach out directly via email.",
        rateLimitError:
          "Multiple recent submissions detected. Please wait a few minutes before trying again.",
        storageFirestoreBadge: "FIRESTORE",
        storagePreviewBadge: "PREVIEW MODE",
        referencePrefix: "REF",
        validation: {
          nameMin: "Please enter your name (at least 2 characters).",
          emailInvalid: "Please enter a valid email address.",
          companyMax: "Company name is too long.",
          systemTypeInvalid: "Please select a valid system type.",
          messageMin: "Please share a bit more detail (at least 15 characters).",
        },
      },
    },
    footer: {
      tagline:
        "Custom operational software engineering: ERP, multi-warehouse inventory, electronic invoicing, and B2B CRM.",
      navigationTitle: "Navigation",
      connectTitle: "Contact & profiles",
      builtWith: "Designed and engineered with a focus on operational clarity.",
      rights: "All rights reserved.",
    },
  },
};
