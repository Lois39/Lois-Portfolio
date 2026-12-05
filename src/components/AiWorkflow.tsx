import { aiWorkflow } from '@/data/profile';

/**
 * Shows where AI tooling sits in the delivery loop, side by side with the
 * decisions that stay with the engineer.
 */
export function AiWorkflow({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
      {!compact && (
        <div className="space-y-4 text-pretty leading-relaxed text-muted-foreground">
          <p>
            AI agents are part of my daily toolkit, the same way TypeScript and a good linter are.
            They take the mechanical work off my plate, so more of my time goes to the decisions
            that matter: architecture, user experience and quality.
          </p>
          <p>
            I don’t hand over judgement. Every generated line is read, tested and owned by me before
            it reaches a pull request.
          </p>
          <p className="font-mono text-xs text-muted-foreground/80">
            Tools: Claude Code · Cline · v0
          </p>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border border-border">
        <div className="hidden grid-cols-[110px_1fr_1fr] border-b border-border bg-card/80 font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:grid">
          <span className="px-4 py-3">Stage</span>
          <span className="border-l border-border px-4 py-3">AI accelerates</span>
          <span className="border-l border-border px-4 py-3">I own</span>
        </div>
        <ol className="divide-y divide-border">
          {aiWorkflow.map((row, i) => (
            <li key={row.stage} className="grid text-sm sm:grid-cols-[110px_1fr_1fr]">
              <span className="flex items-center gap-2 px-4 pt-4 font-medium text-foreground sm:py-4">
                <span className="font-mono text-[11px] text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {row.stage}
              </span>
              <p className="px-4 pt-2 leading-relaxed text-muted-foreground sm:border-l sm:border-border sm:py-4">
                <span className="mr-1 font-mono text-[11px] text-muted-foreground/70 sm:hidden">
                  AI:
                </span>
                {row.ai}
              </p>
              <p className="px-4 pb-4 pt-2 leading-relaxed text-foreground/90 sm:border-l sm:border-border sm:py-4">
                <span className="mr-1 font-mono text-[11px] text-primary sm:hidden">Me:</span>
                {row.me}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
