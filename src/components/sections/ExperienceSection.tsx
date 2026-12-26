import React from 'react';
import { EDUCATION_ENTRIES, EXPERIENCE_ENTRIES } from '../../data/portfolioData';
import FadeContent from '../ui/FadeContent';

export const ExperienceSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education Column */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-sm font-mono text-[var(--primary)]">
              Pendidikan
            </h2>
            <FadeContent
              effect="focus"
              duration={0.7}
              stagger={0.09}
              threshold={0.08}
              ease="power2.out"
              className="space-y-5"
            >
            {EDUCATION_ENTRIES.map((edu) => (
              <article
                key={edu.id}
                className="surface-card rounded-2xl p-6 sm:p-7"
              >
                <p className="text-xs font-mono text-[var(--text-muted)]">
                  {edu.period}
                  {edu.isPlaceholder ? ' · Dapat dikonfigurasi' : ''}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--primary)]">
                  {edu.level}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {edu.description}
                </p>
              </article>
            ))}
            </FadeContent>
          </div>

          {/* Activities & Projects Column */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-sm font-mono text-[var(--primary)]">
              Proyek, Organisasi & Kegiatan
            </h2>
            <FadeContent
              effect="focus"
              duration={0.7}
              stagger={0.09}
              threshold={0.08}
              ease="power2.out"
              className="space-y-5"
            >
              {EXPERIENCE_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  className="surface-card rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[var(--primary)] font-medium">
                      {entry.kind}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {entry.period}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    {entry.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.description}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-2">
                    {entry.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--primary)]/70 shrink-0"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </FadeContent>
          </div>
        </div>
      </div>
    </section>
  );
};
