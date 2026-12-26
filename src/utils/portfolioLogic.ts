import type {
  CommandPaletteItem,
  ContactFormErrors,
  ContactFormValues,
  ProjectCategory,
  ProjectEntry,
  ProjectSortOption,
  RouteView,
} from '../types/portfolio';

export const MESSAGE_MAX_LENGTH = 1500;
export const MESSAGE_MIN_LENGTH = 10;

export function resolveRoute(pathname: string): RouteView {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  switch (cleanPath) {
    case '/':
      return { type: 'landing' };
    case '/home':
      return { type: 'home' };
    case '/about':
      return { type: 'about' };
    case '/skills':
      return { type: 'skills' };
    case '/projects':
      return { type: 'projects' };
    case '/github':
      return { type: 'github' };
    case '/experience':
      return { type: 'experience' };
    case '/learning':
      return { type: 'learning' };
    case '/terminal':
      return { type: 'terminal' };
    case '/contact':
      return { type: 'contact' };
    case '/privacy':
      return { type: 'privacy' };
    case '/handoff':
      return { type: 'handoff' };
    default:
      break;
  }
  if (cleanPath.startsWith('/projects/')) {
    const slug = decodeURIComponent(cleanPath.slice('/projects/'.length));
    if (slug && !slug.includes('/')) {
      return { type: 'project', slug };
    }
  }
  return { type: 'not-found', path: cleanPath };
}

export function getAvailableLanguages(projects: ProjectEntry[]): string[] {
  const set = new Set<string>();
  for (const project of projects) {
    if (project.language) {
      set.add(project.language);
    }
  }
  return ['Semua', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
}

export interface ProjectFilterCriteria {
  category: ProjectCategory;
  language: string;
  sort: ProjectSortOption;
  search?: string;
}

export function filterAndSortProjects(
  projects: ProjectEntry[],
  criteria: ProjectFilterCriteria
): ProjectEntry[] {
  const query = (criteria.search || '').trim().toLowerCase();

  const filtered = projects.filter((project) => {
    const categoryMatch =
      criteria.category === 'Semua' || project.category === criteria.category;
    const languageMatch =
      criteria.language === 'Semua' || project.language === criteria.language;
    const searchMatch =
      !query ||
      project.name.toLowerCase().includes(query) ||
      project.shortDescription.toLowerCase().includes(query) ||
      project.language.toLowerCase().includes(query) ||
      project.secondaryLanguages.some((lang) => lang.toLowerCase().includes(query));

    return categoryMatch && languageMatch && searchMatch;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (criteria.sort) {
      case 'updated':
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      case 'created':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'stars':
        return (b.stars ?? -1) - (a.stars ?? -1);
      case 'forks':
        return (b.forks ?? -1) - (a.forks ?? -1);
      case 'alpha':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return sorted;
}

export type TerminalCommandResult =
  | { kind: 'clear' }
  | { kind: 'output'; lines: string[]; navigateTo?: string; isError?: boolean };

const ALLOWED_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'github',
  'contact',
  'clear',
] as const;

export function parseTerminalCommand(rawInput: string): TerminalCommandResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { kind: 'output', lines: ['Ketik "help" untuk melihat daftar perintah portofolio yang tersedia.'] };
  }

  const command = trimmed.toLowerCase().split(/\s+/)[0];

  switch (command) {
    case 'clear':
      return { kind: 'clear' };
    case 'help':
      return {
        kind: 'output',
        lines: [
          'Perintah navigasi internal yang tersedia:',
          '  about      Ringkasan profil dan buka halaman Tentang',
          '  skills     Daftar teknologi utama dan buka halaman Keahlian',
          '  projects   Jelajahi karya pilihan dan buka halaman Proyek',
          '  github     Lihat ringkasan GitHub dan buka halaman GitHub',
          '  contact    Buka halaman Kontak dan formulir pesan',
          '  clear      Bersihkan riwayat terminal',
          'Catatan: Perintah shell/OS dinonaktifkan.',
        ],
      };
    case 'about':
      return {
        kind: 'output',
        navigateTo: 'about',
        lines: [
          'Muhammad Arya — Penggiat IT & Calon Software Developer',
          'Pelajar yang mengeksplorasi Python, JavaScript, C/C++, Rust, Lean, Arduino, rekayasa web, dan AI terapan.',
          'Mengarahkan ke /about...',
        ],
      };
    case 'skills':
      return {
        kind: 'output',
        navigateTo: 'skills',
        lines: [
          'Bahasa: Python, JavaScript, C, C++, Rust, Lean',
          'Web & Backend: HTML5, CSS3, SQL, React, Vite, Tailwind CSS, Node.js, Bun, Flask, Firebase, Supabase',
          'Alat & Embedded: Git, Linux/Bash, Windows, ADB, Arduino',
          'Mengarahkan ke /skills...',
        ],
      };
    case 'projects':
      return {
        kind: 'output',
        navigateTo: 'projects',
        lines: [
          'Membuka karya pilihan dan eksperimen repositori.',
          'Mengarahkan ke /projects...',
        ],
      };
    case 'github':
      return {
        kind: 'output',
        navigateTo: 'github',
        lines: [
          'Membuka fokus bahasa, aktivitas terbaru, dan ringkasan GitHub.',
          'Mengarahkan ke /github...',
        ],
      };
    case 'contact':
      return {
        kind: 'output',
        navigateTo: 'contact',
        lines: [
          'Membuka kanal kontak langsung dan formulir pesan.',
          'Mengarahkan ke /contact...',
        ],
      };
    default:
      return {
        kind: 'output',
        isError: true,
        lines: [
          `Perintah tidak dikenali: "${command}".`,
          `Perintah yang diizinkan: ${ALLOWED_COMMANDS.join(', ')}.`,
          'Perintah shell bebas tidak didukung.',
        ],
      };
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Silakan masukkan nama Anda.';
  } else if (name.length < 2) {
    errors.name = 'Nama minimal terdiri dari 2 karakter.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Silakan masukkan alamat email Anda.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Silakan masukkan alamat email yang valid.';
  }

  if (!subject) {
    errors.subject = 'Silakan tambahkan subjek singkat.';
  } else if (subject.length < 3) {
    errors.subject = 'Subjek minimal terdiri dari 3 karakter.';
  }

  if (!message) {
    errors.message = 'Silakan tulis pesan Anda.';
  } else if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Pesan minimal terdiri dari ${MESSAGE_MIN_LENGTH} karakter.`;
  } else if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Pesan tidak boleh melebihi ${MESSAGE_MAX_LENGTH} karakter.`;
  }

  return errors;
}

export function filterPaletteItems(
  items: CommandPaletteItem[],
  query: string
): CommandPaletteItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter(
    (item) =>
      item.label.toLowerCase().includes(normalized) ||
      item.group.toLowerCase().includes(normalized) ||
      item.keywords.some((kw) => kw.toLowerCase().includes(normalized))
  );
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('id-ID', {
    month: 'short',
    year: 'numeric',
  });
}
