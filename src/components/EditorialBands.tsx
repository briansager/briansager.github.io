import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const MARQUEE_DOMAINS = [
  'EMBEDDED SYSTEMS',
  'EDGE AI',
  'COMPUTER VISION',
  'NETWORKING',
  'FULL-STACK',
  '3D GRAPHICS',
];

const MANIFESTO_TEXT =
  'Real engineering proves itself where code meets hardware. I build circuits that survive the field, deploy vision models at the edge, and craft fast, responsive software interfaces. Every project moves from raw schematic to verified prototype with measurable results.';

function ManifestoWord({
  word,
  index,
  total,
  progress,
  reducedMotion,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = (index / total) * 0.88;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  if (reducedMotion) {
    return <span className="inline-block text-ink">{word}&nbsp;</span>;
  }

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="text-ink/15">
        {word}&nbsp;
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0 text-ink">
        {word}&nbsp;
      </motion.span>
    </span>
  );
}

export function TechMarquee() {
  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-wrapper relative overflow-hidden border-b border-line bg-surface/90 py-5 sm:py-7"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {MARQUEE_DOMAINS.map((label, idx) => {
              const isOutlined = idx % 2 === 1;
              return (
                <div key={`${dupIndex}-${label}`} className="flex items-center">
                  <span
                    className={`select-none whitespace-nowrap font-sans text-3xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl ${
                      isOutlined ? 'text-stroke-ink' : 'text-ink'
                    }`}
                  >
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="kda-prism-line mx-6 inline-block h-2.5 w-2.5 rotate-45 rounded-[2px] sm:mx-9 sm:h-3 sm:w-3"
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function EngineeringManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const words = MANIFESTO_TEXT.split(' ');
  const { stats } = portfolioData;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.82', 'end 0.45'],
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Engineering manifesto"
      className="relative border-b border-line bg-canvas/70 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Kicker */}
          <div className="lg:col-span-2 lg:pt-2">
            <p className="inline-flex items-center gap-2 font-sans text-xs font-extrabold uppercase tracking-[0.2em] text-signal">
              <span className="kda-diamond" aria-hidden="true" />
              Manifesto
            </p>
            <p className="mt-2.5 font-mono text-[11px] uppercase leading-relaxed tracking-wider text-muted">
              Hardware ◆ Edge AI ◆ Software
            </p>
          </div>

          {/* Center Scroll-Scrubbed Word-by-Word Statement */}
          <div className="lg:col-span-7">
            <blockquote className="font-sans text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[2.55rem] lg:leading-[1.15]">
              {words.map((word, idx) => (
                <ManifestoWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={words.length}
                  progress={scrollYProgress}
                  reducedMotion={shouldReduceMotion}
                />
              ))}
            </blockquote>
          </div>

          {/* Right Supporting Editorial Column */}
          <div className="border-t border-line pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-1">
            <p className="text-sm leading-relaxed text-muted">
              From soldering sensors and tuning closed-loop microcontrollers to architecting
              60 FPS web engines and network simulators, I focus on full-stack ownership backed
              by real telemetry and hardware validation.
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line pt-5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-sans text-lg font-extrabold tabular-nums tracking-tight text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
