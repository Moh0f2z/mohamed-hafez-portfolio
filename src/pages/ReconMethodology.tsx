import { useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  FileSearch,
  Layers,
  LockKeyhole,
  Map,
  Network,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { Reveal } from "../components/Reveal";
import { Callout } from "../components/recon/Callout";
import { PhaseSection } from "../components/recon/PhaseSection";
import { ReconToc } from "../components/recon/ReconToc";
import { WorkflowDiagram } from "../components/recon/WorkflowDiagram";
import { handoffChecklist, phases, reconPrinciples } from "../data/recon";
import { homeHref } from "../lib/paths";
import { useCardBeam } from "../hooks/useCardBeam";
import { useReveal, useScrollSpy } from "../hooks/useUi";

const phaseIds = phases.map((phase) => phase.id);

const engagementFacts = [
  { label: "Example target", value: "example.com" },
  { label: "Collection order", value: "Passive → active" },
  { label: "Method", value: "12 phases · 4 stages" },
  { label: "Deliverable", value: "Attack-surface map" },
];

const entryPoints = [
  {
    icon: Compass,
    title: "New to reconnaissance?",
    body: "Read the phases in order. Each one ends with an output and a decision gate that tells you what must be true before moving on.",
  },
  {
    icon: BookOpen,
    title: "Using this as a reference?",
    body: "Jump from the methodology map to the phase you need. Every phase explains the purpose, the evidence, and the limits of its tools.",
  },
  {
    icon: ShieldCheck,
    title: "About to run a tool?",
    body: "Pause at the scope reminder first. Only targets and techniques that are explicitly authorised belong in an active phase.",
  },
];

export function ReconMethodology() {
  const active = useScrollSpy(phaseIds);

  useReveal();
  useCardBeam();

  useEffect(() => {
    document.title = "Recon Methodology — Mohamed Hafez";
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      "A structured, authorised bug bounty reconnaissance methodology: scope analysis, passive reconnaissance, subdomain enumeration, live-host validation, URL and JavaScript analysis, mapping, and handoff.",
    );
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:border focus:border-accent focus:bg-bg focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <div className="noise" aria-hidden="true" />
      <Nav active="methodology" context="methodology" />

      <main id="main">
        <section id="top" className="relative overflow-hidden pb-16 pt-[120px] md:pb-24 md:pt-[164px]">
          <div className="glow-top" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(0,229,160,0.05),transparent_70%)]"
          />

          <div className="container-page relative">
            <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div>
                <Reveal>
                  <p className="eyebrow">
                    Field methodology
                    <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                    Authorized engagements only
                  </p>
                </Reveal>

                <Reveal delay={60}>
                  <h1 className="mt-7 font-display text-[clamp(2.7rem,7vw,5rem)] uppercase leading-[0.93] tracking-[-0.035em] text-ink">
                    <span className="block">Recon</span>
                    <span className="block">
                      Methodology<span className="text-accent">.</span>
                    </span>
                  </h1>
                </Reveal>

                <Reveal delay={110}>
                  <p className="mt-6 max-w-[56ch] text-[0.98rem] leading-[1.85] text-muted">
                    A repeatable way to move from a program scope to a structured attack surface. The work starts
                    with written permission, stays passive as long as it can, and ends with a map another tester can
                    actually use.
                  </p>
                </Reveal>

                <Reveal delay={160}>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a className="btn btn-primary" href="#phase-01">
                      Start with Phase 01
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                    <a className="btn btn-ghost" href="#workflow">
                      View the workflow
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>

                <Reveal delay={210}>
                  <ul className="mt-9 flex flex-wrap gap-1.5">
                    {["Scope first", "Passive before active", "Evidence over output", "12 phases"].map((item) => (
                      <li key={item} className="chip">
                        <span className="h-1 w-1 rounded-full bg-accent/70" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>

              <Reveal delay={150}>
                <div className="card overflow-hidden shadow-[0_40px_120px_-70px_rgba(0,229,160,0.4)]">
                  <div className="flex items-center justify-between border-b border-line px-4 py-3">
                    <span className="flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/90 shadow-[0_0_8px_rgba(0,229,160,0.55)]" />
                      recon.profile
                    </span>
                    <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted/65">
                      authorized use
                    </span>
                  </div>

                  <div className="dot-grid relative bg-panel/30 px-5 py-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/[0.07] blur-2xl"
                    />
                    <div className="relative">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center border border-accent/25 bg-accent/[0.06] text-accent">
                          <Search size={17} strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-accent/80">
                            Reconnaissance
                          </p>
                          <p className="mt-1 font-display text-[1.05rem] leading-none text-ink">
                            From scope to surface
                          </p>
                        </div>
                      </div>

                      <dl className="mt-6 divide-y divide-line/80 border-y border-line/80">
                        {engagementFacts.map((fact) => (
                          <div key={fact.label} className="flex items-center justify-between gap-5 py-3">
                            <dt className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted/65">
                              {fact.label}
                            </dt>
                            <dd className="text-right text-[0.77rem] leading-snug text-ink/85">{fact.value}</dd>
                          </div>
                        ))}
                      </dl>

                      <div className="mt-4 flex items-start gap-2">
                        <LockKeyhole size={12} className="mt-0.5 shrink-0 text-accent/70" aria-hidden="true" />
                        <p className="text-[0.68rem] leading-[1.65] text-muted/75">
                          The example target is fictional. A methodology is not a permission slip.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 border-t border-line">
                    {[
                      ["01", "Scope"],
                      ["02", "Discover"],
                      ["03", "Map"],
                    ].map(([index, label], position) => (
                      <div
                        key={label}
                        className={`flex items-center justify-center gap-2 px-2 py-3 ${
                          position < 2 ? "border-r border-line" : ""
                        }`}
                      >
                        <span className="font-mono text-[0.52rem] text-accent/65">{index}</span>
                        <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <WorkflowDiagram />

        <div className="border-t border-line/80">
          <div className="container-page py-14 md:py-20">
            <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
              <ReconToc active={active} />

              <div className="min-w-0">
                <section aria-labelledby="method-intro-heading">
                  <Reveal>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">00</span>
                      <span className="h-px w-7 bg-line" aria-hidden="true" />
                      <span className="mono-label">How to use this page</span>
                    </div>
                    <h2
                      id="method-intro-heading"
                      className="mt-4 max-w-[24ch] text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.08]"
                    >
                      Recon is about reducing uncertainty, <span className="text-muted">not collecting the most output.</span>
                    </h2>
                    <p className="mt-5 max-w-[66ch] text-[0.92rem] leading-[1.85] text-muted">
                      A beginner often equates reconnaissance with a long list of tools. The harder skill is
                      deciding what to collect, what to discard, what is actually in scope, and what the evidence
                      means. This page documents that decision-making process from an authorised engagement point of
                      view.
                    </p>
                  </Reveal>

                  <div className="mt-8 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
                    {entryPoints.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <Reveal key={item.title} delay={index * 70} className="bg-bg">
                          <div className="h-full bg-panel/25 p-5 transition-colors duration-300 hover:bg-panel/65">
                            <Icon size={16} strokeWidth={1.6} className="text-accent" aria-hidden="true" />
                            <h3 className="mt-5 font-display text-[0.88rem] leading-snug text-ink">{item.title}</h3>
                            <p className="mt-2 text-[0.76rem] leading-[1.65] text-muted">{item.body}</p>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>

                  <Callout tone="warning" title="Authorization is the first control" className="mt-8">
                    This page is educational. It does not authorise testing any domain, server, account, or service.
                    Before an active phase, confirm that the target and the technique are explicitly allowed by the
                    program. If the scope is unclear, treat it as unknown and ask.
                  </Callout>

                  <div className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
                    {reconPrinciples.map((principle, index) => (
                      <Reveal key={principle.index} delay={index * 60} className="bg-bg">
                        <div className="h-full bg-panel/25 p-5 md:p-6">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[0.56rem] tracking-[0.14em] text-accent">
                              {principle.index}
                            </span>
                            <span className="h-px w-4 bg-line" aria-hidden="true" />
                          </div>
                          <h3 className="mt-4 font-display text-[0.96rem] leading-snug text-ink">{principle.title}</h3>
                          <p className="mt-2 text-[0.79rem] leading-[1.7] text-muted">{principle.body}</p>
                        </div>
                      </Reveal>
                    ))}
                  </div>

                  <div className="mt-12 border border-line bg-panel/25 p-5 md:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-accent/25 bg-accent/[0.05] text-accent">
                          <Layers size={16} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-[0.96rem] leading-snug text-ink">
                            The output of one phase is the input to the next.
                          </p>
                          <p className="mt-1.5 max-w-[56ch] text-[0.78rem] leading-[1.7] text-muted">
                            Raw observations become normalized assets. Assets become live hosts. Live hosts become
                            URLs, endpoints, parameters, and services. Together they become a map, and the map becomes
                            a test plan.
                          </p>
                        </div>
                      </div>
                      <a
                        href="#phase-01"
                        className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-accent transition-opacity hover:opacity-75"
                      >
                        Start the loop
                        <ArrowRight size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </section>

                <div className="mt-14">
                  {phases.map((phase) => (
                    <PhaseSection key={phase.id} phase={phase} />
                  ))}
                </div>

                <section
                  id="handoff-checklist"
                  aria-labelledby="handoff-heading"
                  className="scroll-mt-28 border-t border-line/80 py-14 md:py-16"
                >
                  <Reveal>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[0.62rem] tracking-[0.16em] text-accent">Final gate</span>
                      <span className="h-px w-7 bg-line" aria-hidden="true" />
                      <span className="mono-label">Handoff</span>
                    </div>
                    <h2
                      id="handoff-heading"
                      className="mt-4 max-w-[24ch] text-[clamp(1.7rem,3.2vw,2.6rem)] leading-[1.08]"
                    >
                      Recon is finished when the next tester can start.
                    </h2>
                    <p className="mt-5 max-w-[64ch] text-[0.92rem] leading-[1.85] text-muted">
                      A complete handoff separates facts from hypotheses, connects evidence to assets, and makes the
                      next authorised test obvious. It is also honest about what was not tested and what still needs
                      program clarification.
                    </p>
                  </Reveal>

                  <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                    <Reveal>
                      <div className="card h-full p-5 md:p-6">
                        <div className="flex items-center justify-between gap-3">
                          <p className="mono-label text-ink/70">Handoff checklist</p>
                          <span className="font-mono text-[0.54rem] tracking-[0.12em] text-muted/60">
                            {String(handoffChecklist.length).padStart(2, "0")} items
                          </span>
                        </div>
                        <ul className="mt-4">
                          {handoffChecklist.map((item, index) => (
                            <li
                              key={item}
                              className="flex gap-3 border-t border-line/70 py-3 first:border-t-0 first:pt-0 last:pb-0"
                            >
                              <span className="mt-0.5 font-mono text-[0.52rem] text-accent/65">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <p className="text-[0.79rem] leading-[1.65] text-ink/80">{item}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>

                    <Reveal delay={80}>
                      <div className="flex h-full flex-col gap-5">
                        <div className="card p-5 md:p-6">
                          <div className="flex items-center gap-2">
                            <FileSearch size={15} className="text-accent" aria-hidden="true" />
                            <p className="mono-label text-ink/70">Final scope reminder</p>
                          </div>
                          <ul className="mt-4 space-y-3">
                            {[
                              "Every active target was confirmed in writing.",
                              "Rate limits and prohibited techniques were respected.",
                              "No real secret or unnecessary personal data was stored.",
                              "Potential exposures were reported, not used.",
                              "Open scope questions are documented instead of guessed.",
                            ].map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <Check size={12} className="mt-0.5 shrink-0 text-accent/75" aria-hidden="true" />
                                <span className="text-[0.78rem] leading-[1.65] text-muted">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="card p-5 md:p-6">
                          <div className="flex items-center gap-2">
                            <Network size={15} className="text-accent" aria-hidden="true" />
                            <p className="mono-label text-ink/70">Keep the map alive</p>
                          </div>
                          <p className="mt-3 text-[0.78rem] leading-[1.7] text-muted">
                            A map is a snapshot. Re-run passive sources, re-validate live hosts, and version the
                            inventory. New certificates, deployments, and JavaScript can reopen a phase that looked
                            finished.
                          </p>
                          <div className="mt-4 flex items-center gap-2 border-t border-line/70 pt-3 font-mono text-[0.53rem] uppercase tracking-[0.13em] text-muted/65">
                            <Map size={11} className="text-accent/65" aria-hidden="true" />
                            Map → test → learn → update
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  </div>

                  <Reveal delay={80}>
                    <div className="mt-8 flex flex-col gap-4 border border-line bg-panel/25 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-[56ch] text-[0.78rem] leading-[1.7] text-muted">
                        The methodology stops here for reconnaissance. Vulnerability testing begins only after the
                        scope, evidence, and next actions are clear.
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={homeHref}
                          className="inline-flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
                        >
                          Back to portfolio
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                        <a
                          href="#phase-01"
                          className="inline-flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-accent transition-opacity hover:opacity-75"
                        >
                          Review scope
                          <ArrowRight size={12} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer context="methodology" />
    </>
  );
}
