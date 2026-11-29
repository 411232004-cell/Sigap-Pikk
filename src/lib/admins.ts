// Service client untuk kelola daftar admin — semua lewat /api/admins
// (verifikasi token di server). 503 = server belum dikonfigurasi.
"use client";

import { apiFetch, type Result } from "./api";

async function call(
  method: "GET" | "POST" | "DELETE",
  idToken: string,
  email?: string
): Promise<Result<string[]>> {
  try {
    const res = await apiFetch("/api/admins" + (email ? `?email=${encodeURIComponent(email)}` : ""), {
      method,
      headers: {
        Authorization: `Bearer ${idToken}`,
        ...(method === "POST" ? { "Content-Type": "application/json" } : {}),
      },
      body: method === "POST" ? JSON.stringify({ email }) : undefined,
      retries: method === "GET" ? 1 : 0,
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) return { error: body.error || `Gagal (HTTP ${res.status}).` };
    return { data: body.emails ?? [] };
  } catch {
    return { error: "Tidak bisa menghubungi server — periksa koneksi." };
  }
}

export const listAdmins = (t: string) => call("GET", t);
export const addAdmin = (email: string, t: string) => call("POST", t, email);
export const removeAdmin = (email: string, t: string) => call("DELETE", t, email);
