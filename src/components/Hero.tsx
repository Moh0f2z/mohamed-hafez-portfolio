import { ArrowRight, ArrowUpRight } from "lucide-react";
import { site, heroMeta } from "../data/site";
import { Reveal } from "./Reveal";
import { SurfaceGraph } from "./SurfaceGraph";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-[120px] md:pb-32 md:pt-[168px]">
      <div className="glow-top" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(0,229,160,0.05),transparent_70%)]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div>
            <Reveal>
              <p className="eyebrow">
                Cairo, Egypt
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                Security Research
              </p>
            </Reveal>

            <Reveal delay={60}>
              <h1
                className="mt-7 font-display text-[clamp(2.7rem,7.4vw,5.2rem)] uppercase leading-[0.92] tracking-[-0.035em] text-ink"
                aria-label="Mohamed Hafez"
              >
                <span className="block">Mohamed</span>
                <span className="block">
                  Hafez<span className="text-accent">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={110}>
              <ul className="mt-7 flex flex-col gap-1.5 font-mono text-[0.63rem] uppercase tracking-[0.17em] text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-2">
                {site.roles.map((role, index) => (
                  <li key={role} className="flex items-center gap-3">
                    <span>{role}</span>
                    {index < site.roles.length - 1 ? (
                      <span aria-hidden="true" className="hidden h-3 w-px bg-line sm:block" />
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160}>
              <h2 className="mt-9 max-w-[26ch] font-display text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.25] tracking-[-0.025em] text-ink">
                I Find What Others <span className="text-accent">Overlook.</span>
              </h2>
              <p className="mt-4 max-w-[50ch] text-[0.95rem] leading-[1.75] text-muted">{site.summary}</p>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a className="btn btn-primary" href="#projects">
                  Explore My Work
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className="btn btn-ghost" href="#contact">
                  Contact Me
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-3">
                {heroMeta.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-muted/70">
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-[0.8rem] leading-snug text-ink/90">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={180} className="lg:pl-2">
            <div className="space-y-5 sm:space-y-6">
              <figure className="card overflow-hidden">
                <div className="flex items-center justify-between border-b border-line px-4 py-3">
                  <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/90 shadow-[0_0_8px_rgba(0,229,160,0.6)]" />
                    research.profile
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted/70">
                    {site.shortName}
                  </span>
                </div>

                <div className="dot-grid relative bg-panel/30 px-5 py-6 sm:px-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-8 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-2xl"
                  />
                  <div className="relative flex items-center gap-5 sm:gap-6">
                    <div className="relative shrink-0">
                      <div
                        aria-hidden="true"
                        className="absolute -inset-[7px] rounded-full border border-accent/15"
                      />
                      <div className="rounded-full bg-gradient-to-b from-accent/70 via-accent/20 to-line p-[2px]">
                        <img
                          src={`${import.meta.env.BASE_URL}${site.profileImage}`}
                          alt="Portrait of Mohamed Hafez"
                          width={720}
                          height={960}
                          fetchPriority="high"
                          decoding="async"
                          className="h-[112px] w-[112px] rounded-full border border-bg bg-panel object-cover object-[50%_8%] sm:h-[132px] sm:w-[132px]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent"
                      />
                    </div>

                    <figcaption className="min-w-0">
                      <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-accent/80">
                        Researcher
                      </span>
                      <p className="mt-2.5 font-display text-[clamp(1.15rem,2vw,1.4rem)] leading-none tracking-[-0.02em] text-ink">
                        {site.shortName}
                      </p>
                      <p className="mt-2 font-mono text-[0.56rem] uppercase leading-relaxed tracking-[0.14em] text-muted/80">
                        {site.role}
                      </p>
                      <p className="mt-3 text-[0.76rem] leading-relaxed text-muted">
                        {site.location} · Web application security
                      </p>
                    </figcaption>
                  </div>
                </div>

                <div className="grid grid-cols-3 border-t border-line">
                  {[
                    ["Base", "Cairo, EG"],
                    ["Focus", "Web & API"],
                    ["Research", "Since Aug 2025"],
                  ].map(([label, value], position) => (
                    <div
                      key={label}
                      className={`flex flex-col items-center gap-1.5 px-2 py-3 ${
                        position < 2 ? "border-r border-line" : ""
                      }`}
                    >
                      <span className="font-mono text-[0.5rem] uppercase tracking-[0.18em] text-muted/60">
                        {label}
                      </span>
                      <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-ink/80">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </figure>

              <SurfaceGraph />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
