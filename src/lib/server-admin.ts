// Helper SERVER-SIDE untuk API route: verifikasi Firebase ID token
// + cek keanggotaan admin di Firestore (koleksi `admins`).
// Kredensial dibaca dari env FIREBASE_SERVICE_ACCOUNT_KEY (JSON string,
// untuk Vercel) atau file firebase-admin.json di root (dev lokal).
// Tidak pernah di-bundle ke client — file ini hanya diimport route handler.
import { readFileSync } from "fs";
import path from "path";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

let app: App | null = null;

export function getAdminApp(): App | null {
  if (app) return app;
  if (getApps().length) return (app = getApps()[0]);

  let credentials: Record<string, unknown> | null = null;
  const fromEnv = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
  try {
    credentials = fromEnv
      ? JSON.parse(fromEnv)
      : JSON.parse(readFileSync(path.join(process.cwd(), "firebase-admin.json"), "utf8"));
  } catch {
    return null; // belum dikonfigurasi
  }

  try {
    app = initializeApp({ credential: cert(credentials as Parameters<typeof cert>[0]) });
  } catch {
    return null;
  }
  return app;
}

export type AdminCheck =
  | { status: "ok"; email: string }
  | { status: "unconfigured" } // service account belum diisi
  | { status: "unauthorized" } // token hilang/tidak valid
  | { status: "forbidden" }; // login sah tapi bukan admin

// Verifikasi ID token + pastikan email terdaftar di koleksi `admins`.
export async function verifyAdminToken(authorization: string | null): Promise<AdminCheck> {
  const adminApp = getAdminApp();
  if (!adminApp) return { status: "unconfigured" };

  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
  if (!token) return { status: "unauthorized" };

  try {
    const decoded = await getAuth(adminApp).verifyIdToken(token);
    const email = decoded.email?.toLowerCase();
    if (!email) return { status: "unauthorized" };

    const doc = await getFirestore(adminApp).doc(`admins/${email}`).get();
    return doc.exists ? { status: "ok", email } : { status: "forbidden" };
  } catch {
    return { status: "unauthorized" };
  }
}
