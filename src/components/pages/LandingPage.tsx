import React from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { MarbleBackdrop } from '../ui/MarbleBackdrop';
import FadeContent from '../ui/FadeContent';
import { PROFILE } from '../../data/portfolioData';
import type { ThemeMode } from '../../types/portfolio';

interface LandingPageProps {
  theme: ThemeMode;
  onEnterHome: () => void;
  onNavigatePath: (path: string) => void;
  onToggleTheme: () => void;
}

const COVER_LINKS = [
  { numeral: 'I.', label: 'Beranda', path: '/home' },
  { numeral: 'II.', label: 'Tentang', path: '/about' },
  { numeral: 'III.', label: 'Proyek', path: '/projects' },
  { numeral: 'IV.', label: 'Kontak', path: '/contact' },
] as const;

export const LandingPage: React.FC<LandingPageProps> = ({
  theme,
  onEnterHome,
  onNavigatePath,
  onToggleTheme,
}) => {
  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col justify-between bg-[var(--bg)] text-[var(--text-primary)] overflow-hidden">
      <MarbleBackdrop variant="cover" className="opacity-95 dark:opacity-85" />
      <div
        className="bg-editorial-dots absolute inset-0 opacity-20 pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="hidden sm:block pointer-events-none absolute inset-4 lg:inset-6 rounded-3xl border border-[var(--border)]/15"
        aria-hidden="true"
      />

      <header className="relative z-10 w-full">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-14 pt-8 sm:pt-10 pb-4 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark className="w-10 h-7 shrink-0" />
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[var(--text-primary)]">
              {PROFILE.displayName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
              2026
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'
              }
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/85 backdrop-blur-sm text-[var(--text-primary)] hover:bg-[var(--surface-elevated)] hover:border-[var(--primary)] transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 flex-1 flex items-center">
        <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
          <div className="max-w-4xl">
            <FadeContent
              trigger="mount"
              effect="fade"
              blur={4}
              duration={0.65}
              delay={0.05}
              ease="power2.out"
              className="flex items-center gap-3 mb-5 sm:mb-6"
            >
              <span className="monotone-rule shrink-0" aria-hidden="true" />
              <span className="text-[13px] font-medium tracking-[0.02em] text-[var(--text-secondary)]">
                Portofolio Pribadi
              </span>
            </FadeContent>

            <FadeContent
              trigger="mount"
              effect="focus"
              duration={0.85}
              delay={0.08}
              ease="power2.out"
            >
              <h1 className="font-display font-medium tracking-[0.015em] leading-[0.92] text-[var(--text-primary)] text-[clamp(2.9rem,10.2vw,8rem)] uppercase">
                Portofolio
              </h1>
            </FadeContent>

            <FadeContent
              trigger="mount"
              effect="focus"
              duration={0.75}
              delay={0.22}
              stagger={0.08}
              ease="power2.out"
              className="mt-6 sm:mt-8 max-w-[46ch]"
            >
              <p className="text-[16px] sm:text-[19px] font-normal leading-[1.65] text-[var(--text-primary)]/80">
                {PROFILE.displayName} — {PROFILE.role}. Mengeksplorasi software engineering, UI web modern, dan desain digital yang tenang.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onEnterHome}
                  className="btn-ink inline-flex items-center justify-center gap-2.5 h-12 sm:h-[52px] px-7 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Masuk Beranda</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePath('/projects')}
                  className="btn-stone inline-flex items-center justify-center gap-2 h-12 sm:h-[52px] px-6 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Repositori GitHub</span>
                </button>
              </div>
            </FadeContent>
          </div>
        </div>
      </div>

      <footer className="relative z-10 w-full">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-14 pb-8 sm:pb-10 pt-5 border-t border-[var(--border)]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <nav
            aria-label="Navigasi cepat halaman sampul"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {COVER_LINKS.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => onNavigatePath(item.path)}
                className="group inline-flex items-baseline gap-1.5 text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <span className="font-display italic font-medium text-[var(--primary)]">{item.numeral}</span>
                <span className="group-hover:underline underline-offset-4">{item.label}</span>
              </button>
            ))}
          </nav>

          <p className="text-[11px] font-mono tracking-[0.06em] text-[var(--text-muted)]">
            {PROFILE.githubUsername} · © 2026
          </p>
        </div>
      </footer>
    </div>
  );
};
