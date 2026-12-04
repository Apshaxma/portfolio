import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router";
import { About } from "@/portfolio/components/About";
import { Assistant } from "@/portfolio/components/Assistant";
import { Contact } from "@/portfolio/components/Contact";
import { Experience } from "@/portfolio/components/Experience";
import { InternshipTimeline } from "@/portfolio/components/InternshipTimeline";
import { Footer } from "@/portfolio/components/Footer";
import { Hero } from "@/portfolio/components/Hero";
import { Navbar } from "@/portfolio/components/Navbar";
import { Projects } from "@/portfolio/components/Projects";
import { Skills } from "@/portfolio/components/Skills";
import { PageMeta } from "@/portfolio/components/PageMeta";

const CommandPalette = lazy(() =>
  import("@/portfolio/components/CommandPalette").then((module) => ({
    default: module.CommandPalette,
  })),
);

export default function Landing() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { hash, key } = useLocation();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash, key]);

  return (
    <div id="top" className="portfolio-site">
      <PageMeta />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects group="featured" />
        <InternshipTimeline />
        <Projects group="research" />
        <Skills />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
        </Suspense>
      )}
      <Assistant />
    </div>
  );
}
