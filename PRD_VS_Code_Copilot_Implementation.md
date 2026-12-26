# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## VS Code Copilot — Frontend, Backend, Integration & Deployment

**Product:** Muhammad Arya — Personal Developer Portfolio  
**Document:** Engineering PRD / Implementation Specification  
**Version:** 1.0.0  
**Frontend:** React.js + Vite  
**Package Manager:** Bun  
**Styling:** Tailwind CSS + Shadcn UI  
**Deployment:** Vercel  
**Primary Integration:** GitHub REST API (+ GraphQL only when contribution data is required)  
**Development Environment:** VS Code + GitHub Copilot

---

## 1. Engineering Mission

VS Code Copilot bertindak sebagai senior frontend engineer, backend/serverless engineer, dan software architect untuk mengimplementasikan website Personal Developer Portfolio berdasarkan dua sumber yang saling melengkapi:

1. `PROJECT WEB PORTOFOLIO.docx` — kebutuhan produk, konten, fitur, dan spesifikasi awal.
2. Hasil design handoff Google AI Studio sesuai **PRD Google AI Studio — UI/UX Designer & Interactive Prototype** — sumber utama keputusan visual, layout, component variants, responsive rules, dan interaction behavior.

Implementasikan seluruh kebutuhan menjadi aplikasi yang berfungsi, modular, responsif, aman, mudah dirawat, dan siap production. Jangan berhenti pada tampilan statis. Semua tombol, filter, form, terminal, command palette, theme toggle, refresh, dan navigasi harus mempunyai perilaku nyata sesuai scope.

## 2. Product Overview

Portfolio ini merupakan pusat personal branding untuk memperkenalkan identitas Muhammad Arya, kemampuan teknis, proyek, perjalanan belajar, aktivitas GitHub publik, pendidikan, pengalaman/aktivitas, serta kanal komunikasi.

### 2.1 Objectives

1. Memperkenalkan identitas dan positioning pemilik website.
2. Menampilkan teknologi yang dipelajari dan digunakan.
3. Mendokumentasikan proyek pengembangan perangkat lunak.
4. Mengambil repository publik GitHub secara otomatis.
5. Menampilkan statistik GitHub dari data yang benar-benar tersedia.
6. Menampilkan pendidikan, aktivitas relevan, dan learning journey.
7. Menyediakan contact form yang aman.
8. Membentuk personal branding sebagai IT enthusiast dan aspiring developer.
9. Menjaga keamanan, performa, aksesibilitas, SEO, dan responsivitas.
10. Menyediakan fondasi yang mudah dikembangkan.

### 2.2 Target Audience

Recruiter/individu teknologi, software developer, programmer, IT enthusiast, komunitas teknologi, institusi pendidikan, dan pengunjung yang ingin melihat proyek pemilik website.

## 3. Source-of-Truth & Design Handoff

### 3.1 Urutan Prioritas

1. Kebutuhan fungsional, keamanan, dan konten dalam PRD engineering ini.
2. Design handoff Google AI Studio untuk keputusan visual dan perilaku UI.
3. `PROJECT WEB PORTOFOLIO.docx` sebagai sumber kebutuhan awal.
4. Keputusan teknis engineer yang tidak bertentangan dengan ketiganya, wajib didokumentasikan.

### 3.2 Aturan Implementasi Desain

- Jangan mengganti desain dengan template dashboard/portfolio generik.
- Jangan menghilangkan section atau fitur yang tercantum dalam PRD.
- Jangan mengubah token warna, typography, spacing, radius, atau motion tanpa alasan dan dokumentasi.
- Bila hasil design handoff tidak mencakup suatu state, implementasikan dengan mengikuti design system dan catat asumsi.
- Jangan mengarang aset, konten, statistik, atau repository. Laporkan aset yang belum tersedia dan gunakan fallback yang jelas.
- Implementasikan desktop, tablet, dan mobile; jangan hanya mengecilkan layout desktop.

## 4. Technology Stack

### 4.1 Core

- React.js.
- Vite.
- JavaScript ES Modules (gunakan TypeScript hanya bila diputuskan sebelum inisiasi dan konsisten di seluruh proyek; default dokumen ini JavaScript).
- HTML5 dan CSS3.

### 4.2 Styling & UI

- Tailwind CSS.
- Shadcn UI untuk komponen yang memang dibutuhkan.
- CSS Variables/design tokens.
- Custom CSS seperlunya.

### 4.3 Animation & Icons

- Motion for React.
- React Bits untuk komponen/efek terpilih.
- CSS transitions untuk interaksi sederhana.
- Intersection Observer API bila dibutuhkan untuk reveal yang efisien.
- Lucide React.
- Simple Icons untuk logo teknologi bila sesuai.

### 4.4 Data & Backend

