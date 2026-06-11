"use client";

import { useRef } from "react";
import { stats } from "@/data/portfolio";
import { gsap, useGSAP } from "@/lib/gsap";

/** Count-up metrics, triggered once when scrolled into view. */
export default function Stats() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        scope.current
          ?.querySelectorAll<HTMLElement>(".stat-num")
          .forEach((el) => {
            const value = parseFloat(el.dataset.value ?? "0");
            const decimals = parseInt(el.dataset.decimals ?? "0", 10);
            const suffix = el.dataset.suffix ?? "";
            const counter = { v: 0 };
            gsap.to(counter, {
              v: value,
              duration: 1.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
              onUpdate: () => {
                el.textContent = counter.v.toFixed(decimals) + suffix;
              },
            });
          });
      });
    },
    { scope }
  );

  return (
    <div
      ref={scope}
      className="hairline mt-16 grid grid-cols-2 gap-x-6 gap-y-10 pt-10 lg:grid-cols-4"
    >
      {stats.map((stat) => (
        <div key={stat.label}>
          <p
            className="stat-num font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            data-value={stat.value}
            data-decimals={stat.decimals}
            data-suffix={stat.suffix}
          >
            {stat.value.toFixed(stat.decimals)}
            {stat.suffix}
          </p>
          <p className="eyebrow mt-3">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
