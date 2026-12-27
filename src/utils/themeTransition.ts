import { flushSync } from 'react-dom';
import type { ThemeMode } from '../types/portfolio';

interface ThemeTransitionOptions {
  duration?: number;
  fromCenter?: boolean;
}

export function setThemeWithTransition(
  theme: ThemeMode,
  onThemeChange: (theme: ThemeMode) => void,
  origin: Element | null,
  { duration = 400, fromCenter = false }: ThemeTransitionOptions = {}
): void {
  const root = document.documentElement;
  if (root.dataset.themeTransition === 'active') return;

  let applied = false;
  const applyTheme = () => {
    if (applied) return;
    applied = true;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
    onThemeChange(theme);
  };
  const prefersReducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const startViewTransition = document.startViewTransition;

  if (prefersReducedMotion || typeof startViewTransition !== 'function') {
    applyTheme();
    return;
  }

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  if (viewportWidth <= 0 || viewportHeight <= 0) {
    applyTheme();
    return;
  }

  const bounds =
    !fromCenter && origin
      ? origin.getBoundingClientRect()
      : { left: viewportWidth / 2, top: viewportHeight / 2, width: 0, height: 0 };
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const maxRadius = Math.hypot(
    Math.max(centerX, viewportWidth - centerX),
    Math.max(centerY, viewportHeight - centerY)
  );
  const radiusBasis = Math.hypot(viewportWidth, viewportHeight) / Math.SQRT2;
  const center = `${(centerX / viewportWidth) * 100}% ${(centerY / viewportHeight) * 100}%`;
  const clipPaths: [string, string] = [
    `circle(0% at ${center})`,
    `circle(${(maxRadius / radiusBasis) * 100}% at ${center})`,
  ];

  root.dataset.themeTransition = 'active';
  root.style.setProperty('--theme-transition-duration', `${duration}ms`);
  root.style.setProperty('--theme-transition-clip-from', clipPaths[0]);

  const cleanup = () => {
    delete root.dataset.themeTransition;
    root.style.removeProperty('--theme-transition-duration');
    root.style.removeProperty('--theme-transition-clip-from');
  };

  try {
    const transition = startViewTransition.call(document, () => {
      flushSync(applyTheme);
    });
    void transition.finished.then(cleanup, cleanup);
    void transition.ready
      .then(() => {
        if (root.dataset.themeTransition !== 'active') return;
        root.animate(
          { clipPath: clipPaths },
          {
            duration,
            easing: 'ease-in-out',
            fill: 'forwards',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(cleanup);
  } catch {
    cleanup();
    applyTheme();
  }
}
