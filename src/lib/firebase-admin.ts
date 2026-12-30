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
 * Strips accidental whitespace, trailing commas (when copied directly from
 * a JSON file), and matching outer quotes.
 */
function cleanEnvValue(raw: string): string {
  let value = raw.trim();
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
  const cleaned = cleanEnvValue(rawKey);
  return cleaned
    .replace(/\\\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\r\n/g, "\n");
}

function readFirebaseEnv(): FirebaseAdminEnv | null {
  const rawProjectId = process.env.FIREBASE_PROJECT_ID;
  const rawClientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!rawProjectId || !rawClientEmail || !rawPrivateKey) {
    return null;
  }

  const projectId = cleanEnvValue(rawProjectId);
  const clientEmail = cleanEnvValue(rawClientEmail);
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
      error instanceof Error ? error.message : "Unknown initialization error"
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
    // If Firestore was already initialized on this app instance, reuse it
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
