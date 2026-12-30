# Guía de Despliegue en Producción (Firebase + Resend + Vercel)

Esta guía detalla paso a paso cómo personalizar la landing page, conectar **Cloud Firestore** para registrar consultas reales desde `/api/contact`, activar notificaciones automáticas por email con **Resend** y publicar el proyecto `Nikilich2/sistemas-landing` en **Vercel**.

---

## Paso 1 · Personalizar tus datos reales en `src/data/portfolio.ts`

Antes de desplegar en producción, abrí [`src/data/portfolio.ts`](src/data/portfolio.ts) y actualizá el objeto `PROFILE_CONFIG`:

1. `name`: tu nombre completo o nombre de estudio.
2. `monogram`: iniciales de 2 letras para el monograma de la barra superior.
3. `role`, `location` y `availability`: ajustalos tanto en `es` como en `en`.
4. `links`:
   - `linkedin`: URL real de tu perfil de LinkedIn.
   - `github`: URL real de tu perfil de GitHub.
   - `email`: correo profesional de contacto directo.
   - `calendar`: enlace a tu agenda (Calendly, Cal.com o Google Calendar) para reservar charlas.
5. `siteUrl`: dominio final en producción (ej. `https://sistemas-landing.vercel.app` o tu dominio propio). Esta URL se usa para las tarjetas OpenGraph/LinkedIn.
6. Revisá también los 3 casos de éxito (`cafetería`, `belleza` e `inversiones`) en `PORTFOLIO_CONTENT` para reflejar tus resultados reales.

Luego guardá los cambios y subilos a tu repositorio en GitHub (`git add`, `git commit`, `git push`).

---

## Paso 2 · Crear proyecto Firebase, habilitar Firestore y publicar `firestore.rules`

El formulario guarda las consultas en la colección `leads` desde el servidor mediante **Firebase Admin SDK**. Así ninguna credencial ni acceso a la base de datos queda expuesto en el navegador.

### 2.1 Crear proyecto y base de datos Cloud Firestore

