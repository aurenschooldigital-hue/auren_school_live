"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "../../../components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "The AUREN Learner — Cultivating Tomorrow’s Stewards";

const TRAITS = [
  {
    numeral: "I",
    title: "Curious Thinkers",
    text: "Driven by inquiry, challenging assumptions with humility, and eager to uncover how the world operates.",
  },
  {
    numeral: "II",
    title: "Creative Innovators",
    text: "Synthesizing multiple viewpoints to design original solutions for complex, evolving challenges.",
  },
  {
    numeral: "III",
    title: "Confident Communicators",
    text: "Articulating thoughts clearly across languages, mediums, and audiences with conviction and grace.",
  },
  {
    numeral: "IV",
    title: "Compassionate Individuals",
    text: "Rooted in empathy, actively listening to diverse perspectives, and acting for the collective good.",
  },
  {
    numeral: "V",
    title: "Collaborative Contributors",
    text: "Excelling in team environments, celebrating shared victories, and respecting each peer’s unique value.",
  },
  {
    numeral: "VI",
    title: "Responsible Citizens",
    text: "Equipped with ecological awareness and moral integrity, honoring their local heritage and global home.",
  },
];

const HomeLearner: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 82%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.8");

        /* each card unveils from the bottom, numerals rise after */
        gsap.fromTo(
          "[data-trait]",
          { clipPath: "inset(100% 0 0 0)", y: 30 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.3,
            stagger: { each: 0.12, grid: [2, 3], from: "start" },
            ease: "expo.out",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.fromTo(
          "[data-numeral]",
          {
            y: 20,
            opacity: 0,
            scale: 0.9,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-grid]",
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} pt-10 pb-20`}>
        <div
          data-head-wrap
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Portrait of a Graduate
          </p>
          <h2
            aria-label={HEADING}
            className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>
          <p
            data-fade
            className="mt-4 text-sm leading-[1.8] text-heading-dark/70 md:text-base"
          >
            We measure our success not by grades alone, but by the intellectual
            integrity and human character of the young people who step into
            society.
          </p>
        </div>

        <ul
          data-grid
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {TRAITS.map((t) => (
            <li
              key={t.title}
              data-trait
              className="group relative overflow-hidden border border-secondary/25 bg-[#f6f2e8] px-6 py-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary/70 hover:bg-[#f8f3e4] hover:shadow-[0_26px_44px_-28px_rgba(10,33,72,0.4)]"
            >
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <span className="block overflow-hidden">
                <span
                  data-numeral
                  className="block font-heading text-3xl font-light text-secondary transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-secondary"
                >
                  {t.numeral}
                </span>
              </span>

              <h3 className="mt-3 font-heading text-xl font-bold text-heading-dark">
                {t.title}
              </h3>
              <p className="mt-2 max-w-[300px] text-[13px] leading-[1.75] text-heading-dark/75">
                {t.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeLearner;
