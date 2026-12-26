# PRODUCT REQUIREMENTS DOCUMENT (PRD)
## Google AI Studio — UI/UX Designer & Interactive Prototype

**Product:** Muhammad Arya — Personal Developer Portfolio  
**Document:** Design PRD / Visual Specification  
**Version:** 1.0.0  
**Role of this document:** Source of truth for visual design, interaction design, responsive layouts, and design handoff.  
**Target tool:** Google AI Studio  
**Implementation owner:** VS Code Copilot (separate implementation PRD)

---

## 1. Executive Summary

Google AI Studio bertindak sebagai **product designer, UI/UX designer, dan prototype designer** untuk website Personal Developer Portfolio milik Muhammad Arya. Tugas utama adalah menerjemahkan seluruh kebutuhan produk dalam dokumen sumber `PROJECT WEB PORTOFOLIO.docx` menjadi desain website yang utuh, konsisten, estetis, responsif, dan siap diserahkan kepada engineer.

Hasil desain wajib mencakup keseluruhan ruang lingkup website: Home, About, Skills, Featured Projects, Latest GitHub Repositories, Project Detail, GitHub Overview & Statistics, Contribution Graph (jika data tersedia), Experience & Education, Learning Timeline, Contact, Footer, 404, dan Privacy Policy bila pengumpulan data benar-benar diterapkan. Fitur tambahan seperti Interactive Terminal, Command Palette, Dark/Light Mode, project filtering, Download CV, notification, dan motion juga harus mempunyai rancangan UI serta perilaku yang jelas.

**Batas penting:** Google AI Studio pada tahap ini menghasilkan rancangan visual dan prototype interaktif. Jangan menganggap data contoh sebagai data produksi, jangan menghubungkan credential asli, dan jangan membuat klaim bahwa integrasi GitHub, email, atau backend telah benar-benar berjalan. Integrasi nyata dikerjakan oleh VS Code Copilot berdasarkan PRD implementasi.

## 2. Product Context

### 2.1 Latar Belakang

Website merupakan pusat personal branding untuk memperkenalkan identitas, kemampuan teknis, minat, perjalanan belajar, serta proyek pengembangan perangkat lunak. Website juga menjadi tempat pengunjung melihat repository GitHub publik dan menghubungi pemilik website.

### 2.2 Product Vision

Membangun portfolio developer personal yang merepresentasikan identitas, rasa ingin tahu, kemampuan teknis, kreativitas, dan proses belajar melalui pengalaman digital yang modern, berkarakter, profesional, dan mudah digunakan.

### 2.3 Tujuan Desain

1. Membuat kesan pertama yang kuat tanpa terlihat berlebihan.
2. Menyampaikan bahwa pemilik website adalah pelajar dan IT enthusiast yang aktif belajar serta membangun proyek.
3. Menonjolkan hasil karya nyata, bukan sekadar daftar teknologi.
4. Membuat data GitHub dan proyek mudah dipahami.
5. Menjaga konsistensi visual dari desktop hingga smartphone.
6. Menyediakan interaksi yang bermakna, mudah dipahami, dan dapat diimplementasikan.

### 2.4 Target Audience

- Recruiter, perusahaan, atau individu di bidang teknologi.
- Software developer, programmer, dan IT enthusiast.
- Komunitas teknologi dan open-source.
- Institusi pendidikan atau komunitas akademik.
- Pengunjung yang ingin melihat proyek, kemampuan, dan perjalanan belajar pemilik website.

## 3. Scope dan Tanggung Jawab Google AI Studio

### 3.1 Termasuk dalam Scope

- Menentukan visual direction, layout, hierarchy, spacing, typography, warna, dan komposisi.
- Mendesain seluruh halaman, section, komponen, dan breakpoint.
- Menyediakan prototype navigasi dan interaksi UI yang dapat dicoba.
- Merancang loading, empty, error, success, disabled, hover, focus, dan responsive states.
- Menentukan perilaku komponen, animasi, transisi, dan aksesibilitas.
- Menyediakan design tokens, component inventory, asset inventory, serta handoff specification.
- Menggunakan data placeholder yang secara eksplisit ditandai sebagai contoh.

