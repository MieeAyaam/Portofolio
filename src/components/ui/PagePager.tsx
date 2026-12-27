import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PagerTarget {
  label: string;
  path: string;
  hint: string;
}

interface PagePagerProps {
  prev?: PagerTarget;
  next?: PagerTarget;
  onNavigatePath: (path: string) => void;
}

export const PagePager: React.FC<PagePagerProps> = ({
  prev,
  next,
  onNavigatePath,
}) => {
  if (!prev && !next) return null;

  return (
    <div className="border-t border-[var(--border)] mt-4">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {prev ? (
            <button
              type="button"
              onClick={() => onNavigatePath(prev.path)}
              className="surface-card surface-card-interactive rounded-2xl p-5 sm:p-6 text-left flex items-center gap-4 group cursor-pointer"
            >
              <span className="w-10 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-[var(--on-primary)] group-active:bg-[var(--primary)] group-active:border-[var(--primary)] group-active:text-[var(--on-primary)]">
                <ArrowLeft
                  className="w-4 h-4 transition-transform group-hover:-translate-x-0.5 group-active:-translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Sebelumnya
                </span>
                <p className="mt-0.5 text-base font-bold text-[var(--text-primary)] truncate">
                  {prev.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                  {prev.hint}
                </p>
              </div>
            </button>
          ) : (
            <div />
          )}

          {next && (
            <button
              type="button"
              onClick={() => onNavigatePath(next.path)}
              className="surface-card surface-card-interactive rounded-2xl p-5 sm:p-6 text-left sm:text-right flex items-center justify-between sm:justify-end gap-4 group cursor-pointer"
            >
              <div className="min-w-0 order-1">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Selanjutnya
                </span>
                <p className="mt-0.5 text-base font-bold text-[var(--text-primary)] truncate">
                  {next.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                  {next.hint}
                </p>
              </div>
              <span className="order-2 w-10 h-10 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--primary)] group-hover:border-[var(--primary)] group-hover:text-[var(--on-primary)] group-active:bg-[var(--primary)] group-active:border-[var(--primary)] group-active:text-[var(--on-primary)]">
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-active:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
