export type ThemeMode = 'dark' | 'light';

export type RouteView =
  | { type: 'landing' }
  | { type: 'home' }
  | { type: 'about' }
  | { type: 'skills' }
  | { type: 'projects' }
  | { type: 'project'; slug: string }
  | { type: 'github' }
  | { type: 'experience' }
  | { type: 'learning' }
  | { type: 'terminal' }
  | { type: 'contact' }
  | { type: 'privacy' }
  | { type: 'handoff' }
  | { type: 'not-found'; path: string };

export type SkillLevelContext = 'Digunakan di Proyek' | 'Sedang Dipelajari' | 'Mengeksplorasi';

export interface SkillItem {
  name: string;
  context: SkillLevelContext;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: SkillItem[];
}

export type ProjectCategory =
  | 'Semua'
  | 'Otomasi'
  | 'Web'
  | 'AI & LLM'
  | 'Sistem & Utilitas'
  | 'Editorial';

export type ProjectSortOption =
  | 'updated'
  | 'created'
  | 'stars'
  | 'forks'
  | 'alpha';

export interface ProjectGalleryItem {
  id: string;
  caption: string;
  aspect: '16:9' | '4:3';
  layoutHint: string;
}

export interface ProjectEntry {
  slug: string;
  name: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  language: string;
  secondaryLanguages: string[];
  shortDescription: string;
  status: 'Dalam Pengembangan' | 'Proyek Belajar' | 'Konsep' | 'Diarsipkan';
  isSample: boolean;
  repoUrl?: string;
  liveDemoUrl?: string;
  updatedAt: string;
  createdAt: string;
  stars: number | null;
  forks: number | null;
  visualVariant: 'watcher' | 'adb' | 'ai-study' | 'media-web' | 'web-api' | 'arduino';
  overview?: string;
  problem?: string;
  objectives?: string[];
  solution?: string;
  features?: string[];
  challenges?: string[];
  gallery?: ProjectGalleryItem[];
}

export type GitHubPreviewState =
  | 'success'
  | 'loading'
  | 'empty'
  | 'error'
  | 'rate-limit'
  | 'cached';

export interface GitHubActivityItem {
  id: string;
  type: 'commit' | 'repository' | 'release';
  repo: string;
  summary: string;
  relativeTime: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  level: string;
  period: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  kind: 'Proyek Pribadi' | 'Kegiatan Organisasi' | 'Kolaborasi' | 'Open Source';
  period: string;
  description: string;
  highlights: string[];
}

export interface LearningMilestone {
  id: string;
  period: string;
  category: string;
  title: string;
  description: string;
  focusAreas: string[];
  isCurrent?: boolean;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export type ContactPreviewMode = 'normal' | 'error' | 'rate-limit';

export interface ToastMessage {
  id: string;
  tone: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

export interface CommandPaletteItem {
  id: string;
  label: string;
  group: 'Navigasi' | 'Proyek' | 'Aksi' | 'Dokumentasi';
  keywords: string[];
  hint?: string;
  action: () => void;
}
