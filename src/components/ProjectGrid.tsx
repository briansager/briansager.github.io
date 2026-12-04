import { ExternalLink, Github } from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-signal">
            <span>{project.code}</span>
            <span className="text-line">/</span>
            <span>{project.subtitle ?? project.category}</span>
          </div>
          {project.period && (
            <span className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-muted">
              {project.period}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-2 divide-y divide-line border-b border-line bg-canvas/40 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="p-4 sm:p-5">
              <div className="font-mono text-xl font-bold text-signal sm:text-2xl">
                {metric.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-8 p-6 sm:p-8">
        <div>
          <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
            Implementation &amp; Results
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.galleries?.map((group) => (
          <div key={group.title}>
            <h4 className="font-mono text-xs uppercase tracking-wider text-signal">
              {group.title}
            </h4>
            <div
              className={`mt-3 grid gap-3 ${
                group.images.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : group.images.length >= 5
                    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                    : 'grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {group.images.map((image) => (
                <figure key={image.src} className="min-w-0">
                  <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line bg-canvas">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-1.5 font-mono text-[11px] text-muted">
                    {image.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const previewImages = project.galleries?.[0]?.images ?? [];

  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-signal/50">
      <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted">
        <span className="text-signal">{project.code}</span>
        <span>{project.category}</span>
      </div>

      <h3 className="mt-2.5 text-xl font-bold tracking-tight text-ink">{project.title}</h3>
      <p className="mt-2 font-mono text-xs leading-relaxed text-muted">
        {project.stack.join(' · ')}
      </p>

      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
        {project.highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal/80" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {project.statusNote && (
        <p className="mt-4 rounded-lg border border-status/25 bg-status/5 px-3 py-2 font-mono text-xs text-muted">
          <span className="font-semibold text-status">Status: </span>
          {project.statusNote}
        </p>
      )}

      {previewImages.length > 0 && (
        <div className="mt-5 grid grid-cols-3 gap-2">
          {previewImages.map((image) => (
            <figure key={image.src} className="min-w-0">
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-line bg-canvas">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-1 truncate font-mono text-[10px] text-muted">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-signal hover:underline"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted hover:text-ink hover:underline"
              >
                <Github className="h-3.5 w-3.5" />
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectGrid() {
  const featured = portfolioData.projects.find((p) => p.featured);
  const secondary = portfolioData.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-signal">
              01 // Selected Work
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Engineering Projects
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            Applied engineering, from prototype to deployment.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {featured && <FeaturedProjectCard project={featured} />}

          <div className="grid gap-6 md:grid-cols-2">
            {secondary.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
