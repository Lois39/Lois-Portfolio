import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Page, PageHeader, Section } from '@/components/Section';
import { CaseStudy, ProjectCard } from '@/components/ProjectCard';
import { projectsByKind, type ProjectKind } from '@/data/profile';

const sections: {
  id: string;
  kind: ProjectKind;
  label: string;
  title: string;
  intro: string;
}[] = [
  {
    id: 'products',
    kind: 'product',
    label: 'Products',
    title: 'Products I’ve built',
    intro:
      'End-to-end products I designed and engineered myself, from data model to interface. These are the best view of how I structure a codebase.',
  },
  {
    id: 'mobile',
    kind: 'mobile',
    label: 'Mobile',
    title: 'Mobile apps',
    intro: 'Native iOS and Android apps built with React Native and Expo.',
  },
  {
    id: 'clients',
    kind: 'client',
    label: 'Client websites',
    title: 'Websites for clients',
    intro:
      'Design and build for businesses across fintech, education, logistics and hospitality. All live in production.',
  },
  {
    id: 'concepts',
    kind: 'concept',
    label: 'Concepts',
    title: 'Design explorations',
    intro: 'Smaller sites where I explored layout, motion and conversion patterns.',
  },
];

export default function Portfolio() {
  return (
    <Page>
      <PageHeader
        index="01"
        label="Work"
        title="Products, apps and websites I’ve designed and built."
        description="I work as an engineer inside product teams and as a designer-developer for clients. Team work is mostly under NDA, so this page shows what I’ve built myself and what my clients have made public."
      >
        <nav aria-label="Sections" className="flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:text-foreground"
            >
              {s.label}
              <span className="font-mono text-[11px] tabular-nums text-primary">
                {projectsByKind(s.kind).length}
              </span>
            </a>
          ))}
        </nav>
      </PageHeader>

      {sections.map((s, index) => {
        const items = projectsByKind(s.kind);
        if (items.length === 0) return null;
        const large = s.kind === 'product' || s.kind === 'mobile';

        return (
          // Spacing lives on the anchor wrapper: each Section is its wrapper's first child,
          // so Section's own `first:mt-0` would otherwise collapse the gap.
          <div
            key={s.id}
            id={s.id}
            className={`scroll-mt-24 ${index === 0 ? '' : 'mt-24 md:mt-32'}`}
          >
            <Section label={s.label} title={s.title}>
              <p className="-mt-2 mb-12 max-w-2xl text-muted-foreground">{s.intro}</p>
              {large ? (
                <div className="space-y-20 md:space-y-24">
                  {items.map((p, i) => (
                    <CaseStudy key={p.slug} project={p} reverse={i % 2 === 1} />
                  ))}
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((p) => (
                    <ProjectCard key={p.slug} project={p} />
                  ))}
                </div>
              )}
            </Section>
          </div>
        );
      })}

      <aside className="mt-24 flex flex-col gap-4 rounded-xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
        <div className="flex gap-4">
          <Lock size={18} className="mt-0.5 shrink-0 text-primary" />
          <div>
            <p className="font-medium text-foreground">Team work under NDA</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Dashboards, admin tools and internal platforms I’ve built in product teams can’t be
              shown publicly. I’m happy to walk through the architecture and my role in an
              interview.
            </p>
          </div>
        </div>
        <Link to="/contact" className="btn-secondary shrink-0">
          Request a walkthrough
        </Link>
      </aside>
    </Page>
  );
}