- GitHub REST API.
- GitHub GraphQL API hanya untuk contribution calendar bila memang dibutuhkan.
- Vercel Functions (Node.js runtime) untuk server-side endpoints.
- Fetch API; Octokit bersifat opsional.
- Email provider melalui server-side API untuk contact form.

### 4.5 Development & Deployment

- Bun sebagai package manager utama.
- Git dan GitHub.
- Visual Studio Code + GitHub Copilot.
- Vercel untuk deployment.

### 4.6 Taste Skill

Jalankan perintah berikut untuk memasang Taste Skill:

```bash
npx skills add Leonxlnx/taste-skill
```

Baca instruksi skill setelah instalasi dan terapkan prinsip Anti AI Slop, intentional visual hierarchy, consistent spacing, thoughtful typography, meaningful animations, high-quality component composition, serta clean and maintainable implementation.

Gunakan Bun untuk dependency dan script proyek setelah konfigurasi:

```bash
bun install
bun add <package-name>
bun run dev
bun run build
```

`npx` di atas khusus untuk perintah instalasi Taste Skill yang diminta. Jangan gunakan npm untuk mengelola dependency aplikasi setelah Bun dikonfigurasi.

## 5. Product Scope & Site Map

### 5.1 Main Sections

1. Home / Hero.
2. About.
3. Skills & Technologies.
4. Projects (Featured Projects + Latest Repositories).
5. GitHub Overview & Statistics.
6. Experience & Education.
7. Learning Timeline.
8. Contact.
9. Footer.

### 5.2 Additional Pages

- `/projects/:slug` — project detail.
- `*` — 404 Not Found.
- `/privacy` — hanya bila ada pengumpulan/pemrosesan data pengunjung yang memerlukan kebijakan privasi.

Gunakan navigasi berbasis section untuk halaman utama. Detail proyek harus memiliki URL yang dapat dibagikan. Pilih routing yang kompatibel dengan Vite/Vercel dan pastikan deep link berfungsi melalui konfigurasi rewrite yang benar.

## 6. Content & Data Requirements

### 6.1 Profile

Buat data profil terpusat, misalnya `src/data/profile.js`, yang menyimpan nama tampilan, role, intro, bio, education, current focus, philosophy, dan social links.

Gunakan positioning:

- Name: Muhammad Arya.
- Role: IT Enthusiast & Aspiring Developer.
- Headline draft: “Building Ideas Into Meaningful Digital Experiences.”

Biografi awal menggunakan versi utama dari dokumen sumber. Konten harus mudah diedit tanpa mengubah struktur React. Bila pemilik memilih versi biografi yang menyebut institusi pendidikan, tampilkan hanya informasi yang memang disetujui untuk dipublikasikan. Jangan tampilkan alamat rumah, nomor identitas, data sensitif, atau informasi pribadi yang tidak relevan.

### 6.2 Skills Data

Kelompokkan data melalui file konfigurasi terpisah:

- Programming Languages: Python, JavaScript, C, C++, Rust, Lean.
- Web: HTML5, CSS3, SQL.
- Frontend: React, Vite, Tailwind CSS, Shadcn UI.
- Backend & Integration: Node.js, Bun, Flask, Firebase, Supabase, REST API, JSON, Serverless Functions.
- AI: API integration, LLM, AI Agent.
- Tools & Environment: Git, GitHub, VS Code, Linux Shell/Bash, Windows, ADB.
- Embedded: Arduino/microcontroller.
- Other interests: UI/UX, application/system security, OS optimization, automation, digital product development, technology research.

Jangan menampilkan persentase kemahiran yang tidak mempunyai metode pengukuran. Data skills harus dapat dikelola melalui file data.

### 6.3 Education, Experience, Learning Timeline

Education fields: institution, education level, study period, description.

Experience/activity type dapat mencakup personal projects, organization activities, technology-related activities, collaborative projects, dan open-source contributions. Jangan menyebut kegiatan proyek personal sebagai pekerjaan formal.

Learning timeline mencakup programming fundamentals, Python development, web development, React ecosystem, dan software development. Data dapat diedit melalui file konfigurasi.

### 6.4 Project Data Model

Setiap featured project setidaknya mempunyai:

- `id`, `slug`, `name`, `shortDescription`, `overview`.
- `problem`, `objectives`, `solution`, `features`.
- `technologies[]`, `status`, `featured`.
- `thumbnail`, `screenshots[]`.
- `repositoryUrl`, `liveDemoUrl` (nullable).
- `challenges`, `createdAt`, `updatedAt` (bila tersedia).

Featured Projects dikelola manual melalui konfigurasi lokal. Latest Repositories diambil dari GitHub API. Jangan mencampur data manual unggulan dan data API sehingga featured project hilang saat urutan repository berubah.

## 7. Frontend Architecture

Gunakan struktur modular dan scalable. Struktur berikut adalah baseline dan boleh disesuaikan jika pemisahan tanggung jawab tetap terjaga:

```text
muhammad-arya-portfolio/
├── api/
│   ├── github/
│   │   ├── repositories.js
│   │   ├── statistics.js
│   │   └── contributions.js
│   └── contact.js
├── public/
│   ├── images/
│   ├── icons/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── cards/
│   │   └── shared/
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── GitHub.jsx
│   │   ├── Experience.jsx
│   │   └── Contact.jsx
│   ├── features/
│   │   ├── github/{components,hooks,services,utils}/
│   │   ├── terminal/
│   │   ├── command-palette/
│   │   └── contact/
│   ├── data/
│   │   ├── profile.js
│   │   ├── skills.js
│   │   ├── projects.js
│   │   ├── experience.js
│   │   └── navigation.js
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

Pisahkan UI, data, service/API client, hooks, dan utilities. Hindari satu komponen besar yang menangani seluruh website.

## 8. Design System Implementation

Implementasikan design handoff sebagai CSS variables/design tokens untuk:

- Color tokens: background, surface, elevated surface, primary, secondary, text, border, success, error.
- Typography: Geist Sans/Inter dan Geist Mono.
- Spacing scale.
- Border radius.
- Shadows/elevation.
- Breakpoints/container widths.
- Motion duration/easing.
- Focus ring, z-index, and interaction states.

Baseline dark palette:

| Token | Hex |
|---|---|
| Background | `#080B16` |
| Surface | `#111827` |
| Surface Elevated | `#1E293B` |
| Primary | `#6366F1` |
| Secondary | `#818CF8` |
| Text Primary | `#F8FAFC` |
| Text Secondary | `#94A3B8` |
| Border | `#263244` |
| Success | `#22C55E` |
| Error | `#EF4444` |

Jika Google AI Studio menyerahkan token yang lebih final, ikuti handoff tersebut selama tetap memenuhi kebutuhan kontras dan aksesibilitas. Gunakan CSS variables agar tema mudah diperbarui.

## 9. Functional Requirements — Frontend

### 9.1 Navbar

- Personal logo.
- Navigation links.
- Active-section indicator.
- Theme toggle.
- Responsive mobile menu.
- Smooth scrolling.
- Sticky positioning bila sesuai.
- Mobile menu menutup setelah navigasi.
- Focus state dan keyboard support.

### 9.2 Hero

Tampilkan greeting, full name, professional headline, short intro, profile image/avatar, Explore Projects CTA, Contact Me CTA, GitHub profile link, dan social links. Gunakan Motion untuk animasi masuk yang ringan. Konten harus tersedia meskipun animasi dimatikan.

### 9.3 About

Tampilkan biography, education, programming interests, learning journey, development philosophy, career objectives, dan current learning focus. Konten berasal dari `profile.js` atau data terstruktur lain, bukan hardcoded dalam layout.

### 9.4 Skills

Tampilkan kelompok teknologi berdasarkan kategori. Sumber data dari file terpisah. Jangan menambahkan skill level atau persentase fiktif.

### 9.5 Project Showcase

Tampilkan Featured Projects dan Latest Repositories secara terpisah. Setiap card memuat nama, thumbnail/fallback, deskripsi, badges teknologi, repository URL, live demo bila tersedia, status, dan featured indicator.

Implementasikan project detail dengan overview, problem, objectives, solution, features, tech stack, challenges, screenshots, repository, demo, dan status. Sembunyikan blok yang memang tidak mempunyai data daripada membuat konten palsu.

### 9.6 GitHub Section

Integrasikan UI dengan service layer yang memanggil endpoint backend internal. Tampilkan profil, repository, statistik, language breakdown, activity, waktu sinkronisasi, serta manual refresh.

Sediakan state:

- Loading.
- Success.
- Empty repositories.
- User not found.
- Rate limit.
- Network/server failure.
- Invalid response.
- Cached fallback.
- Manual refresh in progress.

### 9.7 Experience & Education

Implementasikan timeline yang dapat menampilkan pendidikan, aktivitas organisasi, proyek personal, kegiatan teknologi, kolaborasi, dan open-source. Gunakan file data.

### 9.8 Learning Timeline

Implementasikan perjalanan belajar berdasarkan periode/kategori dengan data dari file terpisah.

### 9.9 Contact

Fields: name, email, subject, message. Terapkan validasi client-side untuk UX dan validasi ulang di server. Tampilkan inline errors, loading, success/failure notification, dan disabled state saat submit berjalan. Jangan mengirim pesan dua kali akibat double-click.

### 9.10 Theme Toggle

- Dark mode default.
- Light mode alternatif.
- Simpan preferensi melalui localStorage.
- Hindari flash tema yang salah saat initial load.
- Pastikan semua komponen mendukung kedua tema.
- Jangan menyimpan informasi sensitif dalam localStorage.