### 3.2 Di Luar Scope

- Membuat atau menyimpan GitHub Personal Access Token.
- Membuat koneksi produksi ke GitHub REST/GraphQL API.
- Membuat backend, Vercel Functions, email service, rate limiter, atau secret management.
- Mengklaim statistik atau kontribusi GitHub contoh sebagai data nyata.
- Mengubah repository, melakukan deployment, atau mengelola environment variables.
- Mengumpulkan informasi pribadi pengunjung tanpa persetujuan dan kebutuhan yang jelas.

### 3.3 Prinsip Handoff

Desain tidak boleh hanya berupa screenshot. Setiap interaksi penting harus dijelaskan: pemicu, hasil, state, validasi, serta perilaku pada perangkat mobile. Nama komponen dan pola layout harus konsisten agar implementasi React dapat mengikuti desain tanpa menebak.

## 4. Brand, Content, dan Positioning

### 4.1 Identitas

- Nama tampilan: **Muhammad Arya**.
- Positioning utama: **IT Enthusiast & Aspiring Software Developer**.
- Karakter: curious, technical, creative, thoughtful, continuously learning.
- Hindari klaim senior, profesional berpengalaman, pekerjaan, sertifikasi, atau pencapaian yang belum benar-benar dimiliki.

### 4.2 Draft Headline

**“Building Ideas Into Meaningful Digital Experiences.”**

Deskripsi pendukung:

“I'm an IT enthusiast and aspiring software developer passionate about programming, modern web technologies, and building useful digital solutions.”

Headline dan deskripsi boleh disempurnakan secara tipografi, tetapi jangan mengubah positioning menjadi klaim pengalaman kerja.

### 4.3 Draft Biografi Utama

Gunakan teks berikut sebagai materi awal untuk bagian About. Desain harus mendukung paragraf panjang dengan keterbacaan tinggi, subheading, dan opsi ringkasan singkat pada tampilan awal.

“Saya merupakan seorang pelajar yang memiliki ketertarikan besar terhadap dunia teknologi informasi, khususnya dalam bidang pemrograman, pengembangan perangkat lunak, dan inovasi teknologi. Saya telah mempelajari dan mengeksplorasi berbagai bahasa pemrograman, di antaranya Python, JavaScript, C, C++, Rust, dan Lean, serta bahasa dan teknologi pendukung seperti HTML, CSS, SQL, dan pemrograman mikrokontroler Arduino. Dalam proses pembelajaran dan pengembangan proyek, saya telah mencoba menerapkan Python untuk membangun aplikasi berbasis Kivy, automasi sistem, pembuatan File Watcher, pengelolaan proses unduhan, serta integrasi antara Windows dan Android. Sementara itu, JavaScript saya eksplorasi melalui pengembangan aplikasi web, baik frontend maupun backend, menggunakan teknologi modern seperti React.js, Vite, Firebase, dan Supabase. Saya juga mempelajari berbagai tools, framework, dan teknologi pendukung, seperti Node.js, Bun, Flask, REST API, JSON, Tailwind CSS, Shadcn UI, Linux Shell (Bash), dan Android Debug Bridge (ADB). Selain pengembangan perangkat lunak konvensional, saya memiliki ketertarikan terhadap perkembangan Artificial Intelligence (AI), khususnya integrasi API, pengembangan AI Agent, serta pemanfaatan Large Language Models (LLM) untuk membangun aplikasi cerdas dan pembelajaran interaktif. Ketertarikan saya juga mencakup desain antarmuka dan pengalaman pengguna (UI/UX), keamanan aplikasi dan sistem, optimasi sistem operasi, pengembangan produk digital, riset teknologi, serta automasi untuk menciptakan solusi yang lebih efisien dan fungsional. Di luar aspek teknis, saya juga memiliki minat dalam bidang kreativitas digital, desain editorial, dan media publikasi, termasuk keterlibatan dalam pengembangan konten Media Madrasah. Saya senantiasa berusaha memperluas wawasan, mengembangkan keterampilan, dan menerapkan pengetahuan melalui berbagai eksperimen maupun proyek nyata. Bagi saya, teknologi bukan sekadar alat untuk menyelesaikan pekerjaan, melainkan sarana untuk mewujudkan ide, memecahkan berbagai permasalahan, menciptakan inovasi, dan menghadirkan manfaat nyata bagi masyarakat. Saya percaya bahwa proses belajar yang berkelanjutan, kemampuan beradaptasi, dan kemauan untuk terus bereksplorasi merupakan bagian penting dalam membangun kompetensi serta berkontribusi di bidang teknologi informasi.”

