import React from 'react';
import { Github, Mail, ArrowUpRight, Linkedin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface SocialLinksProps {
  onCopyEmail?: () => void;
  showLabels?: boolean;
  className?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  onCopyEmail,
  showLabels = false,
  className = '',
}) => {
  const emailConfigured = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(PROFILE.emailPlaceholder);
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      {PROFILE.githubUrl && (
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-1.5"
          aria-label="Buka profil GitHub"
        >
          <Github className="w-4 h-4" aria-hidden="true" />
          {showLabels && <span>GitHub</span>}
          {showLabels && <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
        </a>
      )}

      {PROFILE.linkedinUrl && (
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-1.5"
          aria-label="Buka profil LinkedIn"
        >
          <Linkedin className="w-4 h-4" aria-hidden="true" />
          {showLabels && <span>LinkedIn</span>}
        </a>
      )}

      {emailConfigured && onCopyEmail ? (
        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer"
          aria-label="Salin alamat email"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          {showLabels && <span>Email</span>}
        </button>
      ) : emailConfigured ? (
        <a
          href={`mailto:${PROFILE.emailPlaceholder}`}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 py-1.5"
          aria-label="Kirim email"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          {showLabels && <span>Email</span>}
        </a>
      ) : null}
    </div>
  );
};
