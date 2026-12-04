import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Cpu, RotateCcw } from 'lucide-react';
import { portfolioData, type SkillGroup } from '../data/portfolio';

interface CircuitSkillsProps {
  activeDomain: string | null;
  onSelectDomain: (domainId: string | null) => void;
  onPlayTick: () => void;
}

interface NodeTraceConfig {
  id: string;
  side: 'left' | 'right';
  path: string;
  via: { x: number; y: number };
}

// Orthogonal + 45-degree chamfered PCB traces from center hub (500, 160) to 6 domain ports
const TRACE_CONFIGS: NodeTraceConfig[] = [
  {
    id: 'programming',
    side: 'left',
    path: 'M 420 144 L 365 144 L 315 56 L 235 56',
    via: { x: 315, y: 56 },
  },
  {
    id: 'embedded',
    side: 'left',
    path: 'M 420 160 L 235 160',
    via: { x: 325, y: 160 },
  },
  {
    id: 'ai-cv',
    side: 'left',
    path: 'M 420 176 L 365 176 L 315 264 L 235 264',
    via: { x: 315, y: 264 },
  },
  {
    id: 'web',
    side: 'right',
    path: 'M 580 144 L 635 144 L 685 56 L 765 56',
    via: { x: 685, y: 56 },
  },
  {
    id: 'db-tools',
    side: 'right',
    path: 'M 580 160 L 765 160',
    via: { x: 675, y: 160 },
  },
  {
    id: 'networking-cloud',
    side: 'right',
    path: 'M 580 176 L 635 176 L 685 264 L 765 264',
    via: { x: 685, y: 264 },
  },
];

