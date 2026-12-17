import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutContactStrip } from './components/AboutContactStrip';
import { CaseStudySection } from './components/CaseStudySection';
import { Hero } from './components/Hero';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { Navbar } from './components/Navbar';

interface LightboxState {
  images: LightboxImage[];
  index: number;
}

export function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleOpenLightbox = useCallback((images: LightboxImage[], startIndex: number) => {
    setLightbox({ images, index: startIndex });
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
