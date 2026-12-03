import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site } from "../data/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Contact() {
  const emailConfigured = site.email.trim().length > 0;

  return (
    <Section
      id="contact"
      index="11"
      label="Contact"
      title={
        <>
          Have a security project, research opportunity, or collaboration in mind?
        </>
      }
      lead="Direct messages work best. Share a little context and I'll respond when there's something concrete to discuss."
    >
      <Reveal>
        <div className="relative overflow-hidden border border-line bg-panel/25">
          <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-30" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/[0.07] blur-3xl"
          />

          <div className="relative grid gap-10 p-7 md:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow">Open channel</p>
              <p className="mt-5 max-w-[28ch] font-display text-[clamp(1.45rem,2.6vw,2rem)] leading-[1.15] tracking-[-0.03em] text-ink">
                Let&apos;s start with a short message.
              </p>
              <p className="mt-3 max-w-[46ch] text-[0.86rem] leading-[1.8] text-muted">
                {site.location} — remote collaboration welcome. LinkedIn is the most reliable place to reach
                me; GitHub is where the work lives.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  className="btn btn-primary"
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <LinkedinIcon size={16} />
                  Connect on LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {emailConfigured ? (
                  <a className="btn btn-ghost" href={`mailto:${site.email}`}>
                    <Mail size={15} aria-hidden="true" />
                    Email
                  </a>
                ) : null}
              </div>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-accent"
                >
                  <span className="flex items-center gap-3">
                    <GithubIcon size={15} className="text-muted" />
                    <span className="text-[0.82rem] text-ink/85 group-hover:text-accent">GitHub</span>
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.1em] text-muted/70">
                    {site.githubHandle ? `@${site.githubHandle}` : "Profile"}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                </a>
              </li>

              <li>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <span className="flex items-center gap-3">
                    <Mail size={15} className="text-muted" aria-hidden="true" />
                    <span className="text-[0.82rem] text-ink/85">Email</span>
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted/70">
                    {emailConfigured ? site.email : "Available on request"}
                  </span>
                </div>
              </li>

              <li>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <span className="flex items-center gap-3">
                    <MapPin size={15} className="text-muted" aria-hidden="true" />
                    <span className="text-[0.82rem] text-ink/85">Location</span>
                  </span>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted/70">
                    Cairo · EET
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
