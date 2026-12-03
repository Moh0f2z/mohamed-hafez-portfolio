import { BadgeCheck, Clock3, GraduationCap, ShieldQuestion } from "lucide-react";
import { credentials, pendingCredential } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Credentials() {
  return (
    <Section
      id="credentials"
      index="07"
      label="Education"
      title={
        <>
          Education and training, <span className="text-muted">without embellishment.</span>
        </>
      }
      lead="Completed credentials are listed plainly. Training that is not yet certified is marked as such — nothing here is presented as more than it is."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal className="sm:col-span-2">
          <div className="card relative h-full overflow-hidden p-6 md:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-accent/[0.05] blur-2xl"
            />
            <div className="flex h-full flex-col justify-between gap-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center border border-line bg-panel text-accent">
                    <GraduationCap size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="mono-label text-ink/60">Education</span>
                </div>

                <h3 className="mt-6 font-display text-[1.4rem] leading-tight tracking-[-0.025em] text-ink">
                  Arab Open University
                  <span className="text-muted"> — Egypt</span>
                </h3>
                <p className="mt-2 text-[0.88rem] text-muted">Computer Science / Cybersecurity</p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  Currently studying
                </span>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted/70">
                  Egypt · Undergraduate
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="relative flex h-full flex-col border border-dashed border-line bg-panel/20 p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="mono-label text-muted">In progress</span>
              <ShieldQuestion size={15} className="text-muted/70" aria-hidden="true" />
            </div>

            <h3 className="mt-5 font-display text-[1.02rem] leading-snug tracking-[-0.01em] text-ink">
              {pendingCredential.title}
            </h3>
            <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted/80">
              {pendingCredential.issuer}
            </p>

            <p className="mt-4 text-[0.78rem] leading-relaxed text-muted">
              {pendingCredential.description}
            </p>

            <p className="mt-auto flex items-center gap-2 pt-5 font-mono text-[0.53rem] uppercase leading-relaxed tracking-[0.12em] text-muted/80">
              <Clock3 size={12} className="shrink-0" aria-hidden="true" />
              Training completed · Exam pending
            </p>
          </div>
        </Reveal>

        {credentials.map((item, index) => (
          <Reveal key={item.title} delay={100 + index * 40}>
            <div className="card card-hover flex h-full flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="max-w-[26ch] text-[0.88rem] font-medium leading-snug text-ink/90">
                  {item.title}
                </h3>
                <BadgeCheck size={15} className="mt-0.5 shrink-0 text-accent/55" aria-hidden="true" />
              </div>
              <p className="mt-auto pt-6 font-mono text-[0.55rem] uppercase tracking-[0.13em] text-muted/80">
                {item.type}
                {item.meta ? ` · ${item.meta}` : ""}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={80}>
        <p className="mt-6 border-t border-line/70 pt-4 text-[0.72rem] leading-relaxed text-muted/70">
          Listed as a personal record. Credential identifiers and verification links are deliberately not
          published.
        </p>
      </Reveal>
    </Section>
  );
}
