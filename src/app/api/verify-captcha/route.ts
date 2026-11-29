// POST /api/verify-captcha — verifikasi token reCAPTCHA v3 ke Google.
// Body: { token, action }. Jika RECAPTCHA_SECRET_KEY belum diisi -> 503
// (client skip captcha). Ambang skor 0.5 + action harus cocok.
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SCORE_THRESHOLD = 0.5;

export async function POST(req: NextRequest) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret)
    return NextResponse.json({ error: "reCAPTCHA server belum dikonfigurasi." }, { status: 503 });

  let body: { token?: string; action?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body bukan JSON yang valid." }, { status: 400 });
  }
  if (!body.token) return NextResponse.json({ error: "Token reCAPTCHA kosong." }, { status: 400 });

  const params = new URLSearchParams({ secret, response: body.token });
  let result: { success?: boolean; score?: number; action?: string; "error-codes"?: string[] };
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      signal: AbortSignal.timeout(8000),
    });
    result = await res.json();
  } catch {
    return NextResponse.json({ error: "Tidak bisa menghubungi Google reCAPTCHA." }, { status: 502 });
  }

  const actionOk = !body.action || result.action === body.action;
  if (!result.success || !actionOk || (result.score ?? 0) < SCORE_THRESHOLD) {
    return NextResponse.json(
      { error: "Aktivitas terdeteksi mencurigakan — coba lagi beberapa saat." },
      { status: 403 }
    );
  }
  return NextResponse.json({ ok: true, score: result.score });
}
