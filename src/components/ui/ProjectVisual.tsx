import React from 'react';
import {
  FolderSync,
  Smartphone,
  Sparkles,
  BookOpen,
  Server,
  Cpu,
} from 'lucide-react';
import type { ProjectEntry } from '../../types/portfolio';

interface ProjectVisualProps {
  variant: ProjectEntry['visualVariant'];
  title: string;
  aspect?: '16:9' | '4:3';
  showCaption?: boolean;
}

const VARIANT_META: Record<
  ProjectEntry['visualVariant'],
  { label: string; sublabel: string; icon: React.ComponentType<{ className?: string }> }
> = {
  watcher: {
    label: 'Alur Pemantauan File',
    sublabel: 'Arsitektur Otomasi',
    icon: FolderSync,
  },
  adb: {
    label: 'Jembatan Desktop ↔ Android',
    sublabel: 'Alur Utilitas Perangkat',
    icon: Smartphone,
  },
  'ai-study': {
    label: 'Alur Belajar Interaktif',
    sublabel: 'UI Terstruktur',
    icon: Sparkles,
  },
  'media-web': {
    label: 'Grid Publikasi Editorial',
    sublabel: 'Tipografi & Tata Letak',
    icon: BookOpen,
  },
  'web-api': {
    label: 'Skema Endpoint REST',
    sublabel: 'Arsitektur Backend',
    icon: Server,
  },
  arduino: {
    label: 'Sketsa I/O Mikrokontroler',
    sublabel: 'Skematik Hardware',
    icon: Cpu,
  },
};

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  variant,
  title,
  aspect = '16:9',
  showCaption = true,
}) => {
  const meta = VARIANT_META[variant];
  const Icon = meta.icon;
  const aspectClass = aspect === '4:3' ? 'aspect-[4/3]' : 'aspect-[16/9]';

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)] flex flex-col justify-between p-4 sm:p-5 select-none`}
      role="img"
      aria-label={`Diagram skematik ${meta.label} untuk ${title}`}
    >
      {/* Subtle architectural schematic lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
        viewBox="0 0 400 225"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path d="M0 45H400M0 90H400M0 135H400M0 180H400" stroke="var(--border)" strokeWidth="1" />
        <path d="M80 0V225M160 0V225M240 0V225M320 0V225" stroke="var(--border)" strokeWidth="1" />
        {variant === 'watcher' && (
          <>
            <rect x="34" y="48" width="96" height="58" rx="6" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.2" strokeOpacity="0.65" />
            <rect x="156" y="68" width="88" height="38" rx="6" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="270" y="48" width="96" height="58" rx="6" fill="var(--surface)" stroke="var(--secondary)" strokeWidth="1.2" strokeOpacity="0.6" />
            <path d="M130 86H156M244 86H270" stroke="var(--primary)" strokeWidth="1.2" strokeDasharray="3 3" />
          </>
        )}
        {variant === 'adb' && (
          <>
            <rect x="52" y="56" width="128" height="66" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="268" y="50" width="60" height="78" rx="10" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.2" strokeOpacity="0.7" />
            <path d="M180 89H268" stroke="var(--primary)" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="224" cy="89" r="4" fill="var(--primary)" />
          </>
        )}
        {variant === 'ai-study' && (
          <>
            <rect x="40" y="48" width="180" height="18" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="40" y="74" width="320" height="42" rx="6" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.2" strokeOpacity="0.6" />
            <rect x="40" y="124" width="140" height="11" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
          </>
        )}
        {variant === 'media-web' && (
          <>
            <rect x="38" y="50" width="184" height="84" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="236" y="50" width="126" height="36" rx="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.2" strokeOpacity="0.6" />
            <rect x="236" y="98" width="126" height="36" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          </>
        )}
        {variant === 'web-api' && (
          <>
            <rect x="46" y="50" width="308" height="22" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="46" y="80" width="308" height="22" rx="4" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.2" strokeOpacity="0.6" />
            <rect x="46" y="110" width="308" height="22" rx="4" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          </>
        )}
        {variant === 'arduino' && (
          <>
            <rect x="112" y="52" width="176" height="76" rx="8" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.2" strokeOpacity="0.65" />
            <path d="M60 72H112M60 90H112M60 108H112M288 72H340M288 90H340M288 108H340" stroke="var(--secondary)" strokeWidth="1.2" />
            <circle cx="152" cy="90" r="13" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
            <rect x="196" y="76" width="56" height="28" rx="3" fill="var(--surface-elevated)" stroke="var(--border-strong)" strokeWidth="1" />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
        <span>{aspect}</span>
        <span>Diagram</span>
      </div>

      {showCaption && (
        <div className="relative z-10 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--text-primary)] leading-snug truncate">
              {meta.label}
            </p>
            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 truncate">
              {meta.sublabel}
            </p>
          </div>
          <div className="w-8 h-8 rounded-md bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-[var(--primary)]" aria-hidden="true" />
          </div>
        </div>
      )}
    </div>
  );
};
