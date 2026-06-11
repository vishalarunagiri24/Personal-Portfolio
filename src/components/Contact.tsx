import { profile, socials } from "@/data/portfolio";
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  XIcon,
  DiscordIcon,
} from "./Icons";
import RevealGroup from "./RevealGroup";
import type { ComponentType, SVGProps } from "react";

const links: { label: string; href: string; Icon: ComponentType<SVGProps<SVGSVGElement>>; color: string }[] = [
  { label: "GitHub", href: socials.github, Icon: GitHubIcon, color: "#e6edf3" },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedInIcon, color: "#0A66C2" },
  { label: "LeetCode", href: socials.leetcode, Icon: LeetCodeIcon, color: "#FFA116" },
  { label: "X / Twitter", href: socials.x, Icon: XIcon, color: "#e6edf3" },
  { label: "Discord", href: socials.discord, Icon: DiscordIcon, color: "#5865F2" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl overflow-hidden px-6 py-32 sm:px-10"
    >
      <div
        className="glow-accent absolute -bottom-40 left-1/2 h-[480px] w-[640px] -translate-x-1/2 rounded-full"
        aria-hidden
      />

      <RevealGroup className="relative">
        <p data-reveal className="eyebrow flex items-center gap-3">
          <span className="text-accent">05</span>
          <span className="h-px w-10 bg-border-strong" aria-hidden />
          Get In Touch
        </p>

        <h2 data-reveal className="display mt-6 text-5xl sm:text-7xl lg:text-8xl">
          Let&apos;s build
          <br />
          <span className="text-outline">something.</span>
        </h2>

        <p
          data-reveal
          className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
        >
          Whether you have an opportunity, a question about one of my projects,
          or just want to talk shop — my inbox is always open.
        </p>

        <a
          data-reveal
          href={socials.email}
          className="link-accent mt-10 inline-block font-mono text-xl text-foreground sm:text-2xl"
        >
          {profile.email}
        </a>

        <ul
          data-reveal
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm"
        >
          {links.map(({ label, href, Icon, color }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <Icon className="h-4 w-4" style={{ color }} />
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
      </RevealGroup>
    </section>
  );
}

