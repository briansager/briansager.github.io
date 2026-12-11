import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CornerDownLeft, Terminal, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useScrollLock } from '../hooks/useScrollLock';
import type { Theme } from '../hooks/useTheme';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onPlayClick: () => void;
}

interface QuickNavItem {
  id: string;
  command: string;
  label: string;
  description: string;
  targetId: string;
}

interface LogEntry {
  id: number;
  command: string;
  output: string[];
  tone?: 'default' | 'accent' | 'error' | 'status';
  preformatted?: boolean;
}

const QUICK_NAV_ITEMS: QuickNavItem[] = [
  {
    id: 'projects',
    command: 'projects',
    label: 'Jump to Projects',
    description: 'VERDE, RO controller, Index 0, Solaris Nexus, ChorusGlyph, Murmuration, SynAck, InkBlade',
    targetId: 'projects',
  },
  {
    id: 'skills',
    command: 'skills',
    label: 'Jump to Skills',
    description: 'Programming, Embedded & Hardware, Edge AI, Web, Cloud',
    targetId: 'skills',
  },
  {
    id: 'credentials',
    command: 'credentials',
    label: 'Jump to Credentials',
    description: `BS Computer Engineering, ${portfolioData.certifications.length} certifications, leadership & awards`,
    targetId: 'credentials',
  },
  {
    id: 'contact',
    command: 'contact',
    label: 'Jump to Contact',
    description: 'Email, GitHub, LinkedIn, and internship availability',
    targetId: 'contact',
  },
];

const TERMINAL_COMMANDS = [
  { cmd: 'neofetch', desc: 'Display ASCII hardware/engineer spec sheet' },
  { cmd: 'whoami', desc: 'Print engineer profile summary' },
  { cmd: 'trace', desc: 'Run simulated hardware & systems diagnostic trace' },
  { cmd: 'resume', desc: 'Open resume in a new tab' },
  { cmd: 'ping', desc: 'Check portfolio telemetry & availability' },
  { cmd: 'theme', desc: 'Toggle between dark and light workbench themes' },
  { cmd: 'clear', desc: 'Clear terminal output history' },
  { cmd: 'help', desc: 'List available quick-nav and terminal commands' },
];

