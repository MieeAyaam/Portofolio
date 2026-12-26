import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundPageProps {
  path: string;
  onBackHome: () => void;
  onOpenProjects: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  path,
  onBackHome,
  onOpenProjects,
}) => {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 sm:px-6 text-center">
        <p className="font-mono text-sm font-medium text-[var(--primary)] tabular-nums">
          404
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          Alamat yang diminta{' '}
          <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--surface-elevated)] text-[var(--text-primary)] break-all">
            {path}
          </code>{' '}
          tidak cocok dengan halaman mana pun di portofolio ini.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="btn-ink inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl text-sm font-semibold w-full sm:w-auto cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>
          <button
            type="button"
            onClick={onOpenProjects}
            className="btn-stone inline-flex items-center justify-center h-11 px-6 rounded-xl text-sm font-semibold w-full sm:w-auto cursor-pointer"
          >
            Jelajahi Proyek
          </button>
        </div>
      </div>
    </div>
  );
};
