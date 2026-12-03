import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { principles, site } from "../data/site";

const profile = [
  { label: "Based in", value: "Cairo, Egypt" },
  { label: "Studying", value: "Arab Open University — Egypt" },
  { label: "Programme", value: "Computer Science & Cybersecurity" },
  { label: "Focus", value: "Web application security" },
  { label: "Bug bounty", value: "Since August 2025" },
  { label: "Status", value: "Currently studying" },
];

export function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          I learn by testing real applications — <span className="text-muted">carefully, and on purpose.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <div className="space-y-5 text-[0.95rem] leading-[1.85] text-muted">
            <p className="text-[1.02rem] leading-[1.8] text-ink/90">
              I&apos;m Mohamed, a Computer Science and Cybersecurity student at the Arab Open University in
              Egypt, based in Cairo. Most of my time goes into web application security — reading an
              application the way its developer never intended, mapping how requests move through it, and
              testing the assumptions its logic depends on.
            </p>
            <p>
              My bug bounty work began in August 2025, and it changed how I learn. Instead of studying
              vulnerabilities in isolation, I work against live applications: reproducing a flow,
              manipulating a request, and then arguing — to myself and to the security team on the other
              side — whether the behaviour is actually a risk. That argument is where most of my
              understanding comes from.
            </p>
            <p>
              I care about precision over noise. A finding is only useful when it is reproducible,
              explained clearly, and reported responsibly. Alongside testing, I&apos;m building HuntFlow to
              make structured assessments less repetitive, and working steadily through Android
              application security as a second platform.
            </p>
            <p>
              Right now I&apos;m going deeper rather than broader: application logic, access control,
              authentication design, and the small implementation details where security usually breaks.
            </p>
          </div>

          <blockquote className="mt-9 border-l border-accent/40 pl-5">
            <p className="font-display text-[1.05rem] leading-relaxed text-ink">
              “Breaking assumptions. Finding weaknesses. Building better security.”
            </p>
            <footer className="mt-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted/70">
              Working principle
            </footer>
          </blockquote>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5">
          <div className="card p-1">
            <div className="flex items-center justify-between px-5 pb-3 pt-5">
              <span className="mono-label text-ink/70">Profile</span>
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-muted/80">
                / research
              </span>
            </div>
            <dl className="divide-y divide-line/80 border-t border-line/80">
              {profile.map((row) => (
                <div key={row.label} className="flex items-start justify-between gap-6 px-5 py-3.5">
                  <dt className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted/70">
                    {row.label}
                  </dt>
                  <dd className="text-right text-[0.8rem] leading-snug text-ink/90">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex items-center gap-2 border-t border-line/80 px-5 py-3.5">
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
                {site.location} · Available for collaboration
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((item, index) => (
          <Reveal key={item.index} delay={index * 70} className="bg-bg">
            <div className="h-full bg-panel/30 p-6 transition-colors duration-300 hover:bg-panel/70">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[0.58rem] tracking-[0.16em] text-accent">{item.index}</span>
                <span className="h-px w-4 bg-line" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-[0.98rem] tracking-[-0.01em] text-ink">{item.title}</h3>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