### 9.11 Interactive Terminal

Command yang diperbolehkan: `help`, `about`, `skills`, `projects`, `github`, `contact`, `clear`.

Terminal hanya melakukan aksi internal yang telah di-whitelist: menampilkan informasi atau navigasi ke section. **Jangan pernah menjalankan OS command, shell command, arbitrary JavaScript, atau command yang dikirim pengguna ke server.** Tangani command tidak dikenal dengan pesan bantuan. Pastikan terminal bukan satu-satunya cara mengakses navigasi.

### 9.12 Command Palette

Shortcut `Ctrl + K` (dan `Cmd + K` pada macOS bila diakomodasi). Fungsi: navigate to sections, open GitHub, open projects, change theme, open contact. Implementasikan keyboard navigation, focus trap yang benar, Escape-to-close, empty result, dan accessible labels.

### 9.13 Project Filtering & Sorting

Filter kategori dan bahasa. Bahasa diturunkan secara dinamis dari repository yang tersedia. Sorting:

- Recently Updated.
- Recently Created.
- Most Stars.
- Most Forks.
- Alphabetical.

Tambahkan reset filters dan empty state. Jangan menganggap semua bahasa akan selalu tersedia.

### 9.14 Download CV

Tampilkan tombol hanya jika PDF tersedia. Gunakan file yang disetujui pemilik. Jangan membuat tautan mati.

### 9.15 Animations

Gunakan Motion for React dan React Bits secara selektif untuk hero entrance, scroll reveal, card hover, section transition, background motion, dan button interaction. Animasi ringan, tidak menghambat akses, dan menghormati `prefers-reduced-motion`.

### 9.16 Notifications

Gunakan Sonner atau pola notifikasi setara untuk contact success/error, GitHub refresh success/error, dan feedback umum. Error penting tetap ditampilkan inline, bukan hanya toast yang menghilang.

## 10. GitHub Integration — Backend Requirements

### 10.1 Source & Username Configuration

GitHub username harus dapat diganti lewat konfigurasi terpusat/environment configuration, tanpa mengubah banyak file. Gunakan konfigurasi server-side sebagai sumber utama untuk endpoint backend.

### 10.2 Repository Endpoint

Gunakan GitHub REST API public endpoint:

```http
GET https://api.github.com/users/{username}/repos?sort=updated&direction=desc&per_page=100
```

Implementasikan pagination dengan benar apabila jumlah repository melebihi batas per halaman. Ikuti pagination links/headers dari API; jangan menganggap 100 repository pertama sebagai keseluruhan akun.

### 10.3 Repository Fields

Ambil/normalisasikan field yang relevan:

- `id`
- `name`
- `full_name`
- `description`
- `html_url`
- `homepage`
- `language`
- `stargazers_count`
- `forks_count`
- `watchers_count`
- `topics`
- `created_at`
- `updated_at`
- `pushed_at`
- `license`
- `fork`
- `archived`
- `visibility`

Gunakan field yang benar-benar tersedia dari response. Normalisasikan nullable values tanpa membuat data palsu.

**Catatan statistik:** pastikan definisi watchers dipahami sebelum menampilkannya sebagai metrik terpisah dari stars. Bila endpoint/API memberikan nilai yang sama atau tidak menyediakan definisi yang berbeda, jangan menampilkan dua angka yang seolah-olah berbeda. Bila perlu jumlah subscriber/watchers yang berbeda, gunakan sumber endpoint/field yang memang mendukungnya dan dokumentasikan batasan request.

### 10.4 Automatic Synchronization & Cache

Ketentuan:

1. Ambil data saat aplikasi membutuhkan data.
2. Gunakan cache agar tidak terus request ke GitHub.
3. Default cache TTL: **300 detik (5 menit)**.
4. Setelah cache expired, data dapat diperbarui pada request berikutnya.
5. Sediakan manual refresh.
6. Tampilkan waktu sinkronisasi terakhir.
7. Tampilkan loading dan error state.
8. Sediakan cached fallback jika upstream gagal dan cache tersedia.
9. Jangan melakukan polling tanpa kebutuhan.
10. Terapkan timeout dan penanganan rate limit.
11. Jangan biarkan request refresh bersamaan membanjiri GitHub.

Untuk deployment serverless, pilih strategi cache yang cocok dengan sifat instance Vercel. Cache in-memory boleh menjadi optimasi best-effort, tetapi jangan menganggapnya persisten atau shared antar-instance. Bila cache lintas instance diperlukan, pilih storage/cache eksternal dan dokumentasikan konfigurasi serta biayanya. Jangan menambah database jika tidak dibutuhkan oleh scope.

### 10.5 Filtering & Exclusion

