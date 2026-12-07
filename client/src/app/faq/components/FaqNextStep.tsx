"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Let's Make Your Next Step a Little Clearer.";

const FaqNextStep: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  // const btnRef = useMagnetic<HTMLAnchorElement>(0.3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 82%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.07 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 22, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-btn]",
            {
              x: 60,
              opacity: 0,
              scale: 0.92,
              duration: 1.3,
              ease: "back.out(1.4)",
            },
            "-=1",
          )
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.8,
              ease: "expo.inOut",
            },
            0.3,
          );

        /* slow ambient drift of the gold orb */
        gsap.to(glowRef.current, {
          x: 70,
          y: -20,
          duration: 7,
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
      className="relative isolate overflow-hidden bg-heading-dark text-white"
    >
      {/* ambient light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-secondary/[0.10] blur-[110px]"
      />
      <div
        ref={cursorGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.10] blur-[110px]"
      />
      <span
        data-rule
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-secondary/60 via-secondary/20 to-transparent"
      />

      <div className={`${CONTAINER} py-20`}>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="max-w-3xl">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary/70"
            >
              Next Steps Forward
            </p>

            <h2
              aria-label={HEADING}
              className="mt-2 font-heading text-2xl font-semibold leading-[1.15] md:text-3xl lg:text-4xl"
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
              className="mt-3 max-w-md text-sm leading-[1.8] text-white/55 md:text-base"
            >
              Discover more about Auren and explore the possibilities for your
              family&apos;s educational journey in our Kadapa sanctuary.
            </p>
          </div>

          <div data-btn className="shrink-0">
            <Link
              // ref={btnRef}
              href="/about-us"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[3px] bg-secondary px-8 py-4 text-sm font-semibold text-heading-dark shadow-[0_20px_40px_-18px_rgba(198,164,92,0.6)]"
            >
              <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
              <span className="relative">Explore Auren</span>
              <ArrowRight
                size={16}
                className="relative transition-transform duration-500 group-hover:translate-x-1.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqNextStep;
