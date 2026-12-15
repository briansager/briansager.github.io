import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  portfolioData,
  type Certification,
  type CertificationCategory,
} from '../data/portfolio';
import type { LightboxImage } from './ImageLightbox';
import { SmoothImage } from './SmoothImage';

interface CredentialsProps {
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

const CERT_CATEGORIES: CertificationCategory[] = [
  'Cloud & AI',
  'Networking',
  'Software & Computing',
  'Cybersecurity',
];

export function Credentials({ onOpenLightbox }: CredentialsProps) {
  const { certifications, involvement, supplementaryDesign } = portfolioData;
  const [designOpen, setDesignOpen] = useState(true);
  const [activeCertCategory, setActiveCertCategory] = useState<CertificationCategory | 'All'>('All');

  const certsWithImages = useMemo(
    () => certifications.filter((c): c is Certification & { certificateSrc: string } => Boolean(c.certificateSrc)),
    [certifications],
  );

  const certificationLightboxImages: LightboxImage[] = useMemo(
    () =>
      certsWithImages.map((cert) => ({
        src: cert.certificateSrc,
        alt: `${cert.title} certificate`,
        caption: `${cert.title} · ${cert.issuer}${cert.date ? ` · ${cert.date}` : ''}`,
      })),
    [certsWithImages],
  );

  const designLightboxImages: LightboxImage[] = supplementaryDesign.items.map((item) => ({
    src: item.imageSrc,
    alt: item.alt,
    caption: item.title,
  }));

  const visibleCategories =
    activeCertCategory === 'All' ? CERT_CATEGORIES : [activeCertCategory];

  const certFilterPills: (CertificationCategory | 'All')[] = ['All', ...CERT_CATEGORIES];

  return (
    <section id="credentials" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8 2xl:max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
              <span>03</span>
              <span className="kda-diamond" aria-hidden="true" />
              <span>Verified Record &amp; Leadership</span>
            </p>
            <h2 className="mt-2 font-sans text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              Certifications &amp;{' '}
              <span className="text-stroke-ink">Credentials</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            Industry credentials, technical leadership, and visual design work.
          </p>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
              <ShieldCheck className="h-4 w-4" />
              Certifications &amp; Courses ({certifications.length})
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter certifications by category"
            >
              {certFilterPills.map((category) => {
                const isActive = activeCertCategory === category;
                const count =
                  category === 'All'
                    ? certifications.length
                    : certifications.filter((c) => c.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCertCategory(category)}
                    className={`relative rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                      isActive
                        ? 'border-signal text-white dark:text-slate-950'
                        : 'border-line bg-surface text-muted hover:border-signal/60 hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="certFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-signal"
                      />
                    )}
                    <span className="relative z-10 font-medium">
                      {category} <span className="opacity-75">({count})</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid gap-6 ${
              visibleCategories.length > 1 ? 'lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {visibleCategories.map((categoryName) => {
              const items = certifications.filter((c) => c.category === categoryName);
              if (items.length === 0) return null;
              return (
                <div key={categoryName} className="rounded-xl border border-line bg-surface p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
                      {categoryName}
                    </h3>
                    <span className="font-mono text-[11px] text-muted">{items.length}</span>
                  </div>
                  <ul className="mt-4 divide-y divide-line">
                    {items.map((cert) => {
                      const badge = cert.badgeSrc ? (
                        <SmoothImage
                          src={cert.badgeSrc}
                          alt={`${cert.title} badge`}
                          loading="lazy"
                          decoding="async"
                          wrapperClassName={`h-12 w-12 flex-none rounded-lg border border-line p-1 ${
                            cert.lightBadgeBg ? 'bg-white' : 'bg-canvas'
                          }`}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="flex h-12 w-12 flex-none items-center justify-center rounded-lg border border-line bg-canvas text-signal"
                        >
                          <Award className="h-5 w-5" />
                        </span>
                      );

                      const metaContent = (
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink transition-colors group-hover:text-signal">
                            {cert.title}
                          </p>
                          <p className="font-mono text-xs text-muted">
                            {cert.issuer}
                            {cert.date ? ` · ${cert.date}` : ''}
                          </p>
                        </div>
                      );

                      if (!cert.certificateSrc) {
                        return (
                          <li key={cert.id} className="py-1">
                            <div className="group flex items-center justify-between gap-3 py-2.5">
                              <div className="flex min-w-0 items-center gap-3">
                                {badge}
                                {metaContent}
                              </div>
                            </div>
                          </li>
                        );
                      }

                      return (
                        <li key={cert.id} className="py-1">
                          <details className="group">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2.5 [&::-webkit-details-marker]:hidden">
                              <div className="flex min-w-0 items-center gap-3">
                                {badge}
                                {metaContent}
                              </div>
                              <ChevronRight className="h-4 w-4 flex-none text-muted transition-transform group-open:rotate-90 group-open:text-signal" />
                            </summary>
                            <div className="border-t border-line py-4">
                              <button
                                type="button"
                                onClick={() => {
                                  const certIndex = certsWithImages.findIndex(
                                    (c) => c.id === cert.id,
                                  );
                                  onOpenLightbox(
                                    certificationLightboxImages,
                                    certIndex >= 0 ? certIndex : 0,
                                  );
                                }}
                                aria-label={`View ${cert.title} certificate full screen`}
                                className="group/cert relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-canvas p-2 transition-colors hover:border-signal/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                              >
                                <SmoothImage
                                  src={cert.certificateSrc}
                                  alt={`${cert.title} certificate`}
                                  loading="lazy"
                                  decoding="async"
                                  wrapperClassName="w-full"
                                  className="mx-auto max-h-96 w-full object-contain transition-transform duration-300 group-hover/cert:scale-[1.015]"
                                />
                                <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-line bg-canvas/85 px-2 py-1 font-mono text-[11px] text-ink opacity-80 backdrop-blur-sm transition-opacity group-hover/cert:opacity-100">
                                  <Maximize2 className="h-3 w-3 text-signal" />
                                  Expand
                                </span>
                              </button>
                            </div>
                          </details>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Leadership & Involvement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
            <Users className="h-4 w-4" />
            Leadership &amp; Involvement
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {involvement.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-signal">
                  {item.category}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-ink">{item.title}</h3>
                {item.organization && (
                  <p className="text-sm text-ink">{item.organization}</p>
                )}
                <p className="mt-0.5 font-mono text-xs text-muted">{item.roleAndDate}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>

                {item.subItems && item.subItems.length > 0 && (
                  <div className="mt-4 border-t border-line pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Seminars &amp; Workshops
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-muted">
                      {item.subItems.map((sub) => (
                        <li key={sub} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rotate-45 rounded-[1px] bg-signal/80" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Supplementary Design Work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="rounded-xl border border-line bg-surface p-5"
        >
          <button
            type="button"
            onClick={() => setDesignOpen((prev) => !prev)}
            aria-expanded={designOpen}
            className="flex w-full items-center justify-between gap-2 text-left font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-ink"
          >
            <span>Supplementary Design Work ({supplementaryDesign.items.length})</span>
            <ChevronRight
              className={`h-4 w-4 flex-none text-signal transition-transform ${
                designOpen ? 'rotate-90' : ''
              }`}
            />
          </button>

          {designOpen && (
            <>
              <p className="mt-3 text-sm text-muted">{supplementaryDesign.note}</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {supplementaryDesign.items.map((item, idx) => (
                  <figure key={item.imageSrc} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(designLightboxImages, idx)}
                      aria-label={`View ${item.title} full screen`}
                      className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-canvas transition-colors hover:border-signal/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <SmoothImage
                        src={item.imageSrc}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-canvas/85 text-signal opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <figcaption className="mt-2 font-mono text-xs text-muted">
                      {item.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