export function CircuitSkills({
  activeDomain,
  onSelectDomain,
  onPlayTick,
}: CircuitSkillsProps) {
  const { skills, projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const leftSkills = skills.slice(0, 3);
  const rightSkills = skills.slice(3, 6);

  const selectedGroup: SkillGroup | null =
    skills.find((s) => s.id === activeDomain) ?? null;

  const matchingProjectCount = activeDomain
    ? projects.filter((p) => p.skillDomains.includes(activeDomain)).length
    : projects.length;

  const handleSelect = (domainId: string | null) => {
    onPlayTick();
    if (domainId !== null && domainId === activeDomain) {
      onSelectDomain(null);
    } else {
      onSelectDomain(domainId);
    }
  };

  const renderNodeButton = (group: SkillGroup, align: 'left' | 'right') => {
    const isActive = activeDomain === group.id;
    const count = projects.filter((p) => p.skillDomains.includes(group.id)).length;

    return (
      <button
        key={group.id}
        type="button"
        onClick={() => handleSelect(group.id)}
        aria-pressed={isActive}
        className={`group relative flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-all ${
          isActive
            ? 'border-signal bg-signal/10 shadow-[0_0_20px_-6px_var(--accent-primary)]'
            : 'border-line bg-canvas/90 hover:border-signal/60 hover:bg-surface-elevated'
        }`}
      >
        {/* Solder pad pin indicator */}
        <span
          className={`hidden h-2.5 w-2.5 flex-none rounded-full border-2 transition-colors md:block ${
            align === 'left' ? 'order-2' : 'order-1'
          } ${
            isActive
              ? 'border-status bg-status shadow-[0_0_8px_var(--accent-secondary)]'
              : activeDomain === null
                ? 'border-signal/60 bg-canvas group-hover:border-signal'
                : 'border-line bg-canvas group-hover:border-signal/60'
          }`}
        />

        <div className={`min-w-0 flex-1 ${align === 'left' ? 'order-1' : 'order-2'}`}>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[10px] uppercase tracking-widest ${
                isActive ? 'text-status' : 'text-muted'
              }`}
            >
              {group.pin}
            </span>
            <span className="font-mono text-[10px] text-muted">
              {count} {count === 1 ? 'proj' : 'projs'}
            </span>
          </div>
          <p
            className={`mt-0.5 truncate text-sm font-semibold transition-colors ${
              isActive ? 'text-signal' : 'text-ink group-hover:text-signal'
            }`}
          >
            {group.title}
          </p>
        </div>
      </button>
    );
  };

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="border-b border-line py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal">
              01 // Interactive Skill Bus
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Technical Skills Matrix
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <p className="font-mono text-xs text-muted">
              Select a domain node to filter projects below.
            </p>
            {activeDomain !== null && (
              <button
                type="button"
                onClick={() => handleSelect(null)}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* PCB Workbench Container */}
        <div className="mt-8 overflow-hidden rounded-xl border border-line bg-surface">
          {/* Board Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-canvas/60 px-4 py-2.5 font-mono text-[11px] text-muted">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-status" />
              <span>PCB://SKILL_ROUTING_MATRIX</span>
            </div>
            <div className="flex items-center gap-3">
              <span>
                BUS:{' '}
                <strong className="text-ink">
                  {selectedGroup ? selectedGroup.pin : 'ALL_PORTS'}
                </strong>
              </span>
              <span className="text-line">|</span>
              <span>
                MATCHED:{' '}
                <strong className="text-signal">
                  {matchingProjectCount}/{projects.length}
                </strong>
              </span>
            </div>
          </div>

          {/* Desktop / Tablet Interactive SVG Circuit Board */}
          <div className="relative hidden h-[320px] md:block">
            <svg
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Subtle reference rails */}
              <line
                x1="235"
                y1="20"
                x2="765"
                y2="20"
                stroke="var(--border-line)"
                strokeWidth="1"
                strokeDasharray="4 6"
                opacity="0.5"
              />
              <line
                x1="235"
                y1="300"
                x2="765"
                y2="300"
                stroke="var(--border-line)"
                strokeWidth="1"
                strokeDasharray="4 6"
                opacity="0.5"
              />

              {TRACE_CONFIGS.map((trace) => {
                const isSelected = activeDomain === trace.id;
                const isAll = activeDomain === null;
                const isLit = isSelected || isAll;

                return (
                  <g key={trace.id}>
                    {/* Base inactive copper trace */}
                    <path
                      d={trace.path}
                      fill="none"
                      stroke="var(--border-line)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Illuminated signal trace */}
                    <motion.path
                      d={trace.path}
                      pathLength={1}
                      fill="none"
                      stroke={isSelected ? 'var(--accent-primary)' : 'var(--accent-secondary)'}
                      strokeWidth={isSelected ? 3 : 2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="1"
                      initial={false}
                      animate={{
                        strokeDashoffset: isLit ? 0 : 1,
                        opacity: isSelected ? 1 : isAll ? 0.45 : 0,
                      }}
                      transition={{ duration: 0.45, ease: 'easeInOut' }}
                    />

                    {/* Animated signal packet pulse along selected trace */}
                    {isSelected && !shouldReduceMotion && (
                      <motion.path
                        d={trace.path}
                        fill="none"
                        stroke="var(--accent-secondary)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray="10 34"
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: -88 }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.6,
                          ease: 'linear',
                        }}
                      />
                    )}

                    {/* PCB via circle */}
                    <circle
                      cx={trace.via.x}
                      cy={trace.via.y}
                      r={isSelected ? 5 : 3.5}
                      fill="var(--bg-surface)"
                      stroke={
                        isSelected
                          ? 'var(--accent-primary)'
                          : isAll
                            ? 'var(--accent-secondary)'
                            : 'var(--border-line)'
                      }
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Left Column Nodes (3) */}
            <div className="absolute inset-y-0 left-0 flex w-[24.5%] flex-col justify-between py-6 pl-5">
              {leftSkills.map((group) => renderNodeButton(group, 'left'))}
            </div>

            {/* Center Core Hub ("All" Reset Node) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={() => handleSelect(null)}
                aria-pressed={activeDomain === null}
                className={`group flex w-40 flex-col items-center justify-center rounded-xl border-2 px-4 py-4 text-center transition-all ${
                  activeDomain === null
                    ? 'border-status bg-canvas shadow-[0_0_26px_-8px_var(--accent-secondary)]'
                    : 'border-line bg-canvas hover:border-signal'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                    activeDomain === null
                      ? 'border-status/50 bg-status/15 text-status'
                      : 'border-line bg-surface text-muted group-hover:border-signal/60 group-hover:text-signal'
                  }`}
                >
                  <Cpu className="h-4 w-4" />
                </span>
                <span className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  All Domains
                </span>
                <span className="mt-0.5 font-mono text-[10px] text-muted">
                  {activeDomain === null ? 'ACTIVE · ALL' : 'CLICK TO RESET'}
                </span>
              </button>
            </div>

            {/* Right Column Nodes (3) */}
            <div className="absolute inset-y-0 right-0 flex w-[24.5%] flex-col justify-between py-6 pr-5">
              {rightSkills.map((group) => renderNodeButton(group, 'right'))}
            </div>
          </div>

          {/* Mobile Compact Node Selector */}
          <div className="space-y-3 p-4 md:hidden">
            <button
              type="button"
              onClick={() => handleSelect(null)}
              aria-pressed={activeDomain === null}
              className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 font-mono text-xs transition-colors ${
                activeDomain === null
                  ? 'border-status bg-status/10 text-status'
                  : 'border-line bg-canvas text-muted hover:border-signal/60 hover:text-ink'
              }`}
            >
              <span className="inline-flex items-center gap-2 font-semibold">
                <Cpu className="h-3.5 w-3.5" />
                ALL DOMAINS
              </span>
              <span>{projects.length} projects</span>
            </button>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {skills.map((group) => renderNodeButton(group, 'left'))}
            </div>
          </div>

          {/* Active Domain Skills Readout */}
          <div className="border-t border-line bg-canvas/50 p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {selectedGroup ? (
                <motion.div
                  key={selectedGroup.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="rounded border border-signal/40 bg-signal/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-signal">
                        {selectedGroup.pin}
                      </span>
                      <h3 className="text-base font-bold text-ink">{selectedGroup.title}</h3>
                    </div>
                    <a
                      href="#projects"
                      onClick={onPlayTick}
                      className="inline-flex items-center gap-1 font-mono text-xs text-signal hover:underline"
                    >
                      Showing {matchingProjectCount} matching{' '}
                      {matchingProjectCount === 1 ? 'project' : 'projects'}
                      <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedGroup.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-signal/35 bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="all-domains"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {skills.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-lg border border-line bg-surface p-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleSelect(group.id)}
                        className="flex w-full items-center justify-between gap-2 text-left font-mono text-[11px] font-semibold uppercase tracking-wider text-signal hover:underline"
                      >
                        <span>{group.title}</span>
                        <span className="text-muted">{group.pin}</span>
                      </button>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
