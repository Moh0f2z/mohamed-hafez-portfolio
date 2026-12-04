import { ArrowDown, ArrowUpRight } from "lucide-react";
import { phases } from "../../data/recon";
import { Reveal } from "../Reveal";

const stages = ["Frame", "Discover", "Validate", "Synthesise"] as const;

export function WorkflowDiagram() {
  return (
    <section id="workflow" aria-labelledby="workflow-heading" className="scroll-mt-24 border-t border-line/80 py-16 md:py-20">
      <div className="container-page">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Methodology map</p>
              <h2 id="workflow-heading" className="mt-5 max-w-[18ch] text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06]">
                Twelve phases, one continuous loop.
              </h2>
              <p className="mt-4 max-w-[58ch] text-[0.9rem] leading-[1.8] text-muted">
                The order matters: each phase reduces uncertainty before the next one sends more traffic. New
                discoveries can send the work back to scope, normalization, or validation.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {stages.map((stage, index) => (
                <span key={stage} className="chip font-mono text-[0.6rem] uppercase tracking-[0.12em]">
                  <span className="text-accent/70">{String(index + 1).padStart(2, "0")}</span>
                  {stage}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="card mt-9 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
              <span className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent/90 shadow-[0_0_8px_rgba(0,229,160,0.55)]" />
                recon.workflow
              </span>
              <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted/65">
                12 phases · authorised targets only
              </span>
            </div>

            <ol className="px-4 py-3 sm:px-5">
              {phases.map((phase, index) => {
                const showStage = index === 0 || phases[index - 1].stage !== phase.stage;

                return (
                  <li key={phase.id}>
                    {showStage ? (
                      <div className="flex items-center gap-3 pb-2 pt-4 first:pt-0">
                        <span className="font-mono text-[0.53rem] uppercase tracking-[0.18em] text-accent/70">
                          {phase.stage}
                        </span>
                        <span className="h-px flex-1 bg-line/70" aria-hidden="true" />
                      </div>
                    ) : null}

                    <a
                      href={`#${phase.id}`}
                      className="group flex items-start gap-3.5 border-t border-line/60 py-3.5 transition-colors hover:bg-panel/30 sm:gap-4"
                      aria-label={`Phase ${phase.index}: ${phase.title}`}
                    >
                      <span className="relative flex w-8 shrink-0 justify-center">
                        {index < phases.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="absolute top-8 h-[calc(100%-0.4rem)] w-px bg-line"
                          />
                        ) : null}
                        <span className="relative z-10 flex h-8 w-8 items-center justify-center border border-line bg-bg font-mono text-[0.56rem] text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                          {phase.index}
                        </span>
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[0.98rem] leading-tight tracking-[-0.01em] text-ink/90 transition-colors group-hover:text-accent">
                          {phase.title}
                        </span>
                        <span className="mt-1 block text-[0.73rem] leading-[1.5] text-muted/80">
                          {phase.kicker}
                        </span>
                      </span>

                      <span className="mt-1.5 shrink-0 text-muted/45 transition-colors group-hover:text-accent/80">
                        {index < phases.length - 1 ? (
                          <ArrowDown size={14} aria-hidden="true" />
                        ) : (
                          <ArrowUpRight size={14} aria-hidden="true" />
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-col gap-2 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <p className="font-mono text-[0.53rem] uppercase tracking-[0.13em] text-muted/65">
                Scope → discover → validate → map → hand off
              </p>
              <p className="font-mono text-[0.53rem] uppercase tracking-[0.13em] text-accent/65">
                New evidence loops back
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
