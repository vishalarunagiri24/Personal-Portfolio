import { projects, socials } from "@/data/portfolio";
import RevealGroup from "./RevealGroup";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <RevealGroup>
        <SectionHeading
          index="04"
          label="Selected Work"
          title="Things I've built and shipped."
        />

        <ol>
          {projects.map((project, i) => (
            <li key={project.repo} data-reveal>
              <a
                href={project.live ?? project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="work-row hairline group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 px-2 py-9 sm:gap-x-10 sm:px-4"
              >
                <span className="font-mono text-sm text-faint">
                  /0{i + 1}
                </span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                      {project.title}
                    </h3>
                    {project.live && (
                      <span className="font-mono text-xs text-accent">
                        ● live
                      </span>
                    )}
                  </span>
                  <span className="mt-2.5 block max-w-2xl leading-relaxed text-muted">
                    {project.description}
                  </span>
                  <span className="mt-3.5 block font-mono text-xs tracking-wide text-faint">
                    {project.tags.join(" · ")}
                  </span>
                </span>

                <span className="work-arrow self-start text-2xl text-faint sm:text-3xl">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ol>

        <p data-reveal className="hairline pt-8 font-mono text-sm text-faint">
          <span className="text-accent">$</span> git clone{" "}
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent text-muted hover:text-foreground"
          >
            github.com/vishalarunagiri24
          </a>{" "}
          — everything else lives here
        </p>
      </RevealGroup>
    </section>
  );
}