1. Ingresá a [Firebase Console](https://console.firebase.google.com/) y hacé clic en **Add project** (por ejemplo: `sistemas-landing-prod`).
2. En el menú lateral, entrá a **Build → Firestore Database** y hacé clic en **Create database**.
3. Elegí la región más cercana a tus clientes (por ejemplo, `southamerica-east1` o `us-east1`).
4. Seleccioná **Start in production mode** y confirmá.

### 2.2 Publicar las reglas de seguridad (`firestore.rules`)

1. Dentro de **Firestore Database**, abrí la pestaña **Rules**.
2. Copiá el contenido exacto del archivo `firestore.rules` de la raíz de este proyecto:
   ```rules
   rules_version = '2';

   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if false;
       }
     }
   }
   ```
3. Hacé clic en **Publish**.
   - **¿Por qué todo en `false`?** Porque los clientes web nunca leen ni escriben directamente en Firestore. Solo tu API serverless (`src/app/api/contact/route.ts`) escribe usando Firebase Admin SDK.

### 2.3 Generar la clave de Service Account

1. En Firebase Console, abrí el ícono de engranaje (**Project settings**) → pestaña **Service accounts**.
2. Hacé clic en **Generate new private key** y descargá el archivo `.json`.
   > ⚠️ **Seguridad:** Nunca subas este archivo `.json` al repositorio Git ni lo compartas públicamente.
3. Del archivo `.json` descargado, vas a tomar exactamente 3 valores:
   - `project_id` → variable `FIREBASE_PROJECT_ID`
   - `client_email` → variable `FIREBASE_CLIENT_EMAIL`
   - `private_key` → variable `FIREBASE_PRIVATE_KEY`

---

## Paso 3 · Configurar notificaciones por email con Resend (opcional)

Si querés recibir un correo inmediato cada vez que alguien completa el formulario:

1. Creá una cuenta gratuita en [Resend](https://resend.com/).
2. En **API Keys**, generá una clave con permiso de envío (`Sending access`) y guardala para `RESEND_API_KEY`.
3. Definí el remitente (`NOTIFICATION_FROM_EMAIL`):
   - **Para pruebas rápidas:** podés usar `Portfolio Sistemas <onboarding@resend.dev>` (Resend solo permite enviar a tu propio email de registro mientras no verifiques un dominio).
   - **Para dominio propio:** agregá tu dominio en **Resend → Domains**, cargá los registros DNS (SPF/DKIM) y usá por ejemplo `Portfolio Sistemas <contacto@tudominio.com>`.
4. Definí `NOTIFICATION_TO_EMAIL` con el correo donde querés recibir los avisos.
5. *(Opcional)* Si además preferís alertas en Slack, Discord, Make o n8n, podés cargar `NOTIFICATION_WEBHOOK_URL` con la URL HTTPS de tu webhook.

> Si no configurás Resend ni webhook, las consultas siguen guardándose normalmente en Firestore (`notified: false`) sin afectar la experiencia del visitante.

---

## Paso 4 · Importar `Nikilich2/sistemas-landing` en Vercel y configurar variables

1. Ingresá a [Vercel](https://vercel.com/) y hacé clic en **Add New → Project**.
2. Conectá tu cuenta de GitHub e importá el repositorio **`Nikilich2/sistemas-landing`**.
3. Verificá que Vercel detecte **Framework Preset: Next.js** (directorio raíz `./`).
4. Antes de desplegar, abrí la sección **Environment Variables** y agregá las siguientes variables (marcando **Production** y, si querés, **Preview**):

| Variable | Obligatoria | Ejemplo / Notas |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recomendada | `https://tu-dominio.vercel.app` (sin barra final) |
| `FIREBASE_PROJECT_ID` | Sí (producción) | `sistemas-landing-prod` |
| `FIREBASE_CLIENT_EMAIL` | Sí (producción) | `firebase-adminsdk-xxxxx@sistemas-landing-prod.iam.gserviceaccount.com` |
| `FIREBASE_PRIVATE_KEY` | Sí (producción) | Valor exacto de `private_key` del JSON, conservando los `\n` literales (`-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n`) |
| `RESEND_API_KEY` | Opcional | `re_xxxxxxxxx` |
| `NOTIFICATION_FROM_EMAIL` | Opcional | `Portfolio Sistemas <contacto@tudominio.com>` |
| `NOTIFICATION_TO_EMAIL` | Opcional | `tu-email@dominio.com` |
| `NOTIFICATION_WEBHOOK_URL` | Opcional | `https://hooks.slack.com/services/...` |

5. Hacé clic en **Deploy** y aguardá a que finalice el build.

---

## Paso 5 · Verificación post-despliegue

Una vez publicada la URL en Vercel, realizá estas comprobaciones rápidas:

1. **Formulario y conversiones end-to-end:** completá el formulario de contacto en `#contact` y probá el botón de tu agenda.
   - Si las variables de Firebase están bien configuradas, la tarjeta de confirmación mostrará **`GUARDADO EN FIREBASE`** (o **`SAVED IN FIREBASE`**) y un `REF` con el ID del documento.
   - En Firebase Console → **Firestore Database**, verificá las 2 colecciones:
     - `leads`: contiene el mensaje completo (`name`, `email`, `systemType`, `message`, `createdAt`).
     - `conversions`: registra cada `calendar_click` y `lead_submitted` para medir conversiones.
   - Si ves **`MODO PREVIEW`**, revisá que `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` y `FIREBASE_PRIVATE_KEY` estén cargadas en Production en Vercel y hacé un **Redeploy**.
2. **Notificación por email:** si configuraste Resend, verificá que haya llegado el correo con el resumen del lead y que al responder ("Reply") apunte al email del visitante (`reply_to`).
3. **Headers de seguridad:** comprobá los headers aplicados por `vercel.json` ejecutando:
   ```bash
   curl -I https://tu-dominio.vercel.app
   ```
   Deberías ver `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: strict-origin-when-cross-origin` y `permissions-policy`.
4. **Preview para LinkedIn:** pegá tu URL final en [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) para validar título, descripción e imagen OpenGraph.

---

## Desarrollo local

```bash
cp .env.example .env.local
npm install
npm run dev
```

En local podés probar todo el sitio sin configurar Firebase: el endpoint `POST /api/contact` valida todos los campos con Zod, aplica rate limiting y honeypot, y responde de forma transparente en modo `storage: "preview"`.

---

## Nota operativa sobre Rate Limiting en Serverless

El endpoint `POST /api/contact` incluye un limitador en memoria por IP (máximo 5 envíos cada 10 minutos) priorizando `x-vercel-forwarded-for` y `x-real-ip`. Para tráfico típico de un portfolio personal es suficiente; si el sitio escalara a alto volumen de consultas, se recomienda migrar el contador a un store distribuido como **Upstash Redis** o **Vercel KV**.
