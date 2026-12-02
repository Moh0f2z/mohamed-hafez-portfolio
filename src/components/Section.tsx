import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  aside?: ReactNode;
  className?: string;
};

export function Section({ id, index, label, title, lead, children, aside, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-t border-line/80 py-20 md:py-28 ${className}`}
    >
      <div className="container-page">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tracking-[0.16em] text-accent">{index}</span>
                <span className="h-px w-6 bg-line" aria-hidden="true" />
                <span className="mono-label">{label}</span>
              </div>
            </div>

            <div className="md:col-span-9">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2
                    id={`${id}-heading`}
                    className="max-w-[24ch] text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.08]"
                  >
                    {title}
                  </h2>
                  {lead ? (
                    <p className="mt-5 max-w-[56ch] text-[0.95rem] leading-[1.75] text-muted">{lead}</p>
                  ) : null}
                </div>
                {aside ? <div className="shrink-0">{aside}</div> : null}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
