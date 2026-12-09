import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { CircuitSkills } from './components/CircuitSkills';
import { CommandPalette } from './components/CommandPalette';
import { Credentials } from './components/Credentials';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { Navbar } from './components/Navbar';
import { ProjectGrid } from './components/ProjectGrid';
import type { Project } from './data/portfolio';
import { useSound } from './hooks/useSound';
import { useTheme } from './hooks/useTheme';

interface LightboxState {
  images: LightboxImage[];
  index: number;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { soundEnabled, toggleSound, playClick, playTick } = useSound();
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeDomain, setActiveDomain] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenLightbox = useCallback(
    (images: LightboxImage[], startIndex: number) => {
      playTick();
      setLightbox({ images, index: startIndex });
    },
    [playTick],
  );

  const handleOpenProjectFromSkills = useCallback(
    (project: Project) => {
      playClick();
      setSelectedProject(project);
    },
    [playClick],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        playClick();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [playClick]);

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
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onPlayClick={playClick}
        />

        <main id="main-content">
          <Hero />
          <CircuitSkills
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
            onOpenProject={handleOpenProjectFromSkills}
            onPlayTick={playTick}
          />
          <ProjectGrid
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onPlayClick={playClick}
            onPlayTick={playTick}
            onOpenLightbox={handleOpenLightbox}
          />
          <Credentials onOpenLightbox={handleOpenLightbox} />
        </main>

        <Footer onPlayClick={playClick} />

        <BackToTop
          hidden={commandOpen || Boolean(selectedProject) || Boolean(lightbox)}
          onPlayTick={playTick}
        />

        <CustomCursor
          disabled={commandOpen || Boolean(selectedProject) || Boolean(lightbox)}
        />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onPlayClick={playClick}
        />

        <ImageLightbox
          images={lightbox?.images ?? []}
          currentIndex={lightbox?.index ?? null}
          onClose={() => setLightbox(null)}
          onNavigate={(nextIndex) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
          }
          onPlayTick={playTick}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
