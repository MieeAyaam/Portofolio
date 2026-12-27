import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Code2,
  FolderKanban,
  Github,
  GraduationCap,
  Mail,
  Milestone,
  Terminal,
} from 'lucide-react';
import {
  LEARNING_TIMELINE,
  PROFILE,
  SKILL_CATEGORIES,
} from '../../data/portfolioData';
import { SocialLinks } from '../ui/SocialLinks';
import ProfileCard from '../ui/ProfileCard';
import FadeContent from '../ui/FadeContent';
import { MarbleBackdrop } from '../ui/MarbleBackdrop';
import type { ThemeMode } from '../../types/portfolio';

interface HomeOverviewPageProps {
  theme: ThemeMode;
  onNavigatePath: (path: string) => void;
  onCopyEmail: () => void;
}

export const HomeOverviewPage: React.FC<HomeOverviewPageProps> = ({
  theme,
  onNavigatePath,
  onCopyEmail,
}) => {
  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );
  const directoryItems = [
    {
      path: '/about',
      index: '01',
      title: 'Tentang Saya',
      subtitle: 'Latar belakang, prinsip rekayasa, dan fokus belajar saat ini.',
      meta: 'Profil & filosofi',
      icon: BookOpen,
      span: 'lg:col-span-5',
    },
    {
      path: '/skills',
      index: '02',
      title: 'Keahlian & Teknologi',
      subtitle: `${totalSkills} alat dan bahasa yang dikelompokkan dalam ${SKILL_CATEGORIES.length} bidang utama.`,
      meta: 'Ringkasan terstruktur',
      icon: Code2,
      span: 'lg:col-span-4',
    },
    {
      path: '/github',
      index: '04',
      title: 'GitHub',
      subtitle: 'Distribusi bahasa, aktivitas repositori, dan metrik ringkasan.',
      meta: 'Aktivitas kode',
      icon: Github,
      span: 'lg:col-span-3',
    },
    {
      path: '/experience',
      index: '05',
      title: 'Pengalaman & Pendidikan',
      subtitle: 'Proyek mandiri, publikasi Media Madrasah, dan jalur akademik.',
      meta: 'Latar belakang',
      icon: GraduationCap,
      span: 'lg:col-span-4',
    },
    {
      path: '/learning',
      index: '06',
      title: 'Lini Masa Belajar',
      subtitle: 'Perkembangan dari dasar pemrograman menuju web modern dan AI.',
      meta: `${LEARNING_TIMELINE.length} tahap`,
      icon: Milestone,
      span: 'lg:col-span-4',
    },
    {
      path: '/terminal',
      index: '07',
      title: 'Terminal Interaktif',
      subtitle: 'Konsol cepat berbasis keyboard untuk menjelajahi halaman portofolio.',
      meta: 'Navigasi perintah',
      icon: Terminal,
      span: 'lg:col-span-4',
    },
  ];

  const contentsColumns = [
    {
      numeral: 'I',
      title: 'Profil',
      links: [
        { num: '1.', label: 'Tentang Saya', path: '/about' },
        { num: '2.', label: 'Lini Masa Belajar', path: '/learning' },
      ],
    },
    {
      numeral: 'II',
      title: 'Repositori',
      links: [
        { num: '1.', label: 'Repositori', path: '/projects' },
        { num: '2.', label: 'Ringkasan GitHub', path: '/github' },
      ],
    },
    {
      numeral: 'III',
      title: 'Teknologi',
      links: [
        { num: '1.', label: 'Keahlian & Teknologi', path: '/skills' },
        { num: '2.', label: 'Terminal Interaktif', path: '/terminal' },
      ],
    },
    {
      numeral: 'IV',
      title: 'Latar Belakang',
      links: [
        { num: '1.', label: 'Pengalaman & Pendidikan', path: '/experience' },
        { num: '2.', label: 'Kontak & Kanal', path: '/contact' },
      ],
    },
  ];

  return (
    <div>
      {/* Flagship Monotone Editorial Hero */}
      <section className="relative border-b border-[var(--border)] bg-[var(--bg)] overflow-hidden">
        <MarbleBackdrop variant="cover" className="opacity-85 dark:opacity-75" />
        <div
          className="bg-editorial-dots absolute inset-0 opacity-20 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <FadeContent
              trigger="mount"
              effect="focus"
              duration={0.75}
              delay={0.04}
              stagger={0.07}
              ease="power2.out"
              className="lg:col-span-7 flex flex-col"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="monotone-rule shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-medium tracking-[0.02em] text-[var(--text-secondary)]">
                  {PROFILE.greeting} {PROFILE.displayName}
                </span>
              </div>

              <h1 className="text-[2.4rem] sm:text-[3.25rem] lg:text-[4.15rem] font-medium tracking-[-0.028em] leading-[1.06] text-[var(--text-primary)] max-w-2xl">
                Mengubah Ide Menjadi Pengalaman Digital yang{' '}
                <span className="inline-block italic font-normal bg-[var(--highlight-bg)] border-b-[2px] border-[var(--highlight-bar)] px-2.5 pb-1 pt-0.5 -mx-1 rounded-sm">
                  Bermakna.
                </span>
              </h1>

              <p className="mt-6 text-[15.5px] sm:text-[17.5px] leading-[1.7] text-[var(--text-secondary)] max-w-[48ch]">
                {PROFILE.supportingDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigatePath('/projects')}
                  className="btn-ink inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Lihat Repositori</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePath('/about')}
                  className="btn-stone inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Tentang Saya</span>
                </button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 max-w-md pt-7 border-t border-[var(--border-subtle)]">
                <div>
                  <p className="font-display text-3xl sm:text-[2.35rem] font-medium leading-none tracking-[-0.02em] text-[var(--text-primary)] tabular-nums">
                    GitHub
                  </p>
                  <p className="mt-2 text-[12.5px] text-[var(--text-muted)]">
                    Repositori publik
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-[2.35rem] font-medium leading-none tracking-[-0.02em] text-[var(--text-primary)] tabular-nums">
                    {totalSkills}
                  </p>
                  <p className="mt-2 text-[12.5px] text-[var(--text-muted)]">
                    Alat &amp; bahasa
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-[2.35rem] font-medium leading-none tracking-[-0.02em] text-[var(--text-primary)] tabular-nums">
                    0{LEARNING_TIMELINE.length}
                  </p>
                  <p className="mt-2 text-[12.5px] text-[var(--text-muted)]">
                    Tahap belajar
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <SocialLinks onCopyEmail={onCopyEmail} showLabels />
              </div>
            </FadeContent>

            <FadeContent
              trigger="mount"
              effect="fade"
              blur={6}
              duration={0.85}
              delay={0.18}
              ease="power2.out"
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-[380px] flex justify-center">
                <ProfileCard
                  name={PROFILE.displayName}
                  title="Penggiat IT & Calon Developer"
                  handle={PROFILE.githubUsername.replace(/^@/, '')}
                  avatarUrl="/assets/brand/profile-sunset.png"
                  status="Belajar & Membangun"
                  statusColor="#22c55e"
                  contactText="Kontak"
                  theme={theme}
                  radius={18}
                  holo={0.55}
                  glare={0.45}
                  tiltStrength={10}
                  parallax={8}
                  enableTilt={true}
                  intro={true}
                  showUserInfo={true}
                  enableMobileTilt={false}
                  onContactClick={() => onNavigatePath('/contact')}
                />
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* Monotone Editorial DAFTAR ISI Strip */}
      <section className="relative border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="relative h-24 sm:h-32 border-b border-[var(--border-subtle)] overflow-hidden">
          <MarbleBackdrop variant="banner" className="absolute inset-0" />
          <div className="relative h-full mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex items-end justify-between pb-5 sm:pb-6 gap-4">
            <div>
              <p className="text-[12px] font-medium tracking-[0.04em] text-[var(--text-muted)]">
                Indeks
              </p>
              <h2 className="mt-0.5 text-2xl sm:text-[2.15rem] font-medium tracking-[0.03em] uppercase text-[var(--text-primary)]">
                Daftar Isi
              </h2>
            </div>
            <p className="hidden sm:block text-right text-[13px] text-[var(--text-secondary)] max-w-[240px] leading-relaxed">
              Ringkasan terstruktur untuk proyek, keahlian, dan latar belakang.
            </p>
          </div>
        </div>

        <FadeContent
          effect="fade"
          blur={4}
          duration={0.65}
          stagger={0.07}
          threshold={0.12}
          ease="power2.out"
          className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-9 sm:py-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {contentsColumns.map((col) => (
            <div key={col.numeral} className="flex flex-col">
              <div className="pb-2.5 border-b border-[var(--border)] flex items-baseline gap-2">
                <span className="font-display italic text-[17px] font-medium text-[var(--primary)]">
                  {col.numeral}.
                </span>
                <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {col.title}
                </span>
              </div>
              <ul className="mt-3.5 space-y-2">
                {col.links.map((link) => (
                  <li key={link.path}>
                    <button
                      type="button"
                      onClick={() => onNavigatePath(link.path)}
                      className="group w-full text-left flex items-center justify-between gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] active:text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      <span>
                        <span className="font-mono text-xs text-[var(--text-muted)] mr-1.5 tabular-nums">
                          {link.num}
                        </span>
                        <span className="group-hover:underline group-active:underline underline-offset-4">
                          {link.label}
                        </span>
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 group-active:opacity-100 group-active:translate-x-0"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </FadeContent>
      </section>

      {/* Editorial Chapter Directory */}
      <section className="relative py-16 sm:py-20 bg-[var(--surface-elevated)]/40 overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeContent
            effect="focus"
            duration={0.8}
            ease="power2.out"
            threshold={0.12}
            className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
          >
            <div>
              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="monotone-rule shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-medium tracking-[0.02em] text-[var(--text-secondary)]">
                  Jelajahi per Bab
                </span>
              </div>
              <h2 className="text-3xl sm:text-[2.6rem] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--text-primary)]">
                Telusuri Setiap Bagian
              </h2>
            </div>
            <p className="relative text-sm text-[var(--text-secondary)] max-w-sm">
              Setiap topik memiliki halaman tersendiri dengan tata letak baca yang fokus.
            </p>
          </FadeContent>

          <FadeContent
            effect="focus"
            duration={0.8}
            stagger={0.12}
            threshold={0.1}
            ease="power2.out"
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5"
          >
            <button
              type="button"
              onClick={() => onNavigatePath('/projects')}
              className="lg:col-span-8 surface-card surface-card-interactive rounded-2xl p-5 sm:p-7 text-left flex flex-col justify-between group cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[var(--text-muted)]">
                    <FolderKanban className="w-3.5 h-3.5 text-[var(--text-primary)]" aria-hidden="true" />
                    <span>03 · /projects</span>
                  </div>
                  <h3 className="mt-2.5 text-xl sm:text-[1.7rem] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--text-primary)]">
                    Repositori GitHub
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)] max-w-xl leading-relaxed">
                    Jelajahi repositori publik dan lihat aktivitas pengembangan terbaru.
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] inline-flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-[var(--on-primary)] group-active:bg-[var(--primary)] group-active:border-[var(--primary)] group-active:text-[var(--on-primary)]">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-active:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[#F4F1EB]">
                <img
                  src="/assets/brand/logo-monogram-ma.png"
                  alt="Logo monogram MA Muhammad Arya"
                  className="h-44 w-full object-contain sm:h-52"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigatePath('/contact')}
              className="lg:col-span-4 surface-card surface-card-interactive rounded-2xl p-6 sm:p-7 text-left flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[var(--text-muted)]">
                  <Mail className="w-3.5 h-3.5 text-[var(--text-primary)]" aria-hidden="true" />
                  <span>08 · /contact</span>
                </div>
                <h3 className="mt-3 text-xl sm:text-[1.6rem] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--text-primary)]">
                  Mulai Percakapan
                </h3>
                <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  Hubungi saya untuk kolaborasi, diskusi proyek, atau pertanyaan teknis.
                </p>
              </div>

              <div className="mt-10 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-[var(--text-muted)] truncate">
                  {PROFILE.emailPlaceholder}
                </span>
                <span className="w-9 h-9 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] inline-flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-[var(--on-primary)] group-active:bg-[var(--primary)] group-active:border-[var(--primary)] group-active:text-[var(--on-primary)]">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-active:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          </FadeContent>

          <FadeContent
            effect="fade"
            blur={4}
            duration={0.65}
            stagger={0.06}
            threshold={0.08}
            ease="power2.out"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5"
          >
            {directoryItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => onNavigatePath(item.path)}
                  className={`${item.span} surface-card surface-card-interactive rounded-2xl p-6 text-left flex flex-col justify-between group cursor-pointer min-h-[188px]`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[var(--text-primary)]" aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[var(--text-muted)] tabular-nums">
                      {item.index} · {item.path}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[1.25rem] font-medium tracking-[-0.015em] leading-[1.25] text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.subtitle}
                    </p>
                    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {item.meta}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] inline-flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-[var(--on-primary)] group-active:bg-[var(--primary)] group-active:border-[var(--primary)] group-active:text-[var(--on-primary)]">
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-active:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </FadeContent>
        </div>
      </section>
    </div>
  );
};