**Catatan konten:** Dokumen sumber juga menyediakan alternatif biografi yang menyebut MA Plus Abu Hurairah. Gunakan informasi sekolah hanya bila pemilik website secara sadar memilih untuk mempublikasikannya. Jangan menampilkan alamat rumah, nomor identitas, data sensitif, atau informasi pribadi yang tidak relevan.

### 4.4 Content Integrity

- Jangan mengarang jumlah proyek, stars, forks, kontribusi, klien, pengalaman kerja, sertifikat, atau penghargaan.
- Jangan memakai skill percentage/progress bar tanpa dasar pengukuran.
- Tampilkan level kemampuan melalui konteks proyek atau deskripsi pengalaman belajar, bukan persentase palsu.
- Bedakan label “Learning”, “Used in Projects”, dan “Exploring” bila diperlukan.
- Jika konten belum tersedia, gunakan placeholder yang jelas dan mudah diganti.

## 5. Design Direction dan Visual System

### 5.1 Konsep Visual

**Modern Digital Developer — Dark Minimalist Experience.** Hasil akhir harus terasa seperti portfolio developer yang dirancang dengan pertimbangan editorial dan produk digital: clean, minimal, aesthetic, matang, dan memiliki identitas visual. Gunakan komposisi yang rapi, whitespace yang cukup, hierarki tipografi kuat, garis pemisah halus, grid konsisten, serta aksen warna yang terkendali.

### 5.2 Hindari

- Layout template generik atau pola “AI-generated portfolio” yang mudah dikenali.
- Gradient besar di hampir setiap section.
- Glassmorphism pada seluruh elemen.
- Glow/neon berlebihan, dekorasi 3D yang mengganggu, dan kartu yang semuanya terlihat sama.
- Animasi panjang, autoplay yang mengganggu, atau elemen bergerak tanpa tujuan.
- Teks terlalu kecil, kontras rendah, dan terlalu banyak informasi dalam satu viewport.
- Menggunakan stock image untuk menggantikan screenshot proyek asli.

### 5.3 Color Palette

Gunakan token berikut sebagai baseline. Terapkan melalui design tokens/CSS variables pada tahap implementasi.

| Token | Hex | Penggunaan |
|---|---|---|
| Background | `#080B16` | Latar utama |
| Surface | `#111827` | Card dan panel |
| Surface Elevated | `#1E293B` | Modal, panel elevated |
| Primary | `#6366F1` | CTA dan aksen utama |
| Secondary | `#818CF8` | Aksen sekunder |
| Text Primary | `#F8FAFC` | Teks utama |
| Text Secondary | `#94A3B8` | Teks pendukung |
| Border | `#263244` | Garis dan pemisah |
| Success | `#22C55E` | Status sukses |
| Error | `#EF4444` | Status error |

Dark mode adalah default. Rancang light mode yang tetap memiliki identitas dan kontras memadai, bukan sekadar membalik warna.

### 5.4 Typography

- Primary: Geist Sans.
- Alternative/fallback: Inter.
- Monospace: Geist Mono.
- Gunakan skala tipografi responsif untuk display heading, heading section, subheading, body, caption, metadata, dan kode.
- Batasi panjang baris body agar nyaman dibaca.
- Jangan menggunakan monospace untuk semua teks.

### 5.5 Layout & Spacing

- Gunakan grid dan max-width konten yang konsisten.
- Jaga ritme vertikal antarsection.
- Gunakan radius, shadow, border, dan elevation secara konsisten.
- Sediakan ruang napas di Hero dan bagian Project Showcase.
- Bedakan section melalui komposisi, bukan hanya mengganti warna background.
- Gunakan layout card yang menonjolkan isi dan screenshot, bukan dekorasi.

