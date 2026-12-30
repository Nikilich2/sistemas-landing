import {
  cert,
  getApp,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import {
  getFirestore,
  initializeFirestore,
  type Firestore,
} from "firebase-admin/firestore";

const FIREBASE_APP_NAME = "sistemas-landing-admin";

interface FirebaseAdminEnv {
  projectId: string;
  clientEmail: string;
  privateKey: string;
  databaseId?: string;
}

/**
 * Strips accidental whitespace, JSON key labels (e.g. `"project_id":`),
 * trailing commas, and matching outer quotes.
 */
function cleanEnvValue(raw: string, jsonKeyPrefix?: string): string {
  let value = raw.trim();
  if (jsonKeyPrefix) {
    const prefixRegex = new RegExp(`^["']?${jsonKeyPrefix}["']?\\s*:\\s*`, "i");
    value = value.replace(prefixRegex, "").trim();
  }
  if (value.endsWith(",")) {
    value = value.slice(0, -1).trim();
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value;
}

function normalizePrivateKey(rawKey: string): string {
  const cleaned = cleanEnvValue(rawKey, "private_key");
  return cleaned
    .replace(/\\\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n");
}

function readFromServiceAccountJson(): FirebaseAdminEnv | null {
  const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
  if (!rawJson) return null;

  try {
    const decoded = rawJson.startsWith("{")
      ? rawJson
      : Buffer.from(rawJson, "base64").toString("utf8");
    const parsed = JSON.parse(decoded) as Record<string, unknown>;
    const projectId =
      typeof parsed.project_id === "string" ? parsed.project_id.trim() : "";
    const clientEmail =
      typeof parsed.client_email === "string" ? parsed.client_email.trim() : "";
    const privateKey =
      typeof parsed.private_key === "string"
        ? normalizePrivateKey(parsed.private_key)
        : "";
    const databaseId = process.env.FIREBASE_DATABASE_ID
      ? cleanEnvValue(process.env.FIREBASE_DATABASE_ID)
      : undefined;

    if (!projectId || !clientEmail || !privateKey.includes("BEGIN PRIVATE KEY")) {
      return null;
    }

    return { projectId, clientEmail, privateKey, databaseId };
  } catch (err) {
    console.error(
      "[firebase-admin] Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON:",
      err instanceof Error ? err.message : "unknown"
    );
    return null;
  }
}

function readFirebaseEnv(): FirebaseAdminEnv | null {
  const fromJson = readFromServiceAccountJson();
  if (fromJson) return fromJson;

  const rawProjectId = process.env.FIREBASE_PROJECT_ID;
  const rawClientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!rawProjectId || !rawClientEmail || !rawPrivateKey) {
    return null;
  }

  const projectId = cleanEnvValue(rawProjectId, "project_id");
  const clientEmail = cleanEnvValue(rawClientEmail, "client_email");
  const privateKey = normalizePrivateKey(rawPrivateKey);
  const databaseId = process.env.FIREBASE_DATABASE_ID
    ? cleanEnvValue(process.env.FIREBASE_DATABASE_ID)
    : undefined;

  if (!projectId || !clientEmail || !privateKey.includes("BEGIN PRIVATE KEY")) {
    return null;
  }

  return {
    projectId,
    clientEmail,
    privateKey,
    databaseId: databaseId || undefined,
  };
}

/**
 * Returns non-secret structural diagnostics for server-side logs on auth errors.
 */
export function getFirebaseDiagnostics(): Record<string, unknown> {
  const env = readFirebaseEnv();
  if (!env) return { configured: false };
  const emailParts = env.clientEmail.split("@");
  return {
    configured: true,
    source: process.env.FIREBASE_SERVICE_ACCOUNT_JSON ? "json" : "individual_vars",
    projectId: env.projectId,
    clientEmailDomain: emailParts[1] ?? "invalid",
    clientEmailLooksValid:
      emailParts.length === 2 && emailParts[1].endsWith(".iam.gserviceaccount.com"),
    privateKeyLines: env.privateKey.split("\n").length,
    privateKeyHasBegin: env.privateKey.includes("-----BEGIN PRIVATE KEY-----"),
    privateKeyHasEnd: env.privateKey.includes("-----END PRIVATE KEY-----"),
    privateKeyLength: env.privateKey.length,
  };
}

/**
 * Returns true when all required Firebase Admin credentials are present.
 * Safe to call at runtime without throwing when env vars are missing.
 */
export function isFirebaseConfigured(): boolean {
  return readFirebaseEnv() !== null;
}

function getOrInitializeApp(): { app: App; databaseId?: string } | null {
  const env = readFirebaseEnv();
  if (!env) {
    return null;
  }

  const existing = getApps().find((app) => app.name === FIREBASE_APP_NAME);
  if (existing) {
    return { app: existing, databaseId: env.databaseId };
  }

  try {
    const app = initializeApp(
      {
        credential: cert({
          projectId: env.projectId,
          clientEmail: env.clientEmail,
          privateKey: env.privateKey,
        }),
        projectId: env.projectId,
      },
      FIREBASE_APP_NAME
    );
    return { app, databaseId: env.databaseId };
  } catch (error) {
    if (getApps().some((app) => app.name === FIREBASE_APP_NAME)) {
      return { app: getApp(FIREBASE_APP_NAME), databaseId: env.databaseId };
    }

    console.error(
      "[firebase-admin] Initialization failed:",
      error instanceof Error ? error.message : "Unknown initialization error",
      getFirebaseDiagnostics()
    );
    return null;
  }
}

let cachedDb: Firestore | null = null;

/**
 * Lazily returns a singleton Firestore instance configured with REST transport
 * (`preferRest: true`) for reliable execution on Vercel Serverless functions.
 */
export function getFirestoreDb(): Firestore | null {
  if (cachedDb) {
    return cachedDb;
  }

  const resolved = getOrInitializeApp();
  if (!resolved) {
    return null;
  }

  try {
    const db = resolved.databaseId
      ? initializeFirestore(
          resolved.app,
          { preferRest: true },
          resolved.databaseId
        )
      : initializeFirestore(resolved.app, { preferRest: true });
    cachedDb = db;
    return db;
  } catch (error) {
    try {
      const db = resolved.databaseId
        ? getFirestore(resolved.app, resolved.databaseId)
        : getFirestore(resolved.app);
      cachedDb = db;
      return db;
    } catch {
      console.error(
        "[firebase-admin] Firestore acquisition failed:",
        error instanceof Error ? error.message : "Unknown Firestore error"
      );
      return null;
    }
  }
}
