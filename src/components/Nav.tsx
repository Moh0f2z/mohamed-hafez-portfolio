import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Monogram } from "./Monogram";
import { nav, site } from "../data/site";
import { homeHref } from "../lib/paths";
import { useScrollProgress, useScrolled } from "../hooks/useUi";

const ids = nav.map((item) => item.id);

type NavContext = "home" | "methodology";
type NavProps = { active: string; context?: NavContext };

function navHref(id: string, href: string | undefined, context: NavContext) {
  if (href) return href;
  return context === "home" ? `#${id}` : `${homeHref}#${id}`;
}

export function Nav({ active, context = "home" }: NavProps) {
  const scrolled = useScrolled();
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  const homeLink = context === "home" ? "#top" : homeHref;
  const contactLink = context === "home" ? "#contact" : `${homeHref}#contact`;
  const activeIsPage = context === "methodology" && active === "methodology";

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open
          ? "border-b border-line/80 bg-bg/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-accent/70"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <a
          href={homeLink}
          className="group flex items-center gap-3"
          aria-label={context === "home" ? `${site.shortName} — back to top` : `${site.shortName} — home`}
          onClick={() => setOpen(false)}
        >
          <Monogram size={34} className="transition-transform duration-500 ease-out group-hover:rotate-[-3deg]" />
          <span className="flex flex-col gap-1.5 leading-none">
            <span className="font-display text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ink">
              Mohamed Hafez
            </span>
            <span className="mono-label text-[0.56rem] tracking-[0.22em] text-muted/80">
              Security Research
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={navHref(item.id, item.href, context)}
              className="link-underline font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
              data-active={active === item.id}
              aria-current={
                active === item.id ? (activeIsPage && item.id === "methodology" ? "page" : "true") : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={contactLink}
            className="group inline-flex h-9 items-center gap-1.5 border border-line px-3.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent/40 hover:text-accent"
          >
            Get in touch
            <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-accent/40 hover:text-accent lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="menu-in fixed inset-x-0 top-[72px] z-40 h-[calc(100dvh-72px)] overflow-y-auto bg-bg lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex min-h-full flex-col justify-between py-10">
            <ul className="flex flex-col">
              {nav
                .filter((item) => ids.includes(item.id))
                .map((item, index) => (
                  <li key={item.id} className="border-b border-line/70">
                    <a
                      href={navHref(item.id, item.href, context)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5"
                      style={{ animation: `menu-item .4s ${index * 45}ms both` }}
                      aria-current={activeIsPage && item.id === "methodology" ? "page" : undefined}
                    >
                      <span className="font-display text-[1.6rem] tracking-[-0.02em] text-ink">
                        {item.label}
                      </span>
                      <span className="font-mono text-[0.65rem] tracking-[0.16em] text-muted">
                        {item.index}
                      </span>
                    </a>
                  </li>
                ))}
            </ul>

            <div className="mt-10 space-y-4">
              <p className="mono-label">Elsewhere</p>
              <div className="flex flex-col gap-2 text-sm">
                <a className="text-muted transition-colors hover:text-accent" href="https://medium.com/@im_okey" target="_blank" rel="noreferrer noopener">
                  Medium
                </a>
                <a className="text-muted transition-colors hover:text-accent" href="https://hackerone.com/mofex?type=user" target="_blank" rel="noreferrer noopener">
                  HackerOne
                </a>
                <a className="text-muted transition-colors hover:text-accent" href={site.github} target="_blank" rel="noreferrer noopener">
                  GitHub
                </a>
                <a className="text-muted transition-colors hover:text-accent" href={site.linkedin} target="_blank" rel="noreferrer noopener">
                  LinkedIn
                </a>
              </div>
              <p className="pt-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted/70">
                {site.location}
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
