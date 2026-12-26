import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import type { SkillLevelContext } from '../../types/portfolio';
import FadeContent from '../ui/FadeContent';

const CONTEXT_FILTERS: Array<'Semua' | SkillLevelContext> = [
  'Semua',
  'Digunakan di Proyek',
  'Sedang Dipelajari',
  'Mengeksplorasi',
];

function getContextTextClass(context: SkillLevelContext): string {
  switch (context) {
    case 'Digunakan di Proyek':
      return 'text-[var(--primary)]';
    case 'Sedang Dipelajari':
      return 'text-[var(--text-primary)]';
    case 'Mengeksplorasi':
      return 'text-[var(--text-secondary)]';
  }
}

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'Semua' | SkillLevelContext>('Semua');

  const visibleCategories = SKILL_CATEGORIES.map((category) => ({
    ...category,
    items:
      activeFilter === 'Semua'
        ? category.items
        : category.items.filter((item) => item.context === activeFilter),
  })).filter((category) => category.items.length > 0);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            role="tablist"
            aria-label="Saring keahlian berdasarkan konteks belajar"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] w-fit"
          >
            {CONTEXT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-[var(--text-muted)] tabular-nums">
            {visibleCategories.reduce((sum, cat) => sum + cat.items.length, 0)} item ditampilkan
          </p>
        </div>

        <FadeContent
          key={activeFilter}
          trigger="mount"
          effect="fade"
          blur={4}
          duration={0.5}
          stagger={0.06}
          ease="power2.out"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {visibleCategories.map((category) => (
            <article
              key={category.id}
              className="surface-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {category.title}
                </h2>
                <span className="text-xs font-mono text-[var(--text-muted)] tabular-nums shrink-0">
                  {category.items.length}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {category.summary}
              </p>

              <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {item.name}
                      </span>
                      {item.note && (
                        <span className="text-xs text-[var(--text-muted)] sm:ml-2 block sm:inline">
                          {item.note}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${getContextTextClass(
                        item.context
                      )}`}
                    >
                      {item.context}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </FadeContent>
      </div>
    </section>
  );
};