Sediakan filter All dan bahasa yang tersedia secara dinamis, termasuk JavaScript, TypeScript, Python, HTML, CSS, Other bila terdapat pada data. Sorting: Recently Updated, Recently Created, Most Stars, Most Forks, Alphabetical.

Default Latest Repositories mengecualikan fork dan archived repositories, tetapi keduanya dapat diaktifkan lewat konfigurasi. Beri opsi exclude repository berdasarkan nama atau full name. Sediakan Featured Repository list manual sehingga repository pilihan tetap tampil meskipun metadata/urutan pembaruan berubah.

### 10.6 Suggested Internal API Contracts

Gunakan endpoint internal berikut atau alternatif yang setara dan didokumentasikan:

- `GET /api/github/repositories` — repository ternormalisasi, pagination metadata, sync timestamp, cache status.
- `GET /api/github/statistics` — agregasi statistik dan language breakdown dari data yang berhasil diambil.
- `GET /api/github/contributions` — contribution calendar jika GitHub GraphQL telah dikonfigurasi.

Struktur response harus konsisten, misalnya `{ data, meta, error }`. Sertakan status code yang tepat, content type JSON, timeout, dan error message yang aman. Jangan mengirim stack trace atau secret ke client.

### 10.7 Contribution Graph

- GitHub GraphQL memerlukan autentikasi.
- Token disimpan hanya pada environment variable server.
- Token tidak boleh masuk bundle/client/network response.
- Gunakan least privilege dan scope minimum yang diperlukan.
- Bila kontribusi tidak tersedia, tampilkan pesan alternatif dan link ke profil GitHub.
- Jangan membuat contribution data sintetis.

### 10.8 Statistics Accuracy

Tampilkan total public repositories berdasarkan pagination/count yang benar; stars dan forks berdasarkan agregasi response yang lengkap; language breakdown dari repository yang relevan; activity berdasarkan metadata aktual. Jika API mengembalikan partial result atau rate limit, tandai data sebagai partial/stale dan jangan mengklaimnya sebagai total final.

## 11. Contact Backend & Privacy

### 11.1 Contact Endpoint

Gunakan Vercel Function seperti `POST /api/contact` untuk menerima form dan mengirim email melalui provider yang dipilih. EmailJS dapat dipertimbangkan untuk integrasi sederhana, tetapi pilihan utama adalah server-side email provider agar secret tidak ada di frontend.

### 11.2 Validation

Validasi di client dan server:

- Semua field wajib diisi kecuali bila spesifikasi final menyatakan sebaliknya.
- Email harus valid.
- Subject dan message memiliki batas panjang.
- Trim whitespace.
- Tolak payload kosong atau tipe data salah.
- Escape/encode output sesuai konteks; jangan render input mentah sebagai HTML.
- Berikan response error yang aman dan mudah dipahami.

### 11.3 Anti-spam

Terapkan rate limiting pada endpoint, honeypot atau mekanisme anti-bot yang proporsional, ukuran payload maksimal, dan validasi origin bila sesuai. Jangan membuat layanan contact form dapat digunakan sebagai open relay.

### 11.4 Privacy

Kumpulkan data sesedikit mungkin. Jelaskan bagaimana pesan digunakan bila contact form aktif. Jangan meminta alamat rumah, nomor identitas, atau informasi sensitif. Privacy Policy dibuat jika ada pengumpulan/pemrosesan data yang membutuhkan penjelasan.

## 12. Environment Variables & Configuration

### 12.1 Example `.env.example`

```env
# Public-safe application configuration
VITE_APP_NAME="Muhammad Arya Portfolio"

# Server-side configuration
GITHUB_USERNAME="YOUR_GITHUB_USERNAME"
GITHUB_TOKEN="" # optional; server-only, needed only for authenticated GraphQL features
EMAIL_SERVICE_API_KEY=""
CONTACT_TO_EMAIL=""

# Optional server configuration
GITHUB_CACHE_TTL_SECONDS="300"
CONTACT_RATE_LIMIT_WINDOW_SECONDS="60"
CONTACT_RATE_LIMIT_MAX_REQUESTS="5"
```

Sesuaikan nama variable dengan provider email dan strategi cache/rate-limit yang benar-benar dipilih. `.env.example` hanya berisi placeholder.

### 12.2 Rules

- Variable dengan prefix `VITE_` dapat diakses frontend; jangan pernah menaruh secret di dalamnya.
- GitHub token, email API key, SMTP credentials, dan secret lainnya hanya untuk server runtime.
- Jangan commit `.env` ke repository.
- Pastikan `.gitignore` mengabaikan file env lokal.
- Jangan mencetak secret pada log.
- Validasi environment saat startup/request dan berikan error konfigurasi yang aman.

### 12.3 Central Configuration

Buat konfigurasi terpusat untuk:

