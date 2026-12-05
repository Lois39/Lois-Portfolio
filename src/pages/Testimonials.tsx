import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Page, PageHeader } from '@/components/Section';
import { testimonials } from '@/data/profile';

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

export default function Testimonials() {
  return (
    <Page>
      <PageHeader
        index="04"
        label="Testimonials"
        title="What people I’ve built with say."
        description="Feedback from clients and stakeholders on recent engagements."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="surface flex flex-col p-6 md:p-8">
            <span className="font-mono text-3xl leading-none text-primary/70" aria-hidden="true">
              “
            </span>
            <blockquote className="mt-3 flex-1 text-pretty leading-relaxed text-foreground/90">
              {t.quote}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary font-mono text-xs text-muted-foreground">
                {initials(t.name)}
              </span>
              <div className="text-sm leading-tight">
                <p className="font-medium text-foreground">{t.name}</p>
                <p className="mt-0.5 text-muted-foreground">
                  {t.role}, {t.company}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
        <p className="text-muted-foreground">Want to work together? I’m happy to share references.</p>
        <Link to="/contact" className="btn-secondary">
          Get in touch <ArrowRight size={16} />
        </Link>
      </div>
    </Page>
  );
}
