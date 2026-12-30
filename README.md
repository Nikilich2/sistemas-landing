# Sistemas de Gestión a Medida — Portfolio & Landing Page

Landing page bilingüe (**ES / EN**) con soporte **Light / Dark Mode**, diseñada como complemento profesional para **LinkedIn**, orientada a mostrar arquitectura y desarrollo de **sistemas de gestión a medida** (ERP modular, control de stock multi-depósito, facturación electrónica y CRM comercial).

## Características principales

- **Simulador interactivo en vivo (`#demo`):** 3 módulos funcionales que demuestran UX operativa y manejo de estado en tiempo real:
  - **Stock & Depósitos:** búsqueda instantánea, filtros por criticidad, ajuste rápido `+/-` con recálculo de valuación y alertas de reposición.
  - **Facturación:** selección de cliente (Factura A/B), ítems configurables, cálculo de subtotal/IVA 21%/total y emisión de comprobante.
  - **CRM & Pipeline:** avance de oportunidades entre etapas con recálculo en vivo de pipeline total y forecast ponderado.
- **Casos de estudio con arquitectura (`#cases`):** detalle técnico en modal accesible (*Desafío → Solución → Módulos → Arquitectura → Impacto*).
- **Contenido 100% editable y centralizado:** todo el perfil, links, métricas, proyectos y traducciones ES/EN viven en [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Contacto conectado a Firebase Firestore (`/api/contact`):** validación estricta con **Zod**, protección anti-spam (honeypot + rate limit por IP), persistencia segura vía **Firebase Admin SDK** y notificaciones opcionales por correo (Resend) o webhook.
- **Optimizado para LinkedIn y Vercel:** metadatos OpenGraph completos, tarjeta social dinámica `1200×630` (`/opengraph-image`) y headers de seguridad configurados en [`vercel.json`](vercel.json).

## Stack tecnológico

- **Frontend:** Next.js 16 (App Router) · React 19 · TypeScript (`strict`) · Vanilla CSS (Design Tokens + CSS Modules)
- **Backend y persistencia:** Next.js Route Handlers · Zod · Firebase Admin SDK (Firestore) · Resend / Webhook
- **Hosting:** Vercel (zero-config desde GitHub)

## Inicio rápido en local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abrí `http://localhost:3000` en tu navegador. Si todavía no configuraste las credenciales de Firebase, el formulario valida todo de punta a punta y opera en modo preview seguro sin romper la aplicación.

## Personalización y despliegue en producción

Seguí la guía paso a paso en **[DEPLOYMENT.md](./DEPLOYMENT.md)** para:
1. Reemplazar los datos placeholder en `src/data/portfolio.ts` (nombre, LinkedIn, GitHub, email y casos reales).
2. Configurar **Firebase Firestore**, publicar `firestore.rules` y generar la clave de Service Account.
3. Activar notificaciones por email con **Resend** (opcional).
4. Conectar este repositorio en **Vercel** y cargar las variables de entorno.
