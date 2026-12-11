import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Eye,
  Globe,
  Network,
  RotateCcw,
  Search,
  X,
  type LucideIcon,
} from 'lucide-react';
import { portfolioData, type Project, type SkillGroup } from '../data/portfolio';
import { getProjectTheme } from '../data/projectThemes';
import { SmoothImage } from './SmoothImage';

interface CircuitSkillsProps {
  activeDomain: string | null;
  onSelectDomain: (domainId: string | null) => void;
  onOpenProject: (project: Project) => void;
}

interface DomainVisualConfig {
  icon: LucideIcon;
  accent: string;
  softBg: string;
  chipCode: string;
}

const DOMAIN_VISUALS: Record<string, DomainVisualConfig> = {
  programming: {
    icon: Code2,
    accent: '#6366F1',
    softBg: 'rgba(99, 102, 241, 0.12)',
    chipCode: 'CORE-ALU',
  },
  embedded: {
    icon: Cpu,
    accent: '#10B981',
    softBg: 'rgba(16, 185, 129, 0.12)',
    chipCode: 'GPIO-MCU',
  },
  'ai-cv': {
    icon: Eye,
    accent: '#8B5CF6',
    softBg: 'rgba(139, 92, 246, 0.12)',
    chipCode: 'NPU-EDGE',
  },
  web: {
    icon: Globe,
    accent: '#0EA5E9',
    softBg: 'rgba(14, 165, 233, 0.12)',
    chipCode: 'UI-BUS',
  },
  'db-tools': {
    icon: Database,
    accent: '#F59E0B',
    softBg: 'rgba(245, 158, 11, 0.12)',
    chipCode: 'NVME-CAD',
  },
  'networking-cloud': {
    icon: Network,
    accent: '#06B6D4',
    softBg: 'rgba(6, 182, 212, 0.12)',
    chipCode: 'NIC-PHY',
  },
};

interface NodeTraceConfig {
  id: string;
  side: 'left' | 'right';
  mainPath: string;
  railTop: string;
  railBottom: string;
  via: { x: number; y: number };
  pad: { x: number; y: number };
}

