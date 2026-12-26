import React from 'react';

interface MarbleBackdropProps {
  variant?: 'cover' | 'banner' | 'card' | 'footer';
  className?: string;
}

/**
 * Pure SVG fluid monotone marble texture inspired by editorial print monographs.
 * Automatically adapts to Light/Dark themes via CSS custom properties.
 */
export const MarbleBackdrop: React.FC<MarbleBackdropProps> = ({
  variant = 'cover',
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `marble-base-${uid}`;
  const sheenId = `marble-sheen-${uid}`;

  if (variant === 'banner') {
    return (
      <div
        className={`relative overflow-hidden pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1200 220"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--marble-base)" />
              <stop offset="52%" stopColor="var(--marble-mid)" />
              <stop offset="100%" stopColor="var(--marble-base)" />
            </linearGradient>
            <linearGradient id={sheenId} x1="10%" y1="100%" x2="90%" y2="0%">
              <stop offset="0%" stopColor="var(--marble-vein)" stopOpacity="0.1" />
              <stop offset="50%" stopColor="var(--marble-vein-strong)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--marble-vein)" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="1200" height="220" fill={`url(#${gradId})`} />
          <path
            d="M-60 190 C140 60, 260 220, 480 95 C680 -10, 820 195, 1020 70 C1120 10, 1200 45, 1280 20 L1280 240 L-60 240 Z"
            fill="var(--marble-mid)"
            fillOpacity="0.72"
          />
          <path
            d="M-40 40 C160 175, 310 -20, 520 120 C730 250, 890 15, 1090 135 C1170 180, 1240 120, 1280 110"
            stroke="var(--marble-vein-strong)"
            strokeWidth="22"
            strokeOpacity="0.28"
            strokeLinecap="round"
          />
          <path
            d="M-60 140 C120 30, 300 210, 510 85 C710 -25, 870 175, 1060 65 C1150 15, 1230 80, 1290 55"
            stroke={`url(#${sheenId})`}
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M20 205 C210 95, 390 190, 590 70 C790 -40, 960 160, 1180 40"
            stroke="var(--marble-vein-strong)"
            strokeWidth="2.5"
            strokeOpacity="0.42"
          />
          <path
            d="M-20 95 C180 185, 350 45, 560 145 C770 235, 920 65, 1240 155"
            stroke="var(--marble-vein)"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <path
            d="M140 -10 C280 120, 440 20, 620 130 C820 245, 990 40, 1210 100"
            stroke="var(--marble-vein-strong)"
            strokeWidth="1.2"
            strokeOpacity="0.34"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 360 450"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--marble-base)" />
              <stop offset="50%" stopColor="var(--marble-mid)" />
              <stop offset="100%" stopColor="var(--marble-base)" />
            </linearGradient>
          </defs>
          <rect width="360" height="450" fill={`url(#${gradId})`} />
          <path
            d="M-40 310 C60 170, 140 350, 260 180 C320 90, 360 140, 410 70 L410 470 L-40 470 Z"
            fill="var(--marble-vein)"
            fillOpacity="0.22"
          />
          <path
            d="M-30 120 C75 260, 175 15, 290 190 C340 265, 370 190, 405 160"
            stroke="var(--marble-vein-strong)"
            strokeWidth="16"
            strokeOpacity="0.18"
            strokeLinecap="round"
          />
          <path
            d="M-40 245 C55 95, 165 305, 285 115 C340 35, 375 115, 410 90"
            stroke="var(--marble-vein-strong)"
            strokeWidth="2.2"
            strokeOpacity="0.34"
          />
          <path
            d="M-20 70 C90 215, 185 35, 315 215 C355 270, 385 240, 410 215"
            stroke="var(--marble-vein)"
            strokeWidth="1.4"
            strokeOpacity="0.45"
          />
          <path
            d="M-30 355 C85 240, 210 385, 390 240"
            stroke="var(--marble-vein-strong)"
            strokeWidth="1.2"
            strokeOpacity="0.28"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div
        className={`absolute inset-0 overflow-hidden pointer-events-none select-none opacity-25 ${className}`}
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-80 340 C190 110, 390 380, 680 185 C930 20, 1150 300, 1520 80"
            stroke="currentColor"
            strokeWidth="38"
            strokeOpacity="0.06"
            strokeLinecap="round"
          />
          <path
            d="M-60 120 C240 330, 520 40, 810 245 C1060 420, 1260 120, 1500 210"
            stroke="currentColor"
            strokeWidth="2"
            strokeOpacity="0.14"
          />
          <path
            d="M-40 265 C220 95, 480 315, 760 135 C1040 -35, 1250 220, 1520 95"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.18"
          />
        </svg>
      </div>
    );
  }

  // Default: 'cover'
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--marble-base)" stopOpacity="0" />
            <stop offset="55%" stopColor="var(--marble-mid)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--marble-base)" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id={sheenId} x1="15%" y1="10%" x2="95%" y2="90%">
            <stop offset="0%" stopColor="var(--marble-vein)" stopOpacity="0.06" />
            <stop offset="50%" stopColor="var(--marble-vein-strong)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--marble-vein)" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <rect width="1440" height="820" fill={`url(#${gradId})`} />

        {/* Broad silky monotone stone ribbons */}
        <path
          d="M520 -80 C640 160, 460 320, 690 500 C880 650, 990 480, 1210 660 C1340 765, 1420 710, 1520 680 L1520 -80 Z"
          fill="var(--marble-mid)"
          fillOpacity="0.48"
        />
        <path
          d="M-80 650 C140 480, 320 740, 560 540 C780 355, 910 655, 1180 410 C1320 285, 1410 340, 1520 260 L1520 880 L-80 880 Z"
          fill="var(--marble-vein)"
          fillOpacity="0.14"
        />
        <path
          d="M-40 520 C190 360, 380 640, 640 410 C870 205, 1030 510, 1290 250 C1390 150, 1460 190, 1520 140"
          stroke="var(--marble-vein-strong)"
          strokeWidth="36"
          strokeOpacity="0.16"
          strokeLinecap="round"
        />
        <path
          d="M120 860 C340 580, 580 760, 820 440 C1020 175, 1190 385, 1490 95"
          stroke={`url(#${sheenId})`}
          strokeWidth="14"
          strokeLinecap="round"
        />

        {/* Delicate architectural marble veins */}
        <path
          d="M-60 410 C180 260, 360 540, 620 320 C845 130, 1020 420, 1300 180 C1390 100, 1460 120, 1520 90"
          stroke="var(--marble-vein-strong)"
          strokeWidth="2"
          strokeOpacity="0.28"
        />
        <path
          d="M-40 590 C220 430, 420 695, 695 470 C930 280, 1095 570, 1365 315 C1430 255, 1485 265, 1525 235"
          stroke="var(--marble-vein-strong)"
          strokeWidth="1.5"
          strokeOpacity="0.32"
        />
        <path
          d="M360 -40 C560 190, 740 85, 920 295 C1110 515, 1260 290, 1520 470"
          stroke="var(--marble-vein)"
          strokeWidth="1.4"
          strokeOpacity="0.38"
        />
        <path
          d="M210 850 C460 620, 650 790, 910 520 C1120 300, 1280 510, 1520 320"
          stroke="var(--marble-vein-strong)"
          strokeWidth="1.2"
          strokeOpacity="0.26"
        />
        <path
          d="M780 -60 C920 140, 1080 65, 1230 230 C1320 330, 1420 260, 1520 295"
          stroke="var(--marble-vein-strong)"
          strokeWidth="1.2"
          strokeOpacity="0.24"
        />
      </svg>
    </div>
  );
};
