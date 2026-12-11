import { Footer } from "@/components/Footer";
import { Background } from "@/components/home/Background";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { MoreProjects } from "@/components/home/MoreProjects";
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
        {/* One "Work" area for the nav: featured work, personal projects and More things I've built. */}
        <div id="work">
          <Work />
          <MoreProjects />
        </div>
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
