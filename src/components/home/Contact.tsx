import Image from "next/image";
import { contact, site } from "@/content";
import { ResumeLink } from "../ResumeLink";
import { GitHubIcon, LinkedInIcon, Reveal } from "../ui";
import { CopyEmail } from "./CopyEmail";

const email = contact.links.find((l) => l.icon === "mail")!;
const others = contact.links.filter((l) => l.icon !== "mail");
const icons = { linkedin: LinkedInIcon, github: GitHubIcon } as const;

/**
 * Contact: a deep-plum band with the text on the left and the real rocky-coast photo on the right,
 * shown at its natural scale (the source is 666px wide, so it's never stretched) and blended in at its edge.
 */
export function Contact() {
  const photo = contact.photo;
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative mt-12 overflow-hidden bg-[#2a2433] text-[#faf8f5] lg:mt-14">
      <div className="relative h-52 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[42%] lg:max-w-[620px]">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover object-[50%_58%]" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,#2a2433)] lg:bg-[linear-gradient(90deg,#2a2433_0%,rgb(42_36_51/0.55)_18%,transparent_42%)]"
        />
      </div>
      {/* Same side padding and 1344px container as the rest of the page, so the heading lines up. */}
      <Reveal className="relative px-5 pt-4 pb-12 sm:px-8 lg:py-16 xl:px-12">
        <div className="mx-auto max-w-[1344px]">
          <div className="max-w-[640px]">
            <h2 id="contact-title" className="flex items-baseline gap-4 text-[clamp(2.3rem,4vw,3.1rem)] leading-none font-bold tracking-[-0.045em]">
              <span className="font-mono text-sm font-normal tracking-normal text-[#faf8f5]/70">{contact.number}</span>
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-[#faf8f5]/88">{contact.body}</p>
            {/* Two rows by role: the email first, then the profiles and the résumé. */}
            <div className="mt-8 flex flex-wrap items-center gap-3 [--focus:#cfc4f7]">
              <a href={email.href} className="min-w-0 flex-1 rounded-full bg-[#faf8f5] px-5 py-3 text-center font-semibold text-[#2a2433] transition-colors hover:bg-white sm:flex-none">
                {email.value}
              </a>
              <CopyEmail email={email.value} className="border border-[#faf8f5]/60 px-4 py-3 text-[15px] text-[#faf8f5] hover:border-[#faf8f5]" />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 [--focus:#cfc4f7]">
              {others.map((l) => {
                const Icon = icons[l.icon];
                return (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#faf8f5]/60 px-4 py-3 text-[15px] font-semibold transition-colors hover:border-[#faf8f5]"
                  >
                    <Icon className="size-4" />
                    {l.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                );
              })}
              <ResumeLink label={contact.resume} variant="button" />
            </div>
            {/* The UK CV, for UK roles: a plain secondary link. */}
            <p className="mt-4 text-[15px] text-[#faf8f5]/80">
              <a href={site.cvUk.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-[#faf8f5]/40 underline-offset-4 hover:decoration-[#faf8f5]">
                {site.cvUk.label} <span aria-hidden="true">↗</span>
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
