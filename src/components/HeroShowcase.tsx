import { CodingAvatar } from './CodingAvatar';

/** Hero visual: a full-width panel with the animated coding illustration. */
export function HeroShowcase() {
  return (
    <div className="relative mt-14 md:mt-16">
      {/* Soft violet glow behind the panel */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-10 bottom-0 sm:-inset-x-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.14),transparent_65%)]"
        aria-hidden="true"
      />

      <figure className="relative overflow-hidden rounded-xl border border-border bg-[radial-gradient(ellipse_80%_70%_at_40%_60%,hsl(var(--primary)/0.10),transparent_70%),linear-gradient(to_bottom,hsl(var(--card)),hsl(var(--background)))] px-3 py-4 sm:px-6 sm:py-6 md:py-10">
        <CodingAvatar variant="compact" className="mx-auto block h-auto w-full sm:hidden" />
        <CodingAvatar className="mx-auto hidden h-auto w-full sm:block" />
      </figure>
    </div>
  );
}
