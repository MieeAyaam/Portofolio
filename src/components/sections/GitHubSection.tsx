import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Clock, Github, RefreshCw } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { GitHubApiError, fetchGitHubRepositories } from '../../utils/githubApi';
import type {
  GitHubRepositoriesMeta,
  GitHubRepository,
} from '../../types/github';

interface GitHubSectionProps {
  onNotify: (tone: 'success' | 'error' | 'info', title: string, description?: string) => void;
}

export const GitHubSection: React.FC<GitHubSectionProps> = ({ onNotify }) => {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [meta, setMeta] = useState<GitHubRepositoriesMeta | null>(null);
  const [error, setError] = useState<{ code: string; message: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (refresh = false) => {
    if (refreshing) return;
    if (refresh) setRefreshing(true);
    else setLoading(true);
    try {
      const result = await fetchGitHubRepositories(refresh);
      setRepositories(result.repositories);
      setMeta(result.meta);
      setError(null);
      if (refresh) onNotify('success', 'Ringkasan GitHub diperbarui');
    } catch (cause) {
      const message =
        cause instanceof GitHubApiError
          ? cause.message
          : 'Tidak dapat terhubung ke layanan GitHub.';
      setError({
        code: cause instanceof GitHubApiError ? cause.code : 'network',
        message,
      });
      if (refresh) onNotify('error', 'Sinkronisasi GitHub gagal', message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { void load(false); }, []);

  const languages = useMemo(() => {
    const entries = Object.entries(meta?.languages || {});
    return entries.sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [meta]);

  const syncedLabel = meta?.syncedAt
    ? new Date(meta.syncedAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
    : 'Belum disinkronkan';

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl surface-card p-5 sm:p-6">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex items-center justify-center shrink-0">
              <Github className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-base font-semibold truncate">{meta?.username ? `@${meta.username}` : PROFILE.githubUsername}</p>
              <p className="text-sm text-[var(--text-secondary)]">Data repositori publik yang berhasil disinkronkan.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono">{syncedLabel}</span>
            </div>
            <button type="button" onClick={() => void load(true)} disabled={refreshing} className="btn-stone h-9 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-60">
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
              {refreshing ? 'Memuat...' : 'Muat Ulang'}
            </button>
            {PROFILE.githubUrl && (
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ink h-9 px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5">
                Buka GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {loading && (
          <div className="rounded-2xl surface-card p-8 text-sm text-[var(--text-secondary)]" role="status">Memuat data GitHub...</div>
        )}

        {error && !loading && (
          <div className="rounded-2xl border border-[var(--error)]/35 bg-[var(--error-bg)] p-5" role="alert">
            <p className="font-semibold">{error.message}</p>
            {error.code === 'github_not_configured' && <p className="mt-1 text-xs text-[var(--text-secondary)]">Konfigurasi diperlukan sebelum statistik GitHub dapat ditampilkan.</p>}
          </div>
        )}

        {meta && !loading && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                ['Repositori Publik', meta.totalRepositories],
                ['Total Bintang', meta.totalStars],
                ['Total Fork', meta.totalForks],
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-2xl surface-card p-5">
                  <p className="text-xs text-[var(--text-secondary)]">{label}</p>
                  <p className="mt-2 text-3xl font-semibold font-mono tabular-nums">{value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl surface-card p-6">
                <h3 className="text-base font-semibold mb-5">Fokus Bahasa</h3>
                {languages.length ? (
                  <ul className="space-y-3">
                    {languages.map(([name, count]) => (
                      <li key={name} className="flex items-center justify-between gap-4 text-sm">
                        <span className="text-[var(--text-primary)]">{name}</span>
                        <span className="font-mono text-xs text-[var(--text-secondary)]">{count} repositori</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-sm text-[var(--text-secondary)]">Belum ada bahasa terdeteksi pada repositori yang relevan.</p>}
              </div>

              <div className="rounded-2xl surface-card p-6">
                <h3 className="text-base font-semibold mb-4">Aktivitas Terbaru</h3>
                {repositories.length ? (
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {repositories.slice(0, 5).map((repo) => (
                      <li key={repo.fullName} className="py-3 first:pt-0">
                        <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-[var(--primary)] hover:underline">{repo.fullName}</a>
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">{repo.description || 'Tidak ada deskripsi repositori.'}</p>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-sm text-[var(--text-secondary)]">Tidak ada repositori publik yang relevan.</p>}
              </div>
            </div>

            <div className="rounded-2xl surface-card p-6">
              <h3 className="text-base font-semibold">Ringkasan Kontribusi</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">Grafik kontribusi belum ditampilkan karena data GraphQL belum dikonfigurasi.</p>
              {PROFILE.githubUrl && <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary)] hover:underline">Lihat profil di GitHub <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /></a>}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
