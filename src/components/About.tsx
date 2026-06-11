import { profile, socials } from "@/data/portfolio";
import RevealGroup from "./RevealGroup";
import SectionHeading from "./SectionHeading";
import Stats from "./Stats";
import { GitHubIcon, LeetCodeIcon } from "./Icons";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <RevealGroup>
        <SectionHeading
          index="01"
          label="About"
          title="I write code that ships — and models that see."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <div data-reveal className="space-y-5 leading-relaxed text-muted sm:text-lg">
            <p>{profile.about[0]}</p>
            <p>{profile.about[1]}</p>
          </div>

          {/* Terminal card */}
          <div
            data-reveal
            data-delay="0.12"
            className="terminal-card"
          >
            {/* Title bar */}
            <div className="terminal-titlebar">
              <span className="terminal-dot terminal-dot--red" />
              <span className="terminal-dot terminal-dot--yellow" />
              <span className="terminal-dot terminal-dot--green" />
              <span className="terminal-title">vishal@dev ~</span>
            </div>

            {/* Terminal body */}
            <div className="terminal-body">
              <p className="terminal-line">
                <span className="terminal-prompt">❯</span>{" "}
                <span className="terminal-cmd">whoami</span>
              </p>
              <p className="terminal-output">
                Software Engineer (SDE-1)
              </p>

              <p className="terminal-line mt-4">
                <span className="terminal-prompt">❯</span>{" "}
                <span className="terminal-cmd">cat links.md</span>
              </p>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="terminal-link"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>github.com/vishalarunagiri24</span>
                <span className="terminal-arrow">↗</span>
              </a>

              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="terminal-link"
              >
                <LeetCodeIcon className="h-4 w-4" style={{ color: "#FFA116" }} />
                <span>leetcode.com/u/vishalarunagiri</span>
                <span className="terminal-arrow">↗</span>
              </a>

              <p className="terminal-line mt-4">
                <span className="terminal-prompt">❯</span>{" "}
                <span className="terminal-cmd">echo $STATUS</span>
              </p>
              <p className="terminal-output">
                <span className="terminal-status-dot" /> Open to opportunities
              </p>

              <p className="terminal-line mt-4">
                <span className="terminal-prompt">❯</span>
                <span className="terminal-caret" />
              </p>
            </div>
          </div>
        </div>

        <div data-reveal>
          <Stats />
        </div>
      </RevealGroup>
    </section>
  );
}

