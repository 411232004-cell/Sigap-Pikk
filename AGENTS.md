# PIK PKK — Next.js App

Website PIK PKK Kelurahan Duri Selatan — Next.js 15 (App Router) + React 19 +
Tailwind CSS v4. Deploy target: **Vercel**. Backend: **Firebase** (Auth, Firestore,
Cloud Messaging) + **Supabase Storage** (foto galeri).

## Menjalankan

```bash
npm install        # sekali
npm run dev        # http://localhost:3000
npm run build      # produksi
```

Konfigurasi: salin `.env.local.example` → `.env.local`, isi kredensial Firebase
& Supabase. **Tanpa .env aplikasi tetap jalan** — semua integrasi "guarded"
(menonaktifkan diri, bukan error).

Catatan env:
- `NEXT_PUBLIC_SUPABASE_URL` harus URL dasar proyek saja (`https://xxxx.supabase.co`),
  TANPA `/rest/v1/`.
- Daftar admin dikelola di Firestore, koleksi `admins` — nama dokumen =
  email admin (huruf kecil). Tambah/hapus admin = buat/hapus dokumen di
  Firebase Console. `NEXT_PUBLIC_ADMIN_EMAILS` hanya cadangan darurat
  (boleh kosong).
- Firestore rules: salin isi `firestore.rules` (root repo) ke Firebase Console —
  default deny, `admins` hanya baca-diri, `contents` tulis khusus admin
  tervalidasi schema, `comments` create tervalidasi ketat.
- `firebase-admin.json` = service account JSON Firebase (server-only), dipakai
  `/api/photos` untuk verifikasi token admin di dev lokal. Untuk Vercel isi
  `FIREBASE_SERVICE_ACCOUNT_KEY` (JSON satu baris) + `SUPABASE_SERVICE_ROLE_KEY`.
  Sudah di-gitignore — JANGAN di-commit atau masuk `NEXT_PUBLIC_*`.

## Struktur

```
src/
  app/                    → route (App Router)
    layout.tsx            → shell: font Poppins, Providers, Navbar, Footer, BackToTop
    globals.css           → Tailwind v4 + dark variant + style navbar/tombol 3D
    page.tsx              → /        (Beranda)
    profil|kegiatan|konseling|data|berita|kontak/page.tsx
    pokja/[id]/page.tsx   → /pokja/1..4 (generateStaticParams)
    galeri/page.tsx       → galeri foto Supabase
    admin/page.tsx        → dashboard (AdminGate)
    admin/login/page.tsx  → form login Firebase Auth
  components/
    Navbar.tsx            → navbar FIXED di atas + menu mobile tombol 3D + dropdown Pokja
    ThemeToggle.tsx       → toggle siang/malam (next-themes, class strategy)
    api/photos/route.ts   → upload/hapus foto server-side (verifikasi token admin
                            + service key); 503 → client fallback upload langsung
    api/verify-captcha/route.ts → verifikasi reCAPTCHA v3 (secret server-only);
                            503 → client skip captcha
    error.tsx             → error boundary global (Coba Lagi / Beranda)
    not-found.tsx         → halaman 404
    PageContent.tsx       → render konten halaman + override Firestore + tombol Edit (admin)
    ContentEditorModal.tsx→ modal edit HTML (khusus admin)
    CommentSection.tsx    → komentar Helpdesk (orkestrasi form+list)
    comments/             → CommentForm, CommentList
    PhotoGallery.tsx      → galeri: guest lihat, admin upload/hapus
    PhotoCard.tsx         → satu kartu foto (next/image)
    admin/                → AdminGate, LoginForm, Dashboard
  content/pages/*.ts      → konten HTML per halaman (diekstrak dari situs lama)
  lib/
    api.ts                → Result<T>, apiFetch (timeout), withRetry (backoff),
                            friendlyError — dipakai semua service
    firebase.ts           → init guarded: auth, firestore, messaging (FCM token)
    supabase.ts           → client Supabase saja (guard)
    photos.ts             → service foto: validasi, retry, API-first + fallback
    photo-constraints.ts  → batasan file (5MB, mime) dipakai client & server
    comments.ts           → service komentar: validasi, sanitasi, fallback local
    content.ts            → override konten via collection Firestore "contents"
    server-admin.ts       → firebase-admin init + verifyAdminToken (SERVER ONLY)
    recaptcha.ts          → load grecaptcha v3, getRecaptchaToken, checkRecaptcha
    auth.tsx              → AuthProvider: guest vs admin (koleksi `admins` Firestore)
public/
  images/                 → aset bawaan (/images/...)
  firebase-messaging-sw.js→ SW notifikasi (config via query string saat register)
```

## Mode pengguna

- **Guest (default)** — lihat semua halaman, galeri, komentar; tidak ada tombol edit
- **Admin** — login via `/admin/login` (email+password ATAU Google sign-in
  Firebase Auth; email harus
  punya dokumen di koleksi Firestore `admins`). Admin mendapat: tombol "Edit Konten" di tiap
  halaman (simpan ke Firestore `contents/{pageId}.html`), upload/hapus foto di
  `/galeri` (Supabase bucket dari `NEXT_PUBLIC_SUPABASE_BUCKET`, saat ini `dokumentasi`), dashboard `/admin`

## Data layer

- `contents/{pageId}` (Firestore): override `html` per halaman — dipakai oleh
  PageContent; tombol "Reset ke Bawaan" mengosongkannya
- `comments` (Firestore): komentar Helpdesk; fallback localStorage `pkkComments`
- Supabase bucket `NEXT_PUBLIC_SUPABASE_BUCKET` (saat ini `dokumentasi`, publik,
  limit 5MB, MIME image-only — disetel via service key): file foto galeri

## Catatan migrasi konten

- Konten halaman masih berupa HTML mentah di `src/content/pages/*.ts` yang
  dirender via `dangerouslySetInnerHTML` — sengaja, agar bisa dioverride utuh
  dari Firestore. Saat konten distrukturkan jadi komponen React murni, pecah
  per-section dan simpan sebagai field terpisah di dokumen `contents`.
- Link internal memakai route nyata (`/profil`, `/pokja/1`).

## Firestore & Storage rules

- **Firestore**: salin `firestore.rules` ke console. Ringkas: `admins/{email}`
  get hanya untuk pemilik email (list/write dilarang — kelola via console),
  `contents` read publik + write khusus admin tervalidasi schema/ukuran,
  `comments` read publik + create tervalidasi (field, tipe, panjang) +
  update/delete khusus admin, semua koleksi lain ditolak.
- **Supabase Storage `photos`**: bucket publik (read bebas). Untuk tulis:
  - Jalur aman (disarankan): isi `SUPABASE_SERVICE_ROLE_KEY` → semua upload/
    delete lewat `/api/photos` yang memverifikasi token admin. Set policy
    bucket: SELECT publik, INSERT/UPDATE/DELETE tolak semua (service key
    melewati policy — tidak terpengaruh).
  - Fallback (tanpa service key): upload langsung dari browser pakai
    publishable key → butuh policy INSERT/DELETE untuk public/anon. Lebih
    longgar — batasi di policy ke bucket yang dipakai, mime `image/*`,
    ukuran ≤ 5MB.

## Tema & desain

- Dark mode: `next-themes` + `@custom-variant dark` di globals.css;
  override dark untuk konten HTML lama di selector `.dark .page-content`
- Gaya "3D" (btn-3d): gradient + inset highlight + shadow berlapis + efek tekan
