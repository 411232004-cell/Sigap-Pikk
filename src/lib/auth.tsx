// Auth context: mode guest (publik) vs admin (login Firebase Auth).
// Admin dikenali lewat dokumen Firestore di koleksi `admins`
// (nama dokumen = email admin). NEXT_PUBLIC_ADMIN_EMAILS hanya
// cadangan darurat dan boleh dikosongkan.
"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { getDb, getFirebaseAuth, isFirebaseConfigured } from "./firebase";

const ADMIN_EMAILS = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

async function checkIsAdmin(email: string | null | undefined): Promise<boolean> {
  if (!email) return false;
  const normalized = email.toLowerCase();
  if (ADMIN_EMAILS.includes(normalized)) return true;
  const db = getDb();
  if (!db) return false;
  try {
    const snap = await getDoc(doc(db, "admins", normalized));
    return snap.exists();
  } catch {
    return false;
  }
}

type AuthState = {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState>({
  user: null,
  isAdmin: false,
  loading: true,
  configured: isFirebaseConfigured,
  signIn: async () => ({ error: "Firebase belum dikonfigurasi" }),
  signInWithGoogle: async () => ({ error: "Firebase belum dikonfigurasi" }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      setLoading(false);
      return;
    }
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setIsAdmin(await checkIsAdmin(u?.email));
      setLoading(false);
    });
  }, []);

  async function signIn(email: string, password: string) {
    const auth = getFirebaseAuth();
    if (!auth) return { error: "Firebase belum dikonfigurasi. Isi .env.local dulu." };
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      if (!(await checkIsAdmin(cred.user.email))) {
        await firebaseSignOut(auth);
        return { error: "Akun ini tidak terdaftar sebagai admin." };
      }
      return {};
    } catch {
      return { error: "Email atau password salah." };
    }
  }

  async function signInWithGoogle() {
    const auth = getFirebaseAuth();
    if (!auth) return { error: "Firebase belum dikonfigurasi. Isi .env.local dulu." };
    try {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider());
      if (!(await checkIsAdmin(cred.user.email))) {
        await firebaseSignOut(auth);
        return { error: "Akun Google ini tidak terdaftar sebagai admin." };
      }
      return {};
    } catch (e) {
      const code = (e as { code?: string })?.code || "";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request")
        return { error: "Popup login ditutup — silakan coba lagi." };
      return { error: "Login Google gagal — coba lagi." };
    }
  }

  async function signOut() {
    const auth = getFirebaseAuth();
    if (auth) await firebaseSignOut(auth);
  }

  return (
    <AuthContext.Provider
      value={{ user, isAdmin, loading, configured: isFirebaseConfigured, signIn, signInWithGoogle, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
