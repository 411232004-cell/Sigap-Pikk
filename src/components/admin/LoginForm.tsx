"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/lib/auth";
import { checkRecaptcha } from "@/lib/recaptcha";

export default function LoginForm() {
  const { signIn, signInWithGoogle, configured } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function attempt(action: "login" | "google_login", go: () => Promise<{ error?: string }>) {
    setLoading(true);
    setError("");
    const captchaError = await checkRecaptcha(action);
    if (captchaError) {
      setLoading(false);
      setError(captchaError);
      return;
    }
    const res = await go();
    setLoading(false);
    if (res.error) setError(res.error);
    else router.replace("/admin");
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    attempt("login", () => signIn(email, password));
  };
  const onGoogle = () => attempt("google_login", signInWithGoogle);

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white/95 dark:bg-slate-800/95 rounded-2xl shadow-xl border border-pink-100 dark:border-slate-700">
      <div className="text-center mb-6">
        <img src="/images/logo-pkk.png" alt="Logo PKK" className="h-14 mx-auto mb-3" />
        <h1 className="text-2xl font-bold text-pink-700 dark:text-pink-300">Login Admin</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Khusus pengurus PIK PKK untuk mengelola konten
        </p>
      </div>

      {!configured && (
        <p className="mb-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          Firebase belum dikonfigurasi — isi <code>.env.local</code> terlebih dahulu.
        </p>
      )}

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-pink-400 focus:border-transparent outline-none"
            placeholder="admin@email.com"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-pink-400 focus:border-transparent outline-none"
            placeholder="••••••••"
          />
        </div>

        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

        <button type="submit" disabled={loading} className="btn-3d w-full py-3 font-semibold disabled:opacity-60">
          {loading ? "Memeriksa…" : "Masuk"}
        </button>
      </form>

      <div className="flex items-center gap-3 my-5" aria-hidden="true">
        <span className="flex-1 h-px bg-gray-300 dark:bg-slate-600" />
        <span className="text-xs text-gray-400">atau</span>
        <span className="flex-1 h-px bg-gray-300 dark:bg-slate-600" />
      </div>

      <button
        type="button"
        onClick={onGoogle}
        disabled={loading}
        className="w-full py-3 rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 font-medium text-sm text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-3 disabled:opacity-60"
      >
        <svg className="w-5 h-5" viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/>
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
          <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.6-.4-3.9z"/>
        </svg>
        Masuk dengan Google
      </button>
    </div>
  );
}
