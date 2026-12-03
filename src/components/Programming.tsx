import { programmingGroups } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Programming() {
  return (
    <Section
      id="stack"
      index="06"
      label="Stack"
      title="Programming & Web Technologies"
      lead="The languages and web technologies behind my development work — kept separate from the security tooling above."
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
        {programmingGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 80} className="bg-bg">
            <div className="flex h-full flex-col bg-panel/25 p-6 transition-colors duration-300 hover:bg-panel/50 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[0.6rem] tracking-[0.16em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mono-label text-[0.6rem] text-muted/70">
                  {group.note} · {String(group.items.length).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[1.15rem] leading-snug tracking-[-0.015em] text-ink">
                {group.title}
              </h3>

              <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
                {group.items.map((item, itemIndex) => (
                  <li key={item} className="border-t border-line/70">
                    <div className="flex items-baseline gap-3 py-3">
                      <span className="font-mono text-[0.52rem] text-accent/70">
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[0.84rem] leading-snug text-ink/85">{item}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={80}>
        <p className="mt-5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted/70">
          A working technology stack — no ratings, percentages, or proficiency bars.
        </p>
      </Reveal>
    </Section>
  );
}