### 5.6 Visual Assets

Rancang slot/placeholder untuk:

1. Personal logo atau monogram.
2. Foto profil atau avatar.
3. Hero background.
4. Abstract 3D decoration (opsional dan ringan).
5. Project thumbnails/screenshots.
6. Technology logos.
7. Social media icons.
8. Favicon.
9. Open Graph image.
10. CV PDF (opsional).

Gunakan WebP/AVIF untuk foto dan screenshot, SVG untuk ikon/logo vektor jika sesuai. Pertahankan aspect ratio dan sediakan fallback ketika gambar gagal dimuat.

## 6. Information Architecture & Navigation

### 6.1 Main Navigation

1. Home
2. About
3. Skills
4. Projects
5. GitHub
6. Experience
7. Contact

Navbar perlu mempunyai personal logo, anchor/navigation links, active-section indicator, theme toggle, mobile menu, smooth scroll, dan sticky behavior bila sesuai.

### 6.2 Route/Page Map

- `/` — portfolio utama berbasis section.
- `/projects/:slug` — halaman/detail proyek.
- `*` — 404 Not Found.
- `/privacy` — Privacy Policy hanya bila fitur mengumpulkan atau memproses data pengunjung.

Walaupun halaman utama memakai pendekatan single-page, detail proyek dan halaman legal harus mempunyai URL yang bisa dibagikan serta metadata yang sesuai.

## 7. Detailed UI Requirements

### 7.1 Navbar

Rancang desktop navigation dan mobile menu. Tampilkan logo, tautan section, active indicator, theme toggle, dan menu mobile. Perilaku: menu mobile menutup setelah link dipilih; active state mengikuti section/route; fokus keyboard terlihat; navbar tidak menutupi heading saat smooth scroll.

### 7.2 Hero Section

Elemen wajib:

- Greeting singkat.
- Nama lengkap.
- Headline/role.
- Deskripsi singkat.
- Foto profil/avatar.
- Primary CTA: “Explore Projects”.
- Secondary CTA: “Contact Me”.
- GitHub profile link.
- Social media links.

Hero harus menjadi bagian paling kuat secara visual. Buat komposisi yang seimbang antara teks, foto/visual, dan ruang kosong. Animasi masuk cukup halus dan singkat. Jangan memaksa pengguna menunggu animasi untuk membaca konten.

### 7.3 About Me

Sediakan area untuk:

- Personal biography.
- Educational background.
- Programming interests.
- Learning journey.
- Development philosophy.
- Career objectives.
- Current learning focus.

Gunakan struktur yang dapat menampung teks panjang: intro ringkas, paragraf detail, subheading, dan highlight bila relevan. Jangan membuat layout yang memaksa semua informasi masuk ke satu card kecil.

### 7.4 Skills & Technologies

Kelompokkan teknologi berdasarkan kategori:

- Programming Languages: Python, JavaScript, C, C++, Rust, Lean.
- Web Fundamentals: HTML5, CSS3, SQL.
- Frontend: React, Vite, Tailwind CSS, Shadcn UI.
- Backend & Integration: Node.js, Bun, Flask, Firebase, Supabase, REST API, JSON, Serverless Functions.
- AI: API Integration, LLM, AI Agent.
- Tools & Environment: Git, GitHub, VS Code, Linux/Bash, Windows, ADB.
- Embedded: Arduino / microcontroller programming.
- Additional interests: UI/UX, application security, automation, OS optimization, digital product development.

Kategori dan teknologi berasal dari data konfigurasi; desain harus mendukung kategori yang bertambah tanpa merusak layout. Jangan menampilkan skill rating atau persentase yang tidak terukur.

### 7.5 Projects Showcase

Sediakan dua kelompok yang jelas:

**Featured Projects** — pilihan manual pemilik website. Prioritaskan proyek yang paling representatif, bukan yang paling banyak stars.

**Latest Repositories** — daftar repository publik yang nanti diambil otomatis dari GitHub API.

Setiap project/repository card harus memiliki:

- Project/repository name.
- Thumbnail atau visual fallback.
- Short description.
- Technology badges.
- Repository URL/action.
- Live demo URL jika tersedia.
- Project status.
- Featured indicator untuk proyek unggulan.

