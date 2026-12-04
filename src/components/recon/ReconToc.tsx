import type { MouseEvent } from "react";
import { ChevronDown, ListTree, LockKeyhole } from "lucide-react";
import { phases } from "../../data/recon";

type ReconTocProps = {
  active: string;
};

function closeMobileToc(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest("details")?.removeAttribute("open");
}

function TocLinks({ active, onNavigate }: ReconTocProps & { onNavigate?: typeof closeMobileToc }) {
  return (
    <>
      <a
        href="#workflow"
        onClick={onNavigate}
        className="flex items-center gap-2.5 border-l border-line py-2 pl-3 text-[0.74rem] text-muted transition-colors hover:border-accent/50 hover:text-ink"
      >
        <span className="font-mono text-[0.52rem] text-muted/55">00</span>
        Methodology map
      </a>
      {phases.map((phase) => {
        const isActive = active === phase.id;
        return (
          <a
            key={phase.id}
            href={`#${phase.id}`}
            onClick={onNavigate}
            aria-current={isActive ? "true" : undefined}
            className={`flex items-start gap-2.5 border-l py-2 pl-3 transition-colors ${
              isActive
                ? "border-accent bg-accent/[0.035] text-ink"
                : "border-line text-muted hover:border-accent/40 hover:text-ink"
            }`}
          >
            <span className={`mt-px font-mono text-[0.52rem] ${isActive ? "text-accent" : "text-muted/55"}`}>
              {phase.index}
            </span>
            <span className="text-[0.73rem] leading-[1.45]">{phase.title}</span>
          </a>
        );
      })}
      <a
        href="#handoff-checklist"
        onClick={onNavigate}
        className="flex items-center gap-2.5 border-l border-line py-2 pl-3 text-[0.74rem] text-muted transition-colors hover:border-accent/50 hover:text-ink"
      >
        <span className="font-mono text-[0.52rem] text-muted/55">13</span>
        Handoff checklist
      </a>
    </>
  );
}

export function ReconToc({ active }: ReconTocProps) {
  const activeIndex = phases.findIndex((phase) => phase.id === active);

  return (
    <>
      <details className="method-details group mb-8 border border-line bg-panel/25 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5">
          <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ink/80">
            <ListTree size={14} className="text-accent/80" aria-hidden="true" />
            On this page
          </span>
          <ChevronDown size={14} className="text-muted transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <nav aria-label="Methodology sections" className="border-t border-line px-4 py-2">
          <TocLinks active={active} onNavigate={closeMobileToc} />
        </nav>
      </details>

      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <div className="flex items-center gap-2">
            <ListTree size={14} className="text-accent/80" aria-hidden="true" />
            <p className="mono-label text-ink/70">On this page</p>
          </div>

          <nav aria-label="Methodology sections" className="mt-4">
            <TocLinks active={active} />
          </nav>

          <div className="mt-6 border border-line bg-panel/25 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[0.53rem] uppercase tracking-[0.13em] text-muted/70">
                Current phase
              </span>
              <span className="font-mono text-[0.53rem] tracking-[0.12em] text-accent/80">
                {activeIndex >= 0 ? `${String(activeIndex + 1).padStart(2, "0")} / 12` : "— / 12"}
              </span>
            </div>
            <div className="mt-2.5 h-px w-full bg-line" aria-hidden="true">
              <div
                className="h-px bg-accent transition-[width] duration-500"
                style={{ width: activeIndex >= 0 ? `${((activeIndex + 1) / phases.length) * 100}%` : "0%" }}
              />
            </div>
            <p className="mt-3 flex items-start gap-2 text-[0.66rem] leading-relaxed text-muted/70">
              <LockKeyhole size={11} className="mt-0.5 shrink-0 text-accent/60" aria-hidden="true" />
              Every active phase requires an authorised target and an allowed technique.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
