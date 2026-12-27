import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROFILE, PROJECTS } from './data/portfolioData';
import { resolveRoute } from './utils/portfolioLogic';
import { Navbar } from './components/layout/Navbar';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { PageHeader } from './components/ui/PageHeader';
import { PagePager } from './components/ui/PagePager';
import { LandingPage } from './components/pages/LandingPage';
import { HomeOverviewPage } from './components/pages/HomeOverviewPage';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { GitHubSection } from './components/sections/GitHubSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { LearningTimelineSection } from './components/sections/LearningTimelineSection';
import { InteractiveTerminal } from './components/sections/InteractiveTerminal';
import { ContactSection } from './components/sections/ContactSection';
import { CommandPalette } from './components/overlays/CommandPalette';
import { ToastRegion } from './components/ui/ToastRegion';
import { ProjectDetailPage } from './components/pages/ProjectDetailPage';
import { PrivacyPage } from './components/pages/PrivacyPage';
import { HandoffPage } from './components/pages/HandoffPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { setThemeWithTransition } from './utils/themeTransition';
import type {
  CommandPaletteItem,
  RouteView,
  ThemeMode,
  ToastMessage,
} from './types/portfolio';

const THEME_STORAGE_KEY = 'arya-portfolio-theme-v2';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light') return 'light';
    return 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteView>(() =>
    resolveRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    (tone: ToastMessage['tone'], title: string, description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, tone, title, description }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 4200);
    },
    [dismissToast]
  );

  // Sync theme to documentElement & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan kesalahan akses penyimpanan di dalam iframe terbatas
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeWithTransition(
      theme === 'dark' ? 'light' : 'dark',
      setTheme,
      null,
      { fromCenter: true }
    );
  }, [theme]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global keyboard shortcut for Command Palette (Ctrl+K / Cmd+K)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (paletteOpen) setPaletteOpen(false);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen, mobileMenuOpen]);

  const navigatePath = useCallback((path: string) => {
    const nextRoute = resolveRoute(path);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCopyEmail = useCallback(() => {
    const text = PROFILE.emailPlaceholder;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) {
      addToast('info', 'Email belum dikonfigurasi');
      return;
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(text)
        .then(() => addToast('success', 'Email berhasil disalin', text))
        .catch(() => addToast('info', 'Alamat email', text));
    } else {
      addToast('info', 'Alamat email', text);
    }
  }, [addToast]);

  const commandItems = useMemo<CommandPaletteItem[]>(
    () => [
      {
        id: 'nav-landing',
        label: 'Halaman Sampul',
        group: 'Navigasi',
        keywords: ['sampul', 'cover', 'awal', 'pembuka'],
        hint: '/',
        action: () => navigatePath('/'),
      },
      {
        id: 'nav-home',
        label: 'Beranda',
        group: 'Navigasi',
        keywords: ['home', 'ringkasan', 'utama', 'indeks'],
        hint: '/home',
        action: () => navigatePath('/home'),
      },
      {
        id: 'nav-about',
        label: 'Tentang Saya',
        group: 'Navigasi',
        keywords: ['about', 'profil', 'biografi', 'filosofi'],
        hint: '/about',
        action: () => navigatePath('/about'),
      },
      {
        id: 'nav-skills',
        label: 'Keahlian & Teknologi',
        group: 'Navigasi',
        keywords: ['skills', 'python', 'javascript', 'react', 'arduino'],
        hint: '/skills',
        action: () => navigatePath('/skills'),
      },
      {
        id: 'nav-projects',
        label: 'Repositori',
        group: 'Navigasi',
        keywords: ['projects', 'karya', 'repositori'],
        hint: '/projects',
        action: () => navigatePath('/projects'),
      },
      {
        id: 'nav-github',
        label: 'Ringkasan GitHub',
        group: 'Navigasi',
        keywords: ['github', 'statistik', 'repositori', 'kontribusi'],
        hint: '/github',
        action: () => navigatePath('/github'),
      },
      {
        id: 'nav-experience',
        label: 'Pengalaman & Pendidikan',
        group: 'Navigasi',
        keywords: ['experience', 'sekolah', 'madrasah', 'kegiatan'],
        hint: '/experience',
        action: () => navigatePath('/experience'),
      },
      {
        id: 'nav-learning',
        label: 'Lini Masa Belajar',
        group: 'Navigasi',
        keywords: ['learning', 'perjalanan', 'tahap'],
        hint: '/learning',
        action: () => navigatePath('/learning'),
      },
      {
        id: 'nav-terminal',
        label: 'Terminal Interaktif',
        group: 'Navigasi',
        keywords: ['terminal', 'cli', 'perintah', 'konsol'],
        hint: '/terminal',
        action: () => navigatePath('/terminal'),
      },
      {
        id: 'nav-contact',
        label: 'Kontak',
        group: 'Navigasi',
        keywords: ['contact', 'email', 'pesan', 'formulir'],
        hint: '/contact',
        action: () => navigatePath('/contact'),
      },
      ...PROJECTS.slice(0, 3).map((project) => ({
        id: `proj-${project.slug}`,
        label: project.name,
        group: 'Proyek' as const,
        keywords: [project.language, project.category, 'studi kasus'],
        hint: project.language,
        action: () => navigatePath(`/projects/${project.slug}`),
      })),
      {
        id: 'act-theme',
        label: theme === 'dark' ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap',
        group: 'Aksi',
        keywords: ['tema', 'tampilan', 'gelap', 'terang', 'dark', 'light'],
        action: toggleTheme,
      },
      {
        id: 'act-github',
        label: 'Buka Profil GitHub',
        group: 'Aksi',
        keywords: ['eksternal', 'github'],
        hint: '↗',
        action: () => {
          if (PROFILE.githubUrl) window.location.href = PROFILE.githubUrl;
        },
      },
      {
        id: 'doc-privacy',
        label: 'Kebijakan Privasi',
        group: 'Dokumentasi',
        keywords: ['privasi', 'data', 'kebijakan'],
        hint: '/privacy',
        action: () => navigatePath('/privacy'),
      },
    ],
    [navigatePath, theme, toggleTheme]
  );

  const activeProject =
    route.type === 'project'
      ? PROJECTS.find((p) => p.slug === route.slug)
      : undefined;

  const experienceTabs = [
    {
      label: 'Pengalaman & Pendidikan',
      path: '/experience',
      active: route.type === 'experience',
    },
    {
      label: 'Lini Masa Belajar',
      path: '/learning',
      active: route.type === 'learning',
    },
  ];

  const routeKey =
    route.type === 'project'
      ? `project-${route.slug}`
      : route.type === 'not-found'
        ? `404-${route.path}`
        : route.type;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--primary)] focus:text-[var(--on-primary)] focus:text-sm focus:font-semibold"
      >
        Langsung ke konten utama
      </a>

      {route.type !== 'landing' && (
        <>
          <Navbar
            route={route}
            theme={theme}
            mobileMenuOpen={mobileMenuOpen}
            onNavigatePath={navigatePath}
            onThemeChange={setTheme}
            onOpenPalette={() => setPaletteOpen(true)}
            onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
          />

          <MobileMenu
            open={mobileMenuOpen}
            route={route}
            theme={theme}
            onNavigatePath={navigatePath}
            onThemeChange={setTheme}
            onOpenPalette={() => setPaletteOpen(true)}
            onClose={() => setMobileMenuOpen(false)}
          />
        </>
      )}

      <main id="main-content" key={routeKey} className="flex-1">
        {route.type === 'landing' && (
          <LandingPage
            theme={theme}
            onEnterHome={() => navigatePath('/home')}
            onNavigatePath={navigatePath}
            onThemeChange={setTheme}
          />
        )}

        {route.type === 'home' && (
          <HomeOverviewPage
            theme={theme}
            onNavigatePath={navigatePath}
            onCopyEmail={handleCopyEmail}
          />
        )}

        {route.type === 'about' && (
          <>
            <PageHeader
              index="01"
              breadcrumb="Tentang"
              title="Tentang Saya"
              description="Latar belakang pribadi, pola pikir rekayasa, dan rasa ingin tahu yang mendorong pembelajaran berkelanjutan."
              onGoHome={() => navigatePath('/home')}
            />
            <AboutSection />
            <PagePager
              prev={{ label: 'Ringkasan Beranda', path: '/home', hint: 'Kembali ke ringkasan portofolio' }}
              next={{ label: 'Keahlian & Teknologi', path: '/skills', hint: 'Bahasa, framework & alat' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'skills' && (
          <>
            <PageHeader
              index="02"
              breadcrumb="Keahlian"
              title="Keahlian & Teknologi"
              description="Bahasa pemrograman, framework, dan alat yang dikelompokkan berdasarkan bidang dan pengalaman praktik."
              onGoHome={() => navigatePath('/home')}
            />
            <SkillsSection />
            <PagePager
              prev={{ label: 'Tentang Saya', path: '/about', hint: 'Latar belakang & pola pikir rekayasa' }}
              next={{ label: 'Repositori', path: '/projects', hint: 'Repositori publik' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'projects' && (
          <>
            <PageHeader
              index="03"
              breadcrumb="Repositori"
              title="Repositori GitHub"
              description="Jelajahi repositori publik terbaru dan eksperimen pengembangan."
              onGoHome={() => navigatePath('/home')}
            />
            <ProjectsSection />
            <PagePager
              prev={{ label: 'Keahlian & Teknologi', path: '/skills', hint: 'Bahasa, framework & alat' }}
              next={{ label: 'Ringkasan GitHub', path: '/github', hint: 'Fokus bahasa & aktivitas' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'project' &&
          (activeProject ? (
            <ProjectDetailPage
              project={activeProject}
              onBackToProjects={() => navigatePath('/projects')}
              onOpenProject={(slug) => navigatePath(`/projects/${slug}`)}
            />
          ) : (
            <NotFoundPage
              path={`/projects/${route.slug}`}
              onBackHome={() => navigatePath('/')}
              onOpenProjects={() => navigatePath('/projects')}
            />
          ))}

        {route.type === 'github' && (
          <>
            <PageHeader
              index="04"
              breadcrumb="GitHub"
              title="Ringkasan & Statistik GitHub"
              description="Fokus bahasa pemrograman, sorotan terbaru, dan ringkasan repositori."
              onGoHome={() => navigatePath('/home')}
            />
            <GitHubSection onNotify={addToast} />
            <PagePager
              prev={{ label: 'Repositori', path: '/projects', hint: 'Repositori publik' }}
              next={{ label: 'Pengalaman & Pendidikan', path: '/experience', hint: 'Pendidikan & kegiatan Media Madrasah' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'experience' && (
          <>
            <PageHeader
              index="05"
              breadcrumb="Pengalaman"
              title="Pengalaman & Pendidikan"
              description="Proyek rekayasa mandiri, karya editorial Media Madrasah, dan latar belakang pendidikan."
              onGoHome={() => navigatePath('/home')}
              onNavigatePath={navigatePath}
              tabs={experienceTabs}
            />
            <ExperienceSection />
            <PagePager
              prev={{ label: 'Ringkasan GitHub', path: '/github', hint: 'Fokus bahasa & aktivitas' }}
              next={{ label: 'Lini Masa Belajar', path: '/learning', hint: 'Perkembangan dalam empat tahap belajar' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'learning' && (
          <>
            <PageHeader
              index="06"
              breadcrumb="Lini Masa Belajar"
              title="Lini Masa Belajar"
              description="Perjalanan dari dasar pemrograman dan otomasi Python menuju aplikasi web modern serta AI terapan."
              onGoHome={() => navigatePath('/home')}
              onNavigatePath={navigatePath}
              tabs={experienceTabs}
            />
            <LearningTimelineSection />
            <PagePager
              prev={{ label: 'Pengalaman & Pendidikan', path: '/experience', hint: 'Pendidikan & kegiatan pribadi' }}
              next={{ label: 'Terminal Interaktif', path: '/terminal', hint: 'Konsol navigasi berbasis keyboard' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'terminal' && (
          <>
            <PageHeader
              index="07"
              breadcrumb="Terminal"
              title="Terminal Interaktif"
              description="Konsol navigasi cepat berbasis keyboard untuk berpindah antar halaman portofolio."
              onGoHome={() => navigatePath('/home')}
            />
            <InteractiveTerminal onNavigatePath={navigatePath} />
            <PagePager
              prev={{ label: 'Lini Masa Belajar', path: '/learning', hint: 'Perkembangan dalam empat tahap' }}
              next={{ label: 'Kontak', path: '/contact', hint: 'Kanal langsung & formulir pesan' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'contact' && (
          <>
            <PageHeader
              index="08"
              breadcrumb="Kontak"
              title="Kontak"
              description="Kanal langsung dan formulir pesan untuk kolaborasi, pertanyaan, atau diskusi proyek."
              onGoHome={() => navigatePath('/home')}
            />
            <ContactSection
              onNotify={addToast}
              onCopyEmail={handleCopyEmail}
            />
            <PagePager
              prev={{ label: 'Terminal Interaktif', path: '/terminal', hint: 'Konsol navigasi berbasis keyboard' }}
              next={{ label: 'Ringkasan Beranda', path: '/home', hint: 'Kembali ke ringkasan portofolio' }}
              onNavigatePath={navigatePath}
            />
          </>
        )}

        {route.type === 'privacy' && (
          <PrivacyPage onBackHome={() => navigatePath('/home')} />
        )}

        {route.type === 'handoff' && (
          <HandoffPage onBackHome={() => navigatePath('/home')} />
        )}

        {route.type === 'not-found' && (
          <NotFoundPage
            path={route.path}
            onBackHome={() => navigatePath('/home')}
            onOpenProjects={() => navigatePath('/projects')}
          />
        )}
      </main>

      {route.type !== 'landing' && (
        <Footer
          onNavigatePath={navigatePath}
          onCopyEmail={handleCopyEmail}
        />
      )}

      <CommandPalette
        open={paletteOpen}
        items={commandItems}
        onClose={() => setPaletteOpen(false)}
      />

      <ToastRegion toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
