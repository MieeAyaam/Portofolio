import { useEffect, useRef } from 'react';
import {
  BookOpen,
  Briefcase,
  Code2,
  FolderKanban,
  Github,
  Home,
  Mail,
  Terminal,
  User,
  type LucideIcon,
} from 'lucide-react';
import GooeyNav, { type GooeyNavItem } from '../ui/GooeyNav';
import { NAV_ITEMS, getActiveNavigationId } from './Navbar';
import type { RouteView, ThemeMode } from '../../types/portfolio';
import './MobileBottomNav.css';

type NavigationId = (typeof NAV_ITEMS)[number]['id'];

const NAV_ICONS: Record<NavigationId, LucideIcon> = {
  home: Home,
  about: User,
  skills: Code2,
  projects: FolderKanban,
  github: Github,
  experience: Briefcase,
  learning: BookOpen,
  terminal: Terminal,
  contact: Mail,
};

const GOOEY_NAV_ITEMS: GooeyNavItem[] = NAV_ITEMS.map((item) => {
  const Icon = NAV_ICONS[item.id];

  return {
    label: item.label,
    href: item.path,
    path: item.path,
    icon: <Icon aria-hidden="true" />,
  };
});

interface MobileBottomNavProps {
  route: RouteView;
  theme: ThemeMode;
  onNavigatePath: (path: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  route,
  theme,
  onNavigatePath,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeId = getActiveNavigationId(route);
  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeId)
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const centerActiveItem = () => {
      if (!scroller.clientWidth) return;
      const activeItem =
        scroller.querySelector<HTMLElement>('[aria-current="page"]');
      if (!activeItem) return;

      const scrollerRect = scroller.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();
      const left =
        scroller.scrollLeft +
        itemRect.left -
        scrollerRect.left -
        (scroller.clientWidth - itemRect.width) / 2;

      scroller.scrollTo({
        left: Math.max(0, Math.min(left, scroller.scrollWidth - scroller.clientWidth)),
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    };

    centerActiveItem();
    window.addEventListener('resize', centerActiveItem);
    return () => window.removeEventListener('resize', centerActiveItem);
  }, [activeIndex]);

  return (
    <div
      id="mobile-navigation"
      className={`mobile-bottom-nav xl:hidden fixed inset-x-0 bottom-0 z-30 ${
        theme === 'dark' ? 'mobile-bottom-nav--dark' : 'mobile-bottom-nav--light'
      }`}
    >
      <div
        ref={scrollerRef}
        role="region"
        aria-label="Geser untuk melihat semua halaman"
        tabIndex={0}
        className="mobile-bottom-nav__scroller"
      >
        <GooeyNav
          items={GOOEY_NAV_ITEMS}
          initialActiveIndex={activeIndex}
          activeIndex={activeIndex}
          ariaLabel="Navigasi utama seluler"
          className="mobile-bottom-nav__gooey"
          onChange={(_, item) => {
            if (item.path) onNavigatePath(item.path);
          }}
          theme={theme}
          color={theme === 'dark' ? '#F2EFE9' : '#262626'}
          activeTextColor={theme === 'dark' ? '#262626' : '#F2EFE9'}
          size="sm"
          frame
          animationTime={550}
          particleCount={10}
          spread={48}
          timeVariance={240}
          gooeyness={0.45}
          wobble={0.4}
          hoverEffect
        />
      </div>
    </div>
  );
};
