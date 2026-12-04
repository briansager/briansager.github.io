import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface FooterProps {
  onPlayClick: () => void;
}

export function Footer({ onPlayClick }: FooterProps) {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    onPlayClick();
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: do nothing if clipboard is unavailable
    }
  };

  return (
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
        <div className="rounded-xl border border-line bg-surface p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-signal">
                04 // Get in Touch
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Let&apos;s build something meaningful.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
                {profile.availabilityDetail}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-signal px-4 py-2.5 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-md border border-line bg-canvas px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-signal/60"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-status" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-muted" />
                    {profile.links.email}
                  </>
                )}
              </button>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas px-3.5 py-2.5 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-canvas px-3.5 py-2.5 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
          <p>© 2026 {profile.name} · Engineering Portfolio</p>
          <p>Press Ctrl+K / ⌘K anywhere to open the command palette</p>
        </div>
      </div>
    </motion.footer>
  );
}
