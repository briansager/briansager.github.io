import { useEffect, useRef, useState } from 'react';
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

const MANIFESTO_CLAUSES = [
  'I love seeing an idea come alive across both hardware and code. ',
  'From wiring sensors and training edge AI models ',
  'to building fast, interactive web apps, ',
  'I take pride in every project ',
  'that grows from a rough sketch ',
  'into something real people can test and use.',
];

function ManifestoClause({
  text,
  index,
  total,
  progress,
  reducedMotion,
}: {
  text: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = (index / total) * 0.82;
  const end = Math.min(1, start + 1 / total + 0.14);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (reducedMotion) {
    return <span className="text-ink">{text}</span>;
  }

  return (
    <motion.span style={{ opacity }} className="text-ink">
      {text}
    </motion.span>
  );
}

export function TechMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '80px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-label="Core engineering disciplines"
      className="marquee-wrapper relative overflow-hidden border-y border-line/70 bg-surface/90 py-5 sm:py-7"
    >
      <div
        className="animate-marquee items-center"
        style={{ animationPlayState: inView ? 'running' : 'paused' }}
      >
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

          {/* Center Scroll-Scrubbed Statement (6 lightweight clauses instead of 88 duplicate spans) */}
          <div className="lg:col-span-7">
            <blockquote className="font-sans text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[2.55rem] lg:leading-[1.15]">
              {MANIFESTO_CLAUSES.map((clause, idx) => (
                <ManifestoClause
                  key={clause}
                  text={clause}
                  index={idx}
                  total={MANIFESTO_CLAUSES.length}
                  progress={scrollYProgress}
                  reducedMotion={shouldReduceMotion}
                />
              ))}
            </blockquote>
          </div>

          {/* Right Supporting Editorial Column */}
          <div className="border-t border-line pt-6 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-1">
            <p className="text-sm leading-relaxed text-muted">
              Every build in this portfolio is a milestone I am proud of: soldered prototypes on
              Raspberry Pi and Arduino, real-time network simulators, and creative software tools
              refined through hands-on testing.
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
