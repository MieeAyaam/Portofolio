import React from 'react';
import { ChevronRight } from 'lucide-react';
import FadeContent from './FadeContent';
import { MarbleBackdrop } from './MarbleBackdrop';

export interface PageTabLink {
  label: string;
  path: string;
  active: boolean;
}

interface PageHeaderProps {
  index: string;
  breadcrumb: string;
  title: string;
  description: string;
  onGoHome: () => void;
  onNavigatePath?: (path: string) => void;
  tabs?: PageTabLink[];
  rightSlot?: React.ReactNode;
  watermark?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  index,
  breadcrumb,
  title,
  description,
  onGoHome,
  onNavigatePath,
  tabs,
  rightSlot,
  watermark,
}) => {
  return (
    <header className="relative border-b border-[var(--border)] bg-[var(--surface-elevated)]/40 overflow-hidden">
      <MarbleBackdrop variant="banner" className="absolute inset-0 opacity-60 dark:opacity-45" />
      <div
        className="bg-editorial-dots absolute inset-0 opacity-18 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 pb-9 sm:pt-14 sm:pb-12">
        {/* Clean Unboxed Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="inline-flex items-center gap-2 text-[12.5px] text-[var(--text-muted)]">
            <li>
              <button
                type="button"
                onClick={onGoHome}
                className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                Beranda
              </button>
            </li>
            <li aria-hidden="true" className="text-[var(--secondary)]">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li aria-current="page" className="text-[var(--text-primary)] font-medium">
              {breadcrumb}
            </li>
            <li aria-hidden="true" className="text-[var(--secondary)]">
              ·
            </li>
            <li aria-hidden="true" className="font-mono text-[11.5px] text-[var(--text-secondary)] tabular-nums">
              {index}
            </li>
          </ol>
        </nav>

        <FadeContent
          trigger="mount"
          effect="focus"
          duration={0.7}
          ease="power2.out"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-3xl">
            <h1 className="text-[2.15rem] sm:text-5xl lg:text-[3.35rem] font-medium tracking-[-0.025em] leading-[1.06] text-[var(--text-primary)]">
              {title}
            </h1>
            <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] text-[var(--text-secondary)] max-w-[56ch]">
              {description}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </FadeContent>

        {/* Optional sibling route tabs */}
        {tabs && tabs.length > 0 && onNavigatePath && (
          <nav
            aria-label="Tab bagian terkait"
            className="mt-8 flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] w-fit"
          >
            {tabs.map((tab) => (
              <button
                key={tab.path}
                type="button"
                onClick={() => onNavigatePath(tab.path)}
                aria-current={tab.active ? 'page' : undefined}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab.active
                    ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};
