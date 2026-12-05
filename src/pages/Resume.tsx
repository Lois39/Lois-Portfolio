import { Download, Mail, Phone } from 'lucide-react';
import { Page, PageHeader, Section } from '@/components/Section';
import { education, experience, profile, stack } from '@/data/profile';

export default function Resume() {
  return (
    <Page>
      <PageHeader
        index="03"
        label="Experience"
        title={`${profile.role}, ${profile.discipline}.`}
        description={profile.summary}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href={profile.resume} download={profile.resumeFileName} className="btn-primary">
            <Download size={16} />
            Download résumé
          </a>
          <a href={`mailto:${profile.email}`} className="btn-secondary">
            <Mail size={16} />
            {profile.email}
          </a>
          <a href={profile.phoneHref} className="btn-secondary">
            <Phone size={16} />
            {profile.phone}
          </a>
        </div>
      </PageHeader>

      <Section label="Roles" title="Work history">
        <ol className="space-y-0 divide-y divide-border">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="grid gap-4 py-8 first:pt-0 md:grid-cols-[180px_1fr] md:gap-10"
            >
              <div className="font-mono text-xs text-muted-foreground md:pt-1">
                <p className="tabular-nums">{job.period}</p>
                <p className="mt-1 text-muted-foreground/70">
                  {job.type} · {job.location}
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground">
                  {job.title}
                  <span className="text-muted-foreground"> · </span>
                  <span className="text-primary">{job.company}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>
                <ul className="mt-4 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                      <span className="mt-[9px] h-px w-3 shrink-0 bg-primary/70" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <div className="mt-20 grid gap-x-12 md:mt-28 md:grid-cols-2">
        <Section label="Skills" title="Technical" className="mt-0 md:!mt-0">
          <dl className="space-y-4">
            {stack.map((row) => (
              <div key={row.area}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {row.area}
                </dt>
                <dd className="mt-1 text-sm text-foreground/90">{row.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section label="Education" title="Training" className="md:!mt-0">
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                <h3 className="mt-1.5 font-medium text-foreground">{e.title}</h3>
                <p className="text-sm text-primary">{e.school}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.summary}</p>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </Page>
  );
}

