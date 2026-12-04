import { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { Credentials } from './components/Credentials';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectGrid } from './components/ProjectGrid';
import { portfolioData } from './data/portfolio';
import { useTheme } from './hooks/useTheme';

function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal">
              02 // Technical Matrix
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Technical Skills
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            Grouped by practical engineering domains.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-line bg-surface p-5 transition-colors hover:border-signal/50"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-signal">
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [commandOpen, setCommandOpen] = useState(false);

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
    <div className="min-h-screen bg-canvas bg-dot-grid text-ink">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main>
        <Hero />
        <ProjectGrid />
        <SkillsSection />
        <Credentials />
      </main>

      <Footer />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}

export default App;
