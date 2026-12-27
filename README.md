# Muhammad Arya — Portfolio

Portfolio pribadi untuk menampilkan profil, keahlian, aktivitas, dan repositori GitHub publik. Dibangun dengan React, TypeScript, Vite, Tailwind CSS, dan Bun.

## Fitur

- Halaman profil, keahlian, pengalaman, lini masa belajar, dan kontak.
- Daftar repositori GitHub yang diperbarui melalui GitHub REST API.
- Pencarian, filter bahasa, pengurutan, serta tampilan grid dan daftar.
- Ringkasan statistik GitHub dan tautan langsung ke setiap repositori.
- Endpoint API serverless untuk Vercel dan Netlify, dengan cache dan penanganan batas permintaan.
- Tema gelap/terang, navigasi responsif, dan aksesibilitas keyboard.

## Persyaratan

- [Bun](https://bun.sh/) 1.4 atau lebih baru.
- Akun Vercel dan/atau Netlify untuk deployment.

## Menjalankan secara Lokal

```powershell
bun install
Copy-Item .env.example .env.local
bun run dev
```

Buka `http://localhost:3000`. Server pengembangan Vite juga menyediakan middleware lokal untuk endpoint GitHub.

Untuk menjalankan melalui runtime Vercel:

```powershell
bunx vercel dev
```

Endpoint Netlify tersedia sebagai Functions dan menggunakan handler API yang sama dengan Vercel.

## Konfigurasi Environment

Isi `.env.local` untuk pengembangan lokal. Tambahkan variabel yang sama pada pengaturan environment Vercel dan Netlify sesuai tabel. Jangan commit `.env.local`.

| Variabel | Target | Keterangan |
| --- | --- | --- |
| `GITHUB_USERNAME` | Server | Username yang dibaca oleh API. Default proyek: `MieeAyaam`. |
| `GITHUB_TOKEN` | Server | Opsional. Token hanya digunakan server; tidak diperlukan untuk repositori publik, tetapi dapat membantu batas permintaan. |
| `GITHUB_CACHE_TTL_SECONDS` | Server | Lama cache API dalam detik. Default: `300`. |
| `VITE_GITHUB_USERNAME` | Browser | Username yang ditampilkan di antarmuka. |
| `VITE_GITHUB_URL` | Browser | Tautan profil GitHub publik. |
| `VITE_CONTACT_EMAIL` | Browser | Alamat kontak yang ditampilkan di situs. |

Variabel berawalan `VITE_` tertanam dalam bundle browser dan harus dianggap publik. Jangan letakkan token atau rahasia lain di dalamnya. `.env.local` sudah dikecualikan dari Git.

## Endpoint GitHub

- `GET /api/github/repositories` — mengambil repositori publik dari `https://api.github.com/users/{GITHUB_USERNAME}/repos?sort=updated&per_page=100`, termasuk pagination jika diperlukan.
- `GET /api/github/repositories?refresh=1` — meminta sinkronisasi baru tanpa memakai cache yang masih berlaku.
- `GET /api/github/statistics` — alias kompatibilitas untuk endpoint repositori.
- `GET /api/github/contributions` — belum tersedia; endpoint mengembalikan status belum dikonfigurasi karena kalender kontribusi GraphQL belum diimplementasikan.

Repositori diurutkan berdasarkan pembaruan terbaru. Daftar mencerminkan hasil GitHub API; fork dan repositori arsip tidak dihapus oleh aplikasi.

## Deployment ke Vercel

1. Push proyek ke repository GitHub dan impor repository tersebut di Vercel.
2. Gunakan direktori proyek sebagai **Root Directory**. Vercel membaca `bun.lock` untuk memilih Bun.
3. Pastikan konfigurasi build menggunakan `bun run build` dan output `dist`; keduanya telah ditentukan di `vercel.json`.
4. Tambahkan variabel environment dari tabel di atas. Atur `GITHUB_USERNAME=MieeAyaam` untuk server dan `VITE_GITHUB_USERNAME=MieeAyaam` serta `VITE_GITHUB_URL=https://github.com/MieeAyaam` untuk frontend.
5. Deploy, lalu verifikasi `/api/github/repositories` dan halaman `/projects`.

`GITHUB_TOKEN` bersifat opsional untuk repositori publik. Jika digunakan, tambahkan sebagai variabel server-only pada Vercel dan jangan pernah menyimpan nilainya di repository atau variabel `VITE_*`.

## Deployment Cadangan ke Netlify

Netlify disiapkan sebagai deployment cadangan dengan konfigurasi di `netlify.toml`.

1. Di Netlify, pilih **Add new site → Import an existing project** dan hubungkan repository GitHub yang sama.
2. Gunakan direktori root sebagai **Base directory**. Konfigurasi mem-pin Bun 1.4.5, memasang dependency dari `bun.lock` dengan frozen lockfile, membangun dengan `bun run build`, menerbitkan `dist`, dan memakai Functions di `netlify/functions`.
3. Tambahkan variabel environment dari tabel sebelumnya di **Site configuration → Environment variables**. Variabel `GITHUB_TOKEN` bersifat opsional dan harus tetap server-only.
4. Deploy, lalu periksa halaman `/projects`, rute SPA seperti `/about`, dan endpoint `/api/github/repositories`.

Netlify Functions meneruskan ketiga endpoint GitHub ke handler API yang sama seperti Vercel. Redirect API diletakkan sebelum fallback SPA agar permintaan `/api/github/*` tidak dialihkan ke `index.html`. Security headers dasar juga disamakan dengan konfigurasi Vercel.

Jika Vercel mengalami gangguan, deploy Netlify tetap independen. Alihkan domain/DNS ke domain Netlify sebagai fallback; jangan mengandalkan redirect dari Vercel karena redirect itu ikut tidak tersedia saat Vercel down.

## Pemeriksaan

```powershell
bun run lint
bun test
bun run build
```

## Struktur Utama

```text
api/github/       Endpoint serverless GitHub
public/           Aset statis, favicon, dan sitemap
src/              Aplikasi React, komponen, data, dan tes
vercel.json       Pengaturan build, SPA rewrite, dan security headers
netlify.toml      Build Netlify, Functions, API rewrites, dan security headers
netlify/functions/ Adapter Functions Netlify untuk API GitHub
```
# Portofolio
# Portofolio
# Portofolio
