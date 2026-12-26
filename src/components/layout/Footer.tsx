import React from 'react';
import { Github, Mail, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';
import { PROFILE } from '../../data/portfolioData';
import { NAV_ITEMS } from './Navbar';
import { MarbleBackdrop } from '../ui/MarbleBackdrop';

interface FooterProps {
  onNavigatePath: (path: string) => void;
  onCopyEmail: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigatePath,
  onCopyEmail,
}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--footer-bg)] text-[var(--footer-text)] border-t border-[var(--border)] mt-auto overflow-hidden">
      <MarbleBackdrop variant="footer" />
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="mb-10 pb-8 border-b border-[var(--footer-border)] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[13px] font-medium tracking-[0.04em] text-[var(--footer-muted)]">
              Terhubung
            </p>
            <p className="mt-1 font-display text-3xl sm:text-[3.1rem] font-medium tracking-[0.03em] leading-none uppercase text-[var(--footer-text)]">
              Terima Kasih
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[var(--footer-muted)] max-w-xs sm:text-right leading-relaxed">
            Terima kasih telah berkunjung. Selalu terbuka untuk kolaborasi dan tantangan rekayasa yang menarik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigatePath('/home')}
              className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <BrandMark className="w-11 h-8" />
              <span className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[var(--footer-text)]">
                {PROFILE.displayName}
              </span>
            </button>
            <p className="mt-4 text-sm text-[var(--footer-muted)] max-w-sm leading-relaxed">
              {PROFILE.role}. Berfokus pada clean code, pengembangan web modern, dan UI digital yang bermakna.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {PROFILE.githubUrl && (
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka profil GitHub"
                  className="w-10 h-10 rounded-xl border border-[var(--footer-border)] bg-[var(--footer-surface)] text-[var(--footer-text)] inline-flex items-center justify-center hover:bg-[var(--footer-text)] hover:text-[var(--footer-bg)] transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onCopyEmail}
                aria-label="Salin alamat email"
                className="w-10 h-10 rounded-xl border border-[var(--footer-border)] bg-[var(--footer-surface)] text-[var(--footer-text)] inline-flex items-center justify-center hover:bg-[var(--footer-text)] hover:text-[var(--footer-bg)] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePath('/contact')}
                className="h-10 px-4 rounded-xl border border-[var(--footer-border)] bg-[var(--footer-surface)] text-[var(--footer-text)] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[var(--footer-text)] hover:text-[var(--footer-bg)] transition-colors cursor-pointer"
              >
                <span>Kirim pesan</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-6">
            <h3 className="text-sm font-bold text-[var(--footer-text)] mb-4">
              Halaman
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigatePath(item.path)}
                    className="hover:text-[var(--footer-text)] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-[var(--footer-text)] mb-4">
              Jelajahi
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePath('/')}
                  className="hover:text-[var(--footer-text)] transition-colors cursor-pointer"
                >
                  Halaman Sampul
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-[var(--footer-text)] mb-4">
              Info
            </h3>
            <ul className="space-y-2.5 text-sm text-[var(--footer-muted)]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePath('/privacy')}
                  className="hover:text-[var(--footer-text)] transition-colors cursor-pointer"
                >
                  Kebijakan Privasi
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--footer-border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[var(--footer-muted)]">
          <p>
            © {year} {PROFILE.displayName}. Hak cipta dilindungi.
          </p>
          <p>Portofolio Pribadi · {PROFILE.githubUsername}</p>
        </div>
      </div>
    </footer>
  );
};
