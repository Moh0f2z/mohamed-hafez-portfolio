import { methodology, researchAreas } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Research() {
  return (
    <Section
      id="focus"
      index="03"
      label="Focus"
      title={
        <>
          Research interests, <span className="text-muted">stated plainly.</span>
        </>
      }
      lead="The areas I actively study and test. This is a working focus list, not a claim of expertise across every category."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="card card-beam flex h-full flex-col p-6 md:p-8" data-beam>
            <div className="flex items-center justify-between">
              <span className="mono-label text-ink/70">Web Application Security</span>
              <span className="font-mono text-[0.56rem] tracking-[0.16em] text-muted/70">
                {String(researchAreas.length).padStart(2, "0")} areas
              </span>
            </div>

            <h3 className="mt-5 font-display text-[1.15rem] leading-snug tracking-[-0.015em] text-ink">
              Where application logic is most often trusted.
            </h3>

            <ul className="mt-6 grid sm:grid-cols-2">
              {researchAreas.map((area, index) => (
                <li key={area} className="border-t border-line/70">
                  <div className="flex items-baseline gap-3 py-3">
                    <span className="font-mono text-[0.55rem] text-muted/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.84rem] leading-snug text-ink/85">{area}</span>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-auto border-t border-line/70 pt-4 font-mono text-[0.56rem] uppercase leading-relaxed tracking-[0.14em] text-muted/70">
              Areas drawn from current practice on labs and authorised programs
            </p>
          </div>
        </Reveal>

        <Reveal delay={110}>
          <div className="card h-full p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="mono-label text-ink/70">Security Methodology</span>
              <span className="font-mono text-[0.56rem] tracking-[0.16em] text-muted/70">
                {String(methodology.length).padStart(2, "0")} steps
              </span>
            </div>

            <h3 className="mt-5 font-display text-[1.15rem] leading-snug tracking-[-0.015em] text-ink">
              A repeatable path from scope to report.
            </h3>

            <ol className="mt-6 space-y-0">
              {methodology.map((step, index) => (
                <li key={step.title} className="group relative flex gap-4 border-t border-line/70 py-3.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-line font-mono text-[0.5rem] text-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[0.85rem] font-medium leading-tight text-ink/90">{step.title}</p>
                    <p className="mt-1 text-[0.76rem] leading-relaxed text-muted/90">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
