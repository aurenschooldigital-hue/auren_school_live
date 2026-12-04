"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "../../../components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Education Beyond Textbooks, Examinations, and Routine.";

const TAGS = [
  "Meaningful Learning",
  "Curiosity & Exploration",
  "Individual Potential",
  "Strong Values",
  "Holistic Development",
  "Future-Ready Education",
];

const HomeWelcome: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, letterSpacing: "0.5em", duration: 1.4 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from(
            "[data-rule]",
            { scaleX: 0, duration: 1.2, ease: "expo.inOut" },
            "-=0.7",
          )
          .from(
            "[data-fade]",
            { y: 26, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-band]",
            { scaleX: 0, duration: 1.6, ease: "expo.inOut" },
            "-=0.9",
          )
          .from(
            "[data-tag]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.9",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-section">
      <div className={`${CONTAINER} py-16`}>
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Welcome to AUREN <span className="mx-1.5 align-middle">•</span> A New
            Paradigm in Education
          </p>

          <h2
            aria-label={HEADING}
            className="mt-4 max-w-6xl font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>

          <span
            data-rule
            className="mt-4 block h-px w-16 origin-center bg-secondary"
          />

          <p
            data-fade
            className="mt-8 max-w-6xl text-base leading-[1.8] text-heading-dark/80"
          >
            AUREN International School is a co-educational learning institution
            in Kadapa, committed to nurturing curious minds, confident
            individuals, and compassionate citizens. Through meaningful learning
            experiences, strong values, and a future-ready educational approach,
            we create an environment where every child is encouraged to
            question, explore, discover their potential, and grow into their
            best self.
          </p>
        </div>

        {/* keyword band */}
        <div className="relative mx-auto mt-10 max-w-6xl py-5">
          <span
            data-band
            className="absolute left-0 top-0 h-px w-full origin-center bg-secondary/30"
          />
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-2">
            {TAGS.map((t) => (
              <li
                key={t}
                data-tag
                className="group flex items-center gap-5 after:inline-block after:h-1 after:w-1 after:rounded-full after:bg-secondary last:after:hidden"
              >
                <span className="relative cursor-default text-[10px] font-semibold uppercase tracking-[0.14em] text-heading-dark/80 transition-colors duration-300 group-hover:text-heading-dark sm:text-[11px]">
                  {t}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
                </span>
              </li>
            ))}
          </ul>
          <span
            data-band
            className="absolute bottom-0 left-0 h-px w-full origin-center bg-secondary/30"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeWelcome;
