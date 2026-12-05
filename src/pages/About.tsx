import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import profileImage from '@/assets/lois.jpg';
import { Page, PageHeader, Section } from '@/components/Section';
import { AiWorkflow } from '@/components/AiWorkflow';
import { profile, stack } from '@/data/profile';

const journey = [
  {
    year: '2021',
    title: 'Started with the fundamentals',
    body: 'Learned HTML, CSS and JavaScript properly, from the DOM up, after finishing secondary school.',
  },
  {
    year: '2022',
    title: 'First client work',
    body: 'Took on freelance projects and learned to scope, estimate and deliver for real users.',
  },
  {
    year: '2024',
    title: 'Production React & TypeScript',
    body: 'Joined Pro-Ice to modernise a legacy React codebase, then led a React 16 → Next.js 13 migration and a Storybook component library on contract at LexJon Technologies.',
  },
  {
    year: '2025',
    title: 'Dashboards at scale, AI in the workflow',
    body: 'Designed a modular, virtualised dashboard architecture at Lagetronix, and made AI agents a daily tool for planning, scaffolding, testing and documentation, building AI-powered products of my own such as PostFlow and Lynn.',
  },
  {
    year: '2026',
    title: 'Team engineering at Optisoft',
    body: 'Built React and Next.js features with designers and senior engineers, sharpening my code review and architecture habits, and carried the same component thinking into React Native.',
  },
];

const facts = [
  { k: 'Based in', v: profile.location },
  { k: 'Timezone', v: profile.timezone },
  { k: 'Experience', v: `${profile.yearsExperience} years` },
  { k: 'Focus', v: 'Web & mobile frontend' },
];

export default function About() {
  return (
    <Page>
      <PageHeader
        index="02"
        label="About"
        title="An engineer first, with a strong eye for product detail."
      />

      <div className="grid gap-12 md:grid-cols-[1fr_260px] md:gap-16">
        <div className="space-y-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-[17px]">
          <p>
            I’m <span className="text-foreground">{profile.name}</span>, a frontend engineer based in
            Lagos. I build the parts of a product people actually touch: interfaces for the web and
            for mobile that load quickly, stay usable on any device and are easy for the next
            engineer to change.
          </p>
          <p>
            Most of my recent work is in{' '}
            <span className="text-foreground">React, Next.js and TypeScript</span>: migrating
            legacy codebases, designing component libraries, wiring up REST and GraphQL APIs and
            making large data sets render smoothly. I bring the same architecture to{' '}
            <span className="text-foreground">React Native</span>, so web and mobile share
            patterns, types and design tokens.
          </p>
          <p>
            AI is part of how I work. I use agents like Claude Code to explore codebases, scaffold
            components, draft tests and write documentation, which lets me ship noticeably faster.
            The architecture, the review and the final decision stay with me: I read every line
            before it ships.
          </p>
          <p>
            I like problems that sit between design and engineering. I’ll ask why a feature exists
            before I ask how to build it, and I’d rather ship a small thing that’s measurably better
            than a large one nobody can maintain.
          </p>

          <Link
            to="/resume"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-foreground hover:text-primary"
          >
            See my experience <ArrowRight size={15} />
          </Link>
        </div>

        <aside className="mx-auto w-full max-w-sm space-y-6 md:max-w-none">
          <img
            src={profileImage}
            alt={profile.name}
            className="aspect-[4/5] w-full rounded-lg border border-border object-cover grayscale-[25%]"
          />
          <dl className="divide-y divide-border rounded-lg border border-border text-sm">
            {facts.map((f) => (
              <div key={f.k} className="flex justify-between gap-4 px-4 py-2.5">
                <dt className="text-muted-foreground">{f.k}</dt>
                <dd className="text-right text-foreground">{f.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <Section label="Toolbox" title="What I work with">
        <dl className="divide-y divide-border">
          {stack.map((row) => (
            <div key={row.area} className="grid gap-2 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:pt-1">
                {row.area}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {row.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-border px-2 py-0.5 text-sm text-foreground/90"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section label="Workflow" title="How I use AI">
        <AiWorkflow compact />
      </Section>

      <Section label="Timeline" title="How I got here">
        <ol className="relative space-y-10 border-l border-border pl-8">
          {journey.map((item) => (
            <li key={item.year} className="relative">
              <span className="absolute -left-[37px] top-1.5 h-2 w-2 rounded-full border border-primary bg-background" />
              <p className="font-mono text-xs text-primary">{item.year}</p>
              <h3 className="mt-1.5 font-medium text-foreground">{item.title}</h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Off the clock">
        <p className="max-w-2xl text-muted-foreground">
          I wrote my first lines of code at fourteen. These days I code best with music on, and
          when I’m away from the editor I’m usually deep in an anime series.
        </p>
      </Section>
    </Page>
  );
}
