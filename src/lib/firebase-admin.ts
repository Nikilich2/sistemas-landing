import {
  cert,
  getApp,
  getApps,
  initializeApp,
  type App,
} from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

const FIREBASE_APP_NAME = "sistemas-landing-admin";

interface FirebaseAdminEnv {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}

function normalizePrivateKey(rawKey: string): string {
  const trimmed = rawKey.trim();
  const unwrapped =
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
      ? trimmed.slice(1, -1)
      : trimmed;

  return unwrapped.replace(/\\n/g, "\n");
}

function readFirebaseEnv(): FirebaseAdminEnv | null {
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY?.trim();

  if (!projectId || !clientEmail || !rawPrivateKey) {
    return null;
  }

  const privateKey = normalizePrivateKey(rawPrivateKey);
  if (!privateKey.includes("BEGIN PRIVATE KEY")) {
    return null;
  }

  return {
    projectId,
    clientEmail,
    privateKey,
  };
}

/**
 * Returns true when all required Firebase Admin credentials are present.
 * Safe to call at runtime without throwing when env vars are missing.
 */
export function isFirebaseConfigured(): boolean {
  return readFirebaseEnv() !== null;
}

function getOrInitializeApp(): App | null {
  const existing = getApps().find((app) => app.name === FIREBASE_APP_NAME);
  if (existing) {
    return existing;
  }

  const env = readFirebaseEnv();
  if (!env) {
    return null;
  }

  try {
    return initializeApp(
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
  } catch (error) {
    // Fallback if another concurrent invocation already registered the named app
    if (getApps().some((app) => app.name === FIREBASE_APP_NAME)) {
      return getApp(FIREBASE_APP_NAME);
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
 * Lazily returns a singleton Firestore instance, or null when Firebase is not
 * configured (e.g. local development or preview deployments).
 */
export function getFirestoreDb(): Firestore | null {
  if (cachedDb) {
    return cachedDb;
  }

  const app = getOrInitializeApp();
  if (!app) {
    return null;
  }

  try {
    const db = getFirestore(app);
    cachedDb = db;
    return db;
  } catch (error) {
    console.error(
      "[firebase-admin] Firestore acquisition failed:",
      error instanceof Error ? error.message : "Unknown Firestore error"
    );
    return null;
  }
}