export function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onPlayClick,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      command: 'init',
      output: [
        'Workbench CLI ready. Try: neofetch, trace, resume, whoami, ping, theme, help — or jump to a section.',
      ],
      tone: 'accent',
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const logIdRef = useRef(2);

  const filteredNav = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_NAV_ITEMS;
    return QUICK_NAV_ITEMS.filter(
      (item) =>
        item.command.includes(q) ||
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    );
  }, [query]);

  useScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      setSelectedIndex(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const appendLog = (
    command: string,
    output: string[],
    tone: LogEntry['tone'] = 'default',
    preformatted = false,
  ) => {
    const nextId = logIdRef.current++;
    setLogs((prev) => [...prev.slice(-6), { id: nextId, command, output, tone, preformatted }]);
  };

  const navigateToSection = (targetId: string) => {
    onPlayClick();
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setQuery('');
    onClose();
  };

  const runCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;
    onPlayClick();
    const normalized = trimmed.toLowerCase();

    // Quick-nav direct match
    const navMatch = QUICK_NAV_ITEMS.find((item) => item.command === normalized);
    if (navMatch) {
      navigateToSection(navMatch.targetId);
      return;
    }

    const { profile } = portfolioData;

    switch (normalized) {
      case 'neofetch':
        appendLog(
          trimmed,
          [
            `  ╔═══════════════╗   ${profile.shortName}@briansager.github.io`,
            `  ║  ┌───┐   ┌─┐  ║   ────────────────────────────────────`,
            `  ║  │CPU├───┤I│  ║   Engineer : ${profile.name}`,
            `  ║  └─┬─┘   │O│  ║   Degree   : ${profile.degree} (${profile.institution})`,
            `  ║    └───┬─┴─┘  ║   Domains  : ${profile.focusAreas.join(' · ')}`,
            `  ║  ● ● ● │BUS   ║   Stack    : Python, C++, TypeScript, React, YOLOv8, RPi 5`,
            `  ╚═══════════════╝   Status   : ${profile.availabilityBadge}`,
            `                      Theme    : ${theme.toUpperCase()} workbench`,
          ],
          'accent',
          true,
        );
        break;
      case 'resume':
        window.open(profile.links.resume, '_blank', 'noopener,noreferrer');
        appendLog(
          trimmed,
          [
            'Opening resume in a new tab...',
            `Target: ${profile.links.resume}`,
          ],
          'status',
        );
        break;
      case 'trace':
        appendLog(
          trimmed,
          [
            '[01/04] EMBEDDED_BUS    (RPi 5 / Arduino / Sensors) .... OK [1.4ms]',
            '[02/04] EDGE_AI_NODE    (YOLOv8 96.67% mAP@0.5) ........ OK [4.9ms]',
            '[03/04] NETWORK_STACK   (CCST / CCNA / AWS Cloud) ...... OK [2.1ms]',
            '[04/04] PORTFOLIO_BUILD (Vite + React + TS + Tailwind) . OK [0.8ms]',
            '>> DIAGNOSTIC RESULT: ALL SYSTEMS NOMINAL',
          ],
          'status',
          true,
        );
        break;
      case 'whoami':
        appendLog(
          trimmed,
          [
            `${profile.name} — ${profile.degree} @ ${profile.institution} (Class of 2027)`,
            `Focus: ${profile.focusAreas.join(' · ')}`,
            `Status: ${profile.availabilityBadge}`,
          ],
          'accent',
        );
        break;
      case 'ping':
        appendLog(
          trimmed,
          [
            'PONG — briansager.github.io [200 OK]',
            `Latency: 12ms · Status: ${profile.availabilityBadge} · Email: ${profile.links.email}`,
          ],
          'accent',
        );
        break;
      case 'theme': {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        onToggleTheme();
        appendLog(trimmed, [`Switched workbench theme to ${nextTheme.toUpperCase()} mode.`], 'accent');
        break;
      }
      case 'clear':
        setLogs([]);
        break;
      case 'help':
        appendLog(trimmed, [
          'Quick Nav: projects | skills | credentials | contact',
          'Terminal : neofetch | whoami | trace | resume | ping | theme | clear | help',
        ]);
        break;
      default:
        if (filteredNav.length > 0 && filteredNav[selectedIndex]) {
          navigateToSection(filteredNav[selectedIndex].targetId);
          return;
        }
        appendLog(
          trimmed,
          [`Command not found: "${trimmed}". Type "help" to see available commands.`],
          'error',
        );
        break;
    }

    setQuery('');
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredNav.length > 0) {
        setSelectedIndex((prev) => (prev + 1) % filteredNav.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredNav.length > 0) {
        setSelectedIndex((prev) => (prev - 1 + filteredNav.length) % filteredNav.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (query.trim()) {
        runCommand(query);
      } else if (filteredNav[selectedIndex]) {
        navigateToSection(filteredNav[selectedIndex].targetId);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-2.5 pt-[6vh] backdrop-blur-sm sm:px-4 sm:pt-[10vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Terminal className="h-4 w-4 flex-none text-signal" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command (whoami, ping, theme, help) or jump to a section..."
                className="w-full bg-transparent font-mono text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 w-11 flex-none items-center justify-center rounded border border-line bg-canvas text-muted hover:text-ink sm:h-8 sm:w-8"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4">
              {/* Terminal Output */}
              {logs.length > 0 && (
                <div className="mb-4 rounded-lg border border-line bg-canvas p-3 font-mono text-xs">
                  <div className="space-y-2.5">
                    {logs.map((entry) => (
                      <div key={entry.id}>
                        <div className="text-muted">
                          <span className="text-status">$</span> {entry.command}
                        </div>
                        {entry.output.map((line, idx) => (
                          <div
                            key={idx}
                            className={`mt-0.5 leading-relaxed ${
                              entry.preformatted ? 'overflow-x-auto whitespace-pre text-[11px]' : ''
                            } ${
                              entry.tone === 'error'
                                ? 'text-rose-400'
                                : entry.tone === 'status'
                                  ? 'text-status'
                                  : entry.tone === 'accent'
                                    ? 'text-signal'
                                    : 'text-ink'
                            }`}
                          >
                            {line}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Navigation */}
              <div>
                <p className="mb-2 px-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  Quick Navigation
                </p>
                <div className="space-y-1">
                  {filteredNav.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigateToSection(item.targetId)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'bg-signal/15 text-ink'
                            : 'text-muted hover:bg-canvas hover:text-ink'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-signal">
                              /{item.command}
                            </span>
                            <span className="text-sm font-medium text-ink">{item.label}</span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-muted">{item.description}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 flex-none text-signal" />
                      </button>
                    );
                  })}
                  {filteredNav.length === 0 && (
                    <p className="px-3 py-2 font-mono text-xs text-muted">
                      Press Enter to execute &ldquo;{query}&rdquo; as a terminal command.
                    </p>
                  )}
                </div>
              </div>

              {/* Terminal Command Chips */}
              <div className="mt-4 border-t border-line pt-4">
                <p className="mb-2 px-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  Terminal Commands
                </p>
                <div className="flex flex-wrap gap-2 px-2">
                  {TERMINAL_COMMANDS.map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => runCommand(item.cmd)}
                      title={item.desc}
                      className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-signal"
                    >
                      {item.cmd}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-line bg-canvas/70 px-4 py-2 font-mono text-[11px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CornerDownLeft className="h-3 w-3" />
                Enter to run
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