Tambahkan filter kategori/bahasa dan sorting. Card harus mudah dipindai. Gunakan layout grid responsif dan sediakan tampilan list bila memang memperbaiki UX.

### 7.6 Project Detail Page

Halaman detail perlu menampung:

- Project overview.
- Problem statement.
- Objectives.
- Solution.
- Features.
- Technology stack.
- Development challenges.
- Screenshots/gallery.
- Repository link.
- Live demo link.
- Development status.

Rancang template yang dapat menampilkan data manual maupun metadata repository GitHub. Jika informasi case study belum tersedia, sembunyikan section kosong daripada mengarang isi.

### 7.7 GitHub Overview & Statistics

Rancang bagian khusus yang menampilkan:

- GitHub username dan avatar.
- Link profile.
- Bio jika tersedia.
- Total public repositories.
- Total stars.
- Total forks.
- Watchers/subscribers hanya bila datanya valid dan definisinya jelas.
- Bahasa pemrograman.
- Repository activity.
- Last synchronized timestamp.
- Tombol manual refresh.

Gunakan visualisasi sederhana: metric cards, bar chart/donut bila masuk akal, atau activity list. Jangan memakai grafik dekoratif yang tidak memiliki makna. Jumlah repository harus berdasarkan pagination/total yang benar, bukan satu halaman response.

**Contribution Graph:** sediakan slot visual khusus, tetapi tampilkan hanya saat data asli tersedia. Jika data tidak tersedia atau autentikasi belum dikonfigurasi, tampilkan empty state yang jujur dengan tautan ke profil GitHub.

Rancang state berikut: loading, success, empty, API error, rate limit, cached fallback, refresh in progress, dan last updated.

### 7.8 Experience & Education

Gunakan timeline yang dapat menampung:

**Education:** institution, education level, study period, description.

**Experience/Activities:** personal projects, organization activities, technology-related activities, collaborative projects, dan open-source contributions.

Jangan menampilkan pekerjaan atau sertifikasi yang belum benar-benar dimiliki. Pengalaman proyek pribadi harus dibedakan dari pengalaman kerja formal.

### 7.9 Learning Timeline

Sediakan timeline perkembangan belajar dengan contoh kategori:

- Programming fundamentals.
- Python development.
- Web development.
- React ecosystem.
- Software development.

Data harus dirancang agar dapat diubah lewat file konfigurasi/data, bukan mengunci teks ke struktur komponen. Timeline boleh mengelompokkan periode/tahun dan menonjolkan fokus belajar saat ini.

### 7.10 Contact Section

Tampilkan email, GitHub, LinkedIn (opsional), social links, serta contact form.

Form fields:

- Name.
- Email.
- Subject.
- Message.

UI harus menyediakan required indicators, validasi email, batas panjang message, inline error, submission/loading state, success notification, failure notification, dan rate-limit/spam feedback yang ramah. Pada layar kecil, form harus mudah diisi dan kontrol tidak terlalu rapat.

### 7.11 Footer

Sediakan identitas singkat, navigasi penting, social links, copyright year dinamis pada implementasi, dan link privacy bila relevan. Jangan menambahkan klaim atau badge yang tidak terverifikasi.

## 8. Feature Designs & Interaction Specifications

### 8.1 Dark/Light Theme

- Dark mode default.
- Light mode sebagai alternatif.
- Toggle terlihat pada desktop dan dapat ditemukan pada mobile menu.
- Seluruh komponen mempunyai pasangan warna yang konsisten.
- Rancang state tanpa flash warna atau kontras yang buruk.

### 8.2 Interactive Terminal

Rancang terminal sebagai fitur dekoratif sekaligus navigasi tambahan. Command yang diperbolehkan:

- `help`
- `about`
- `skills`
- `projects`
- `github`
- `contact`
- `clear`

Terminal hanya menjalankan command internal yang telah ditentukan untuk menampilkan informasi/navigasi website. **Jangan merancang atau mengimplementasikan eksekusi shell, OS command, atau command arbitrer.** Sediakan help state, output state, invalid command state, dan mobile-friendly layout.

