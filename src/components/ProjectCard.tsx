import { ArrowUpRight, Download, Github } from 'lucide-react';
import type { Project } from '@/data/profile';

const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** Screenshot with a typographic placeholder when no image exists yet. */
export function ProjectImage({
  project,
  className = '',
}: {
  project: Project;
  className?: string;
}) {
  if (!project.image) {
    return (
      <div
        className={`flex items-center justify-center bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.10),transparent_70%)] ${className}`}
      >
        <span className="font-mono text-sm text-muted-foreground">
          {project.slug}
          <span className="text-primary">.preview</span>
        </span>
      </div>
    );
  }
  return (
    <img
      src={project.image}
      alt={`${project.title} screenshot`}
      loading="lazy"
      className={`object-cover object-top ${className}`}
    />
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.status) {
    return (
      <div className="flex max-w-md items-start gap-3 rounded-md border border-primary/25 bg-primary/[0.06] px-4 py-3">
        <span className="relative mt-1.5 flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50 [animation-duration:2.5s]" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.status.note}</p>
      </div>
    );
  }
  const hasLinks = project.url || project.android || project.repo;
  if (!hasLinks) {
    return <span className="font-mono text-xs text-muted-foreground/70">Source publishing soon</span>;
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary h-9 px-3.5"
        >
          Try it live <ArrowUpRight size={14} />
        </a>
      )}
      {project.android && (
        <a
          href={project.android}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary h-9 px-3.5"
        >
          <Download size={14} /> Download for Android
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary h-9 px-3.5"
        >
          <Github size={14} /> View source
        </a>
      )}
    </div>
  );
}

/** Large, case-study layout for products and mobile apps. */
export function CaseStudy({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  return (
    <article className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div
        className={`overflow-hidden rounded-xl border border-border bg-card ${
          reverse ? 'lg:order-2' : ''
        }`}
      >
        <ProjectImage project={project} className="aspect-[16/10] w-full" />
      </div>

      <div>
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] text-muted-foreground">
          <span className="tabular-nums">{project.year}</span>
          <span className="h-px w-6 bg-border" />
          <span>{project.tagline}</span>
        </div>

        <h3 className="flex flex-wrap items-center gap-3 text-2xl font-semibold tracking-tight text-foreground">
          {project.title}
          {project.status && (
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-normal tracking-normal text-primary">
              {project.status.label}
            </span>
          )}
        </h3>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{project.summary}</p>

        {project.highlights && (
          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                <span className="mt-[9px] h-px w-3 shrink-0 bg-primary/70" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** Compact grid card, used for client websites and concepts. */
export function ProjectCard({ project }: { project: Project }) {
  const Wrapper = project.url ? 'a' : 'div';
  const linkProps = project.url
    ? { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card/60 transition-colors hover:border-muted-foreground/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
        <ProjectImage
          project={project}
          className="h-full w-full opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
          <span>{project.tagline}</span>
          <span className="tabular-nums">{project.year}</span>
        </div>

        <h3 className="flex items-center gap-1.5 font-semibold text-foreground">
          {project.title}
          {project.url && (
            <ArrowUpRight
              size={15}
              className="text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            />
          )}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
          {project.stack.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {project.url && (
            <span className="ml-auto hidden font-mono text-[11px] text-muted-foreground/70 sm:inline">
              {hostOf(project.url)}
            </span>
          )}
        </div>
      </div>
    </Wrapper>
  );
}