// Multi-lane parallel PCB copper buses from central QFN CPU socket (500, 175) to 6 peripheral IC sockets
const TRACE_CONFIGS: NodeTraceConfig[] = [
  {
    id: 'programming',
    side: 'left',
    mainPath: 'M 412 145 L 358 145 L 308 58 L 246 58',
    railTop: 'M 412 137 L 363 137 L 313 50 L 246 50',
    railBottom: 'M 412 153 L 353 153 L 303 66 L 246 66',
    via: { x: 308, y: 58 },
    pad: { x: 246, y: 58 },
  },
  {
    id: 'embedded',
    side: 'left',
    mainPath: 'M 412 175 L 246 175',
    railTop: 'M 412 167 L 246 167',
    railBottom: 'M 412 183 L 246 183',
    via: { x: 328, y: 175 },
    pad: { x: 246, y: 175 },
  },
  {
    id: 'ai-cv',
    side: 'left',
    mainPath: 'M 412 205 L 358 205 L 308 292 L 246 292',
    railTop: 'M 412 197 L 353 197 L 303 284 L 246 284',
    railBottom: 'M 412 213 L 363 213 L 313 300 L 246 300',
    via: { x: 308, y: 292 },
    pad: { x: 246, y: 292 },
  },
  {
    id: 'web',
    side: 'right',
    mainPath: 'M 588 145 L 642 145 L 692 58 L 754 58',
    railTop: 'M 588 137 L 637 137 L 687 50 L 754 50',
    railBottom: 'M 588 153 L 647 153 L 697 66 L 754 66',
    via: { x: 692, y: 58 },
    pad: { x: 754, y: 58 },
  },
  {
    id: 'db-tools',
    side: 'right',
    mainPath: 'M 588 175 L 754 175',
    railTop: 'M 588 167 L 754 167',
    railBottom: 'M 588 183 L 754 183',
    via: { x: 672, y: 175 },
    pad: { x: 754, y: 175 },
  },
  {
    id: 'networking-cloud',
    side: 'right',
    mainPath: 'M 588 205 L 642 205 L 692 292 L 754 292',
    railTop: 'M 588 197 L 647 197 L 697 284 L 754 284',
    railBottom: 'M 588 213 L 637 213 L 687 300 L 754 300',
    via: { x: 692, y: 292 },
    pad: { x: 754, y: 292 },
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

  if (term === 'esp32' || term === 'esp') {
    return haystack.includes('arduino') || haystack.includes('embedded');
  }
  if (term.includes('computer vision') || term === 'cv' || term === 'opencv') {
    return haystack.includes('yolo') || haystack.includes('vision');
  }
  if (term.includes('circuit')) {
    return haystack.includes('solder') || haystack.includes('relay') || haystack.includes('sensor');
  }
  if (term === 'sql') {
    return haystack.includes('postgresql') || haystack.includes('sql');
  }

  return false;
}

export function CircuitSkills({
  activeDomain,
  onSelectDomain,
  onOpenProject,
}: CircuitSkillsProps) {
  const { skills, projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredDomain, setHoveredDomain] = useState<string | null>(null);

  const leftSkills = skills.slice(0, 3);
  const rightSkills = skills.slice(3, 6);
  const trimmedQuery = normalizeTerm(searchQuery);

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

  const visibleSkillGroups = useMemo(() => {
    const groups = selectedGroup ? [selectedGroup] : skills;
    if (!trimmedQuery) return groups;

    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.toLowerCase().includes(trimmedQuery) ||
            group.title.toLowerCase().includes(trimmedQuery) ||
            (trimmedQuery === 'esp32' && item.toLowerCase() === 'esp'),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedGroup, skills, trimmedQuery]);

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
    setSelectedSkill(null);
    if (domainId !== null && domainId === activeDomain) {
      onSelectDomain(null);
    } else {
      onSelectDomain(domainId);
    }
  };

  const handleSelectSkillChip = (skillName: string, domainId: string) => {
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
    setSearchQuery('');
    setSelectedSkill(null);
    onSelectDomain(null);
  };

  const isNodeHighlighted = (domainId: string) => {
    if (activeDomain === domainId) return true;
    if (hoveredDomain === domainId) return true;
    if (trimmedQuery && searchMatchedDomainIds.has(domainId)) return true;
    return false;
  };

  const hasAnyFilter = Boolean(activeDomain || selectedSkill || trimmedQuery);
  const totalSkillCount = skills.reduce((sum, s) => sum + s.items.length, 0);

  const activeVisual = activeDomain
    ? DOMAIN_VISUALS[activeDomain]
    : hoveredDomain
      ? DOMAIN_VISUALS[hoveredDomain]
      : null;

  const renderDesktopIcSocket = (
    group: SkillGroup,
    align: 'left' | 'right',
    indexLabel: string,
  ) => {
    const visual = DOMAIN_VISUALS[group.id] ?? DOMAIN_VISUALS.programming;
    const Icon = visual.icon;
    const isActive = activeDomain === group.id;
    const isSearchHit = Boolean(trimmedQuery && searchMatchedDomainIds.has(group.id));
    const count = projects.filter((p) => p.skillDomains.includes(group.id)).length;

    return (
      <button
        key={group.id}
        type="button"
        onClick={() => handleSelectDomain(group.id)}
        onMouseEnter={() => setHoveredDomain(group.id)}
        onMouseLeave={() => setHoveredDomain(null)}
        aria-pressed={isActive}
        style={
          isActive
            ? {
                borderColor: visual.accent,
                boxShadow: `0 0 26px -8px ${visual.accent}`,
              }
            : undefined
        }
        className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl border px-3.5 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
          isActive
            ? 'bg-surface'
            : isSearchHit
              ? 'border-status bg-status/10'
              : 'border-line bg-surface/95 hover:border-ink/35 hover:shadow-md'
        }`}
      >
        {/* Metallic Edge Pin Connector Strip facing the CPU */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-2.5 flex w-1.5 flex-col justify-between ${
            align === 'left' ? 'right-1' : 'left-1'
          }`}
        >
          {[0, 1, 2, 3].map((pin) => (
            <span
              key={pin}
              className="h-1.5 w-full rounded-[1px] transition-colors"
              style={{
                backgroundColor:
                  isActive || isSearchHit ? visual.accent : 'rgb(var(--border-line-rgb))',
              }}
            />
          ))}
        </span>

        {/* Low-opacity Editorial Index Number */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1 z-0 select-none font-sans text-4xl font-extrabold leading-none tracking-tighter text-ink/[0.06] dark:text-ink/[0.09] ${
            align === 'left' ? 'right-4' : 'left-4'
          }`}
        >
          {indexLabel}
        </span>

        {/* Silicon Module Icon Pad */}
        <span
          className={`relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105 ${
            align === 'right' ? 'ml-2' : ''
          }`}
          style={{
            backgroundColor: visual.softBg,
            borderColor: isActive ? visual.accent : 'transparent',
            color: visual.accent,
          }}
        >
          <Icon className="h-4 w-4" />
        </span>

        <div className={`relative z-10 min-w-0 flex-1 ${align === 'left' ? 'pr-2.5' : ''}`}>
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono text-[10px] font-bold uppercase tracking-wider"
              style={{ color: isActive ? visual.accent : undefined }}
            >
              {group.pin} · {visual.chipCode}
            </span>
            <span className="font-mono text-[10px] tabular-nums text-muted">
              {count} {count === 1 ? 'build' : 'builds'}
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm font-bold text-ink">{group.title}</p>
        </div>
      </button>
    );
  };

  return (
    <section id="skills" className="border-b border-line py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              <span>01</span>
              <span className="kda-diamond" aria-hidden="true" />
              <span>Hardware &amp; Software Architecture</span>
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              System-on-Board{' '}
              <span className="text-stroke-ink">Matrix</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-mono text-xs text-muted">
              Select an IC bus or click any silicon pin to trace matching builds.
            </p>
            {hasAnyFilter && (
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink transition-colors hover:border-signal/60 hover:text-signal"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Bus
              </button>
            )}
          </div>
        </div>

        {/* Motherboard Chassis Container */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative mt-8 w-full min-w-0 overflow-hidden rounded-2xl border border-line bg-surface shadow-lg"
        >
          <div
            aria-hidden="true"
            className="kda-prism-line pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] opacity-85"
          />
          {/* Motherboard Top Silkscreen Toolbar */}
          <div className="flex w-full min-w-0 flex-col gap-3 border-b border-line bg-canvas/80 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5 font-mono text-[11px] text-muted">
              <span className="font-bold text-ink">BOARD REV 2.7</span>
              <span className="text-line">|</span>
              <span>
                ACTIVE BUS:{' '}
                <strong
                  style={{ color: activeVisual?.accent }}
                  className={activeVisual ? '' : 'text-signal'}
                >
                  {selectedGroup ? `${selectedGroup.pin} (${selectedGroup.title})` : 'ALL 6 BUSES'}
                </strong>
              </span>
              <span className="hidden text-line md:inline">|</span>
              <span className="hidden tabular-nums md:inline">
                {totalSkillCount} IC PINS · {projects.length} CARTRIDGES
              </span>
            </div>

            {/* Quick Skill Search Input */}
            <div className="relative w-full min-w-0 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedSkill(null);
                }}
                placeholder="Probe pin (Python, YOLOv8, ESP32)..."
                aria-label="Search skills or tools"
                className="h-10 w-full min-w-0 rounded-full border border-line bg-surface pl-9 pr-8 font-mono text-xs text-ink placeholder:text-muted focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal sm:h-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear skill search"
                  className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* DESKTOP INTERACTIVE MOTHERBOARD & SILICON CPU DIE (md+) */}
          <div className="relative hidden h-[350px] overflow-hidden bg-canvas/55 md:block">
            {/* Subtle Etched PCB Grid & Solder-Mask Depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgb(var(--border-line-rgb) / 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--border-line-rgb) / 0.35) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />

            {/* Full Motherboard SVG Layer: Mounting Holes, Multi-Lane Copper Traces, Gold Vias & Animated Signal Packets */}
            <svg
              viewBox="0 0 1000 350"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* 4 Corner Brass/Copper Mounting Holes */}
              {[
                { cx: 22, cy: 22 },
                { cx: 978, cy: 22 },
                { cx: 22, cy: 328 },
                { cx: 978, cy: 328 },
              ].map((hole, idx) => (
                <g key={idx}>
                  <circle
                    cx={hole.cx}
                    cy={hole.cy}
                    r="8"
                    fill="none"
                    stroke="#D97706"
                    strokeOpacity="0.45"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx={hole.cx}
                    cy={hole.cy}
                    r="3.5"
                    fill="var(--bg-canvas)"
                    stroke="var(--border-line)"
                    strokeWidth="1"
                  />
                </g>
              ))}

              {/* Subtle Silkscreen Bus Rails */}
              <line
                x1="255"
                y1="22"
                x2="745"
                y2="22"
                stroke="var(--border-line)"
                strokeWidth="1"
                strokeDasharray="4 6"
                opacity="0.65"
              />
              <line
                x1="255"
                y1="328"
                x2="745"
                y2="328"
                stroke="var(--border-line)"
                strokeWidth="1"
                strokeDasharray="4 6"
                opacity="0.65"
              />

              {/* Decorative Vertical Power/Ground Bus Traces behind CPU */}
              <path
                d="M 480 22 L 480 96 M 500 22 L 500 96 M 520 22 L 520 96"
                stroke="var(--border-line)"
                strokeWidth="1.5"
                opacity="0.7"
              />
              <path
                d="M 480 254 L 480 328 M 500 254 L 500 328 M 520 254 L 520 328"
                stroke="var(--border-line)"
                strokeWidth="1.5"
                opacity="0.7"
              />

              {/* 6 Multi-Lane Copper Bus Bundles */}
              {TRACE_CONFIGS.map((trace) => {
                const visual = DOMAIN_VISUALS[trace.id] ?? DOMAIN_VISUALS.programming;
                const isSelected = isNodeHighlighted(trace.id);
                const isAll = activeDomain === null && !trimmedQuery;

                return (
                  <g key={trace.id}>
                    {/* Parallel Outer Copper Bus Rails */}
                    <path
                      d={trace.railTop}
                      fill="none"
                      stroke={isSelected ? visual.accent : 'var(--border-line)'}
                      strokeOpacity={isSelected ? 0.55 : 0.7}
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d={trace.railBottom}
                      fill="none"
                      stroke={isSelected ? visual.accent : 'var(--border-line)'}
                      strokeOpacity={isSelected ? 0.55 : 0.7}
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Main Center Copper Trace */}
                    <path
                      d={trace.mainPath}
                      fill="none"
                      stroke="var(--border-line)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Lit Copper Signal Overlay */}
                    <motion.path
                      d={trace.mainPath}
                      pathLength={1}
                      fill="none"
                      stroke={visual.accent}
                      strokeWidth={isSelected ? 3.2 : 2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="1"
                      initial={false}
                      animate={{
                        strokeDashoffset: isSelected || isAll ? 0 : 1,
                        opacity: isSelected ? 1 : isAll ? 0.42 : 0.08,
                      }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                    />

                    {/* High-Speed Signal Pulse along Active Bus */}
                    {(isSelected || (isAll && !shouldReduceMotion)) && !shouldReduceMotion && (
                      <motion.path
                        d={trace.mainPath}
                        fill="none"
                        stroke={isSelected ? '#FFFFFF' : visual.accent}
                        strokeOpacity={isSelected ? 0.9 : 0.65}
                        strokeWidth={isSelected ? 3.2 : 2.2}
                        strokeLinecap="round"
                        strokeDasharray={isSelected ? '12 36' : '6 64'}
                        initial={{ strokeDashoffset: 0 }}
                        animate={{ strokeDashoffset: trace.side === 'left' ? -96 : 96 }}
                        transition={{
                          repeat: Infinity,
                          duration: isSelected ? 1.2 : 2.8,
                          ease: 'linear',
                        }}
                      />
                    )}

                    {/* Gold Through-Hole Via */}
                    <circle
                      cx={trace.via.x}
                      cy={trace.via.y}
                      r={isSelected ? 5.5 : 4}
                      fill="var(--bg-surface)"
                      stroke={isSelected ? visual.accent : '#D97706'}
                      strokeOpacity={isSelected ? 1 : 0.65}
                      strokeWidth="2"
                    />

                    {/* IC Solder Pad */}
                    <circle
                      cx={trace.pad.x}
                      cy={trace.pad.y}
                      r="3"
                      fill={isSelected ? visual.accent : 'var(--border-line)'}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Left 3 IC Domain Sockets */}
            <div className="absolute inset-y-0 left-0 flex w-[25.5%] flex-col justify-between py-6 pl-6">
              {leftSkills.map((group, idx) =>
                renderDesktopIcSocket(group, 'left', String(idx + 1).padStart(2, '0')),
              )}
            </div>

            {/* CENTRAL SILICON CPU SOCKET (QFN-48 Metallic Package) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative p-3">
                {/* Top & Bottom Gull-Wing Metallic Pins */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-0 flex justify-between"
                >
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-3 w-1.5 rounded-t-[2px] bg-gradient-to-b from-amber-500/80 to-amber-600/40 dark:from-amber-400/80 dark:to-amber-500/30"
                    />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 bottom-0 flex justify-between"
                >
                  {Array.from({ length: 10 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-3 w-1.5 rounded-b-[2px] bg-gradient-to-t from-amber-500/80 to-amber-600/40 dark:from-amber-400/80 dark:to-amber-500/30"
                    />
                  ))}
                </div>
                {/* Left & Right Gull-Wing Metallic Pins */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-7 left-0 flex flex-col justify-between"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-3 rounded-l-[2px] bg-gradient-to-r from-amber-500/80 to-amber-600/40 dark:from-amber-400/80 dark:to-amber-500/30"
                    />
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-7 right-0 flex flex-col justify-between"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-3 rounded-r-[2px] bg-gradient-to-l from-amber-500/80 to-amber-600/40 dark:from-amber-400/80 dark:to-amber-500/30"
                    />
                  ))}
                </div>

                {/* CPU Silicon Substrate + Machined IHS Die Button */}
                <button
                  type="button"
                  onClick={handleResetAll}
                  aria-pressed={activeDomain === null && !trimmedQuery}
                  className="group relative flex h-[154px] w-[166px] flex-col items-center justify-center rounded-2xl border-2 border-slate-700/80 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-3 text-center shadow-2xl transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] dark:border-slate-600/80"
                >
                  {/* Gold Pin-1 Orientation Triangle */}
                  <span
                    aria-hidden="true"
                    className="absolute left-2.5 top-2.5 h-0 w-0 border-r-[8px] border-t-[8px] border-r-transparent border-t-amber-400"
                  />

                  {/* Machined Inner Integrated Heat Spreader (IHS) */}
                  <div
                    className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-slate-600/70 bg-gradient-to-br from-slate-700/70 via-slate-800/90 to-slate-900/95 px-3 py-2 shadow-inner"
                    style={
                      activeVisual
                        ? {
                            borderColor: activeVisual.accent,
                            boxShadow: `inset 0 0 24px -10px ${activeVisual.accent}`,
                          }
                        : undefined
                    }
                  >
                    <Cpu
                      className="h-5 w-5 transition-colors"
                      style={{ color: activeVisual?.accent ?? '#38BDF8' }}
                    />
                    <span className="mt-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-slate-300">
                      BJS-CPE27
                    </span>
                    <span className="mt-0.5 text-xs font-extrabold tracking-tight text-white">
                      {selectedGroup ? selectedGroup.pin : 'ALL DOMAINS'}
                    </span>
                    <span className="mt-1.5 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-200">
                      {activeDomain === null && !trimmedQuery ? '6 BUSES LIVE' : 'CLICK RESET'}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Right 3 IC Domain Sockets */}
            <div className="absolute inset-y-0 right-0 flex w-[25.5%] flex-col justify-between py-6 pr-6">
              {rightSkills.map((group, idx) =>
                renderDesktopIcSocket(group, 'right', String(idx + 4).padStart(2, '0')),
              )}
            </div>
          </div>

          {/* MOBILE MOTHERBOARD CHIP HEADER + 2x3 IC DOMAIN GRID (< md) */}
          <div className="w-full min-w-0 space-y-3 bg-canvas/55 p-3.5 md:hidden">
            <button
              type="button"
              onClick={handleResetAll}
              aria-pressed={activeDomain === null && !trimmedQuery}
              className="flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border border-slate-700 bg-gradient-to-r from-slate-900 to-slate-800 px-4 py-3 text-left text-white shadow-md"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400">
                  <Cpu className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    BJS-CPE27 · SYSTEM HUB
                  </p>
                  <p className="text-xs font-bold">
                    {selectedGroup ? `${selectedGroup.pin} · ${selectedGroup.title}` : 'All 6 Engineering Domains'}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold">
                {activeDomain === null && !trimmedQuery ? `${projects.length} BUILDS` : 'RESET'}
              </span>
            </button>

            <div className="grid w-full min-w-0 grid-cols-2 gap-2.5">
              {skills.map((group, idx) => {
                const visual = DOMAIN_VISUALS[group.id] ?? DOMAIN_VISUALS.programming;
                const Icon = visual.icon;
                const isActive = activeDomain === group.id;
                const count = projects.filter((p) => p.skillDomains.includes(group.id)).length;

                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleSelectDomain(group.id)}
                    aria-pressed={isActive}
                    style={isActive ? { borderColor: visual.accent } : undefined}
                    className={`relative flex min-h-[76px] w-full min-w-0 flex-col justify-between gap-2 overflow-hidden rounded-xl border p-3 text-left transition-all ${
                      isActive ? 'bg-surface shadow-sm' : 'border-line bg-surface/90'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1 right-2 z-0 select-none font-sans text-4xl font-extrabold leading-none tracking-tighter text-ink/[0.06] dark:text-ink/[0.09]"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-md"
                        style={{ backgroundColor: visual.softBg, color: visual.accent }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono text-[10px] tabular-nums text-muted">
                        {count}
                      </span>
                    </div>
                    <span className="relative z-10 break-words text-xs font-bold leading-tight text-ink">
                      {group.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* LOWER WORKBENCH: MODULAR IC SKILL CARTRIDGES (LEFT) + VISUAL PROJECT CARTRIDGE DECK (RIGHT) */}
          <div className="w-full min-w-0 border-t border-line bg-canvas/45 p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDomain ?? 'all'}-${trimmedQuery}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="grid w-full min-w-0 gap-6 lg:grid-cols-12"
              >
                {/* LEFT (7 cols): Color-Coded Silicon IC Module Banks */}
                <div className="w-full min-w-0 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                        {selectedGroup
                          ? `${selectedGroup.pin} · ${selectedGroup.title} Pinout`
                          : trimmedQuery
                            ? `Pinout Matches for "${searchQuery}"`
                            : 'Silicon Module Pinout (6 IC Banks)'}
                      </span>
                    </div>
                    {selectedSkill && (
                      <button
                        type="button"
                        onClick={() => setSelectedSkill(null)}
                        className="font-mono text-xs font-medium text-signal hover:underline"
                      >
                        Clear &ldquo;{selectedSkill}&rdquo;
                      </button>
                    )}
                  </div>

                  {visibleSkillGroups.length > 0 ? (
                    <div
                      className={`mt-3.5 grid gap-3 ${
                        visibleSkillGroups.length === 1 ? 'grid-cols-1' : 'sm:grid-cols-2'
                      }`}
                    >
                      {visibleSkillGroups.map((group) => {
                        const visual = DOMAIN_VISUALS[group.id] ?? DOMAIN_VISUALS.programming;
                        const Icon = visual.icon;

                        return (
                          <div
                            key={group.id}
                            className="relative overflow-hidden rounded-xl border border-line bg-surface p-3.5 shadow-sm"
                          >
                            {/* Subtle Color Bus Header inside Each IC Bank */}
                            <div className="flex items-center justify-between gap-2 border-b border-line/80 pb-2.5">
                              <button
                                type="button"
                                onClick={() => handleSelectDomain(group.id)}
                                className="flex min-w-0 items-center gap-2 text-left transition-opacity hover:opacity-80"
                              >
                                <span
                                  className="flex h-6 w-6 flex-none items-center justify-center rounded-md"
                                  style={{ backgroundColor: visual.softBg, color: visual.accent }}
                                >
                                  <Icon className="h-3.5 w-3.5" />
                                </span>
                                <span className="truncate text-xs font-bold text-ink">
                                  {group.title}
                                </span>
                              </button>
                              <span
                                className="flex-none font-mono text-[10px] font-bold uppercase tracking-wider"
                                style={{ color: visual.accent }}
                              >
                                {group.pin}
                              </span>
                            </div>

                            {/* Tactile Silicon Pin Chips */}
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {group.items.map((skillName) => {
                                const isChipSelected = selectedSkill === skillName;
                                return (
                                  <button
                                    key={`${group.id}-${skillName}`}
                                    type="button"
                                    onClick={() => handleSelectSkillChip(skillName, group.id)}
                                    aria-pressed={isChipSelected}
                                    style={
                                      isChipSelected
                                        ? {
                                            backgroundColor: visual.accent,
                                            borderColor: visual.accent,
                                          }
                                        : undefined
                                    }
                                    className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-all hover:-translate-y-0.5 ${
                                      isChipSelected
                                        ? 'text-white shadow-sm'
                                        : 'border-line bg-canvas/90 text-ink hover:border-ink/35'
                                    }`}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="h-1.5 w-1.5 rounded-[1px]"
                                      style={{
                                        backgroundColor: isChipSelected ? '#FFFFFF' : visual.accent,
                                      }}
                                    />
                                    <span>{skillName}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-3.5 rounded-xl border border-line bg-surface px-4 py-4 font-mono text-xs text-muted">
                      No pins matched &ldquo;{searchQuery}&rdquo;. Try Python, React, YOLOv8,
                      Arduino, PostgreSQL, or AWS.
                    </p>
                  )}
                </div>

                {/* RIGHT (5 cols): Visual Project Cartridge Deck with Thumbnails & Key Specs */}
                <div className="w-full min-w-0 border-t border-line pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-signal">
                      Connected Builds ({inspectorProjects.length})
                    </h3>
                    <a
                      href="#projects"
                      className="inline-flex flex-none items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-signal"
                    >
                      All projects
                      <ArrowDown className="h-3 w-3" />
                    </a>
                  </div>

                  {inspectorProjects.length > 0 ? (
                    <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      {inspectorProjects.map((project) => {
                        const thumb = project.galleries?.[0]?.images?.[0];
                        const pVisual = getProjectTheme(project);

                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => onOpenProject(project)}
                            className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-signal/60 hover:shadow-md"
                          >
                            {/* Visual Thumbnail Header */}
                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-canvas">
                              {thumb ? (
                                <SmoothImage
                                  src={thumb.src}
                                  alt={thumb.alt}
                                  loading="lazy"
                                  decoding="async"
                                  wrapperClassName="h-full w-full"
                                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
                                  {project.code}
                                </div>
                              )}
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                              />
                              <div className="absolute inset-x-2.5 bottom-2 flex items-end justify-between gap-2">
                                <span className="font-mono text-[10px] font-bold tracking-wider text-white/90">
                                  {project.code}
                                </span>
                                <span className="truncate rounded-full bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-white backdrop-blur-sm">
                                  {pVisual.headlineMetric.value}
                                </span>
                              </div>
                            </div>

                            {/* Compact Cartridge Footer */}
                            <div className="flex flex-1 items-center justify-between gap-2 px-3 py-2.5">
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-ink group-hover:text-signal">
                                  {pVisual.shortTitle}
                                </p>
                                <p className="truncate font-mono text-[10px] text-muted">
                                  {project.category}
                                </p>
                              </div>
                              <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line bg-canvas text-ink transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-white dark:group-hover:text-slate-950">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mt-3.5 rounded-xl border border-line bg-surface px-4 py-4 font-mono text-xs text-muted">
                      No direct builds tagged for this pin yet.
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
