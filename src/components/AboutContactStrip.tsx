import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Maximize2,
} from 'lucide-react';
import { portfolioData, type Certification } from '../data/portfolio';
import type { LightboxImage } from './ImageLightbox';
import { SmoothImage } from './SmoothImage';

interface AboutContactStripProps {
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void;
}

function IssuerBadge({
  cert,
  sizeClass = 'h-11 w-11',
}: {
  cert: Certification;
  sizeClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!cert.badgeSrc || failed) {
    return (
      <span
        aria-hidden="true"
        className={`${sizeClass} flex flex-none items-center justify-center rounded-md border border-line bg-surface font-mono text-[11px] font-bold text-signal`}
      >
        {cert.issuer.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <span
      className={`${sizeClass} flex flex-none items-center justify-center overflow-hidden rounded-md border border-line p-1 ${
        cert.lightBadgeBg ? 'bg-white' : 'bg-surface'
      }`}
    >
      <img
        src={cert.badgeSrc}
        alt={`${cert.issuer} badge`}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function CertDropdownCard({
  cert,
  isExpanded,
  onToggle,
  onOpenFullScreen,
}: {
  cert: Certification;
  isExpanded: boolean;
  onToggle: (certId: string) => void;
  onOpenFullScreen: (cert: Certification) => void;
}) {
  const hasPreview = Boolean(cert.certificateSrc);

  return (
    <li
      className={`overflow-hidden rounded-md border bg-canvas transition-colors ${
        isExpanded ? 'border-signal/60' : 'border-line hover:border-signal/40'
      }`}
    >
      <button
        type="button"
        onClick={() => hasPreview && onToggle(cert.id)}
        disabled={!hasPreview}
        aria-expanded={hasPreview ? isExpanded : undefined}
        className={`group flex w-full items-start gap-3 p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal ${
          hasPreview ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        <IssuerBadge cert={cert} />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug text-ink group-hover:text-signal">
            {cert.title}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-muted">{cert.issuer}</p>
          <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[11px]">
            {hasPreview ? (
              <span className="text-signal">
                {isExpanded ? 'Hide certificate' : 'Click to inspect certificate'}
              </span>
            ) : (
              <span className="text-muted">Verified credential</span>
            )}
            {hasPreview && (
              <ChevronDown
                className={`h-3.5 w-3.5 flex-none text-signal transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            )}
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && cert.certificateSrc && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line bg-surface"
          >
            <div className="p-3">
              <button
                type="button"
                onClick={() => onOpenFullScreen(cert)}
                className="group/img relative block aspect-[16/10] w-full overflow-hidden rounded border border-line bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                aria-label={`Open ${cert.title} certificate full screen`}
              >
                <SmoothImage
                  src={cert.certificateSrc}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-contain transition-transform duration-200 group-hover/img:scale-[1.02]"
                />
                <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-ink/85 px-2 py-1 font-mono text-[10px] font-medium text-surface">
                  <Maximize2 className="h-3 w-3" />
                  Full screen
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function OtherCertRow({
  cert,
  isExpanded,
  onToggle,
  onOpenFullScreen,
}: {
  cert: Certification;
  isExpanded: boolean;
  onToggle: (certId: string) => void;
  onOpenFullScreen: (cert: Certification) => void;
}) {
  const hasPreview = Boolean(cert.certificateSrc);

  return (
    <li className="border-b border-line">
      <button
        type="button"
        onClick={() => hasPreview && onToggle(cert.id)}
        disabled={!hasPreview}
        aria-expanded={hasPreview ? isExpanded : undefined}
        className={`group flex w-full items-center gap-4 px-2 py-4 text-left transition-colors hover:bg-canvas/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal ${
          hasPreview ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        <IssuerBadge cert={cert} sizeClass="h-12 w-12" />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-signal sm:text-[15px]">
            {cert.title}
          </p>
          <p className="mt-1 font-mono text-xs text-muted">
            {cert.issuer}
            {cert.date ? ` · ${cert.date}` : ''}
          </p>
        </div>

        {hasPreview && (
          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-signal">
            <span className="hidden sm:inline">
              {isExpanded ? 'Hide' : 'Inspect'}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </div>
        )}
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && cert.certificateSrc && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden bg-canvas/50"
          >
            <div className="px-2 pb-4 pt-1 sm:pl-[72px]">
              <button
                type="button"
                onClick={() => onOpenFullScreen(cert)}
                className="group/img relative block aspect-[16/10] w-full max-w-md overflow-hidden rounded-md border border-line bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                aria-label={`Open ${cert.title} certificate full screen`}
              >
                <SmoothImage
                  src={cert.certificateSrc}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  decoding="async"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-contain transition-transform duration-200 group-hover/img:scale-[1.02]"
                />
                <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-ink/85 px-2 py-1 font-mono text-[10px] font-medium text-surface">
                  <Maximize2 className="h-3 w-3" />
                  Full screen
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function AboutContactStrip({ onOpenLightbox }: AboutContactStripProps) {
  const { profile, education, certifications, keyCertificationIds } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [expandedCertId, setExpandedCertId] = useState<string | null>(null);
  const [showOtherCerts, setShowOtherCerts] = useState(false);
  const [showRecognitions, setShowRecognitions] = useState(false);

  const featuredCertSet = new Set(keyCertificationIds);

  const featuredCertifications = keyCertificationIds
    .map((id) => certifications.find((c) => c.id === id))
    .filter((c): c is Certification => Boolean(c));

  const otherCertifications = certifications.filter((c) => !featuredCertSet.has(c.id));

  const allOrderedCertifications = [...featuredCertifications, ...otherCertifications];

  const certImages: LightboxImage[] = allOrderedCertifications
    .filter((c) => Boolean(c.certificateSrc))
    .map((c) => ({
      src: c.certificateSrc as string,
      alt: `${c.title} certificate`,
      caption: `${c.title} · ${c.issuer}`,
    }));

  const recognitionImages: LightboxImage[] = education.recognitions.map((rec) => ({
    src: rec.imageSrc,
    alt: rec.alt,
    caption: `${rec.title} · ${profile.institution}`,
  }));

  const handleOpenCertLightbox = (cert: Certification) => {
    if (!cert.certificateSrc) return;
    const idx = certImages.findIndex((img) => img.src === cert.certificateSrc);
    if (idx >= 0) {
      onOpenLightbox(certImages, idx);
    }
  };

  const handleToggleCert = (certId: string) => {
    setExpandedCertId((prev) => (prev === certId ? null : certId));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <footer
      id="about-contact"
      aria-label="About, verified credentials, and direct contact"
      className="border-t border-line bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Education Summary, Academic Recognitions Dropdown & Direct Contact Links */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-status">
                About &amp; Contact
              </p>
              <h2 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-ink">
                Education &amp; Contact
              </h2>

              <div className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
                <p className="font-semibold text-ink">
                  {education.degree} · {profile.institution}
                </p>
                <p className="font-mono text-xs tabular-nums text-muted">
                  3.72 / 4.00 GPA · Ranked 3rd in program · Graduating {profile.expectedGraduation}
                </p>
                <p className="font-mono text-xs text-muted">
                  Financial Academic Scholarship (75% tuition)
                </p>
                <p className="pt-1.5 text-sm text-muted">{profile.availabilityDetail}</p>
              </div>

              {/* Collapsible Academic Recognitions Dropdown (Top Student + 3 Dean's Lister Certificates) */}
              <div className="mt-5 overflow-hidden rounded-md border border-line bg-canvas transition-colors hover:border-signal/40">
                <button
                  type="button"
                  onClick={() => setShowRecognitions((prev) => !prev)}
                  aria-expanded={showRecognitions}
                  className="group flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded border border-line bg-surface text-signal">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink group-hover:text-signal sm:text-sm">
                        Academic Recognitions ({education.recognitions.length})
                      </p>
                      <p className="font-mono text-[11px] text-muted">
                        Top Performing Student &amp; 3 Dean&apos;s Lister awards
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-signal">
                    <span className="hidden sm:inline">
                      {showRecognitions ? 'Hide' : 'Inspect'}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        showRecognitions ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {showRecognitions && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="overflow-hidden border-t border-line bg-surface"
                    >
                      <div className="grid grid-cols-2 gap-2.5 p-3">
                        {education.recognitions.map((rec, idx) => (
                          <button
                            key={rec.title}
                            type="button"
                            onClick={() => onOpenLightbox(recognitionImages, idx)}
                            className="group/rec flex flex-col overflow-hidden rounded border border-line bg-canvas text-left transition-colors hover:border-signal/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                            aria-label={`Inspect ${rec.title} certificate`}
                          >
                            <div className="relative aspect-[16/11] w-full overflow-hidden bg-white">
                              <SmoothImage
                                src={rec.imageSrc}
                                alt={rec.alt}
                                loading="lazy"
                                decoding="async"
                                wrapperClassName="h-full w-full"
                                className="h-full w-full object-cover transition-transform duration-200 group-hover/rec:scale-[1.03]"
                              />
                              <span className="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded bg-ink/80 px-1.5 py-0.5 font-mono text-[9px] font-medium text-surface">
                                <Maximize2 className="h-2.5 w-2.5" />
                                View
                              </span>
                            </div>
                            <span className="px-2 py-1.5 font-mono text-[10px] leading-snug text-ink group-hover/rec:text-signal">
                              {rec.title}
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Compact Contact Links (Email, LinkedIn, GitHub, Resume PDF, Creative Archive) */}
            <div className="mt-6 space-y-3 border-t border-line pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${profile.links.email}`}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-ink px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-signal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Me
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-line bg-canvas px-3.5 py-2 font-mono text-xs text-ink transition-colors hover:border-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-signal" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted" />
                      {profile.links.email}
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm font-medium">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-ink underline-offset-4 hover:text-signal hover:underline"
                >
                  <Linkedin className="h-4 w-4 text-signal" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-ink underline-offset-4 hover:text-signal hover:underline"
                >
                  <Github className="h-4 w-4 text-muted" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-ink underline-offset-4 hover:text-signal hover:underline"
                >
                  <FileText className="h-4 w-4 text-muted" />
                  Resume (PDF)
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
                <a
                  href={profile.links.personalPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-muted underline-offset-4 hover:text-signal hover:underline"
                >
                  Creative Archive ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: Verified Certifications */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  Verified Certifications ({featuredCertifications.length})
                </p>
                <span className="font-mono text-[11px] text-signal">
                  Click any card to inspect certificate
                </span>
              </div>
              <a
                href={profile.links.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-mono text-xs font-medium text-signal underline-offset-4 hover:underline"
              >
                <Award className="h-3.5 w-3.5" />
                All Credly badges
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <ul className="mt-4 grid items-start gap-3 sm:grid-cols-2">
              {featuredCertifications.map((cert) => (
                <CertDropdownCard
                  key={cert.id}
                  cert={cert}
                  isExpanded={expandedCertId === cert.id}
                  onToggle={handleToggleCert}
                  onOpenFullScreen={handleOpenCertLightbox}
                />
              ))}
            </ul>
          </div>
        </div>

        {/* Full-Width Collapsible Other Certifications Section (Branches cleanly below Education, Contact & Verified Certifications) */}
        {otherCertifications.length > 0 && (
          <div className="mt-10 overflow-hidden rounded-lg border border-line bg-canvas transition-colors hover:border-signal/40">
            <button
              type="button"
              onClick={() => setShowOtherCerts((prev) => !prev)}
              aria-expanded={showOtherCerts}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-signal"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-md border border-line bg-surface text-signal">
                  <Layers className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-sm font-bold text-ink group-hover:text-signal sm:text-base">
                    Other Certifications ({otherCertifications.length})
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    Additional networking, software, cloud, AI, and cybersecurity credentials · Click any row to inspect certificate
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-xs font-medium text-signal">
                <span>{showOtherCerts ? 'Collapse' : 'Show all'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showOtherCerts ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {showOtherCerts && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="overflow-hidden border-t border-line bg-surface"
                >
                  <div className="px-4 py-2 sm:px-6 sm:py-3">
                    <ul className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
                      {otherCertifications.map((cert) => (
                        <OtherCertRow
                          key={cert.id}
                          cert={cert}
                          isExpanded={expandedCertId === cert.id}
                          onToggle={handleToggleCert}
                          onOpenFullScreen={handleOpenCertLightbox}
                        />
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Minimal Single-Line Footer Baseline */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line pt-5 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <p>© 2026 {profile.name}</p>
          <p>Static site · GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
