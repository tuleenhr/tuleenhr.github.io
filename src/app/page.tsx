import { Footer } from "@/components/Footer";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Journey } from "@/components/home/Journey";
import { Work } from "@/components/home/Work";
import { Nav } from "@/components/Nav";
import { SkipLink } from "@/components/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Nav home />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        <Work />
        {/* Phase 2 restyles these three to the gallery design. */}
        <About />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
