import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const featured = projects.find((project) => project.featured)!;
const secondary = projects.filter((project) => !project.featured);

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      label="Projects"
      title={
        <>
          Built to make structured testing <span className="text-muted">repeatable.</span>
        </>
      }
      lead="Work in progress, described honestly. These are active tracks rather than finished products."
    >
      <Reveal>
        <article
          className="card card-beam relative overflow-hidden"
          aria-label={`${featured.title} — ${featured.subtitle}`}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

          <div className="grid lg:grid-cols-[1.12fr_0.88fr]">
            <div className="p-7 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted/70">
                    Project {featured.index}
                  </span>
                  <span className="inline-flex items-center border border-accent/25 bg-accent/[0.06] px-2 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-accent">
                    Featured
                  </span>
                </div>
                <span className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  {featured.status}
                </span>
              </div>

              <h3 className="mt-7 font-display text-[clamp(2rem,4vw,2.8rem)] leading-none tracking-[-0.035em] text-ink">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-[38ch] font-mono text-[0.6rem] uppercase leading-[1.7] tracking-[0.14em] text-accent/80">
                {featured.subtitle}
              </p>

              <p className="mt-6 max-w-[52ch] text-[0.88rem] leading-[1.8] text-muted">
                {featured.description}
              </p>

              <div className="mt-8 flex items-center gap-2 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted/80">
                <span className="h-px w-8 bg-line" aria-hidden="true" />
                Active development track
              </div>
            </div>

            <div className="border-t border-line bg-panel/40 p-7 md:p-10 lg:border-l lg:border-t-0">
              <span className="mono-label text-ink/60">Focus</span>
              <ul className="mt-5 space-y-3.5">
                {featured.focus.map((item, index) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-[0.35rem] font-mono text-[0.52rem] text-accent/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.82rem] leading-snug text-ink/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {secondary.map((project, index) => (
          <Reveal key={project.title} delay={index * 100}>
            <article className="card card-hover flex h-full flex-col p-7 md:p-8">
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-muted/70">
                  Project {project.index}
                </span>
                <span className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  {project.status}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[1.3rem] leading-tight tracking-[-0.02em] text-ink">
                {project.title}
              </h3>
              <p className="mt-3 text-[0.85rem] leading-[1.75] text-muted">{project.description}</p>

              <ul className="mt-6 flex flex-wrap gap-1.5">
                {project.focus.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center gap-2 border-t border-line/70 pt-4 font-mono text-[0.54rem] uppercase tracking-[0.16em] text-muted/80">
                <span className="h-1 w-1 rounded-full bg-muted/50" aria-hidden="true" />
                Research notes kept private
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={80}>
        <div className="mt-8 flex flex-col gap-3 border border-dashed border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.78rem] leading-relaxed text-muted">
            No public repositories are published for these projects yet. This page is updated as each
            track matures.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-accent transition-opacity hover:opacity-80"
          >
            Discuss the work
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
