// Utilitas ketahanan jaringan + pesan error ramah (Bahasa Indonesia).
// Dipakai oleh semua service layer (photos, comments, content).

// Pola hasil seragam untuk semua service: data XOR error — tanpa throw
// ke komponen, sehingga UI cukup cek `res.error`.
export type Result<T> = { data?: T; error?: string };

// Jalankan fungsi async dengan retry + exponential backoff.
// Cocok membungkus panggilan SDK (Firestore/Supabase) yang error
// sesaat karena jaringan. Error non-transien dilempar langsung.
export async function withRetry<T>(
  fn: () => Promise<T>,
  { retries = 2, delayMs = 600 }: { retries?: number; delayMs?: number } = {}
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (e) {
      lastError = e;
      if (attempt === retries || !isTransient(e)) break;
      await sleep(delayMs * 2 ** attempt);
    }
  }
  throw lastError;
}

// fetch dengan timeout (AbortController) + retry backoff.
// Melempar ApiError dengan pesan yang sudah ramah untuk ditampilkan.
export async function apiFetch(
  input: RequestInfo | URL,
  init: RequestInit & { timeoutMs?: number; retries?: number } = {}
): Promise<Response> {
  const { timeoutMs = 15000, retries = 2, ...rest } = init;

  const res = await withRetry(async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const r = await fetch(input, { ...rest, signal: controller.signal });
      // Error sisi server layak di-retry; 4xx tidak (kesalahan permanen)
      if (r.status >= 500) throw new ApiError(r.status, "Server sedang bermasalah, coba lagi nanti.");
      return r;
    } finally {
      clearTimeout(timer);
    }
  }, { retries });

  return res;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

// Error yang masuk akal untuk dicoba ulang: jaringan putus, timeout, 5xx.
// Error auth/permission/validasi TIDAK di-retry (hasilnya akan sama saja).
function isTransient(e: unknown): boolean {
  if (e instanceof ApiError) return e.status >= 500;
  if (e instanceof TypeError) return true; // fetch network failure
  if (e instanceof DOMException && e.name === "AbortError") return true;
  const code = (e as { code?: string })?.code || "";
  return ["unavailable", "deadline-exceeded", "resource-exhausted", "aborted"].includes(code);
}

// Terjemahkan error teknis menjadi pesan yang dimengerti pengguna.
export function friendlyError(e: unknown, fallback = "Terjadi kesalahan. Coba lagi nanti."): string {
  if (e instanceof ApiError) return e.message;
  const code = (e as { code?: string })?.code || "";
  const msg = e instanceof Error ? e.message : String(e ?? "");

  if (code === "permission-denied" || /permission|insufficient/i.test(msg))
    return "Akses ditolak — Anda tidak punya izin untuk aksi ini.";
  if (code === "unauthenticated" || /unauthenticated/i.test(msg))
    return "Sesi login berakhir — silakan login ulang.";
  if (isTransient(e) || /network|fetch|timeout|offline/i.test(msg))
    return "Koneksi bermasalah — periksa internet Anda lalu coba lagi.";
  if (/quota|storage/i.test(msg) && /exceed|limit/i.test(msg))
    return "Penyimpanan penuh — hubungi pengelola.";
  return fallback;
}
