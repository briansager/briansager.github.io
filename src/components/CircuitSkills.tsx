import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Cpu,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { portfolioData, type Project, type SkillGroup } from '../data/portfolio';

interface CircuitSkillsProps {
  activeDomain: string | null;
  onSelectDomain: (domainId: string | null) => void;
  onOpenProject: (project: Project) => void;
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

function normalizeTerm(value: string): string {
  return value.toLowerCase().trim();
}

function projectMatchesTerm(project: Project, rawTerm: string): boolean {
  const term = normalizeTerm(rawTerm);
  if (!term) return true;

  const haystack = [
    project.title,
    project.subtitle ?? '',
    project.category,
    project.summary,
    ...project.stack,
    ...project.tags,
    ...project.highlights,
  ]
    .join(' ')
    .toLowerCase();

  if (haystack.includes(term)) return true;

  // Practical aliases so recruiters searching "ESP32", "CV", "Pi", "SQL" find real matches
  if (term === 'esp32' || term === 'esp') return haystack.includes('arduino') || haystack.includes('embedded');
  if (term.includes('computer vision') || term === 'cv' || term === 'opencv') return haystack.includes('yolo') || haystack.includes('vision');
  if (term.includes('circuit')) return haystack.includes('solder') || haystack.includes('relay') || haystack.includes('sensor');
  if (term === 'sql') return haystack.includes('postgresql') || haystack.includes('sql');

  return false;
}

export function CircuitSkills({
  activeDomain,
  onSelectDomain,
  onOpenProject,
  onPlayTick,
}: CircuitSkillsProps) {
  const { skills, projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const leftSkills = skills.slice(0, 3);
  const rightSkills = skills.slice(3, 6);

  const trimmedQuery = normalizeTerm(searchQuery);

  // Domains that match the current search query (if searching)
  const searchMatchedDomainIds = useMemo(() => {
    if (!trimmedQuery) return new Set<string>();
    const ids = new Set<string>();
    for (const group of skills) {
      const titleHit = group.title.toLowerCase().includes(trimmedQuery);
      const itemHit = group.items.some((item) => {
        const lower = item.toLowerCase();
        if (lower.includes(trimmedQuery)) return true;
        if (trimmedQuery === 'esp32' && lower === 'esp') return true;
        return false;
      });
      if (titleHit || itemHit) {
        ids.add(group.id);
      }
    }
    return ids;
  }, [skills, trimmedQuery]);

  const selectedGroup: SkillGroup | null =
    skills.find((s) => s.id === activeDomain) ?? null;

  // Determine which skills to display in the Signal Inspector
  const inspectorSkills = useMemo(() => {
    const sourceGroups = selectedGroup ? [selectedGroup] : skills;
    const flat = sourceGroups.flatMap((group) =>
      group.items.map((item) => ({
        name: item,
        domainId: group.id,
        domainTitle: group.title,
        pin: group.pin,
      })),
    );

    if (!trimmedQuery) return flat;
    return flat.filter(
      (entry) =>
        entry.name.toLowerCase().includes(trimmedQuery) ||
        entry.domainTitle.toLowerCase().includes(trimmedQuery) ||
        (trimmedQuery === 'esp32' && entry.name.toLowerCase() === 'esp'),
    );
  }, [selectedGroup, skills, trimmedQuery]);

  // Determine matching projects for the Inspector panel
  const inspectorProjects = useMemo(() => {
    let list = projects;

    if (activeDomain) {
      list = list.filter((p) => p.skillDomains.includes(activeDomain));
    }

    const activeTerm = selectedSkill ?? trimmedQuery;
    if (activeTerm) {
      const termMatches = list.filter((p) => projectMatchesTerm(p, activeTerm));
      if (termMatches.length > 0) {
        return termMatches;
      }
      // If searching across all domains and a domain matched by skill name, surface that domain's projects
      if (!activeDomain && searchMatchedDomainIds.size > 0) {
        return projects.filter((p) =>
          p.skillDomains.some((d) => searchMatchedDomainIds.has(d)),
        );
      }
      return [];
    }

    return list;
  }, [projects, activeDomain, selectedSkill, trimmedQuery, searchMatchedDomainIds]);

  const handleSelectDomain = (domainId: string | null) => {
    onPlayTick();
    setSelectedSkill(null);
    if (domainId !== null && domainId === activeDomain) {
      onSelectDomain(null);
    } else {
      onSelectDomain(domainId);
    }
  };

  const handleSelectSkillChip = (skillName: string, domainId: string) => {
    onPlayTick();
    if (selectedSkill === skillName) {
      setSelectedSkill(null);
    } else {
      setSelectedSkill(skillName);
      if (activeDomain !== domainId) {
        onSelectDomain(domainId);
      }
    }
  };

  const handleResetAll = () => {
    onPlayTick();
    setSearchQuery('');
    setSelectedSkill(null);
    onSelectDomain(null);
  };

  const isNodeHighlighted = (domainId: string) => {
    if (activeDomain === domainId) return true;
    if (trimmedQuery && searchMatchedDomainIds.has(domainId)) return true;
    return false;
  };

  const hasAnyFilter = Boolean(activeDomain || selectedSkill || trimmedQuery);

  const renderDesktopNodeButton = (group: SkillGroup, align: 'left' | 'right') => {
    const isActive = activeDomain === group.id;
    const isSearchHit = Boolean(trimmedQuery && searchMatchedDomainIds.has(group.id));
    const count = projects.filter((p) => p.skillDomains.includes(group.id)).length;

    return (
      <button
        key={group.id}
        type="button"
        onClick={() => handleSelectDomain(group.id)}
        aria-pressed={isActive}
        className={`group relative flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-all ${
          isActive
            ? 'border-signal bg-signal/10 shadow-[0_0_22px_-6px_var(--accent-primary)]'
            : isSearchHit
              ? 'border-status bg-status/10 shadow-[0_0_18px_-6px_var(--accent-secondary)]'
              : 'border-line bg-canvas/90 hover:border-signal/60 hover:bg-surface-elevated'
        }`}
      >
        <span
          className={`hidden h-2.5 w-2.5 flex-none rounded-full border-2 transition-colors md:block ${
            align === 'left' ? 'order-2' : 'order-1'
          } ${
            isActive || isSearchHit
              ? 'border-status bg-status shadow-[0_0_8px_var(--accent-secondary)]'
              : activeDomain === null && !trimmedQuery
                ? 'border-signal/60 bg-canvas group-hover:border-signal'
                : 'border-line bg-canvas group-hover:border-signal/60'
          }`}
        />

        <div className={`min-w-0 flex-1 ${align === 'left' ? 'order-1' : 'order-2'}`}>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[10px] uppercase tracking-widest ${
                isActive || isSearchHit ? 'text-status' : 'text-muted'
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
              isActive
                ? 'text-signal'
                : isSearchHit
                  ? 'text-status'
                  : 'text-ink group-hover:text-signal'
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
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="border-b border-line py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal">
              01 // Interactive Skill Bus
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Technical Skills Matrix
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-mono text-xs text-muted">
              Click a domain node, tap a skill chip, or search tools below.
            </p>
            {hasAnyFilter && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-signal/60 hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* PCB Workbench Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="mt-8 w-full min-w-0 overflow-hidden rounded-xl border border-line bg-surface"
        >
          {/* Board Header + Quick Skill Search */}
          <div className="flex w-full min-w-0 flex-col gap-3 border-b border-line bg-canvas/60 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <div className="flex min-w-0 flex-wrap items-center gap-2 font-mono text-[11px] text-muted">
              <span className="h-2 w-2 flex-none rounded-full bg-status" />
              <span className="truncate">PCB://SKILL_ROUTING_MATRIX</span>
              <span className="hidden text-line sm:inline">|</span>
              <span className="hidden sm:inline">
                BUS:{' '}
                <strong className="text-ink">
                  {selectedGroup ? selectedGroup.pin : 'ALL_PORTS'}
                </strong>
              </span>
            </div>

            {/* Quick Skill Filter Input */}
            <div className="relative w-full min-w-0 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedSkill(null);
                }}
                placeholder="Search skills (Python, ESP32, React)..."
                aria-label="Search skills or tools"
                className="h-10 w-full min-w-0 rounded-md border border-line bg-surface pl-8 pr-8 font-mono text-xs text-ink placeholder:text-muted focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal sm:h-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onPlayTick();
                    setSearchQuery('');
                  }}
                  aria-label="Clear skill search"
                  className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded text-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop / Tablet Interactive SVG Circuit Board (md+) */}
          <div className="relative hidden h-[320px] md:block">
            <svg
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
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
                const isSelected = isNodeHighlighted(trace.id);
                const isAll = activeDomain === null && !trimmedQuery;
                const isLit = isSelected || isAll;

                return (
                  <g key={trace.id}>
                    <path
                      d={trace.path}
                      fill="none"
                      stroke="var(--border-line)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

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

            <div className="absolute inset-y-0 left-0 flex w-[25%] flex-col justify-between py-6 pl-5">
              {leftSkills.map((group) => renderDesktopNodeButton(group, 'left'))}
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <button
                type="button"
                onClick={handleResetAll}
                aria-pressed={activeDomain === null && !trimmedQuery}
                className={`group flex w-40 flex-col items-center justify-center rounded-xl border-2 px-4 py-4 text-center transition-all ${
                  activeDomain === null && !trimmedQuery
                    ? 'border-status bg-canvas shadow-[0_0_26px_-8px_var(--accent-secondary)]'
                    : 'border-line bg-canvas hover:border-signal'
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                    activeDomain === null && !trimmedQuery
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
                  {activeDomain === null && !trimmedQuery ? 'ACTIVE · ALL' : 'CLICK TO RESET'}
                </span>
              </button>
            </div>

            <div className="absolute inset-y-0 right-0 flex w-[25%] flex-col justify-between py-6 pr-5">
              {rightSkills.map((group) => renderDesktopNodeButton(group, 'right'))}
            </div>
          </div>

          {/* Mobile Compact 2-Column Schematic Chip Grid (< md) */}
          <div className="w-full min-w-0 space-y-2 p-3.5 md:hidden">
            {/* Slim Full-Width All Domains Pill */}
            <button
              type="button"
              onClick={handleResetAll}
              aria-pressed={activeDomain === null && !trimmedQuery}
              className={`flex min-h-[40px] w-full min-w-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-xs transition-all ${
                activeDomain === null && !trimmedQuery
                  ? 'border-status bg-status/10 text-status'
                  : 'border-line bg-canvas text-muted hover:border-signal/60 hover:text-ink'
              }`}
            >
              <span className="inline-flex min-w-0 items-center gap-2 font-bold uppercase tracking-wider">
                <Cpu className="h-3.5 w-3.5 flex-none" />
                <span className="truncate">ALL DOMAINS</span>
              </span>
              <span className="flex-none rounded border border-current/25 px-1.5 py-0.5 text-[10px]">
                {projects.length}
              </span>
            </button>

            {/* Compact 2-Column Schematic Domain Grid */}
            <div className="grid w-full min-w-0 grid-cols-2 gap-2">
              {skills.map((group) => {
                const isActive = activeDomain === group.id;
                const isSearchHit = Boolean(trimmedQuery && searchMatchedDomainIds.has(group.id));
                const count = projects.filter((p) => p.skillDomains.includes(group.id)).length;

                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleSelectDomain(group.id)}
                    aria-pressed={isActive}
                    className={`flex min-h-[58px] w-full min-w-0 flex-col justify-between gap-1 rounded-lg border px-3 py-2.5 text-left transition-all ${
                      isActive
                        ? 'border-signal bg-signal/10 text-signal'
                        : isSearchHit
                          ? 'border-status bg-status/10 text-status'
                          : 'border-line bg-canvas text-ink hover:border-signal/60'
                    }`}
                  >
                    <div className="flex w-full min-w-0 items-center justify-between gap-1.5">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          isActive || isSearchHit ? 'text-status' : 'text-muted'
                        }`}
                      >
                        {group.pin}
                      </span>
                      <span className="flex-none rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted">
                        {count}
                      </span>
                    </div>
                    <span className="break-words text-xs font-medium leading-tight">
                      {group.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signal Inspector / Readout Panel */}
          <div className="w-full min-w-0 border-t border-line bg-canvas/55 p-3.5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDomain ?? 'all'}-${trimmedQuery}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid w-full min-w-0 gap-5 lg:grid-cols-12 lg:gap-6"
              >
                {/* Left: Interactive Skill Chips */}
                <div className="w-full min-w-0 lg:col-span-7">
                  <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 flex-none text-signal" />
                      <h3 className="min-w-0 break-words font-mono text-xs font-semibold uppercase tracking-wider text-ink">
                        {selectedGroup
                          ? `${selectedGroup.pin} // ${selectedGroup.title}`
                          : trimmedQuery
                            ? `Matching Skills for "${searchQuery}"`
                            : 'All Engineering Skills'}
                      </h3>
                    </div>
                    {selectedSkill && (
                      <button
                        type="button"
                        onClick={() => {
                          onPlayTick();
                          setSelectedSkill(null);
                        }}
                        className="font-mono text-[11px] text-signal hover:underline"
                      >
                        Clear &ldquo;{selectedSkill}&rdquo;
                      </button>
                    )}
                  </div>

                  {inspectorSkills.length > 0 ? (
                    <div className="mt-3 flex w-full min-w-0 flex-wrap gap-2">
                      {inspectorSkills.map((entry) => {
                        const isChipSelected = selectedSkill === entry.name;
                        return (
                          <button
                            key={`${entry.domainId}-${entry.name}`}
                            type="button"
                            onClick={() => handleSelectSkillChip(entry.name, entry.domainId)}
                            aria-pressed={isChipSelected}
                            className={`inline-flex max-w-full min-h-[34px] items-center gap-1.5 whitespace-normal break-words rounded-md border px-2.5 py-1.5 text-left font-mono text-xs leading-snug transition-all sm:min-h-[36px] sm:px-3 ${
                              isChipSelected
                                ? 'border-signal bg-signal font-semibold text-slate-950 shadow-sm'
                                : 'border-line bg-surface text-ink hover:border-signal/60 hover:text-signal'
                            }`}
                          >
                            <span className="break-words">{entry.name}</span>
                            {!selectedGroup && (
                              <span
                                className={`hidden flex-none text-[10px] sm:inline ${
                                  isChipSelected ? 'text-slate-900/75' : 'text-muted'
                                }`}
                              >
                                {entry.pin}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-lg border border-line bg-surface px-3.5 py-3 font-mono text-xs text-muted">
                      No skill chips matched &ldquo;{searchQuery}&rdquo;. Try Python, React, YOLOv8,
                      Arduino, PostgreSQL, or AWS.
                    </p>
                  )}
                </div>

                {/* Right: Live Matching Projects Quick-Action Drawer */}
                <div className="w-full min-w-0 border-t border-line pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div className="flex w-full min-w-0 items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-signal">
                      Matching Projects ({inspectorProjects.length})
                    </h3>
                    <a
                      href="#projects"
                      onClick={onPlayTick}
                      className="inline-flex flex-none items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-signal"
                    >
                      View grid
                      <ArrowDown className="h-3 w-3" />
                    </a>
                  </div>

                  {inspectorProjects.length > 0 ? (
                    <div className="mt-3 w-full min-w-0 space-y-2">
                      {inspectorProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="group flex min-h-[48px] w-full min-w-0 items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 text-left transition-colors hover:border-signal/60 hover:bg-surface-elevated sm:px-3.5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] text-muted">
                              <span className="flex-none text-signal">{project.code}</span>
                              <span>·</span>
                              <span className="break-words">{project.category}</span>
                            </div>
                            <p className="mt-0.5 whitespace-normal break-words text-xs font-semibold leading-snug text-ink group-hover:text-signal">
                              {project.title}
                            </p>
                          </div>
                          <span className="inline-flex flex-none items-center gap-1 font-mono text-[11px] text-muted transition-colors group-hover:text-signal">
                            <span className="hidden sm:inline">Inspect</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-lg border border-line bg-surface px-3.5 py-3 font-mono text-xs text-muted">
                      No direct project entries tagged for this specific term yet.
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
