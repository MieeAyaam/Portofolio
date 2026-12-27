import type {
  EducationEntry,
  ExperienceEntry,
  LearningMilestone,
  ProjectCategory,
  ProjectEntry,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE = {
  displayName: 'Muhammad Arya',
  monogram: 'MA',
  greeting: 'Halo, saya',
  role: 'Penggiat IT & Calon Software Developer',
  headline: 'Mengubah Ide Menjadi Pengalaman Digital yang Bermakna.',
  supportingDescription:
    'Saya adalah penggiat IT dan calon software developer yang bersemangat mendalami pemrograman, teknologi web modern, dan membangun solusi digital yang bermanfaat.',
  shortIntro:
    'Pelajar dan developer pemula yang aktif mengeksplorasi pemrograman, pengembangan web modern, automasi sistem, serta pemanfaatan AI untuk membangun solusi digital yang bermanfaat.',
  fullBiography: [
    'Saya merupakan seorang pelajar yang memiliki ketertarikan besar terhadap dunia teknologi informasi, khususnya dalam bidang pemrograman, pengembangan software, dan inovasi teknologi. Saya telah mempelajari dan mengeksplorasi berbagai bahasa pemrograman, di antaranya Python, JavaScript, C, C++, Rust, dan Lean, serta bahasa dan teknologi pendukung seperti HTML, CSS, SQL, dan pemrograman mikrokontroler Arduino.',
    'Dalam proses pembelajaran dan pengembangan proyek, saya telah mencoba menerapkan Python untuk membangun aplikasi berbasis Kivy, automasi sistem, pembuatan File Watcher, pengelolaan proses unduhan, serta integrasi antara Windows dan Android. Sementara itu, JavaScript saya eksplorasi melalui pengembangan aplikasi web, baik frontend maupun backend, menggunakan teknologi modern seperti React.js, Vite, Firebase, dan Supabase. Saya juga mempelajari berbagai tools, framework, dan teknologi pendukung, seperti Node.js, Bun, Flask, REST API, JSON, Tailwind CSS, Shadcn UI, Linux Shell (Bash), dan Android Debug Bridge (ADB).',
    'Selain pengembangan software konvensional, saya memiliki ketertarikan terhadap perkembangan Artificial Intelligence (AI), khususnya integrasi API, pengembangan AI Agent, serta pemanfaatan Large Language Models (LLM) untuk membangun aplikasi cerdas dan pembelajaran interaktif. Ketertarikan saya juga mencakup desain UI/UX, keamanan aplikasi dan sistem, optimasi sistem operasi, pengembangan produk digital, riset teknologi, serta automasi untuk menciptakan solusi yang lebih efisien dan fungsional.',
    'Di luar aspek teknis, saya juga memiliki minat dalam bidang kreativitas digital, desain editorial, dan media publikasi, termasuk keterlibatan dalam pengembangan konten Media Madrasah. Saya senantiasa berusaha memperluas wawasan, mengembangkan keterampilan, dan menerapkan pengetahuan melalui berbagai eksperimen maupun proyek nyata. Bagi saya, teknologi bukan sekadar alat untuk menyelesaikan pekerjaan, melainkan sarana untuk mewujudkan ide, memecahkan berbagai permasalahan, menciptakan inovasi, dan menghadirkan manfaat nyata bagi masyarakat. Saya percaya bahwa proses belajar yang berkelanjutan, kemampuan beradaptasi, dan kemauan untuk terus bereksplorasi merupakan bagian penting dalam membangun kompetensi serta berkontribusi di bidang IT.',
  ],
  philosophy:
    'Teknologi bukan sekadar alat untuk menyelesaikan pekerjaan, melainkan sarana untuk mewujudkan ide, memecahkan permasalahan nyata, dan menghadirkan manfaat bagi masyarakat melalui proses belajar berkelanjutan.',
  careerObjective:
    'Membangun fondasi software engineering yang kuat melalui eksperimen nyata, kolaborasi terbuka, serta kontribusi pada produk digital yang rapi, cepat, dan mudah digunakan.',
  currentFocus: [
    'React Modern, TypeScript & Arsitektur UI/UX',
    'Otomasi Python & Perangkat Lintas Perangkat',
    'Integrasi API AI, Alur Kerja LLM & Pembelajaran Interaktif',
    'Fondasi Sistem (C/C++, Rust, Linux/Bash)',
  ],
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME
    ? `@${import.meta.env.VITE_GITHUB_USERNAME}`
    : 'GitHub belum dikonfigurasi',
  githubUrl: import.meta.env.VITE_GITHUB_URL || '',
  emailPlaceholder: import.meta.env.VITE_CONTACT_EMAIL || 'Email belum dikonfigurasi',
  linkedinUrl: '',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Bahasa Pemrograman',
    summary: 'Bahasa inti yang dieksplorasi untuk skrip, UI web, sistem, dan logika formal.',
    items: [
      { name: 'Python', context: 'Digunakan di Proyek', note: 'Otomasi, aplikasi Kivy, pemantau file' },
      { name: 'JavaScript', context: 'Digunakan di Proyek', note: 'Eksperimen web frontend & backend' },
      { name: 'C', context: 'Sedang Dipelajari', note: 'Dasar pemrograman tingkat rendah' },
      { name: 'C++', context: 'Sedang Dipelajari', note: 'Pemecahan masalah terstruktur & memori dasar' },
      { name: 'Rust', context: 'Mengeksplorasi', note: 'Keamanan memori & perkakas CLI modern' },
      { name: 'Lean', context: 'Mengeksplorasi', note: 'Ketelitian logika & pembuktian teorema' },
    ],
  },
  {
    id: 'web-fundamentals',
    title: 'Dasar-Dasar Web',
    summary: 'Struktur markup, penataan gaya, dan kueri relasional di balik aplikasi web modern.',
    items: [
      { name: 'HTML5', context: 'Digunakan di Proyek', note: 'Struktur semantik & aksesibilitas' },
      { name: 'CSS3', context: 'Digunakan di Proyek', note: 'Tata letak responsif, Grid & Flexbox' },
      { name: 'SQL', context: 'Sedang Dipelajari', note: 'Pemodelan relasional & kueri terstruktur' },
    ],
  },
  {
    id: 'frontend',
    title: 'Pengembangan Frontend',
    summary: 'Arsitektur komponen modern dan sistem UI berbasis utilitas.',
    items: [
      { name: 'React', context: 'Digunakan di Proyek', note: 'State komponen & arsitektur SPA' },
      { name: 'Vite', context: 'Digunakan di Proyek', note: 'Bundling cepat & alur pengembangan' },
      { name: 'Tailwind CSS', context: 'Digunakan di Proyek', note: 'Token desain & utilitas responsif' },
      { name: 'Shadcn UI', context: 'Sedang Dipelajari', note: 'Komponen UI yang aksesibel & modular' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Integrasi',
    summary: 'Runtime server, platform BaaS, kontrak API, dan pertukaran data terstruktur.',
    items: [
      { name: 'Node.js', context: 'Sedang Dipelajari', note: 'Runtime JavaScript & perkakas' },
      { name: 'Bun', context: 'Mengeksplorasi', note: 'Eksperimen runtime JS/TS berkecepatan tinggi' },
      { name: 'Flask', context: 'Sedang Dipelajari', note: 'API web Python yang ringan' },
      { name: 'Firebase', context: 'Digunakan di Proyek', note: 'Eksplorasi autentikasi & penyimpanan realtime' },
      { name: 'Supabase', context: 'Mengeksplorasi', note: 'Alur aplikasi web berbasis Postgres' },
      { name: 'REST API', context: 'Digunakan di Proyek', note: 'Endpoint HTTP & integrasi klien' },
      { name: 'JSON', context: 'Digunakan di Proyek', note: 'Konfigurasi & serialisasi data API' },
      { name: 'Serverless Functions', context: 'Mengeksplorasi', note: 'Arsitektur handler API di edge' },
    ],
  },
  {
    id: 'ai',
    title: 'Kecerdasan Buatan (AI)',
    summary: 'Penerapan AI yang berfokus pada alat praktis dan pembelajaran interaktif.',
    items: [
      { name: 'API Integration', context: 'Sedang Dipelajari', note: 'Menghubungkan aplikasi ke endpoint LLM' },
      { name: 'LLM', context: 'Mengeksplorasi', note: 'Perancangan prompt & keluaran terstruktur' },
      { name: 'AI Agent', context: 'Mengeksplorasi', note: 'Otomasi tugas & asisten interaktif' },
    ],
  },
  {
    id: 'tools',
    title: 'Alat & Lingkungan Kerja',
    summary: 'Utilitas pengembangan harian untuk desktop, command line, dan Android.',
    items: [
      { name: 'Git', context: 'Digunakan di Proyek', note: 'Kontrol versi & pengelolaan cabang' },
      { name: 'GitHub', context: 'Digunakan di Proyek', note: 'Hosting repositori & kolaborasi' },
      { name: 'VS Code', context: 'Digunakan di Proyek', note: 'Editor pengembangan utama' },
      { name: 'Linux / Bash', context: 'Sedang Dipelajari', note: 'Skrip shell & pengelolaan lingkungan' },
      { name: 'Windows', context: 'Digunakan di Proyek', note: 'Otomasi desktop & penataan alur kerja' },
      { name: 'ADB', context: 'Digunakan di Proyek', note: 'Integrasi Android Debug Bridge' },
    ],
  },
  {
    id: 'embedded',
    title: 'Sistem Tertanam',
    summary: 'Interaksi hardware-software dan dasar mikrokontroler.',
    items: [
      { name: 'Arduino', context: 'Sedang Dipelajari', note: 'Sketsa mikrokontroler & I/O sensor' },
    ],
  },
  {
    id: 'interests',
    title: 'Bidang Fokus Tambahan',
    summary: 'Minat lintas disiplin yang membentuk tampilan, rasa, dan cara kerja software.',
    items: [
      { name: 'Desain UI/UX', context: 'Digunakan di Proyek', note: 'Hierarki visual & tata letak editorial' },
      { name: 'Keamanan Aplikasi', context: 'Mengeksplorasi', note: 'Penanganan input aman & default yang rapi' },
      { name: 'Otomasi', context: 'Digunakan di Proyek', note: 'Mengurangi tugas desktop yang berulang' },
      { name: 'Optimasi OS', context: 'Mengeksplorasi', note: 'Penyetelan sistem & kecepatan alur kerja' },
      { name: 'Pengembangan Produk Digital', context: 'Sedang Dipelajari', note: 'Dari ide menjadi UI siap pakai' },
      { name: 'Editorial & Media', context: 'Digunakan di Proyek', note: 'Konten & tata letak Media Madrasah' },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Otomasi',
  'Web',
  'AI & LLM',
  'Sistem & Utilitas',
  'Editorial',
];

export const PROJECTS: ProjectEntry[] = [
  {
    slug: 'media-madrasah-editorial-hub',
    name: 'Pusat Editorial Media Madrasah',
    category: 'Editorial',
    language: 'JavaScript',
    secondaryLanguages: ['React', 'Tailwind CSS'],
    shortDescription:
      'Tata letak publikasi digital yang mengeksplorasi tipografi editorial, hierarki visual yang jelas, dan alur konten Media Madrasah.',
    status: 'Proyek Belajar',
    isSample: false,
    updatedAt: '2026-09-14T16:40:00Z',
    createdAt: '2026-03-08T12:00:00Z',
    stars: null,
    forks: null,
    visualVariant: 'media-web',
    overview:
      'Eksperimen desain web editorial yang terinspirasi dari publikasi digital Media Madrasah dan sistem tipografi yang tertata.',
    features: [
      'Lebar baca artikel yang optimal dengan skala tipografi yang jernih',
      'Grid responsif untuk cerita visual dan pembaruan editorial',
    ],
  },
  {
    slug: 'flask-json-api-sandbox',
    name: 'Sandbox Flask & REST API',
    category: 'Web',
    language: 'Python',
    secondaryLanguages: ['Flask', 'SQL', 'JSON'],
    shortDescription:
      'Eksperimen backend ringan yang mempelajari desain endpoint REST, validasi JSON, dan pemodelan data relasional.',
    status: 'Proyek Belajar',
    isSample: false,
    updatedAt: '2026-08-22T07:20:00Z',
    createdAt: '2026-02-20T08:00:00Z',
    stars: null,
    forks: null,
    visualVariant: 'web-api',
    overview:
      'Latihan backend terfokus untuk mempraktikkan kode status HTTP yang rapi, respons JSON terstruktur, dan penyimpanan SQL sederhana.',
  },
  {
    slug: 'arduino-sensor-sketches',
    name: 'Sketsa Mikrokontroler Arduino',
    category: 'Sistem & Utilitas',
    language: 'C++',
    secondaryLanguages: ['C', 'Arduino'],
    shortDescription:
      'Eksperimen mikrokontroler yang mencakup I/O digital, loop sensor dasar, dan praktik fondasi hardware.',
    status: 'Proyek Belajar',
    isSample: false,
    updatedAt: '2026-07-11T12:00:00Z',
    createdAt: '2026-01-25T10:00:00Z',
    stars: null,
    forks: null,
    visualVariant: 'arduino',
    overview:
      'Sketsa C/C++ praktis yang mengeksplorasi pembacaan sensor, kontrol GPIO, dan dasar-dasar sistem tertanam.',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'edu-1',
    institution: 'Pendidikan Menengah',
    level: 'Pelajar · Fokus IT',
    period: 'Aktif',
    description:
      'Berfokus memperkuat fondasi ilmu komputer, praktik pengembangan software, dan literasi media digital di samping mata pelajaran utama.',
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'exp-1',
    title: 'Proyek Software & Otomasi Mandiri',
    organization: 'Rekayasa Pribadi',
    kind: 'Proyek Pribadi',
    period: 'Berlangsung',
    description:
      'Pengembangan mandiri di bidang otomasi Python, UI desktop Kivy, utilitas File Watcher, perangkat ADB Windows–Android, serta aplikasi web React/Vite modern.',
    highlights: [
      'Utilitas praktis yang dibangun untuk menyederhanakan alur kerja desktop dan belajar sehari-hari.',
      'Menekankan arsitektur bersih, keterbacaan kode, dan iterasi bertahap.',
    ],
  },
  {
    id: 'exp-2',
    title: 'Konten Digital & Desain Editorial',
    organization: 'Media Madrasah',
    kind: 'Kegiatan Organisasi',
    period: 'Berlangsung',
    description:
      'Berkontribusi dalam publikasi digital Media Madrasah dengan memadukan tipografi editorial, hierarki visual, dan komunikasi yang jelas.',
    highlights: [
      'Penerapan tata letak editorial dan penyampaian visual yang mudah diakses.',
      'Menjembatani estetika publikasi dengan UI web modern.',
    ],
  },
  {
    id: 'exp-3',
    title: 'Eksplorasi Open Source & Ekosistem',
    organization: 'Belajar Mandiri',
    kind: 'Open Source',
    period: 'Aktif',
    description:
      'Terus mempelajari ekosistem software modern, pola perkakas, dan alur kerja kolaboratif di bidang web maupun sistem.',
    highlights: [
      'Mengeksplorasi Rust, Lean, alur kerja serverless, dan integrasi AI terapan.',
    ],
  },
];

export const LEARNING_TIMELINE: LearningMilestone[] = [
  {
    id: 'lt-1',
    period: 'Tahap 01',
    category: 'Dasar Pemrograman',
    title: 'Logika, Bahasa & Pola Pikir Inti',
    description:
      'Membangun fondasi melalui C, C++, HTML, CSS, SQL, serta rasa ingin tahu awal pada logika terstruktur lewat Lean dan mikrokontroler Arduino.',
    focusAreas: ['Dasar C / C++', 'HTML5 & CSS3', 'SQL', 'Arduino'],
  },
  {
    id: 'lt-2',
    period: 'Tahap 02',
    category: 'Pengembangan Python',
    title: 'Otomasi & Utilitas Desktop',
    description:
      'Menerapkan Python lebih dari sekadar sintaks: prototipe GUI Kivy, utilitas File Watcher, pengelolaan unduhan, skrip Linux/Bash, dan alat bantu ADB Windows–Android.',
    focusAreas: ['Python', 'Kivy', 'Flask', 'Bash & ADB'],
  },
  {
    id: 'lt-3',
    period: 'Tahap 03',
    category: 'Pengembangan Web',
    title: 'Frontend Modern & Backend Terhubung',
    description:
      'Mengeksplorasi JavaScript secara menyeluruh dengan React, Vite, Tailwind CSS, Shadcn UI, REST API, alur JSON, Node.js, Bun, Firebase, dan Supabase.',
    focusAreas: ['React & Vite', 'Tailwind CSS', 'REST API', 'Firebase & Supabase'],
  },
  {
    id: 'lt-4',
    period: 'Tahap 04',
    category: 'AI & Kualitas Software',
    title: 'AI Terapan, Eksplorasi Sistem & UI/UX',
    description:
      'Menghubungkan API LLM dan ide AI Agent ke produk digital yang tenang serta berpusat pada pengguna sambil mendalami Rust, dasar keamanan, dan optimasi OS.',
    focusAreas: ['Integrasi LLM & API', 'Kualitas UI/UX', 'Rust', 'Keamanan Aplikasi'],
    isCurrent: true,
  },
];

export const HANDOFF_DESIGN_TOKENS = [
  { token: '--bg', light: '#F4F1EB', dark: '#161614', usage: 'Kanvas halaman utama bernuansa batu hangat / arang' },
  { token: '--surface', light: '#FCFAF6', dark: '#1F1F1C', usage: 'Kartu, panel, bilah navigasi, wadah terminal' },
  { token: '--surface-elevated', light: '#ECE8DF', dark: '#282824', usage: 'Permukaan sekunder, bingkai visual, panel hover' },
  { token: '--primary', light: '#1F1F1D', dark: '#F4F1EB', usage: 'Tombol utama, tab aktif, tanda merek' },
  { token: '--on-primary', light: '#F4F1EB', dark: '#1A1A18', usage: 'Teks kontras tinggi di atas tombol utama' },
  { token: '--secondary', light: '#8C8C8C', dark: '#B8B4AA', usage: 'Aksen netral, garis bantu, diagram skematik' },
  { token: '--text-primary', light: '#1F1F1D', dark: '#F4F1EB', usage: 'Judul & teks isi utama' },
  { token: '--text-secondary', light: '#484641', dark: '#D3CFC6', usage: 'Deskripsi pendukung & metadata' },
  { token: '--border', light: 'rgba(31,31,29,0.13)', dark: 'rgba(244,241,235,0.13)', usage: 'Garis tipis arsitektural pada kartu dan pembatas' },
  { token: '--border-subtle', light: 'rgba(31,31,29,0.08)', dark: 'rgba(244,241,235,0.08)', usage: 'Pemisah halus di dalam kartu' },
  { token: '--success', light: '#166534', dark: '#4ADE80', usage: 'Teks/ikon berhasil (selalu disertai label teks)' },
  { token: '--error', light: '#991B1B', dark: '#F87171', usage: 'Status kesalahan & validasi' },
];

export const HANDOFF_COMPONENTS = [
  { name: 'Navbar / MobileBottomNav', responsibility: 'Sticky header, navigasi bawah seluler yang dapat digeser, penanda halaman aktif, pengalih tema, pemicu Ctrl+K', states: 'desktop, mobile, active-route, scrolling, focus-visible' },
  { name: 'HeroSection', responsibility: 'Perkenalan editorial terbagi, tajuk utama, deskripsi singkat, tombol ajakan, kartu monogram, tautan sosial', states: 'dark, light, reduced-motion' },
  { name: 'AboutSection', responsibility: 'Biografi lengkap dengan tombol ringkas/penuh, filosofi, dan fokus belajar saat ini', states: 'concise, expanded' },
  { name: 'SkillsSection / SkillGroup', responsibility: 'Kelompok keahlian berbasis konfigurasi dengan label konteks yang jujur', states: 'default, hover' },
  { name: 'ProjectsSection / RepositoryCard', responsibility: 'Repositori GitHub terbaru, pencarian, filter bahasa, urutan, tombol grid/daftar', states: 'loading, error, grid, list, filtered, empty' },
  { name: 'ProjectDetailPage', responsibility: 'Tata letak studi kasus yang menyembunyikan bagian kosong, pratinjau gambar, tautan repo/demo', states: 'loaded, missing-optional-sections, not-found' },
  { name: 'GitHubSection', responsibility: 'Metrik ringkasan, grafik bahasa, umpan aktivitas, muat ulang manual, ringkasan kontribusi', states: 'success, loading, empty, error, rate-limit, cached' },
  { name: 'ExperienceSection & LearningTimeline', responsibility: 'Pendidikan, kegiatan pribadi/organisasi, dan tahapan belajar', states: 'default, current-stage-highlight' },
  { name: 'InteractiveTerminal', responsibility: 'Terminal navigasi internal aman dengan daftar perintah terbatas', states: 'idle, output, invalid-command, cleared' },
  { name: 'CommandPalette', responsibility: 'Overlay Ctrl+K / Cmd+K dengan pencarian, navigasi panah, Enter, dan Escape', states: 'closed, open, filtered, empty-result' },
  { name: 'ContactSection / ContactForm', responsibility: 'Formulir tervalidasi dengan penanda wajib, cek email, batas 1500 karakter, pesan kesalahan, dan toast', states: 'idle, invalid, submitting, success, error, rate-limit' },
  { name: 'PrivacyPage / NotFoundPage / HandoffPage', responsibility: 'Rute sekunder khusus dengan jalur kembali yang jelas', states: 'default' },
];

export const HANDOFF_INTERACTIONS = [
  { feature: 'Navigasi & Penanda Aktif', trigger: 'Klik tautan / gulir halaman', behavior: 'Gulir halus dengan kompensasi sticky header; menu mobile menutup otomatis setelah memilih halaman.' },
  { feature: 'Tema Gelap / Terang', trigger: 'Klik tombol tema / Command Palette', behavior: 'Mengubah kelas .dark pada <html>, menyimpan preferensi ke localStorage tanpa kedipan warna.' },
  { feature: 'Filter & Urutan Proyek', trigger: 'Pilih kategori, bahasa, urutan, atau cari', behavior: 'Menyaring secara dinamis dari bahasa yang tersedia. Menampilkan status kosong dan tombol atur ulang.' },
  { feature: 'Command Palette', trigger: 'Ctrl+K / Cmd+K atau tombol header', behavior: 'Membuka dialog pencarian cepat dengan dukungan panah atas/bawah, Enter, dan Escape.' },
  { feature: 'Terminal Interaktif', trigger: 'Ketik perintah + Enter atau klik saran', behavior: 'Hanya memproses perintah dalam daftar izin (help, about, skills, projects, github, contact, clear).' },
  { feature: 'Ringkasan GitHub', trigger: 'Tombol Muat Ulang', behavior: 'Memperbarui cap waktu tampilan ringkasan dan memberi notifikasi.' },
  { feature: 'Formulir Kontak', trigger: 'Kirim formulir', behavior: 'Memvalidasi kolom wajib, format email, dan batas panjang 10–1500 karakter dengan pesan langsung.' },
];

export const HANDOFF_ASSETS = [
  { asset: 'Logo / Monogram Pribadi', format: 'SVG', ratio: '1:1 (32–40px)', fallback: 'SVG monogram geometris "MA" (disertakan)' },
  { asset: 'Foto Profil / Avatar', format: 'WebP / AVIF', ratio: '4:5 atau 1:1', fallback: 'Bingkai kartu monogram arsitektural (disertakan)' },
  { asset: 'Screenshot Proyek', format: 'WebP / AVIF', ratio: '16:9 / 4:3', fallback: 'Diagram skematik bersih per kategori (disertakan)' },
  { asset: 'Gambar Open Graph', format: 'PNG / WebP', ratio: '1200×630', fallback: 'Dibuat saat tahap publikasi' },
  { asset: 'Favicon', format: 'SVG / ICO', ratio: '1:1', fallback: 'Diekspor dari monogram SVG MA' },
];

export const HANDOFF_RESPONSIVE_RULES = [
  { breakpoint: 'Ponsel (320–767 px)', layout: 'Alur satu kolom, menu tarik hamburger, tombol ajakan rapi, grid proyek satu kolom, target sentuh ≥ 40px.' },
  { breakpoint: 'Tablet (768–1023 px)', layout: 'Grid proyek dan keahlian 2 kolom yang seimbang dengan ruang tepi yang lega.' },
  { breakpoint: 'Desktop (1024–1439 px)', layout: 'Navbar 3 zona penuh, hero terbagi (teks + kartu profil), grid 2–3 kolom, kontak berdampingan.' },
  { breakpoint: 'Desktop Besar (1440 px+)', layout: 'Lebar maksimum 1200px terpusat dengan latar marmer editorial dan ritme vertikal seimbang.' },
];
