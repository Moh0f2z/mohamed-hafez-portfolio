import { ArrowUpRight } from "lucide-react";
import { onlineProfiles } from "../data/site";
import { GithubIcon, LinkedinIcon, MediumIcon } from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons = {
  medium: MediumIcon,
  linkedin: LinkedinIcon,
  github: GithubIcon,
} as const;

export function FindMe() {
  return (
    <Section
      id="online"
      index="10"
      label="Elsewhere"
      title="Find Me Online"
      lead="Profiles where the work is published and where I can be reached. These are not research platforms."
    >
      <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
        {onlineProfiles.map((profile, index) => {
          const Icon = icons[profile.key as keyof typeof icons];

          return (
            <Reveal key={profile.key} delay={index * 70} className="bg-bg">
              <a
                href={profile.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${profile.name} — ${profile.kind} (opens in a new tab)`}
                className="group flex h-full flex-col bg-bg/95 p-6 transition-colors duration-300 hover:bg-panel/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center border border-line bg-panel/80 text-ink/80 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
                    <Icon size={18} />
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="mt-1 shrink-0 text-muted/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-6 font-display text-[1.02rem] font-medium tracking-[-0.015em] text-ink">
                  {profile.name}
                </h3>
                <p className="mt-1.5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-accent/70">
                  {profile.kind}
                </p>
                <p className="mt-3 text-[0.8rem] leading-[1.7] text-muted">{profile.description}</p>

                <span className="mt-auto pt-6 font-mono text-[0.55rem] tracking-[0.02em] text-muted/70">
                  {profile.handle}
                </span>
              </a>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
