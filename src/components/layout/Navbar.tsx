import React from 'react';
import { Moon, Sun, Search, Menu, X } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import GooeyNav, { type GooeyNavItem } from '../ui/GooeyNav';
import { PROFILE } from '../../data/portfolioData';
import type { RouteView, ThemeMode } from '../../types/portfolio';

export const NAV_ITEMS = [
  { id: 'home', path: '/home', label: 'Beranda' },
  { id: 'about', path: '/about', label: 'Tentang' },
  { id: 'skills', path: '/skills', label: 'Keahlian' },
  { id: 'projects', path: '/projects', label: 'Proyek' },
  { id: 'github', path: '/github', label: 'GitHub' },
  { id: 'experience', path: '/experience', label: 'Pengalaman' },
  { id: 'learning', path: '/learning', label: 'Lini Masa Belajar' },
  { id: 'terminal', path: '/terminal', label: 'Terminal' },
  { id: 'contact', path: '/contact', label: 'Kontak' },
] as const;

const GOOEY_NAV_ITEMS: GooeyNavItem[] = NAV_ITEMS.map((item) => ({
  label: item.label,
  href: '#',
  path: item.path,
}));

interface NavbarProps {
  route: RouteView;
  theme: ThemeMode;
  mobileMenuOpen: boolean;
  onNavigatePath: (path: string) => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onToggleMobileMenu: () => void;
}

function getActiveCenterId(route: RouteView): string {
  if (route.type === 'landing' || route.type === 'home') return 'home';
  if (route.type === 'project') return 'projects';
  if (
    route.type === 'about' ||
    route.type === 'skills' ||
    route.type === 'projects' ||
    route.type === 'github' ||
    route.type === 'experience' ||
    route.type === 'learning' ||
    route.type === 'terminal' ||
    route.type === 'contact'
  ) {
    return route.type;
  }
  return 'home';
}

export const Navbar: React.FC<NavbarProps> = ({
  route,
  theme,
  mobileMenuOpen,
  onNavigatePath,
  onToggleTheme,
  onOpenPalette,
  onToggleMobileMenu,
}) => {
  const activeCenterId = getActiveCenterId(route);
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeCenterId)
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)] transition-colors">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Zone 1: Brand mark & wordmark */}
          <button
            type="button"
            onClick={() => onNavigatePath('/')}
            className="inline-flex items-center gap-2.5 font-display text-[17px] font-semibold tracking-[-0.015em] text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-75 transition-opacity"
            aria-label="Ke Halaman Sampul"
          >
            <BrandMark className="w-10 h-7 shrink-0" />
            <span>{PROFILE.displayName}</span>
          </button>

          {/* Primary route navigation */}
          <div
            className="hidden xl:flex min-w-0 items-center justify-center"
          >
            <GooeyNav
              items={GOOEY_NAV_ITEMS}
              initialActiveIndex={activeIndex}
              activeIndex={activeIndex}
              ariaLabel="Navigasi utama"
              onChange={(_, item) => {
                if (item.path) onNavigatePath(item.path);
              }}
              theme={theme}
              size="sm"
              frame
              animationTime={550}
              particleCount={10}
              spread={48}
              timeVariance={240}
              gooeyness={0.45}
              wobble={0.4}
              hoverEffect
            />
          </div>

          {/* Utility controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPalette}
              className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Buka command palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline font-mono text-[11px]">Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)] transition-colors shrink-0 cursor-pointer"
              aria-label={
                theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap'
              }
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMobileMenu}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors shrink-0 cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
