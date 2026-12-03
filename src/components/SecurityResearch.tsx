import { ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { recognition, researchPillars } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function SecurityResearch() {
  const recognitionItem = recognition[0];

  return (
    <Section
      id="research"
      index="02"
      label="Security Research"
      title={
        <>
          Research that ends in <span className="text-muted">a fix, not a screenshot.</span>
        </>
      }
      lead="I test applications the way they are actually built — feature by feature, request by request. Findings are shared privately with the team who owns the product; what follows is how I work, and the work that has been acknowledged."
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
        {researchPillars.map((pillar, index) => (
          <Reveal key={pillar.index} delay={index * 80} className="bg-bg">
            <div className="group flex h-full flex-col bg-panel/25 p-7 transition-colors duration-300 hover:bg-panel/70 md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.6rem] tracking-[0.16em] text-accent">{pillar.index}</span>
                <span className="h-px w-8 bg-line transition-colors duration-300 group-hover:bg-accent/30" aria-hidden="true" />
              </div>
              <h3 className="mt-8 font-display text-[1.12rem] leading-snug tracking-[-0.015em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[0.84rem] leading-[1.75] text-muted">{pillar.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={60}>
        <div className="mt-6 flex flex-col gap-3 border border-line bg-panel/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Award size={15} className="mt-0.5 shrink-0 text-accent/80" aria-hidden="true" />
            <p className="max-w-[62ch] text-[0.8rem] leading-relaxed text-muted">
              <span className="text-ink/90">
                {recognitionItem.program} {recognitionItem.badge}
              </span>{" "}
              — {recognitionItem.note}
            </p>
          </div>
          <a
            href="#programs"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-80"
          >
            Companies &amp; programs
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={110}>
        <div className="mt-6 flex flex-col gap-3 border border-line/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck size={16} className="mt-0.5 shrink-0 text-accent/80" aria-hidden="true" />
            <p className="max-w-[62ch] text-[0.76rem] leading-relaxed text-muted">
              Report contents stay private. No target, payload, severity, or payout information is
              reproduced on this site.
            </p>
          </div>
          <a
            href="#focus"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-80"
          >
            Research focus
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
