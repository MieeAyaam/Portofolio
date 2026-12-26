import React from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { formatShortDate } from '../../utils/portfolioLogic';
import { ProjectVisual } from '../ui/ProjectVisual';
import type { ProjectEntry } from '../../types/portfolio';

interface ProjectDetailPageProps {
  project: ProjectEntry;
  onBackToProjects: () => void;
  onOpenProject: (slug: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBackToProjects,
  onOpenProject,
}) => {
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackToProjects}
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Repositori</span>
        </button>

        {/* Header */}
        <header className="pb-8 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--text-muted)] mb-3">
            <span>Repositori</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Diperbarui {formatShortDate(project.updatedAt)}
            </span>
          </div>

          <h1 className="text-3xl sm:text-[2.85rem] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--text-primary)]">
            {project.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-[65ch]">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink inline-flex items-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>Lihat Repositori</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-stone inline-flex items-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Buka Demo Langsung</span>
              </a>
            )}
          </div>
        </header>

        {project.isSample && (
          <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs sm:text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)] font-medium">
              Catatan tampilan:
            </strong>{' '}
            Halaman ini menampilkan struktur studi kasus. Bagian opsional tanpa isi akan disembunyikan secara otomatis.
          </div>
        )}

        {/* Primary Visual */}
        <div className="mt-8">
          <ProjectVisual
            variant={project.visualVariant}
            title={project.name}
            aspect="16:9"
          />
        </div>

        {/* Metadata Row */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[var(--border)]">
          <div>
            <p className="text-xs font-mono text-[var(--text-muted)]">Teknologi Utama</p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              {[project.language, ...project.secondaryLanguages].join(' · ')}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[var(--text-muted)]">Status Pengembangan</p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              {project.status}
            </p>
          </div>
          <div>
            <p className="text-xs font-mono text-[var(--text-muted)]">Dibuat</p>
            <p className="mt-1 text-sm font-mono tabular-nums text-[var(--text-primary)]">
              {formatShortDate(project.createdAt)}
            </p>
          </div>
        </div>

        {/* Case Study Sections powered by Typeset editorial rhythm */}
        <article className="mt-12 typeset typeset-editorial max-w-[68ch]">
          {project.overview && (
            <>
              <h2>Ringkasan</h2>
              <p>{project.overview}</p>
            </>
          )}

          {project.problem && (
            <>
              <h2>Latar Belakang Masalah</h2>
              <p>{project.problem}</p>
            </>
          )}

          {project.objectives && project.objectives.length > 0 && (
            <>
              <h2>Tujuan</h2>
              <ul>
                {project.objectives.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {project.solution && (
            <>
              <h2>Pendekatan Solusi</h2>
              <p>{project.solution}</p>
            </>
          )}

          {project.features && project.features.length > 0 && (
            <>
              <h2>Fitur Utama</h2>
              <ul>
                {project.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <>
              <h2>Tantangan Pengembangan</h2>
              <ul>
                {project.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
        </article>

        {/* Visual Previews */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[var(--border)]">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-[var(--text-primary)] mb-5">
              Screenshot &amp; Pratinjau
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((item) => (
                <figure key={item.id}>
                  <ProjectVisual
                    variant={project.visualVariant}
                    title={item.layoutHint}
                    aspect={item.aspect}
                    showCaption={false}
                  />
                  <figcaption className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.layoutHint} — {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Related Projects */}
        <section className="mt-16 pt-10 border-t border-[var(--border)]">
          <h2 className="text-xl font-medium tracking-[-0.015em] text-[var(--text-primary)] mb-5">
            Jelajahi Proyek Lainnya
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {related.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onOpenProject(item.slug)}
                className="text-left rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--primary)]/50 transition-colors cursor-pointer group"
              >
                <p className="text-xs text-[var(--text-muted)]">
                  {item.category} · {item.language}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] flex items-center justify-between gap-2">
                  <span>{item.name}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {item.shortDescription}
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
