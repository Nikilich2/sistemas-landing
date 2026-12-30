# Portfolio de Sistemas a Medida — Landing Simple en 4 Secciones

Landing page bilingüe (**ES / EN**) con soporte **Light / Dark Mode**, diseñada en lenguaje claro y directo para complementar tu perfil de **LinkedIn** y que cualquier dueño de negocio entienda qué resolvés sin necesidad de conocimientos técnicos.

## Estructura en 4 secciones

1. **Propuesta de valor (`Hero`):** gancho directo orientado a dejar atrás planillas y desorden, botón principal para agendar charla y 3 beneficios claros.
2. **Casos de éxito (`#cases`):** 3 casos breves con impacto medible en **Cafetería**, **Belleza y Estética**, e **Inversiones**.
3. **Stack tecnológico (`#stack`):** explicación en lenguaje simple de **React**, **Firebase** y **Vercel** enfocada en lo que gana el cliente (velocidad, seguridad y estabilidad).
4. **Acción y validación (`#contact`):** tarjeta destacada para reservar en tu agenda + formulario simple de contacto guardado en **Firebase Firestore** y registro de eventos de conversión (`leads` + `conversions` vía `/api/contact` y `/api/track`).

## Stack tecnológico

- **Frontend:** Next.js 16 (App Router) · React 19 · TypeScript (`strict`) · Vanilla CSS Modules
- **Base de datos y conversiones:** Firebase Firestore (Admin SDK) + validación con Zod + notificaciones opcionales con Resend
- **Hosting:** Vercel (zero-config desde GitHub)

## Inicio rápido

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Personalización y despliegue

1. Editá [`src/data/portfolio.ts`](src/data/portfolio.ts) con tu nombre, link de agenda (`calendar`), LinkedIn, GitHub y tus métricas reales.
2. Seguí **[DEPLOYMENT.md](./DEPLOYMENT.md)** para configurar Firebase Firestore y desplegar en Vercel.
