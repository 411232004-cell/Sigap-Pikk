// reCAPTCHA v3 — perlindungan login dari bot.
// Guarded: jika NEXT_PUBLIC_RECAPTCHA_SITE_KEY kosong, semua fungsi
// no-op dan login berjalan normal tanpa captcha.
"use client";

import { apiFetch } from "./api";

declare global {
  interface Window {
    grecaptcha?: { execute: (siteKey: string, opts: { action: string }) => Promise<string> };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
export const isRecaptchaConfigured = Boolean(SITE_KEY);

let loader: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Gagal memuat reCAPTCHA"));
      document.head.appendChild(s);
    });
  }
  return loader;
}

// Ambil token v3 (invisible — tanpa interaksi pengguna).
export async function getRecaptchaToken(action = "login"): Promise<string | null> {
  if (!isRecaptchaConfigured) return null;
  try {
    await loadScript();
    return await window.grecaptcha!.execute(SITE_KEY!, { action });
  } catch {
    return null;
  }
}

// Kirim token ke server untuk diverifikasi ke Google.
// Return null = lolos/skip; string = pesan error untuk ditampilkan.
export async function checkRecaptcha(action = "login"): Promise<string | null> {
  const token = await getRecaptchaToken(action);
  if (!token) return null; // tidak dikonfigurasi / gagal load -> jangan blokir user
  try {
    const res = await apiFetch("/api/verify-captcha", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, action }),
      retries: 1,
    });
    if (res.status === 503) return null; // server belum punya secret -> skip
    const body = await res.json().catch(() => ({}));
    return res.ok ? null : body.error || "Verifikasi keamanan gagal — coba lagi.";
  } catch {
    return null; // API tidak terjangkau -> jangan blokir login
  }
}
