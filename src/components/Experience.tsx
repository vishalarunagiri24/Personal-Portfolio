"use client";

import { useRef } from "react";
import { journey } from "@/data/portfolio";
import { gsap, useGSAP } from "@/lib/gsap";
import RevealGroup from "./RevealGroup";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // accent line draws downward as you scroll through the timeline
        gsap.fromTo(
          ".timeline-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".timeline-list",
              start: "top 72%",
              end: "bottom 70%",
              scrub: 0.4,
            },
          }
        );

        // dots ignite as the line reaches them
        gsap.utils.toArray<HTMLElement>(".timeline-dot").forEach((dot) => {
          gsap.to(dot, {
            backgroundColor: "#00dc82",
            boxShadow: "0 0 14px rgba(0, 220, 130, 0.55)",
            scale: 1.25,
            duration: 0.35,
            scrollTrigger: {
              trigger: dot,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });
    },
    { scope }
  );

  return (
    <section
      id="journey"
      ref={scope}
      className="mx-auto max-w-6xl px-6 py-28 sm:px-10"
    >
      <RevealGroup>
        <SectionHeading
          index="02"
          label="The Journey"
          title="From campus labs to production code."
        />

        <ol className="timeline-list relative ml-1">
          {/* base track + animated accent line */}
          <span
            className="absolute bottom-6 left-0 top-3 w-px bg-border-subtle"
            aria-hidden
          />
          <span
            className="timeline-progress absolute bottom-6 left-0 top-3 w-px origin-top bg-accent"
            aria-hidden
          />

          {journey.map((moment, i) => (
            <li
              key={`${moment.year}-${moment.label}`}
              data-reveal
              data-delay={`${(i % 2) * 0.08}`}
              className="relative grid gap-4 py-10 pl-8 sm:grid-cols-[190px_1fr] sm:gap-10 sm:pl-12"
            >
              <span
                className="timeline-dot absolute left-[-4.5px] top-[47px] h-[10px] w-[10px] rounded-full bg-faint ring-4 ring-background"
                aria-hidden
              />
              <p className="whitespace-nowrap font-mono text-xl font-bold tracking-tight text-accent sm:text-2xl">
                {moment.year}
              </p>
              <div>
                <p className="eyebrow text-faint">{moment.label}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {moment.title}
                </h3>
                <ul className="mt-4 max-w-2xl space-y-2.5">
                  {moment.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 leading-relaxed text-muted"
                    >
                      <span className="select-none text-accent">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </RevealGroup>
    </section>
  );
}
