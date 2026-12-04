"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "../../../components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const PILLARS = [
  {
    title: "Academic Excellence",
    text: "Learning rooted in strong academic foundations, contemporary educational thinking, and conceptual understanding—helping children move beyond memorisation towards meaningful mastery.",
  },
  {
    title: "Experiential Learning",
    text: "Learning becomes deeper when children observe, question, experiment, create, and reflect. AUREN connects knowledge with experience to make learning meaningful and memorable.",
  },
  {
    title: "Individual Attention",
    text: "Every child learns differently. AUREN recognises individual strengths, interests, learning needs, and developmental pace through attentive guidance and meaningful mentorship.",
  },
  {
    title: "Values-Based Education",
    text: "Knowledge becomes meaningful when it is guided by character. We nurture integrity, empathy, respect, responsibility, cultural awareness, and a sense of purpose alongside academic growth.",
  },
  {
    title: "Sports & Expression",
    text: "Physical activity, sports, arts, music, creativity, and cultural expression are integral to a child's development—building discipline, confidence, teamwork, resilience, and self-expression.",
  },
  {
    title: "Future-Ready Skills",
    text: "Children need more than knowledge for tomorrow. AUREN develops critical thinking, creativity, communication, collaboration, problem-solving, digital awareness, and the confidence to navigate an evolving world.",
  },
];

const HomePillars: React.FC = () => {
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

        gsap.fromTo(
          "[data-pillar]",
          { y: 60, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: "power4.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: "[data-grid]",
              start: "top 90%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          "[data-num]",
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-grid]",
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* gold spotlight that follows the cursor inside the hovered card */
  const onMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-pillar]",
    );
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} py-16`}>
        <div data-head-wrap className="max-w-3xl">
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Our Distinctive Hallmarks
          </p>
          <h2
            aria-label="The Pillars of Distinction at AUREN"
            className="mt-3 font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="The Pillars of Distinction at AUREN" />
          </h2>
          <p
            data-fade
            className="mt-3 text-base leading-[1.75] text-heading-dark/75"
          >
            An intentional departure from conventional schooling, designed to
            nurture independent thought, human potential, and the ability to
            learn, adapt, and create.
          </p>
        </div>

        <ul
          data-grid
          onMouseMove={onMove}
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {PILLARS.map((p, i) => (
            <li
              key={p.title}
              data-pillar
              className="group relative overflow-hidden border border-secondary/25 bg-section p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary/70 hover:shadow-[0_30px_50px_-30px_rgba(10,33,72,0.4)] sm:p-7"
            >
              {/* cursor spotlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.16), transparent 62%)",
                }}
              />
              {/* top gold line draws on hover */}
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <span className="relative block overflow-hidden">
                <span
                  data-num
                  className="block font-heading text-2xl font-light text-secondary/70 transition-all duration-500 group-hover:translate-x-1 group-hover:text-secondary"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>

              <h3 className="relative mt-5 font-heading text-2xl font-semibold text-heading-dark">
                {p.title}
              </h3>
              <p className="relative mt-3 text-[13px] leading-[1.8] text-heading-dark/75">
                {p.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomePillars;
