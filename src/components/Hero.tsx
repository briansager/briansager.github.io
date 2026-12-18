import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolio';
import { LinkPreview } from './LinkPreview';
import {
  CopyEmailProgressButton,
  SquashToggleSwitch,
  VelocityTiltCard,
} from './MotionPrimitives';
import { SmoothImage } from './SmoothImage';

function CompanyLogo({
  src,
  alt,
  sizeClass = 'h-10 w-10',
}: {
  src: string;
  alt: string;
  company?: string;
  sizeClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return null;
  }

  return (
    <span
      className={`${sizeClass} flex flex-none items-center justify-center overflow-hidden rounded-md border border-line bg-white p-1`}
    >
      <img
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function ExperienceDropdownRow({
  item,
  isExpanded,
  onToggle,
}: {
  item: ExperienceItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="py-1 first:pt-0 last:pb-0">
      <motion.button
        type="button"
        onClick={onToggle}
        whileTap={prefersReduced ? undefined : { scaleX: 1.008, scaleY: 0.98 }}
        aria-expanded={isExpanded}
        className="group flex w-full cursor-pointer items-center gap-3.5 rounded-md py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
      >
        <CompanyLogo
          src={item.logoSrc}
          alt={item.logoAlt}
          company={item.company}
          sizeClass="h-10 w-10"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-sans text-sm font-bold text-ink transition-colors group-hover:text-signal sm:text-[15px]">
              {item.role} <span className="font-medium text-muted">at {item.company}</span>
            </h2>
            <span className="font-mono text-[11px] font-medium text-signal">
              {item.status} · {item.mode}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-muted group-hover:text-signal">
            <span>{isExpanded ? 'Hide responsibilities' : 'View responsibilities'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isExpanded ? 'rotate-180 text-signal' : ''
              }`}
            />
          </div>
        </div>
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <ul className="space-y-1.5 pb-2 pl-[54px] pt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
              {item.responsibilities.map((task) => (
                <li key={task} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 flex-none rounded-full bg-signal"
                  />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProfileRoleDropdownCard({
  item,
  isExpanded,
  onToggle,
}: {
  item: ExperienceItem;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`overflow-hidden rounded-md border bg-surface transition-colors ${
        isExpanded ? 'border-signal/60' : 'border-line hover:border-signal/40'
      }`}
    >
      <motion.button
        type="button"
        onClick={onToggle}
        whileTap={prefersReduced ? undefined : { scaleX: 1.01, scaleY: 0.975 }}
        aria-expanded={isExpanded}
        className="group flex w-full cursor-pointer items-center gap-3 p-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal"
      >
        <CompanyLogo
          src={item.logoSrc}
          alt={item.logoAlt}
          company={item.company}
          sizeClass="h-10 w-10"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate font-sans text-xs font-bold text-ink group-hover:text-signal">
              {item.role}
            </p>
            <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-signal">
              {item.status}
            </span>
          </div>
          <div className="mt-0.5 flex items-center justify-between gap-2 font-mono text-[11px] text-muted">
            <span className="truncate">
              {item.company} · {item.mode}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 flex-none text-signal transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>
        </div>
      </motion.button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line bg-canvas/60"
          >
            <ul className="space-y-1.5 px-3 py-2.5 text-[11px] leading-relaxed text-muted">
              {item.responsibilities.map((task) => (
                <li key={task} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1 w-1 flex-none rounded-full bg-signal"
                  />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Hero() {
  const { profile } = portfolioData;
  const prefersReduced = useReducedMotion();
  const [expandedLeftRoles, setExpandedLeftRoles] = useState<string[]>([]);
  const [expandedCardRoleId, setExpandedCardRoleId] = useState<string | null>(null);

  const allLeftExpanded =
    profile.experiences.length > 0 &&
    profile.experiences.every((exp) => expandedLeftRoles.includes(exp.id));

  const handleToggleLeftRole = (id: string) => {
    setExpandedLeftRoles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleAllLeftRoles = () => {
    if (allLeftExpanded) {
      setExpandedLeftRoles([]);
    } else {
      setExpandedLeftRoles(profile.experiences.map((exp) => exp.id));
    }
  };

  return (
    <section
      id="top"
      aria-label="Introduction and experience"
      className="border-b border-line bg-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Role Target, Summary, Expandable Experience Roles & Contact Actions */}
          <div className="flex flex-col lg:col-span-7 xl:col-span-8">
            {/* Unboxed Metadata Kicker with FEU Green & Gold accent */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted">
              <span className="inline-flex items-center gap-2 font-semibold text-signal">
                <span aria-hidden="true" className="h-[2px] w-4 bg-[#C89216]" />
                {profile.roleTarget}
              </span>
              <span aria-hidden="true">·</span>
              <span className="rounded bg-[#C89216]/12 px-2 py-0.5 font-semibold text-[#925E06]">
                Graduating {profile.expectedGraduation}
              </span>
              <span aria-hidden="true">·</span>
              <span>{profile.location} (Remote-ready)</span>
            </div>

            <h1
              style={{ textWrap: 'balance' }}
              className="mt-4 max-w-3xl font-sans text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.85rem]"
            >
              {profile.headlineLead}{' '}
              <span className="text-signal">{profile.headlineAccent}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
              {profile.proofStatement}
            </p>

            {/* Current Industry Experience: Clickable Role Dropdowns + Squash Toggle Switch */}
            <div className="mt-6 rounded-lg border border-line border-l-[3px] border-l-[#C89216] bg-canvas p-4 sm:px-5 sm:py-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#925E06]">
                  Current Experience
                </span>
                <button
                  type="button"
                  onClick={handleToggleAllLeftRoles}
                  role="switch"
                  aria-checked={allLeftExpanded}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <span className="font-mono text-[11px] text-muted">
                    {allLeftExpanded ? 'Details shown' : 'Show details'}
                  </span>
                  <SquashToggleSwitch checked={allLeftExpanded} size="xs" />
                </button>
              </div>

              <div className="mt-2 divide-y divide-line">
                {profile.experiences.map((exp) => (
                  <ExperienceDropdownRow
                    key={exp.id}
                    item={exp}
                    isExpanded={expandedLeftRoles.includes(exp.id)}
                    onToggle={() => handleToggleLeftRole(exp.id)}
                  />
                ))}
              </div>
            </div>

            {/* Immediate Above-the-Fold Contact Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                href={`mailto:${profile.links.email}`}
                whileTap={prefersReduced ? undefined : { scaleX: 1.03, scaleY: 0.95 }}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-signal px-5 py-2.5 text-sm font-semibold text-surface shadow-sm transition-colors hover:bg-[#03552D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </motion.a>

              <LinkPreview href={profile.links.linkedin}>
                <motion.a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReduced ? undefined : { scaleX: 1.02, scaleY: 0.96 }}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-signal/35 bg-signal/[0.04] px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-[#C89216] hover:bg-[#C89216]/[0.06] hover:text-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
                >
                  <Linkedin className="h-4 w-4 text-signal" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              </LinkPreview>

              <LinkPreview href={profile.links.github}>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </LinkPreview>

              <LinkPreview href={profile.links.resume}>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  <FileText className="h-4 w-4" />
                  Resume (PDF)
                </a>
              </LinkPreview>

              <LinkPreview href={profile.links.personalPortfolioUrl}>
                <a
                  href={profile.links.personalPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#C89216]/45 bg-[#C89216]/[0.08] px-3 py-1.5 font-mono text-xs font-semibold text-[#925E06] transition-colors hover:border-[#C89216] hover:bg-[#C89216]/15 hover:text-signal"
                >
                  Personal Portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </LinkPreview>

              <CopyEmailProgressButton
                email={profile.links.email}
                variant="subtle"
                className="sm:ml-auto"
              />
            </div>
          </div>

          {/* Right Column: Velocity-Tilt Candidate Snapshot Card */}
          <VelocityTiltCard
            maxTilt={1.5}
            className="lg:col-span-5 xl:col-span-4"
          >
            <aside
              aria-label="Candidate snapshot"
              className="overflow-hidden rounded-lg border border-line bg-canvas transition-shadow duration-300 hover:shadow-md hover:shadow-ink/[0.04]"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-[#046A38] via-[#0B874B] to-[#D49B1A]"
              />
              <div className="flex flex-col gap-5 p-5">
                {/* Portrait & Education Header */}
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 flex-none overflow-hidden rounded-md border border-[#C89216]/50 bg-surface ring-2 ring-[#C89216]/20">
                    <SmoothImage
                      src={profile.portraitSrc}
                      alt={profile.portraitAlt}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-sans text-base font-bold leading-snug text-ink">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-signal">{profile.degree}</p>
                    <p className="text-xs font-medium text-[#925E06]">{profile.institution}</p>
                  </div>
                </div>

              {/* Active Roles with Company Logos & Expandable Responsibilities */}
              <div className="space-y-2.5 border-t border-line pt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-status">
                    Current Roles
                  </p>
                  <span className="font-mono text-[10px] text-muted">Click for details</span>
                </div>
                <div className="space-y-2">
                  {profile.experiences.map((exp) => (
                    <ProfileRoleDropdownCard
                      key={exp.id}
                      item={exp}
                      isExpanded={expandedCardRoleId === exp.id}
                      onToggle={() =>
                        setExpandedCardRoleId((prev) => (prev === exp.id ? null : exp.id))
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Key Candidate Specs */}
              <dl className="divide-y divide-line border-t border-line text-sm">
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="font-mono text-xs text-muted">Academic GPA</dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-ink">
                    3.72 / 4.00 · Rank 3rd
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="font-mono text-xs text-muted">Core Stack</dt>
                  <dd className="text-right font-mono text-xs text-ink">
                    Python · Flask · SQL · TS
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-2.5">
                  <dt className="font-mono text-xs text-muted">Graduation</dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#925E06]">
                    {profile.expectedGraduation}
                  </dd>
                </div>
              </dl>
              </div>
            </aside>
          </VelocityTiltCard>
        </div>
      </div>
    </section>
  );
}
