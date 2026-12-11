import { Footer } from "@/components/Footer";
import { Contact } from "@/components/home/Contact";
import { Editorial, Journey } from "@/components/home/Editorial";
import { Hero } from "@/components/home/Hero";
import { KbtFeature } from "@/components/home/KbtFeature";
import { MoreProjects } from "@/components/home/MoreProjects";
import { Nav } from "@/components/Nav";
import { SkipLink } from "@/components/SkipLink";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Nav home />
      <main id="top" tabIndex={-1} className="outline-none">
        <Hero />
        {/* One "Work" area for the nav: KBT, Fiddlie, the personal projects (with About beside them) and
            More things I've built. */}
        <div id="work">
          <KbtFeature />
          <Editorial />
          <MoreProjects />
        </div>
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
