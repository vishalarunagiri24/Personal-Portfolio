import { socials } from "@/data/portfolio";
import { GitBranchIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="hairline">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-xs text-faint sm:px-10">
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          © {new Date().getFullYear()} — vishal_arunagiri
        </a>
        <span className="flex items-center gap-5">
          <span className="flex items-center gap-1.5">
            <GitBranchIcon className="h-3.5 w-3.5" />
            main
          </span>
          <span>next.js · gsap · zero backend</span>
        </span>
      </div>
    </footer>
  );
}