- Site name, role, social links.
- GitHub username.
- Repository limit/pagination behavior.
- Cache TTL.
- Include/exclude forks and archived.
- Excluded repository list.
- Featured repository list.
- Feature flags: GitHub integration, statistics, contribution graph, terminal, command palette, contact form, CV download.

Pisahkan konfigurasi publik dari konfigurasi rahasia server.

## 13. Security Requirements

### 13.1 GitHub

- Public repository endpoint tidak membutuhkan token; prioritaskan tanpa token untuk data publik.
- Jangan memasukkan Personal Access Token ke frontend.
- Token GraphQL hanya di server-side environment.
- Terapkan least privilege.
- Validasi username dan parameter request.
- Batasi request ke serverless endpoints.
- Handle rate limit dan timeout.

### 13.2 Frontend

- Hindari `dangerouslySetInnerHTML`; bila tidak terhindarkan, sanitasi dengan library tepercaya.
- Validasi semua input di server, bukan hanya client.
- Jangan simpan data sensitif di localStorage.
- Gunakan HTTPS di production.
- Hindari menampilkan error internal/stack trace.
- Terapkan security headers yang sesuai (misalnya content type protection, frame policy, referrer policy, dan CSP yang diuji).
- Batasi external scripts dan dependency yang tidak diperlukan.
- Jangan memasukkan secret ke source map publik.

### 13.3 API & Contact

- Batasi request method dan content type.
- Validasi ukuran payload.
- Terapkan rate limiting dan anti-spam.
- CORS/origin policy hanya jika dibutuhkan; jangan membuka akses luas tanpa alasan.
- Jangan membuat terminal website menjadi remote shell.
- Jangan pernah mengeksekusi string command dari pengguna.

### 13.4 Personal Privacy

Jangan mempublikasikan alamat rumah, nomor identitas, atau informasi pribadi yang tidak relevan. Sediakan kontrol agar pemilik dapat menghapus/mengubah data publik melalui file konfigurasi.

## 14. SEO, Metadata & Social Sharing

Implementasikan:

- Page title.
- Meta description.
- Open Graph metadata.
- Twitter Card metadata.
- Canonical URL.
- Favicon.
- `sitemap.xml`.
- `robots.txt`.
- Semantic HTML.
- JSON-LD Person structured data.

Metadata awal:

**Title:** `Muhammad Arya | IT Enthusiast & Developer`  
**Description:** `Personal portfolio of Muhammad Arya, showcasing software development projects, programming skills, and technology interests.`

Open Graph image harus menggunakan aset branding sendiri. Pastikan metadata dapat dibaca crawler. Karena aplikasi memakai React + Vite, evaluasi kebutuhan prerender/static metadata untuk halaman utama dan project detail agar metadata tidak hanya muncul setelah DOM dimanipulasi JavaScript. Dokumentasikan pilihan implementasi dan verifikasi hasil production.

## 15. Performance Requirements

Target Lighthouse:

- Performance: 90+.
- Accessibility: 90+.
- Best Practices: 90+.
- SEO: 90+.

Implementasikan:

- Lazy loading images.
- Responsive image sizing.
- Code splitting bila bermanfaat.
- Dynamic imports untuk fitur berat (terminal/command palette) bila tepat.
- Efficient React rendering.
- API caching.
- Optimized images/assets.
- Font optimization.
- Minimal dependency usage.
- Hindari layout shift.
- Batasi animasi berat dan efek background.

Jangan mengorbankan aksesibilitas demi animasi atau visual.

## 16. Responsive Requirements

| Target | Width |
|---|---|
| Mobile | 320–767 px |
| Tablet | 768–1023 px |
| Desktop | 1024–1439 px |
| Large Desktop | 1440 px ke atas |

Wajib: mobile navigation, responsive cards, fluid typography, image scaling, no horizontal overflow, touch-friendly controls, consistent spacing, readable GitHub data, dan form yang nyaman digunakan. Verifikasi pada ukuran kecil mulai 320 px.

## 17. Error Handling

### 17.1 GitHub API

- Loading.
- Empty repositories.
- User not found.
- Rate limit exceeded.
- Network failure.
- Server/upstream failure.
- Invalid response.
- Partial pagination/data.
- Cached fallback.
- Refresh failure/success.

### 17.2 Contact Form

- Invalid email.
- Missing fields.
- Message too long.
- Submission failure.
- Submission success.
- Rate limit / spam rejection.
- Email provider unavailable.

### 17.3 General Website

- Unexpected application error.
- Missing/broken image.
- Unavailable external resource.
- Unknown route / 404.

Gunakan pesan yang bisa dipahami pengunjung; detail teknis hanya dicatat di server log tanpa secret atau data sensitif.

## 18. Testing Requirements

### 18.1 Functional

