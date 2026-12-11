"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const CARDS = [
  {
    tag: "Our Vision",
    title: ["Developing learning embedded in", "Strong Values"],
    quote:
      "To nurture curious, confident and compassionate individuals who combine knowledge, creativity and ethical conviction to lead purposeful lives and contribute meaningfully to a better world.",
    subs: [
      {
        t: "Preparing Students for the World",
        d: "Developing an appreciation of diverse perspectives and a broader understanding of the world.",
      },
      {
        t: "Building Good Character",
        d: "Grounded in integrity, empathy, responsibility and respect for humanity.",
      },
    ],
  },
  {
    tag: "Our Mission",
    title: ["Cultivating Independent Inquiry &", "Human Intellect"],
    quote:
      "To provide a meaningful, inclusive and engaging learning environment that encourages independent inquiry, strengthens academic foundations, nurtures individual potential and develops responsible, future-ready learners through experiential pedagogy, creativity, technology and strong human values.",
    subs: [
      {
        t: "Experiential Mastery",
        d: "Encouraging meaningful understanding through exploration, application and experience.",
      },
      {
        t: "Empowered Agency",
        d: "Recognising individual strengths and encouraging learners to take ownership of their growth.",
      },
    ],
  },
];

const COMMITMENTS = [
  "Developing Individual Potential",
  "Triggering Curiosity",
  "Developing Ethical Leadership",
  "Developing Future-Ready Thinking",
];

const AboutPrinciples: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          );

        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(0 0 100% 0)", y: 30, opacity: 0 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.15,
            ease: "expo.out",
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.from("[data-inner]", {
          y: 20,
          opacity: 0,
          duration: 1,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });

        gsap.from("[data-line]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          stagger: 0.15,
          ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });

        const strip = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-strip]", start: "top 92%" },
        });
        strip
          .fromTo(
            "[data-strip]",
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.4,
              ease: "expo.inOut",
            },
          )
          .from(
            "[data-commit]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.1 },
            "-=0.6",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-heading-dark">
      <div className={`${CONTAINER} py-20`}>
        <div data-head-wrap>
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
            Chapter 04 / Purpose &amp; Direction
          </p>
            <h2
            aria-label="Guiding Principles for a Changing World."
            className="mt-3 font-heading text-3xl font-normal leading-[1.15] text-white md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Guiding Principles for a " />
            <span className="text-secondary">
              <SplitWords text="Changing World." />
            </span>
          </h2>
        </div>

        <div
          data-grid
          className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {CARDS.map((c) => (
            <article
              key={c.tag}
              data-card
              className="group relative overflow-hidden border border-secondary/25 bg-white p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary/60 hover:shadow-[0_30px_50px_-30px_rgba(10,33,72,0.35)] sm:p-9 lg:p-10"
            >
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <p
                data-inner
                className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary"
              >
                {/* <span
                  data-line
                  aria-hidden="true"
                  className="h-px w-12 bg-secondary sm:w-14"
                /> */}
                {c.tag}
              </p>

              <h3
                data-inner
                className="mt-6 font-heading text-2xl font-bold leading-snug text-heading-dark md:text-[28px]"
              >
                {c.title.map((l, i) => (
                  <span key={i} className="block">
                    {l}
                  </span>
                ))}
              </h3>

              <p
                data-inner
                className="mt-5 font-heading text-base italic leading-[1.75] text-heading-dark/80 md:text-[17px]"
              >
                {c.quote}
              </p>

              <div className="mt-6 grid gap-x-8 gap-y-4 border-t border-black/[0.08] pt-5 sm:grid-cols-2">
                {c.subs.map((s) => (
                  <div key={s.t} data-inner>
                    <p className="text-xs font-bold text-heading-dark">{s.t}</p>
                    <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-heading-dark/70">
                      {s.d}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Commitments */}
        <div
          data-strip
          className="mt-8 border-t-2 border-secondary/60 bg-heading-dark px-6 py-6 will-change-[clip-path] sm:px-7 lg:mt-10"
        >
          <p
            data-commit
            className="mb-5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70"
          >
            Our Commitments
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
            {COMMITMENTS.map((c, i) => (
              <li key={c} data-commit className="group">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary">
                  Commitment {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 font-heading text-sm text-white transition-transform duration-500 group-hover:translate-x-1 sm:text-base">
                  {c}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AboutPrinciples;