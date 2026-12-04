import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CircuitSkills } from './components/CircuitSkills';
import { CommandPalette } from './components/CommandPalette';
import { Credentials } from './components/Credentials';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { Navbar } from './components/Navbar';
import { ProjectGrid } from './components/ProjectGrid';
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
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenLightbox = useCallback(
    (images: LightboxImage[], startIndex: number) => {
      playTick();
      setLightbox({ images, index: startIndex });
    },
    [playTick],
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
      <div className="min-h-screen bg-canvas bg-dot-grid text-ink">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onPlayClick={playClick}
        />

        <main>
          <Hero />
          <CircuitSkills
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
            onPlayTick={playTick}
          />
          <ProjectGrid
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
            onPlayClick={playClick}
            onPlayTick={playTick}
            onOpenLightbox={handleOpenLightbox}
          />
          <Credentials onOpenLightbox={handleOpenLightbox} />
        </main>

        <Footer onPlayClick={playClick} />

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
