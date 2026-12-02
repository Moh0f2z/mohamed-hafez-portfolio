import { Code2, Monitor, ShieldCheck, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { toolGroups } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  monitor: Monitor,
  smartphone: Smartphone,
  code: Code2,
};

export function Tools() {
  return (
    <Section
      id="tools"
      index="05"
      label="Toolkit"
      title="Tools & Technologies"
      lead="Tools I actually use, grouped by how I use them."
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {toolGroups.map((group, index) => {
          const Icon = icons[group.icon] ?? Code2;
          return (
            <Reveal key={group.title} delay={index * 70} className="bg-bg">
              <div className="group flex h-full flex-col bg-panel/25 p-6 transition-colors duration-300 hover:bg-panel/70">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-line bg-panel text-accent transition-colors duration-300 group-hover:border-accent/30">
                    <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.55rem] tracking-[0.16em] text-muted/80">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 min-h-[2.6rem] font-display text-[0.95rem] leading-snug tracking-[-0.01em] text-ink">
                  {group.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.42rem] h-1 w-1 shrink-0 bg-accent/60"
                      />
                      <span className="text-[0.82rem] leading-snug text-ink/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={80}>
        <p className="mt-5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted/70">
          No ratings, percentages, or proficiency bars — just the working stack.
        </p>
      </Reveal>
    </Section>
  );
}
