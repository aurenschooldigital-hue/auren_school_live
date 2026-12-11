"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// import { useMagnetic } from "@/components/ui/useMagnetic"

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Your Next Chapter Starts Here.";

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const CareersJoinCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  // const exploreRef = useMagnetic<HTMLButtonElement>(0.15);
  // const submitRef = useMagnetic<HTMLButtonElement>(0.15);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.07 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-btn]",
            {
              y: 30,
              opacity: 0,
              scale: 0.94,
              duration: 1.2,
              stagger: 0.12,
              ease: "back.out(1.4)",
            },
            "-=0.9",
          )
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "center center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            "-=0.9",
          )
          .from("[data-note]", { opacity: 0, y: 12, duration: 1 }, "-=0.8");

        /* slow ambient drift */
        gsap.to(glowRef.current, {
          x: 90,
          y: -24,
          duration: 8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        /* cursor glow */
        const gx = gsap.quickTo(cursorGlowRef.current, "x", {
          duration: 1.2,
          ease: "power3.out",
        });
        const gy = gsap.quickTo(cursorGlowRef.current, "y", {
          duration: 1.2,
          ease: "power3.out",
        });
        const el = root.current;
        const onMove = (e: MouseEvent) => {
          const r = el?.getBoundingClientRect();
          if (!r) return;
          gx(e.clientX - r.left);
          gy(e.clientY - r.top);
        };
        el?.addEventListener("mousemove", onMove);
        return () => el?.removeEventListener("mousemove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate overflow-hidden bg-[#020d27] text-white"
    >
      {/* ambient light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-secondary/[0.10] blur-[110px] sm:h-[400px] sm:w-[400px]"
      />
      <div
        ref={cursorGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.09] blur-[110px]"
      />

      <div className={`${CONTAINER} py-20`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f0c96a]"
          >
            Join the Faculty Fellowship
          </p>

          <h2
            aria-label={HEADING}
            className="mt-3 font-heading text-3xl font-semibold leading-[1.12] md:text-4xl xl:text-5xl"
          >
            {HEADING.split(" ").map((w, i, arr) => (
              <React.Fragment key={i}>
                <span
                  aria-hidden="true"
                  className="inline-block overflow-hidden pb-[0.16em] align-bottom"
                >
                  <span data-word className="inline-block will-change-transform">
                    {w}
                  </span>
                </span>
                {i < arr.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </h2>

          <p
            data-fade
            className="mt-5 max-w-xl text-base leading-[1.75] text-white/85 md:text-lg"
          >
            Bring your ideas, your experience and your passion for education.
            Discover how you could contribute to the AUREN community.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
            <div data-btn>
              <button
                // ref={exploreRef}
                type="button"
                onClick={() => scrollToId("careers-vacancies")}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-[#7a5c14] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(198,164,92,0.7)]"
              >
                <span className="absolute inset-0 translate-y-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Explore Opportunities
                </span>
              </button>
            </div>
            <div data-btn>
              <button
                // ref={submitRef}
                type="button"
                onClick={() => scrollToId("careers-talent")}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-[#0b2350] px-8 py-3.5 text-sm font-semibold text-white ring-1 ring-white/5"
              >
                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Submit Expression of Interest
                </span>
              </button>
            </div>
          </div>

          <span
            data-rule
            className="mt-10 block h-px w-full max-w-[580px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          <p
            data-note
            className="mt-8 max-w-xl text-[11px] leading-relaxed text-white/60"
          >
            All appointments at AUREN International School are subject to
            rigorous safeguarding, background verifications, and statutory
            compliance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CareersJoinCta;
