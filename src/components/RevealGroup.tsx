"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Animates every `[data-reveal]` descendant into view with ScrollTrigger.
 * Children stay server-rendered; this wrapper only orchestrates GSAP.
 * Optional `data-delay` (seconds) staggers siblings sharing a trigger point.
 */
export default function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        scope.current
          ?.querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((el) => {
            gsap.from(el, {
              y: 36,
              autoAlpha: 0,
              duration: 0.9,
              ease: "power3.out",
              delay: parseFloat(el.dataset.delay ?? "0"),
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            });
          });
      });
    },
    { scope }
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
