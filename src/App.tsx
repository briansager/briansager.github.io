import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { CircuitSkills } from './components/CircuitSkills';
import { CommandPalette } from './components/CommandPalette';
import { Credentials } from './components/Credentials';
import { CustomCursor } from './components/CustomCursor';
import { EngineeringManifesto, TechMarquee } from './components/EditorialBands';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { Navbar } from './components/Navbar';
import { OrbitalProjectShowcase } from './components/OrbitalProjectStage';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import { PortfolioIntroLoader } from './components/PortfolioIntroLoader';
import { ProjectGrid } from './components/ProjectGrid';
import type { Project } from './data/portfolio';
import type { Theme } from './hooks/useTheme';

interface LightboxState {
  images: LightboxImage[];
  index: number;
}

export function App() {
  const [navTheme, setNavTheme] = useState<Theme>('light');
  const [dockTheme, setDockTheme] = useState<Theme>('light');
  const [commandOpen, setCommandOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeDomain, setActiveDomain] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenLightbox = useCallback((images: LightboxImage[], startIndex: number) => {
    setLightbox({ images, index: startIndex });
  }, []);

  const handleOpenProject = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  // Ensure root stays neutral (never flips entire viewport); only small floating chrome adapts gently
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.dataset.theme = 'light';

    let rafId = 0;

    const resolveBandAtY = (bands: NodeListOf<HTMLElement>, y: number): Theme | null => {
      for (const band of bands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= y && rect.bottom > y) {
          const val = band.dataset.surfaceBand;
          if (val === 'light' || val === 'dark') return val;
        }
      }
      return null;
    };

    const syncChromeSurfaces = () => {
      rafId = 0;
      const bands = document.querySelectorAll<HTMLElement>('[data-surface-band]');
      if (bands.length === 0) return;

      const topSurface = resolveBandAtY(bands, 32);
      if (topSurface) {
        setNavTheme((prev) => (prev === topSurface ? prev : topSurface));
      }

      const bottomSurface = resolveBandAtY(bands, Math.max(64, window.innerHeight - 48));
      if (bottomSurface) {
        setDockTheme((prev) => (prev === bottomSurface ? prev : bottomSurface));
      }
    };

    const scheduleSync = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(syncChromeSurfaces);
    };

    syncChromeSurfaces();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const dockSurfaceClass = dockTheme === 'dark' ? 'dark theme-dark' : 'theme-light';

  return (
    <MotionConfig reducedMotion="user">
      <PortfolioIntroLoader />
      <div className="theme-stage min-h-screen overflow-x-clip bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-signal focus:px-3.5 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-slate-950 focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar
          surfaceTheme={navTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        <main id="main-content">
          {/* Band 1: Light Intro */}
          <div
            data-surface-band="light"
            className="theme-light bg-canvas bg-dot-grid text-ink"
          >
            <Hero onOpenLightbox={handleOpenLightbox} />
          </div>

          {/* Smooth Ambient Fade: Light -> Dark */}
          <div aria-hidden="true" className="h-52 bg-fade-light-to-dark sm:h-72 lg:h-96" />

          {/* Band 2: Dark Project Orbit & Circuit Skills */}
          <div
            data-surface-band="dark"
            className="dark theme-dark bg-canvas bg-dot-grid text-ink"
          >
            <TechMarquee />
            <OrbitalProjectShowcase theme="dark" onOpenProject={handleOpenProject} />
            <CircuitSkills
              activeDomain={activeDomain}
              onSelectDomain={setActiveDomain}
              onOpenProject={handleOpenProject}
            />
          </div>

          {/* Smooth Ambient Fade: Dark -> Light */}
          <div aria-hidden="true" className="h-52 bg-fade-dark-to-light sm:h-72 lg:h-96" />

          {/* Band 3: Light Selected Work Showcase */}
          <div
            data-surface-band="light"
            className="theme-light bg-canvas bg-dot-grid text-ink"
          >
            <ProjectGrid
              theme="light"
              activeDomain={activeDomain}
              onSelectDomain={setActiveDomain}
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
              onOpenLightbox={handleOpenLightbox}
            />
          </div>

          {/* Smooth Ambient Fade: Light -> Dark */}
          <div aria-hidden="true" className="h-52 bg-fade-light-to-dark sm:h-72 lg:h-96" />

          {/* Band 4: Dark Manifesto, Credentials & Footer */}
          <div
            data-surface-band="dark"
            className="dark theme-dark bg-canvas bg-dot-grid text-ink"
          >
            <EngineeringManifesto />
            <Credentials onOpenLightbox={handleOpenLightbox} />
            <Footer onOpenProject={handleOpenProject} />
          </div>
        </main>

        <div className={dockSurfaceClass}>
          <BackToTop
            hidden={commandOpen || chatOpen || Boolean(selectedProject) || Boolean(lightbox)}
          />

          <PortfolioChatbot
            onOpenProject={handleOpenProject}
            onOpenChange={setChatOpen}
            hidden={commandOpen || Boolean(selectedProject) || Boolean(lightbox)}
          />
        </div>

        <CustomCursor disabled={commandOpen || Boolean(selectedProject) || Boolean(lightbox)} />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
        />

        <ImageLightbox
          images={lightbox?.images ?? []}
          currentIndex={lightbox?.index ?? null}
          onClose={() => setLightbox(null)}
          onNavigate={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
        />
      </div>
    </MotionConfig>
  );
}

export default App;