- Semua navigasi berfungsi.
- Semua tombol menjalankan aksi yang dijanjikan.
- Theme toggle berfungsi dan preferensi tersimpan.
- Project filtering dan sorting benar.
- Featured project tetap tampil sesuai konfigurasi.
- Repository fetching berhasil.
- Repository pagination lengkap.
- Manual refresh berfungsi.
- Cache TTL dan last-sync berfungsi.
- Contact form validation dan submit berfungsi.
- Terminal command mengikuti whitelist.
- Command palette dapat digunakan dengan keyboard.
- Project detail deep link bekerja.
- Download CV hanya muncul bila file tersedia.

### 18.2 GitHub Integration

- Username valid.
- Username tidak ditemukan.
- Akun tanpa repository publik.
- Lebih dari satu halaman repository.
- API rate limit tercapai.
- Cache hit/miss/expired.
- Refresh setelah cache expired.
- Repository baru terdeteksi setelah sinkronisasi.
- Repository terhapus tidak tampil setelah sinkronisasi berikutnya.
- Featured repository tetap ditampilkan.
- Fork dan archived mengikuti konfigurasi.
- Partial response tidak disajikan sebagai total akurat.
- Contribution graph fallback ketika token/data tidak tersedia.

### 18.3 UI & Accessibility

- Desktop, tablet, mobile 320 px.
- Dark mode dan light mode.
- Keyboard navigation.
- Visible focus state.
- Screen reader labels untuk kontrol penting.
- Reduced motion.
- Form labels dan error announcements.
- Tidak ada horizontal overflow.
- Tidak ada broken links atau missing image tanpa fallback.

### 18.4 Security

- Secret tidak muncul di client bundle/source map/network response.
- Request contact divalidasi di server.
- Rate limit bekerja.
- Payload terlalu besar ditolak.
- Input tidak dirender sebagai HTML.
- API errors tidak membocorkan stack trace.
- Public endpoints tidak dapat dipakai untuk menyalahgunakan layanan.

### 18.5 Performance & SEO

- Jalankan production build.
- Lighthouse audit.
- Periksa Core Web Vitals/layout shift.
- Periksa metadata dan Open Graph.
- Verifikasi sitemap, robots, canonical, JSON-LD.

## 19. Development Workflow

### Phase 1 — Project Initialization

- Inspeksi folder kerja dan repository yang sudah ada sebelum mengubah file.
- Initialize React + Vite bila proyek belum tersedia.
- Konfigurasi Bun.
- Install Tailwind CSS, Shadcn UI, Lucide React, Motion, dan dependencies terpilih.
- Tambahkan React Bits yang benar-benar dibutuhkan.
- Konfigurasi struktur folder.
- Install dan baca Taste Skill.
- Setup linting/formatting jika sesuai.

### Phase 2 — Design System & Handoff Mapping

- Baca hasil Google AI Studio secara menyeluruh.
- Petakan setiap screen/component/state ke komponen React.
- Implementasikan color tokens, typography, spacing, radius, shadow, motion.
- Setup reusable components.
- Implementasikan responsive layout dan theme system.
- Catat setiap perbedaan antara prototype dan implementasi.

### Phase 3 — Core Website

- Navbar dan mobile menu.
- Hero.
- About.
- Skills.
- Projects dan project detail.
- Experience/Education.
- Learning Timeline.
- Contact UI.
- Footer dan 404.

### Phase 4 — GitHub Integration

- Konfigurasi username.
- Implementasikan GitHub API service server-side.
- Buat repository endpoint dan pagination.
- Implementasikan cache dan refresh.
- Implementasikan exclusion/filtering/featured projects.
- Implementasikan statistics dan language breakdown.
- Implementasikan contribution graph hanya bila token dan data benar-benar tersedia.

### Phase 5 — Contact & Advanced Features

- Contact endpoint dan email provider.
- Validation, anti-spam, rate limiting.
- Dark/light mode persistence.
- Interactive terminal.
- Command palette.
- Download CV.
- Notifications.
- Animations.

### Phase 6 — Optimization & Hardening

- SEO/prerender strategy.
- Accessibility.
- Performance.
- Security headers.
- Error handling.
- Responsive regression tests.
- Remove unused dependencies and debug code.

### Phase 7 — Deployment

- Push ke GitHub.
- Hubungkan repository dengan Vercel.
- Tambahkan environment variables server-side.
- Deploy preview dan production.
- Tes API endpoints di production.
- Verifikasi GitHub integration dan contact flow.
- Verifikasi custom domain jika sudah tersedia; sebelum itu gunakan domain default Vercel.
- Pastikan README deployment/configuration diperbarui.

## 20. Acceptance Criteria

Website dinyatakan siap digunakan apabila:

