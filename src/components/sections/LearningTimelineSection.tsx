import React from 'react';
import { LEARNING_TIMELINE } from '../../data/portfolioData';
import FadeContent from '../ui/FadeContent';

export const LearningTimelineSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeContent
          effect="develop"
          duration={0.85}
          stagger={0.1}
          threshold={0.08}
          ease="power2.out"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {LEARNING_TIMELINE.map((item) => (
            <article
              key={item.id}
              className={`surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between ${
                item.isCurrent ? 'bg-[var(--surface-elevated)] border-[var(--border-strong)] shadow-[var(--card-shadow-lg)]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[var(--text-muted)] tabular-nums">
                    {item.period}
                  </span>
                  {item.isCurrent && (
                    <span className="text-[var(--primary)] font-sans font-medium">
                      Fokus Saat Ini
                    </span>
                  )}
                </div>

                <p className="mt-4 text-xs font-medium text-[var(--secondary)]">
                  {item.category}
                </p>
                <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>

              <p className="mt-6 pt-4 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--text-muted)]">
                {item.focusAreas.join(' · ')}
              </p>
            </article>
          ))}
        </FadeContent>
      </div>
    </section>
  );
};
