import { ArrowUpRight } from "lucide-react";
import { onlineProfiles, researchPlatforms } from "../data/site";
import {
  ElasticIcon,
  GithubIcon,
  HackerOneIcon,
  LinkedinIcon,
  MediumIcon,
  ZerocopterIcon,
} from "./BrandIcons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons = {
  hackerone: HackerOneIcon,
  elastic: ElasticIcon,
  zerocopter: ZerocopterIcon,
  medium: MediumIcon,
  linkedin: LinkedinIcon,
  github: GithubIcon,
} as const;

type Entry = (typeof researchPlatforms)[number];

function PlatformCard({ entry }: { entry: Entry }) {
  const Icon = icons[entry.key as keyof typeof icons];
  const kindClass = entry.official
    ? "border-line bg-panel/70 text-muted"
    : "border-accent/25 bg-accent/[0.06] text-accent";

  return (
    <a
      href={entry.href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${entry.name} — ${entry.kind} (opens in a new tab)`}
      className="card card-hover group flex h-full flex-col p-6 hover:border-accent/30"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center border border-line bg-panel/80 text-ink/80 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
          <Icon size={19} />
        </span>
        <span
          className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[0.52rem] uppercase tracking-[0.12em] ${kindClass}`}
        >
          {entry.official ? (
            <span className="h-1 w-1 rounded-full bg-current opacity-60" aria-hidden="true" />
          ) : (
            <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
          )}
          {entry.kind}
        </span>
      </div>

      <h3 className="mt-8 font-display text-[1.1rem] font-medium tracking-[-0.02em] text-ink">
        {entry.name}
      </h3>
      <p className="mt-2.5 text-[0.8rem] leading-[1.7] text-muted">{entry.description}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
        <span className="truncate font-mono text-[0.56rem] tracking-[0.02em] text-muted/70 transition-colors duration-300 group-hover:text-accent/80">
          {entry.handle}
        </span>
        <ArrowUpRight
          size={14}
          className="shrink-0 text-muted/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
      </div>
    </a>
  );
}

function Group({
  label,
  note,
  entries,
}: {
  label: string;
  note: string;
  entries: Entry[];
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
        <span className="mono-label text-ink/70">{label}</span>
        <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted/70">{note}</span>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry, index) => (
          <Reveal key={entry.key} delay={index * 70} className="h-full">
            <PlatformCard entry={entry} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function SecurityPlatforms() {
  return (
    <Section
      id="platforms"
      index="07"
      label="Platforms"
      title="Security Research Platforms"
      lead="Where research is reported and discussed. Researcher profiles and official program pages are labelled separately — an official link is a reference, not a claim of participation."
    >
      <div className="space-y-10">
        <Reveal>
          <Group
            label="Research platforms"
            note={`${researchPlatforms.filter((entry) => !entry.official).length} researcher profile · ${
              researchPlatforms.filter((entry) => entry.official).length
            } official links`}
            entries={researchPlatforms}
          />
        </Reveal>

        <Reveal delay={60}>
          <Group label="Profiles & writing" note="Where the work is published" entries={onlineProfiles} />
        </Reveal>
      </div>

      <Reveal delay={100}>
        <div className="mt-8 flex flex-col gap-3 border border-line/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[62ch] text-[0.76rem] leading-relaxed text-muted">
            Only the HackerOne entry is a verified researcher profile. Elastic and Zerocopter link to
            official program and platform pages; no participation or results are implied.
          </p>
          <span className="shrink-0 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted/70">
            Links verified
          </span>
        </div>
      </Reveal>
    </Section>
  );
}