### 8.3 Command Palette

Shortcut desktop: `Ctrl + K` (dukung `Cmd + K` di macOS bila relevan). Fungsinya:

- Navigate to sections.
- Open GitHub.
- Open projects.
- Change theme.
- Open contact section.

Rancang overlay, search/filter, keyboard navigation, selected item, empty result, dan escape-to-close. Jangan menghalangi aksesibilitas.

### 8.4 Project Filtering & Sorting

Sediakan filter kategori dan bahasa pemrograman serta sorting:

- Recently Updated.
- Recently Created.
- Most Stars.
- Most Forks.
- Alphabetical.

Bahasa filter dibuat dinamis berdasarkan bahasa repository yang tersedia. Sertakan empty state saat filter tidak menghasilkan item dan tombol reset filter.

### 8.5 Download CV

Tampilkan CTA hanya apabila file CV benar-benar tersedia. Bila belum tersedia, jangan menampilkan tombol mati atau tautan placeholder.

### 8.6 Motion & Micro-interactions

Rancang penggunaan Motion for React/React Bits untuk:

- Hero entrance.
- Scroll reveal.
- Card hover/focus.
- Section transition.
- Background animation yang sangat ringan.
- Button interaction.

Animasi harus singkat, bermakna, tidak memblokir konten, dan menghormati `prefers-reduced-motion`. Berikan spesifikasi durasi/easing atau rekomendasi token motion pada handoff.

### 8.7 Notifications

Rancang toast/notification untuk:

- Contact form success/error.
- GitHub refresh success/error.
- General application feedback.

Notifikasi tidak boleh menjadi satu-satunya cara menyampaikan error; gunakan inline status yang dapat dibaca screen reader bila diperlukan.

## 9. Responsive Design Requirements

Gunakan breakpoint acuan:

| Device | Width |
|---|---|
| Mobile | 320–767 px |
| Tablet | 768–1023 px |
| Desktop | 1024–1439 px |
| Large Desktop | 1440 px ke atas |

Wajib dirancang dan ditunjukkan dalam prototype:

- Mobile navigation.
- Responsive project cards.
- Fluid typography.
- Adaptive image sizing/cropping.
- No horizontal overflow.
- Touch-friendly controls.
- Consistent spacing.
- GitHub statistics yang tetap terbaca pada mobile.
- Contact form yang nyaman digunakan dengan keyboard mobile.
- Terminal dan command palette yang tidak menutupi seluruh fungsi penting.

Jangan hanya mengecilkan layout desktop. Atur ulang urutan konten, ukuran visual, dan navigasi untuk mobile.

## 10. Accessibility & Usability

- Kontras teks dan komponen harus memadai.
- Semua tindakan penting memiliki focus state.
- Navigasi dapat digunakan dengan keyboard.
- Jangan mengandalkan warna saja untuk status.
- Ikon dekoratif diberi perlakuan dekoratif; ikon tombol perlu accessible label.
- Form mempunyai label yang terlihat dan pesan error yang jelas.
- Target sentuh nyaman pada mobile.
- Jaga urutan heading semantik.
- Animasi menghormati reduced-motion.
- Sediakan fallback jika gambar atau resource eksternal gagal.

## 11. Prototype Data & State Rules

Prototype boleh memakai data contoh untuk memperlihatkan bentuk UI, tetapi:

1. Beri tanda visual/komentar bahwa data tersebut adalah sample/mock.
2. Jangan gunakan angka palsu seolah statistik GitHub nyata.
3. Jangan membuat repository, sertifikat, pengalaman, atau testimoni fiktif sebagai konten pemilik.
4. Gunakan data placeholder yang mudah diganti.
5. Desain state untuk API gagal, data kosong, loading, rate limit, dan cached fallback.
6. Jangan meminta, menampilkan, atau menyisipkan secret/token asli.

## 12. Design Handoff Deliverables

Google AI Studio wajib menghasilkan paket handoff berikut:

