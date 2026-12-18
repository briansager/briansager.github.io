import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutContactStrip } from './components/AboutContactStrip';
import { CaseStudySection } from './components/CaseStudySection';
import { Hero } from './components/Hero';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { Navbar } from './components/Navbar';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import type { Project } from './data/portfolio';

interface LightboxState {
  images: LightboxImage[];
  index: number;
}

export function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenLightbox = useCallback((images: LightboxImage[], startIndex: number) => {
    setLightbox({ images, index: startIndex });
  }, []);

  const handleOpenProjectFromBot = useCallback((project: Project) => {
    const targetId =
      project.id === 'inkblade'
        ? 'also-built'
        : document.getElementById(`case-${project.id}`)
          ? `case-${project.id}`
          : 'work';
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    document.documentElement.dataset.theme = 'light';
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-ink focus:px-3.5 py-2 font-mono text-xs font-semibold text-surface shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <CaseStudySection onOpenLightbox={handleOpenLightbox} />
        </main>

        <AboutContactStrip onOpenLightbox={handleOpenLightbox} />

        <PortfolioChatbot
          onOpenProject={handleOpenProjectFromBot}
          hidden={Boolean(lightbox)}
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
