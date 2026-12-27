import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  GitFork,
  Github,
  LayoutGrid,
  List,
  RefreshCw,
  RotateCcw,
  Search,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { GitHubApiError, fetchGitHubRepositories } from '../../utils/githubApi';
import { formatShortDate } from '../../utils/portfolioLogic';
import { BlurFade } from '../ui/BlurFade';
import { GitHubStars } from '../ui/GitHubStars';
import type { GitHubRepositoriesMeta, GitHubRepository } from '../../types/github';
import type { ProjectSortOption } from '../../types/portfolio';

const SORT_LABELS: Record<ProjectSortOption, string> = {
  updated: 'Terbaru Diperbarui',
  created: 'Terbaru Dibuat',
  stars: 'Bintang Terbanyak',
  forks: 'Fork Terbanyak',
  alpha: 'Alfabetis (A–Z)',
};

interface RepositoryError {
  code: string;
  message: string;
}

export const ProjectsSection: React.FC = () => {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [meta, setMeta] = useState<GitHubRepositoriesMeta | null>(null);
  const [error, setError] = useState<RepositoryError | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [language, setLanguage] = useState('Semua');
  const [sort, setSort] = useState<ProjectSortOption>('updated');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const load = async (refresh = false, signal?: AbortSignal) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const result = await fetchGitHubRepositories(refresh, signal);
      setRepositories(result.repositories);
      setMeta(result.meta);
    } catch (cause) {
      if (signal?.aborted) return;
      setError({
        code: cause instanceof GitHubApiError ? cause.code : 'network',
        message:
          cause instanceof GitHubApiError
            ? cause.message
            : 'Tidak dapat terhubung ke layanan GitHub.',
      });
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    void load(false, controller.signal);
    return () => controller.abort();
  }, []);

  const languages = useMemo(
    () => [
      'Semua',
      ...Array.from(
        new Set(
          repositories
            .map((repository) => repository.language)
            .filter((value): value is string => Boolean(value))
        )
      ).sort((a, b) => a.localeCompare(b)),
    ],
    [repositories]
  );

  const filteredRepositories = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = repositories.filter((repository) => {
      const languageMatches =
        language === 'Semua' || repository.language === language;
      const searchMatches =
        !query ||
        [
          repository.name,
          repository.fullName,
          repository.description ?? '',
          repository.language ?? '',
          ...repository.topics,
        ]
          .join(' ')
          .toLowerCase()
          .includes(query);
      return languageMatches && searchMatches;
    });

    return filtered.sort((a, b) => {
      switch (sort) {
        case 'created':
          return Date.parse(b.createdAt) - Date.parse(a.createdAt);
        case 'stars':
          return b.stargazersCount - a.stargazersCount;
        case 'forks':
          return b.forksCount - a.forksCount;
        case 'alpha':
          return a.name.localeCompare(b.name);
        case 'updated':
        default:
          return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
      }
    });
  }, [language, repositories, search, sort]);

  const hasActiveFilters = language !== 'Semua' || search.trim().length > 0;
  const syncedLabel = meta?.syncedAt
    ? new Date(meta.syncedAt).toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : null;

  const resetFilters = () => {
    setLanguage('Semua');
    setSearch('');
    setSort('updated');
  };

  const renderRepository = (repository: GitHubRepository, index: number) => {
    if (viewMode === 'list') {
      return (
        <BlurFade
          key={repository.id}
          delay={Math.min(index * 0.035, 0.21)}
          className="w-full"
        >
          <article className="group flex flex-col gap-3 border-b border-[var(--border)] py-5 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <p className="mb-1 font-mono text-xs text-[var(--text-muted)]">
                {repository.fullName}
              </p>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                <a
                  href={repository.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors group-hover:text-[var(--primary)]"
                >
                  {repository.name}
                </a>
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {repository.description || 'Repositori ini belum memiliki deskripsi.'}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-4 text-xs text-[var(--text-secondary)]">
              {repository.language && <span>{repository.language}</span>}
              <GitHubStars
                value={repository.stargazersCount}
                className="text-xs"
              />
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                {repository.forksCount}
              </span>
              <a
                href={repository.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka ${repository.fullName} di GitHub`}
                className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[var(--primary)] hover:underline"
              >
                <span>Buka GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </BlurFade>
      );
    }

    return (
      <BlurFade
        key={repository.id}
        delay={Math.min(index * 0.035, 0.21)}
        className="h-full"
      >
        <article className="group flex h-full flex-col rounded-2xl surface-card surface-card-interactive p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-3">
            <div className="flex min-w-0 items-center gap-2">
              <Github
                className="h-4 w-4 shrink-0 text-[var(--text-primary)]"
                aria-hidden="true"
              />
              <span className="truncate font-mono text-xs text-[var(--text-muted)]">
                {repository.fullName}
              </span>
            </div>
            <ExternalLink
              className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
              aria-hidden="true"
            />
          </div>

          <div className="mt-4 flex flex-1 flex-col">
            <h3 className="text-[19px] font-medium leading-[1.28] tracking-[-0.015em] text-[var(--text-primary)]">
              <a
                href={repository.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors group-hover:text-[var(--primary)]"
              >
                {repository.name}
              </a>
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {repository.description || 'Repositori ini belum memiliki deskripsi.'}
            </p>

            {repository.topics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {repository.topics.slice(0, 4).map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[var(--text-secondary)]">
              {repository.language && (
                <span className="font-medium text-[var(--text-primary)]">
                  {repository.language}
                </span>
              )}
              <GitHubStars
                value={repository.stargazersCount}
                className="text-xs"
              />
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                {repository.forksCount}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
              <span className="text-xs text-[var(--text-muted)]">
                Diperbarui {formatShortDate(repository.updatedAt)}
              </span>
              <a
                href={repository.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka ${repository.fullName} di GitHub`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--primary)] hover:underline"
              >
                <span>Lihat di GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            {repository.homepage && (
              <a
                href={repository.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                <span>Demo proyek</span>
              </a>
            )}
          </div>
        </article>
      </BlurFade>
    );
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {filteredRepositories.length} dari {repositories.length} repositori
            </p>
            {syncedLabel && (
              <p className="text-xs text-[var(--text-muted)]">
                Sinkron terakhir: {syncedLabel}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-stone inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Profil GitHub</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => void load(true)}
              disabled={refreshing || loading}
              className="btn-ink inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {refreshing ? 'Menyinkronkan...' : 'Sinkronkan'}
            </button>
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative min-w-0 flex-1">
            <label htmlFor="repository-search" className="sr-only">
              Cari repositori GitHub
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="repository-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari repositori, bahasa, atau topik..."
              className="h-10 w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-36 flex-1 sm:flex-none sm:w-44">
              <label htmlFor="repository-language" className="sr-only">
                Saring berdasarkan bahasa pemrograman
              </label>
              <select
                id="repository-language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] pl-3 pr-9 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--primary)] focus:outline-none"
              >
                {languages.map((item) => (
                  <option key={item} value={item}>
                    {item === 'Semua' ? 'Semua bahasa' : item}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
            </div>

            <div className="relative min-w-40 flex-1 sm:flex-none sm:w-48">
              <label htmlFor="repository-sort" className="sr-only">
                Urutkan repositori
              </label>
              <select
                id="repository-sort"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value as ProjectSortOption)
                }
                className="h-10 w-full appearance-none rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] pl-3 pr-9 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--primary)] focus:outline-none"
              >
                {(Object.keys(SORT_LABELS) as ProjectSortOption[]).map((key) => (
                  <option key={key} value={key}>
                    {SORT_LABELS[key]}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Tampilan grid"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                  viewMode === 'grid'
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                aria-label="Tampilan daftar"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                  viewMode === 'list'
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]'
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mb-6 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
            <span>Filter diterapkan.</span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-medium text-[var(--primary)] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Atur ulang filter</span>
            </button>
          </div>
        )}

        {loading && (
          <div
            className="rounded-2xl surface-card p-8 text-sm text-[var(--text-secondary)]"
            role="status"
          >
            Menghubungkan ke GitHub dan memuat repositori...
          </div>
        )}

        {error && !loading && (
          <div
            className="rounded-2xl border border-[var(--error)]/35 bg-[var(--error-bg)] p-5"
            role="alert"
          >
            <p className="font-semibold">{error.message}</p>
            {error.code === 'github_not_configured' && (
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Tambahkan GITHUB_USERNAME pada konfigurasi server website.
              </p>
            )}
            <button
              type="button"
              onClick={() => void load(true)}
              disabled={refreshing}
              className="btn-stone mt-4 inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              Coba lagi
            </button>
          </div>
        )}

        {!loading && !error && repositories.length === 0 && (
          <div className="rounded-2xl surface-card px-6 py-16 text-center">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Belum ada repositori publik
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              GitHub berhasil dihubungi, tetapi akun ini belum memiliki repositori publik yang dapat ditampilkan.
            </p>
          </div>
        )}

        {!loading && !error && repositories.length > 0 && filteredRepositories.length === 0 && (
          <div className="rounded-2xl surface-card px-6 py-16 text-center">
            <h3 className="text-lg font-semibold text-[var(--text-primary)]">
              Tidak ada repositori yang cocok
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              Ubah kata kunci pencarian atau filter bahasa untuk melihat repositori lain.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-stone mt-5 inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Atur ulang filter
            </button>
          </div>
        )}

        {!loading && !error && filteredRepositories.length > 0 && (
          <div
            key={`repos-${viewMode}-${language}-${sort}`}
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
                : 'border-t border-[var(--border)]'
            }
          >
            {filteredRepositories.map(renderRepository)}
          </div>
        )}
      </div>
    </section>
  );
};
