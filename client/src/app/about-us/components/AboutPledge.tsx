"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const AboutPledge: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  // const primaryRef = useMagnetic<HTMLAnchorElement>(0.2);
  // const secondaryRef = useMagnetic<HTMLAnchorElement>(0.2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.from("[data-eyebrow]", {
          y: 14,
          opacity: 0,
          letterSpacing: "0.55em",
          duration: 1.4,
        })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .fromTo(
            "[data-badge]",
            { clipPath: "inset(0 50% 0 50%)" },
            {
              clipPath: "inset(0 0% 0 0%)",
              duration: 1.3,
              ease: "expo.inOut",
            },
            "-=0.7",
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
            "-=0.7",
          );

        /* ambient drift */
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
      className="relative isolate overflow-hidden bg-heading-dark text-white"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-secondary/[0.08] blur-[120px]"
      />
      <div
        ref={cursorGlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.08] blur-[120px]"
      />

      <div className={`${CONTAINER} py-16`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Chapter 11 / Our Golden Pledge
          </p>

          <h2
            aria-label="Every Child Has a Potential. Every Potential Deserves a Purpose."
            className="mt-6 font-heading text-3xl font-normal leading-[1.15] md:text-4xl lg:text-5xl"
          >
            <span className="block text-white">
              <SplitWords text="Every Child Has a Potential." />
            </span>
            <span className="block italic text-[#eadfc0]">
              <SplitWords text="Every Potential Deserves a Purpose." />
            </span>
          </h2>

          <p
            data-fade
            className="mt-6 max-w-2xl text-sm leading-[1.8] text-white/80 md:text-base"
          >
            At Auren, education is about recognising possibilities, nurturing
            individual strengths and helping every child move forward with
            curiosity, confidence and purpose.
          </p>
          <p
            data-fade
            className="mt-5 max-w-2xl text-sm leading-[1.8] text-white/80 md:text-base"
          >
            We believe every child has something meaningful to discover,
            something valuable to contribute and the potential to become more
            than they imagine.
          </p>

          <p
            data-badge
            className="mt-8 border border-white/20 px-4 py-2.5 text-[9px] font-medium uppercase tracking-[0.2em] text-secondary will-change-[clip-path] sm:px-6 sm:text-[10px]"
          >
            Auren — Where Every Child&apos;s Potential Finds a Purpose
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
            <div data-btn>
              <Link
                // ref={primaryRef}
                href="/about/journey"
                className="group relative flex items-center justify-center overflow-hidden bg-secondary px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-heading-dark shadow-[0_20px_40px_-18px_rgba(198,164,92,0.6)]"
              >
                <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative">Discover the Auren Journey</span>
              </Link>
            </div>
            <div data-btn>
              <Link
                // ref={secondaryRef}
                href="/admissions"
                className="group relative flex items-center justify-center overflow-hidden border border-secondary/70 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary"
              >
                <span className="absolute inset-0 -translate-y-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Explore Admissions 2027–28
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPledge;
