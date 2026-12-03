import { useEffect } from "react";
import { nav } from "./data/site";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Companies } from "./components/Companies";
import { Credentials } from "./components/Credentials";
import { FindMe } from "./components/FindMe";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Programming } from "./components/Programming";
import { Projects } from "./components/Projects";
import { Research } from "./components/Research";
import { SecurityPlatforms } from "./components/SecurityPlatforms";
import { SecurityResearch } from "./components/SecurityResearch";
import { Tools } from "./components/Tools";
import { useCardBeam } from "./hooks/useCardBeam";
import { useReveal, useScrollSpy } from "./hooks/useUi";

const sectionIds = nav.map((item) => item.id);

export default function App() {
  const active = useScrollSpy(sectionIds);

  useReveal();
  useCardBeam();

  useEffect(() => {
    document.title = "Mohamed Hafez — Cybersecurity Researcher & Bug Bounty Hunter";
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
      <Nav active={active} />

      <main id="main">
        <Hero />
        <About />
        <SecurityResearch />
        <Research />
        <Projects />
        <Tools />
        <Programming />
        <Credentials />
        <SecurityPlatforms />
        <Companies />
        <FindMe />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
