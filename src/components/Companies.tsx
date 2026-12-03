import { ArrowUpRight, Lock } from "lucide-react";
import { companies } from "../data/site";
import { ElasticIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Companies() {
  return (
    <Section
      id="programs"
      index="08"
      label="Programs"
      title="Companies & Programs"
      lead="Organizations whose products and security programs I have researched, where vulnerabilities were identified and reported privately through coordinated disclosure."
    >
      <Reveal>
        <div className="border border-line bg-panel/20">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 px-5 py-3.5">
            <span className="mono-label text-ink/70">Researched organizations</span>
            <span className="font-mono text-[0.54rem] uppercase tracking-[0.16em] text-muted/70">
              {String(companies.length).padStart(2, "0")} programs
            </span>
          </div>

          <ul className="divide-y divide-line/80">
            {companies.map((company) => {
              const content = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-panel/70 text-ink/80 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
                    {company.key === "elastic" ? (
                      <ElasticIcon size={22} />
                    ) : (
                      <span className="font-mono text-[0.62rem] tracking-[0.08em]">
                        {company.initials}
                      </span>
                    )}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h3 className="font-display text-[1.02rem] font-medium tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent">
                        {company.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 border border-line bg-bg/60 px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-muted">
                        <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden="true" />
                        {company.status}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[62ch] text-[0.82rem] leading-[1.7] text-muted">
                      {company.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 sm:justify-end">
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted/60">
                      {company.href ? company.handle : "Disclosure private"}
                    </span>
                    {company.href ? (
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-muted/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    ) : (
                      <Lock size={12} className="shrink-0 text-muted/40" aria-hidden="true" />
                    )}
                  </div>
                </>
              );

              return (
                <li key={company.key}>
                  {company.href ? (
                    <a
                      href={company.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${company.name} — official website (opens in a new tab)`}
                      className="group grid gap-4 px-5 py-5 transition-colors duration-300 hover:bg-panel/40 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-5"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group grid gap-4 px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-5">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex flex-col gap-3 border-t border-line/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[64ch] text-[0.74rem] leading-relaxed text-muted">
              Report details stay private. No vulnerability names, report counts, severity ratings,
              bounty amounts, or disclosure links are published here.
            </p>
            <a
              href="#platforms"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-80"
            >
              Research platforms
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
