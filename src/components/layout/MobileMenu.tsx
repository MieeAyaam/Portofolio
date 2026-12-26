import React from 'react';
import { Moon, Sun, Search, ArrowRight } from 'lucide-react';
import { NAV_ITEMS } from './Navbar';
import type { RouteView, ThemeMode } from '../../types/portfolio';

interface MobileMenuProps {
  open: boolean;
  route: RouteView;
  theme: ThemeMode;
  onNavigatePath: (path: string) => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  open,
  route,
  theme,
  onNavigatePath,
  onToggleTheme,
  onOpenPalette,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      id="mobile-navigation"
      className="xl:hidden fixed inset-x-3 top-[72px] z-30 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md px-4 pt-3 pb-5 shadow-xl animate-fade-in-up max-h-[calc(100vh-88px)] overflow-y-auto"
    >
      <nav aria-label="Navigasi seluler" className="flex flex-col">
        {NAV_ITEMS.map((item) => {
          const isActive =
            (item.id === 'home' &&
              (route.type === 'home' || route.type === 'landing')) ||
            (item.id === 'projects' &&
              (route.type === 'projects' || route.type === 'project')) ||
            (item.id === 'experience' && route.type === 'experience') ||
            route.type === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigatePath(item.path);
                onClose();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center justify-between min-h-[44px] px-2.5 text-left text-[15px] font-semibold border-b border-[var(--border-subtle)] cursor-pointer transition-colors ${
                isActive
                  ? 'text-[var(--on-primary)] bg-[var(--primary)] rounded-lg my-0.5 border-b-0'
                  : 'text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`inline-flex items-center gap-2 text-xs font-mono ${
                  isActive ? 'text-[var(--on-primary)]/80' : 'text-[var(--text-muted)]'
                }`}
              >
                <span>{item.path}</span>
                <ArrowRight className="w-4 h-4 opacity-70" aria-hidden="true" />
              </span>
            </button>
          );
        })}

      </nav>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => {
            onToggleTheme();
            onClose();
          }}
          className="btn-stone flex items-center justify-center gap-2 min-h-[44px] rounded-xl text-sm font-semibold cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>Mode Terang</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span>Mode Gelap</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenPalette();
          }}
          className="btn-ink flex items-center justify-center gap-2 min-h-[44px] rounded-xl text-sm font-semibold cursor-pointer"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>Perintah</span>
        </button>
      </div>

      <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-end text-xs text-[var(--text-secondary)]">
        <button
          type="button"
          onClick={() => {
            onNavigatePath('/privacy');
            onClose();
          }}
          className="py-2 hover:text-[var(--text-primary)] font-medium cursor-pointer"
        >
          Kebijakan Privasi
        </button>
      </div>
    </div>
  );
};
