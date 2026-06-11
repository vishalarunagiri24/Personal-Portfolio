"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile, socials } from "@/data/portfolio";
import { gsap, useGSAP } from "@/lib/gsap";

const [firstName, lastName] = profile.name.split(" ");

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out", duration: 1.1 },
        });

        tl.from(".hero-eyebrow", { autoAlpha: 0, duration: 0.5 })
          .to(".hero-eyebrow .scramble", {
            duration: 1.2,
            scrambleText: {
              text: "SDE-1 @ CRITSO — MUMBAI, INDIA",
              chars: "01<>/_#",
              speed: 0.5,
            },
          }, "<")
          .from(
            ".line-inner",
            { yPercent: 112, stagger: 0.14 },
            "-=0.7"
          )
          .from(
            ".hero-fade",
            { autoAlpha: 0, y: 24, stagger: 0.1, duration: 0.7 },
            "-=0.6"
          )
          .from(".tick", { autoAlpha: 0, duration: 0.8, stagger: 0.05 }, "-=0.5")
          .from(
            ".hero-pic",
            {
              clipPath: "inset(100% 0% 0% 0%)",
              autoAlpha: 0,
              duration: 1.2,
            },
            "-=1.4"
          )
          .from(".hero-pic-caption", { autoAlpha: 0, y: 12, duration: 0.6 }, "-=0.5");

        // portrait: gentle idle float + drift on scroll
        gsap.to(".hero-pic-wrap", {
          y: -12,
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(".hero-pic-wrap", {
          yPercent: 14,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        // role line scramble cycle
        const roleTl = gsap.timeline({ repeat: -1, delay: 2 });
        profile.roles.forEach((role) => {
          roleTl
            .to(".hero-role", {
              duration: 1,
              scrambleText: {
                text: role.toLowerCase(),
                chars: "01<>/_#",
                speed: 0.4,
              },
            })
            .to({}, { duration: 1.8 });
        });

        // glow drifts as you scroll
        gsap.to(".hero-glow", {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden"
    >
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div
        className="hero-glow glow-accent absolute -top-32 right-[-10%] h-[640px] w-[640px] rounded-full"
        aria-hidden
      />
      <span className="tick tick-tl" aria-hidden />
      <span className="tick tick-tr" aria-hidden />
      <span className="tick tick-bl" aria-hidden />
      <span className="tick tick-br" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-28 sm:px-10">
        <div className="flex flex-col-reverse items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="min-w-0 w-full flex-1">
            <p className="hero-eyebrow eyebrow flex items-center gap-3">
              <span className="pulse-dot" aria-hidden />
              <span className="scramble">SDE-1 @ CRITSO — MUMBAI, INDIA</span>
            </p>

            <h1
              className="display mt-8 text-[16vw] uppercase sm:text-[6rem] lg:text-[7.5rem]"
              aria-label={profile.name}
            >
              <span className="line-mask">
                <span className="line-inner">{firstName}</span>
              </span>
              <span className="line-mask">
                <span className="line-inner text-outline">{lastName}</span>
              </span>
            </h1>
          </div>

          {/* portrait — visible on mobile (centered) + desktop (full size) */}
          <div className="hero-pic-wrap relative shrink-0 flex flex-col items-center lg:block">
            <figure className="hero-pic group relative">
              <span
                className="absolute -left-3 -top-3 h-5 w-5 border-l border-t border-accent"
                aria-hidden
              />
              <span
                className="absolute -bottom-3 -right-3 h-5 w-5 border-b border-r border-accent"
                aria-hidden
              />
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={236}
                height={236}
                priority
                className="border border-border-strong w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] lg:w-[236px] lg:h-[236px]"
              />
            </figure>
            <p className="hero-pic-caption mt-4 flex justify-between font-mono text-[11px] text-faint">
              <span>vishal.png</span>
              <span className="text-accent">● 236×236</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="hero-fade">
            <p className="max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              SDE-1 who ships features end to end — frontend, backend, and
              DevOps — turning ideas into fast, production-ready products.
            </p>
            <a
              href="https://drive.google.com/file/d/1dBoGg6533bAGrWMbzbPQp5-fCTCo9a8z/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn mt-6"
            >
              <span>See My Resume</span>
              <span className="resume-btn-arrow">↗</span>
            </a>
          </div>

          <div className="hero-fade shrink-0 font-mono text-sm text-faint">
            <p>
              <span className="text-accent">❯</span>{" "}
              <span className="hero-role text-muted">
                {profile.roles[0].toLowerCase()}
              </span>
              <span className="caret" aria-hidden />
            </p>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block transition-colors hover:text-accent"
            >
              ↳ github.com/vishalarunagiri24
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="hero-fade absolute bottom-10 left-6 z-10 font-mono text-[11px] uppercase tracking-[0.25em] text-faint transition-colors hover:text-accent sm:left-10"
      >
        scroll ↓ <span className="ml-2 text-faint/60">001 / 005</span>
      </a>
    </section>
  );
}
