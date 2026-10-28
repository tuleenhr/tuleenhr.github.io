import { ArrowUpRight } from "lucide-react";
import { work } from "@/content";
import { GitHubIcon } from "./ui";

/** "View code" link to a project's GitHub repository, opening in a new tab. */
export function CodeLink({ href, title, className }: { href: string; title: string; className: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 text-[14.5px] font-semibold underline-offset-4 hover:underline ${className}`}
    >
      <GitHubIcon className="size-4" />
      {work.codeLabel}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      <span className="sr-only">for {title} on GitHub (opens in a new tab)</span>
    </a>
  );
}
