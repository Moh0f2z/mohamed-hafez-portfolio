import { Check, CornerDownRight } from "lucide-react";
import type { ReconPhase } from "../../data/recon";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { ToolCard } from "./ToolCard";
import { Reveal } from "../Reveal";

type PhaseSectionProps = {
  phase: ReconPhase;
};

export function PhaseSection({ phase }: PhaseSectionProps) {
  return (
    <section
      id={phase.id}
      aria-labelledby={`${phase.id}-heading`}
      className="scroll-mt-28 border-t border-line/80 py-14 first:border-t-0 first:pt-0 md:py-16"
    >
      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">Phase {phase.index}</span>
          <span className="h-px w-7 bg-line" aria-hidden="true" />
          <span className="mono-label">{phase.stage}</span>
        </div>
        <h2
          id={`${phase.id}-heading`}
          className="mt-4 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.08] text-ink"
        >
          {phase.title}
        </h2>
        <p className="mt-3 max-w-[58ch] font-mono text-[0.62rem] uppercase leading-[1.7] tracking-[0.13em] text-accent/75">
          {phase.kicker}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)] lg:gap-10">
        <Reveal className="min-w-0">
          <p className="max-w-[68ch] text-[0.9rem] leading-[1.85] text-muted">{phase.summary}</p>

          <div className="mt-8">
            <p className="mono-label text-ink/70">What I do</p>
            <ol className="mt-4 space-y-0">
              {phase.objectives.map((objective, index) => (
                <li key={objective} className="flex gap-3 border-t border-line/70 py-3 first:border-t-0 first:pt-0 last:pb-0">
                  <span className="mt-0.5 font-mono text-[0.54rem] text-accent/65">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.82rem] leading-[1.7] text-ink/80">{objective}</p>
                </li>
              ))}
            </ol>
          </div>

          {phase.signals?.length ? (
            <div className="mt-8">
              <p className="mono-label text-ink/70">How I read the result</p>
              <div className="mt-4 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
                {phase.signals.map((signal) => (
                  <div key={signal.label} className="bg-panel/35 p-4">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-accent/80">
                      {signal.label}
                    </p>
                    <p className="mt-2 text-[0.75rem] leading-[1.65] text-muted">{signal.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {phase.code?.length ? (
            <div className="mt-8 space-y-4">
              <p className="mono-label text-ink/70">Working example</p>
              {phase.code.map((example) => (
                <CodeBlock key={example.title} title={example.title} code={example.body} note={example.note} />
              ))}
            </div>
          ) : null}

          {phase.note ? (
            <Callout tone={phase.note.tone} title={phase.note.title} className="mt-7">
              {phase.note.body}
            </Callout>
          ) : null}

          <div className="mt-7 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
            <div className="bg-bg p-4">
              <p className="mono-label text-ink/60">Output</p>
              <p className="mt-2 text-[0.78rem] leading-[1.65] text-muted">{phase.output}</p>
            </div>
            <div className="bg-bg p-4">
              <p className="mono-label text-ink/60">Decision gate</p>
              <p className="mt-2 text-[0.78rem] leading-[1.65] text-muted">{phase.gate}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted/65">
            <Check size={11} className="text-accent/70" aria-hidden="true" />
            Do not advance until this phase is traceable and in scope
          </div>
        </Reveal>

        <Reveal delay={80} className="min-w-0">
          <div className="card p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="mono-label text-ink/70">Tools & sources</p>
              <span className="font-mono text-[0.55rem] tracking-[0.12em] text-muted/60">
                {String(phase.tools.length).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-4">
              {phase.tools.map((tool) => (
                <ToolCard key={tool.name} tool={tool} />
              ))}
            </div>
            <div className="mt-4 flex items-start gap-2 border-t border-line/70 pt-4">
              <CornerDownRight size={12} className="mt-0.5 shrink-0 text-accent/70" aria-hidden="true" />
              <p className="font-mono text-[0.54rem] uppercase leading-[1.6] tracking-[0.12em] text-muted/65">
                Tools are means, not permission. Re-check the program before active use.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
