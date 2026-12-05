import { ReactNode } from 'react';

/** Page-level wrapper: consistent width and gutters across every route. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="container-page pb-24 pt-10 md:pt-16">{children}</div>;
}

interface PageHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}

export function PageHeader({ index, label, title, description, children }: PageHeaderProps) {
  return (
    <header className="mb-16 max-w-3xl md:mb-20">
      <p className="eyebrow mb-5">
        <span className="text-primary">{index}</span>
        <span className="mx-2 text-border">/</span>
        {label}
      </p>
      <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {description}
        </p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </header>
  );
}

interface SectionProps {
  label: string;
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Content section with a mono label rule above it. */
export function Section({ label, title, action, children, className = '' }: SectionProps) {
  return (
    <section className={`mt-20 first:mt-0 md:mt-28 ${className}`}>
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="eyebrow">{label}</p>
          {title && (
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
              {title}
            </h2>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
