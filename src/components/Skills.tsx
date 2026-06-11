/* eslint-disable @next/next/no-img-element */
import { skillGroups } from "@/data/portfolio";
import RevealGroup from "./RevealGroup";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-28 sm:px-10">
      <RevealGroup>
        <SectionHeading
          index="03"
          label="The Stack"
          title="Tools chosen for speed and staying power."
        />

        <div>
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              data-reveal
              data-delay={`${(i % 2) * 0.08}`}
              className="hairline grid gap-4 py-8 sm:grid-cols-[200px_1fr] sm:gap-10"
            >
              <p className="eyebrow pt-1.5">{group.title}</p>
              <ul className="flex flex-wrap gap-x-7 gap-y-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="group flex items-center gap-2.5 font-mono text-sm text-muted transition-colors hover:text-foreground"
                  >
                    <img
                      src={skill.icon}
                      alt=""
                      width={18}
                      height={18}
                      loading="lazy"
                      className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-125"
                    />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}
