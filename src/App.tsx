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
import { ProjectGrid } from './components/ProjectGrid';
import type { Project } from './data/portfolio';
import { useTheme } from './hooks/useTheme';

interface LightboxState {
  images: LightboxImage[];
  index: number;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-canvas bg-dot-grid text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-signal focus:px-3.5 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-slate-950 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        <main id="main-content">
          <Hero onOpenLightbox={handleOpenLightbox} />
          <TechMarquee />
          <OrbitalProjectShowcase theme={theme} onOpenProject={handleOpenProject} />
          <CircuitSkills
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
            onOpenProject={handleOpenProject}
          />
          <ProjectGrid
            theme={theme}
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onOpenLightbox={handleOpenLightbox}
          />
          <EngineeringManifesto />
          <Credentials onOpenLightbox={handleOpenLightbox} />
        </main>

        <Footer onOpenProject={handleOpenProject} />

        <BackToTop
          hidden={commandOpen || chatOpen || Boolean(selectedProject) || Boolean(lightbox)}
        />

        <PortfolioChatbot
          onOpenProject={handleOpenProject}
          onOpenChange={setChatOpen}
          hidden={commandOpen || Boolean(selectedProject) || Boolean(lightbox)}
        />

        <CustomCursor disabled={commandOpen || Boolean(selectedProject) || Boolean(lightbox)} />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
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