1. Seluruh section utama dan halaman tambahan dalam scope tersedia.
2. Implementasi mengikuti design handoff dan konsisten di semua breakpoint.
3. Tidak ada horizontal overflow pada mobile.
4. GitHub API mengambil seluruh repository publik yang relevan melalui pagination.
5. Cache default 5 menit, manual refresh, dan last-sync bekerja.
6. Featured projects dikelola manual secara terpisah.
7. Filtering dan sorting berjalan benar.
8. GitHub statistics menampilkan data aktual dan tidak menyesatkan.
9. Contribution graph hanya muncul bila data tersedia; selain itu ada fallback yang jujur.
10. Tidak ada API secret/token di browser.
11. Loading, empty, error, rate-limit, dan cached states tersedia.
12. Contact form memiliki validasi client/server, rate limiting, anti-spam, dan feedback.
13. Interactive terminal hanya menjalankan command internal yang diizinkan.
14. Command palette mendukung keyboard.
15. Dark/light theme berfungsi.
16. SEO metadata, sitemap, robots, canonical, Open Graph, dan JSON-LD tersedia sesuai strategi rendering.
17. Tidak ada placeholder button, fake data, atau link rusak.
18. Production build berhasil.
19. Website berhasil dideploy ke Vercel.
20. README, `.env.example`, dan konfigurasi deployment lengkap.

## 21. Future Development (Not MVP Blockers)

Fitur yang boleh dikembangkan setelah MVP selesai:

- GitHub repository detail analytics.
- GitHub activity feed.
- Blog pribadi.
- Markdown-based project documentation.
- CMS untuk mengelola konten.
- Admin dashboard.
- Multilingual support.
- Advanced project case studies.
- Integrasi developer tambahan.
- Automated deployment notifications.

Jangan menunda MVP hanya demi fitur future development.

## 22. Final Instructions for VS Code Copilot

Bertindaklah sebagai senior frontend engineer, backend/serverless engineer, UI/UX implementation specialist, dan software architect. Baca seluruh PRD engineering dan design handoff sebelum mengubah kode. Inspeksi repository yang sudah ada; jangan menimpa fitur yang masih berfungsi.

Aturan wajib:

1. Gunakan React + Vite dan Bun.
2. Ikuti desain dan design tokens dari Google AI Studio.
3. Jalankan `npx skills add Leonxlnx/taste-skill` dan ikuti instruksinya.
4. Gunakan Tailwind CSS dan Shadcn UI.
5. Gunakan Motion dan React Bits secara bijaksana.
6. Buat arsitektur modular dan komponen reusable.
7. Jangan menambahkan dependency tanpa kebutuhan jelas.
8. Jangan membuat proyek, statistik, kontribusi, sertifikat, atau pengalaman palsu.
9. Jangan mengekspos API credentials di frontend.
10. Jangan hardcode informasi yang seharusnya dapat dikonfigurasi.
11. Terapkan loading, error, empty, dan success states.
12. Pastikan semua komponen interaktif benar-benar berfungsi.
13. Prioritaskan aksesibilitas, responsive design, security, dan performance.
14. Optimalkan images dan assets.
15. Jangan meninggalkan tombol placeholder atau interaksi palsu.
16. Jangan menyatakan fitur selesai sebelum diuji.
17. Dokumentasikan keputusan arsitektur dan konfigurasi di README.
18. Buat `.env.example` tanpa secret asli.
19. Jalankan test yang relevan dan `bun run build` sebelum menyatakan selesai.
20. Laporkan aset, credential, atau keputusan yang masih dibutuhkan dari pemilik; jangan mengarang penggantinya.

### Development Approach

- Kerjakan secara bertahap sesuai phase.
- Selesaikan dan verifikasi setiap phase.
- Jangan membuat seluruh aplikasi dalam satu komponen besar.
- Periksa struktur dan file yang ada sebelum memodifikasi.
- Pertahankan fungsi yang sudah berjalan.
- Buat daftar file yang dibuat/diubah dan alasan keputusan penting.
- Jika ada spesifikasi yang bertentangan, utamakan keamanan dan tandai konflik untuk keputusan pemilik.
- Uji fitur pada desktop dan mobile.

### Final Deliverables

- React application lengkap.
- Responsive UI sesuai prototype Google AI Studio.
- Design tokens dan reusable components.
- GitHub REST API integration.
- Repository pagination, filtering, sorting, exclusion, cache, dan manual refresh.
- GitHub statistics dan contribution fallback.
- Featured project management serta project detail pages.
- Experience/Education/Learning Timeline.
- Contact form dengan backend, validation, anti-spam, dan rate limiting.
- Dark/light mode.
- Interactive terminal dengan command whitelist.
- Command palette.
- SEO implementation.
- Security hardening.
- README documentation.
- `.env.example` dan deployment configuration.
- Successful production build.
- Vercel deployment readiness.

**Definition of done:** aplikasi bukan hanya tampilan menarik, melainkan portfolio yang seluruh fungsi dalam scope-nya berjalan, datanya jujur, aman, terdokumentasi, responsif, dan siap dipublikasikan.
