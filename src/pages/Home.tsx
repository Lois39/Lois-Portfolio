import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Page, Section } from '@/components/Section';
import { CaseStudy } from '@/components/ProjectCard';
import { StatusDot } from '@/components/StatusDot';
import { AiWorkflow } from '@/components/AiWorkflow';
import { HeroShowcase } from '@/components/HeroShowcase';
import { experience, impact, principles, profile, projects } from '@/data/profile';

const featured = projects.filter((p) => p.featured).slice(0, 3);
const current = experience[0];
const workedWith = ['Optisoft', 'Lagetronix', 'LexJon Technologies', 'Pro-Ice', 'KoinSave', 'Saltech'];

export default function Home() {
  return (
    <Page>
      {/* Hero */}
      <section>
        <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 py-1 pl-3 pr-3.5">
          <StatusDot />
          <span className="text-xs text-muted-foreground">
            Frontend at <span className="text-foreground">{current.company}</span> · open to new
            roles
          </span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1 className="text-balance text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:col-span-7 lg:text-7xl">
            Frontend engineer for the <span className="text-primary">web</span> and{' '}
            <span className="text-primary">mobile</span>.
          </h1>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              I’m {profile.name.split(' ')[0]}. I’ve spent {profile.yearsExperience} years shipping
              production products for SaaS, fintech and B2B teams in React, Next.js, TypeScript and
              React Native. I design the interface, build the architecture under it and use AI
              tooling to move faster without lowering the bar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/portfolio" className="btn-primary">
                View my work
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Get in touch
              </Link>
            </div>
          </div>
        </div>

        <HeroShowcase />

        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-6 md:grid-cols-4">
          {[
            { k: 'Experience', v: `${profile.yearsExperience} years in production` },
            { k: 'Platforms', v: 'Web · iOS · Android' },
            { k: 'Core stack', v: 'React · Next.js · React Native' },
            { k: 'Based in', v: 'Lagos, Nigeria (WAT)' },
          ].map((m) => (
            <div key={m.k}>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {m.k}
              </dt>
              <dd className="mt-1.5 text-sm text-foreground">{m.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Worked with */}
      <section className="mt-14 border-y border-border py-6 md:mt-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-10">
          <p className="eyebrow shrink-0">Worked with</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {workedWith.map((name) => (
              <li key={name} className="text-sm font-medium text-muted-foreground">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Impact */}
      <Section label="Impact" title="Outcomes from recent engagements">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
          {impact.map((m) => (
            <div key={m.label} className="bg-background p-5 md:p-6">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-2xl font-medium tabular-nums text-foreground md:text-3xl">
                {m.value}
              </dd>
              <p className="mt-2 text-sm text-foreground/90">{m.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{m.context}</p>
            </div>
          ))}
        </dl>
      </Section>

      {/* Selected work */}
      <Section
        label="Selected work"
        title="Products I’ve designed and built"
        action={
          <Link
            to="/portfolio"
            className="hidden min-h-[40px] items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
          >
            All work <ArrowUpRight size={14} />
          </Link>
        }
      >
        <div className="space-y-20 md:space-y-28">
          {featured.map((p, i) => (
            <CaseStudy key={p.slug} project={p} reverse={i % 2 === 1} />
          ))}
        </div>
      </Section>

      {/* AI workflow */}
      <Section label="Workflow" title="AI-assisted, engineer-owned">
        <AiWorkflow />
      </Section>

      {/* Principles */}
      <Section label="How I work" title="Engineering principles">
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {principles.map((item, i) => (
            <li key={item.title} className="flex gap-4">
              <span className="font-mono text-xs tabular-nums text-primary">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-medium text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* CTA */}
      <section className="mt-24 rounded-xl border border-border bg-card/60 p-8 md:mt-32 md:p-12">
        <p className="eyebrow mb-3">Next step</p>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Hiring for web or mobile?
            </h2>
            <p className="mt-3 text-muted-foreground">
              I’m open to full-time frontend roles and selected contract work. Tell me about the
              product, the team and the problem you’re solving.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              Start a conversation
            </Link>
            <a href={profile.resume} download={profile.resumeFileName} className="btn-secondary">
              Résumé (PDF)
            </a>
          </div>
        </div>
      </section>
    </Page>
  );
}