1. **Complete UI prototype** — seluruh halaman/section utama dan halaman tambahan.
2. **Desktop, tablet, mobile states** — bukan hanya satu ukuran layar.
3. **Design tokens** — warna, typography, spacing, radii, border, shadows, z-index, motion.
4. **Component inventory** — nama komponen, tanggung jawab, variants, props konseptual, dan states.
5. **Interaction specification** — trigger, behavior, result, edge cases, keyboard behavior.
6. **Content map** — teks dan data yang ditampilkan pada masing-masing section.
7. **Asset inventory** — daftar aset yang dibutuhkan, format, dimensi/aspect ratio, dan fallback.
8. **Responsive specification** — aturan perubahan layout per breakpoint.
9. **Accessibility notes** — focus, labels, contrast, reduced motion, form semantics.
10. **Handoff notes for VS Code Copilot** — keputusan yang tidak boleh ditebak engineer.

### 12.1 Expected Component Inventory

Minimal pertimbangkan komponen:

- `AppShell`, `Navbar`, `MobileMenu`, `Footer`.
- `ThemeToggle`, `SectionHeading`, `SocialLinks`.
- `HeroSection`, `AboutSection`, `SkillsSection`.
- `SkillGroup`, `TechnologyBadge`.
- `ProjectsSection`, `ProjectCard`, `FeaturedProjectCard`, `RepositoryCard`.
- `ProjectFilters`, `ProjectSort`, `ProjectDetailLayout`, `ProjectGallery`.
- `GitHubOverview`, `GitHubMetricCard`, `LanguageChart`, `ContributionGraph`, `SyncStatus`.
- `Timeline`, `EducationItem`, `ExperienceItem`, `LearningItem`.
- `ContactForm`, `FormField`, `Toast/Notification`.
- `InteractiveTerminal`, `CommandPalette`.
- `LoadingState`, `EmptyState`, `ErrorState`, `NotFoundPage`, `PrivacyPage`.

Nama final boleh menyesuaikan, tetapi tanggung jawab komponen harus tetap jelas dan modular.

## 13. Quality Bar & Acceptance Criteria

Desain dinyatakan siap diserahkan apabila:

1. Seluruh section dan halaman yang disebutkan dalam dokumen ini sudah mempunyai desain.
2. Identitas visual konsisten, estetis, dan tidak terasa seperti template generik.
3. Semua fitur utama mempunyai UI state yang sesuai.
4. Prototype navigasi, filter, theme toggle, terminal, dan command palette dapat dicoba bila didukung tool.
5. Project detail memiliki struktur case study yang lengkap.
6. GitHub section mempunyai loading, empty, error, rate-limit, cached, dan success states.
7. Contact form mempunyai validation, loading, success, dan failure states.
8. Desktop, tablet, dan mobile telah diperiksa.
9. Tidak ada horizontal overflow dalam rancangan mobile.
10. Aksesibilitas dasar, keyboard focus, dan reduced-motion sudah dipertimbangkan.
11. Semua data contoh ditandai dan tidak diklaim sebagai data asli.
12. Paket handoff berisi design tokens, component inventory, interaction specification, dan asset inventory.
13. Tidak ada tombol atau kontrol yang hanya dekoratif tanpa perilaku yang dijelaskan.

## 14. Final Instructions for Google AI Studio

Bertindaklah sebagai senior product designer, UI/UX designer, dan prototyping specialist. Baca seluruh PRD ini sebelum mulai. Rancang website sebagai satu sistem pengalaman yang menyeluruh, bukan kumpulan section yang berdiri sendiri. Utamakan desain yang estetis, dewasa, mudah dibaca, cepat dipahami, dan memiliki detail visual yang disengaja.

Jangan menghilangkan fitur dalam PRD demi membuat prototype lebih sederhana. Bila suatu fitur terlalu kompleks untuk diwujudkan sebagai prototype, tetap buat UI dan interaction specification-nya, lalu tandai bagian integrasi sebagai tanggung jawab engineering. Jangan menciptakan data pribadi, statistik, repository, atau pengalaman fiktif. Jangan mengimplementasikan backend atau menyimpan secret.

**Output akhir yang diharapkan:** prototype website lengkap + spesifikasi desain yang cukup rinci agar VS Code Copilot dapat mengimplementasikan frontend dan backend tanpa menebak keputusan visual maupun perilaku.
