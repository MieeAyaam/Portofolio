import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  EXPERIENCE_ENTRIES,
  PROFILE,
  SKILL_CATEGORIES,
} from '../../data/portfolioData';
import FadeContent from '../ui/FadeContent';

export const AboutSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'biography' | 'philosophy'>('biography');

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Clean internal sub-tabs */}
        <div
          role="tablist"
          aria-label="Tampilan bagian Tentang"
          className="mb-10 inline-flex items-center gap-1 p-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'biography'}
            onClick={() => setActiveTab('biography')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'biography'
                ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            Biografi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'philosophy'}
            onClick={() => setActiveTab('philosophy')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'philosophy'
                ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            Filosofi &amp; Fokus
          </button>
        </div>

        {activeTab === 'biography' ? (
          <>
          <FadeContent
            key="biography"
            trigger="mount"
            effect="fade"
            blur={4}
            duration={0.55}
            stagger={0.08}
            ease="power2.out"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
          >
            <div className="lg:col-span-8 surface-card rounded-2xl p-6 sm:p-10">
              <p className="font-display text-xl sm:text-[1.48rem] leading-[1.46] font-normal tracking-[-0.015em] text-[var(--text-primary)] max-w-[50ch]">
                {PROFILE.shortIntro}
              </p>

              <div className="mt-7 pt-7 border-t border-[var(--border)] typeset typeset-editorial typeset-dropcap max-w-[62ch]">
                {(expanded ? PROFILE.fullBiography : PROFILE.fullBiography.slice(0, 2)).map(
                  (paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  )
                )}
              </div>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="btn-stone mt-7 inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <span>{expanded ? 'Tampilkan ringkasan singkat' : 'Baca biografi lengkap'}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="surface-card rounded-2xl p-6">
                <p className="font-display text-base font-medium text-[var(--text-primary)]">Sekilas Profil</p>
                <dl className="mt-4 divide-y divide-[var(--border-subtle)] text-sm">
                  <div className="py-3 first:pt-0">
                    <dt className="text-xs text-[var(--text-muted)]">Identitas</dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {PROFILE.displayName}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs text-[var(--text-muted)]">Peran</dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {PROFILE.role}
                    </dd>
                  </div>
                  <div className="py-3">
                    <dt className="text-xs text-[var(--text-muted)]">Publikasi</dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      Desain editorial Media Madrasah
                    </dd>
                  </div>
                  <div className="py-3 last:pb-0">
                    <dt className="text-xs text-[var(--text-muted)]">Fokus</dt>
                    <dd className="mt-0.5 text-[var(--text-secondary)]">
                      Pengembangan web, otomasi &amp; AI
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </FadeContent>

          {/* Editorial 3-Column Ruled Summary (Basic Info / Core Skills / Journey) */}
          <FadeContent
            effect="fade"
            blur={4}
            duration={0.65}
            stagger={0.08}
            threshold={0.1}
            ease="power2.out"
            className="mt-10 surface-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div>
              <h3 className="font-display text-base font-medium text-[var(--text-primary)] pb-2.5 border-b border-[var(--border)]">
                Informasi Dasar
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-[var(--text-muted)]">Nama</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">{PROFILE.displayName}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-[var(--text-muted)]">Peran</dt>
                  <dd className="font-medium text-[var(--text-primary)] text-right">Calon Pengembang</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-[var(--text-muted)]">GitHub</dt>
                  <dd className="font-mono text-xs text-[var(--text-secondary)] text-right">{PROFILE.githubUsername}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-[var(--text-muted)]">Email</dt>
                  <dd className="font-mono text-xs text-[var(--text-secondary)] text-right truncate">{PROFILE.emailPlaceholder}</dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="font-display text-base font-medium text-[var(--text-primary)] pb-2.5 border-b border-[var(--border)]">
                Keahlian Inti
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SKILL_CATEGORIES.slice(0, 4).map((cat) => (
                  <li key={cat.id} className="flex items-center justify-between gap-3">
                    <span className="font-medium text-[var(--text-primary)] truncate">{cat.title}</span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0 tabular-nums">
                      {cat.items.length} alat
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-medium text-[var(--text-primary)] pb-2.5 border-b border-[var(--border)]">
                Perjalanan
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {EXPERIENCE_ENTRIES.slice(0, 4).map((item) => (
                  <li key={item.id} className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[var(--text-primary)] truncate">{item.title}</span>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                      {item.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeContent>
          </>
        ) : (
          <FadeContent
            key="philosophy"
            trigger="mount"
            effect="fade"
            blur={4}
            duration={0.55}
            stagger={0.08}
            ease="power2.out"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Monotone 3-Circle Overlapping KEYWORDS Venn Diagram inspired by reference */}
            <article className="surface-card rounded-2xl p-6 sm:p-10 md:col-span-2 relative overflow-hidden">
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="monotone-rule shrink-0" aria-hidden="true" />
                    <span className="text-[13px] font-medium tracking-[0.02em] text-[var(--text-secondary)]">
                      Prinsip Utama
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-[2rem] font-medium tracking-[-0.02em] leading-[1.15] text-[var(--text-primary)]">
                    Tiga Kata di Balik Setiap Karya
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                    Setiap proyek berawal dari rasa ingin tahu, dibangun dengan logika rekayasa yang terstruktur, dan diarahkan pada kerapian serta manfaat nyata.
                  </p>
                </div>

                <div className="lg:col-span-7 flex items-center justify-center py-4">
                  <div className="relative flex items-center justify-center -space-x-4 sm:-space-x-6">
                    <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#d4d1c8]/85 dark:bg-[#3f3f3a]/85 border border-[var(--border)]/30 flex items-center justify-center text-center pr-5 sm:pr-6">
                      <span className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#262626] dark:text-[#f2efe9]">
                        Ingin Tahu
                      </span>
                    </div>
                    <div className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#8c8c8c]/85 dark:bg-[#6e6e69]/85 border border-[var(--border)]/30 flex items-center justify-center text-center px-3">
                      <span className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#f2efe9]">
                        Logika
                      </span>
                    </div>
                    <div className="relative z-20 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#262626]/92 dark:bg-[#f2efe9]/92 border border-[var(--border)]/30 flex items-center justify-center text-center pl-4 sm:pl-5">
                      <span className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#f2efe9] dark:text-[#262626]">
                        Kerapian
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="surface-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-mono text-[var(--primary)]">01 · Pola Pikir</p>
              <h2 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                Filosofi Pengembangan
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                {PROFILE.philosophy}
              </p>
            </article>

            <article className="surface-card rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-mono text-[var(--primary)]">02 · Arah</p>
              <h2 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                Tujuan Belajar
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
                {PROFILE.careerObjective}
              </p>
            </article>

            <article className="surface-card rounded-2xl p-6 sm:p-8 md:col-span-2">
              <p className="text-xs font-mono text-[var(--primary)]">03 · Topik Aktif</p>
              <h2 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                Fokus Belajar Saat Ini
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROFILE.currentFocus.map((item, idx) => (
                  <div
                    key={item}
                    className="rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] px-4 py-3.5 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs text-[var(--primary)] mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </FadeContent>
        )}
      </div>
    </section>
  );
};
