import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, MediumIcon } from "./BrandIcons";
import { nav, site } from "../data/site";
import { homeHref } from "../lib/paths";
import { Monogram } from "./Monogram";

type FooterContext = "home" | "methodology";

type FooterProps = { context?: FooterContext };

function footerHref(id: string, href: string | undefined, context: FooterContext) {
  if (href) return href;
  return context === "home" ? `#${id}` : `${homeHref}#${id}`;
}

export function Footer({ context = "home" }: FooterProps) {
  const homeLink = context === "home" ? "#top" : homeHref;

  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-page py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href={homeLink}
              className="flex items-center gap-3"
              aria-label={context === "home" ? `${site.shortName} — back to top` : `${site.shortName} — home`}
            >
              <Monogram size={36} />
              <span className="flex flex-col gap-1.5 leading-none">
                <span className="font-display text-[0.8rem] uppercase tracking-[0.16em] text-ink">
                  {site.shortName}
                </span>
                <span className="mono-label text-[0.55rem] tracking-[0.2em] text-muted/70">
                  {site.role}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-[34ch] text-[0.8rem] leading-relaxed text-muted/80">
              {site.tagline}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="mono-label text-muted/80">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={footerHref(item.id, item.href, context)}
                    className="text-[0.8rem] text-muted transition-colors duration-200 hover:text-accent"
                    aria-current={context === "methodology" && item.id === "methodology" ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mono-label text-muted/80">Elsewhere</p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-accent"
              >
                <LinkedinIcon size={13} />
                LinkedIn
              </a>
              <a
                href="https://medium.com/@im_okey"
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-accent"
              >
                <MediumIcon size={13} />
                Medium
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-accent"
              >
                <GithubIcon size={13} />
                GitHub
              </a>
            </div>

            <a
              href="#top"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted/70 transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp size={12} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted/80">
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted/80">
            Built with React · Vite · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
