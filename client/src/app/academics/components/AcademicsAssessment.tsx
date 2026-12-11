"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const ITEMS = [
  {
    title: "Continuous Assessment",
    text: "Ongoing classroom observations track daily developmental milestones, conceptual engagement and collaborative habits, replacing sudden surprise quizzes with meaningful guidance.",
  },
  {
    title: "Formative & Summative",
    text: "A harmonious pairing of low-stakes formative check-ins that guide immediate instruction, balanced with meaningful end-of-term evaluations of cumulative learning.",
  },
  {
    title: "Competency-Based",
    text: "Evaluations test authentic student application — can the learner transfer mathematical logic to solve an environmental issue, or formulate a scientific hypothesis independently?",
  },
  {
    title: "Projects & Practicals",
    text: "Hands-on performance tasks, scientific laboratory work, design prototypes and research presentations serve as tangible evidence of academic capability.",
  },
  {
    title: "Student Portfolios",
    text: "Each student curates both physical and digital compilations of drafts, artwork, reflections and revisions that celebrate individual progress over time rather than single snapshots.",
  },
  {
    title: "Narrative Feedback",
    text: "Progress cards transcend bare letter grades to present qualitative, holistic narratives on student character, curiosity, social contribution and academic precision.",
  },
];

/* small number badge with an SVG ring that draws itself */
const Badge: React.FC<{ n: string }> = ({ n }) => (
  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-section text-[11px] font-bold text-heading-dark transition-all duration-500 group-hover:bg-secondary group-hover:text-white">
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full -rotate-90"
    >
      <circle
        data-ring
        cx="18"
        cy="18"
        r="17"
        fill="none"
        pathLength={1}
        strokeDasharray="1"
        strokeWidth="1"
        className="stroke-secondary"
      />
    </svg>
    <span className="relative">{n}</span>
  </span>
);

const AcademicsAssessment: React.FC = () => {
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

        const grid = root.current?.querySelector<HTMLElement>("[data-grid]");

        const cards = grid?.querySelectorAll<HTMLElement>("[data-card]");

        if (grid && cards?.length) {
          gsap.fromTo(
            cards,
            {
              y: 70,
              autoAlpha: 0,
              scale: 0.98,
            },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              duration: 1.2,
              stagger: 0.1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: grid,
                start: "top 85%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
              clearProps: "transform,opacity,visibility",
            },
          );
        }

        const rings = root.current?.querySelectorAll("[data-ring]");

        if (grid && rings?.length) {
          gsap.fromTo(
            rings,
            {
              strokeDashoffset: 1,
            },
            {
              strokeDashoffset: 0,
              duration: 1.6,
              stagger: 0.12,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: grid,
                start: "top 82%",
                toggleActions: "play none none none",
              },
            },
          );
        }

        const wide = root.current?.querySelector<HTMLElement>("[data-wide]");

        if (wide) {
          gsap.fromTo(
            wide,
            {
              y: 50,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.3,
              ease: "power4.out",
              scrollTrigger: {
                trigger: wide,
                start: "top 92%",
                toggleActions: "play none none none",
              },
              clearProps: "transform,opacity,visibility",
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="assessment"
      className="relative scroll-mt-20 bg-section border-b border-[#0B1F3A1A]"
    >
      <div className={`${CONTAINER} py-20`}>
        <div data-head-wrap className="max-w-4xl">
          <p
            data-eyebrow
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary"
          >
            Section C · Assessment and Evaluation
          </p>
          <h2
            aria-label="Assessment as a Compass for Growth"
            className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Assessment as a Compass for Growth" />
          </h2>
          <p
            data-fade
            className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/70"
          >
            Evaluating conceptual mastery, creative problem-solving, and
            personal progress without reduction to mere examination scores. At
            AUREN, assessment is learning, not an anxious verdict.
          </p>
        </div>

        <ul
          data-grid
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {ITEMS.map((it, i) => (
            <li
              key={it.title}
              data-card
              className="group border border-black/[0.06] bg-white p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary/60 hover:shadow-[0_26px_44px_-28px_rgba(10,33,72,0.4)] sm:p-8"
            >
              <Badge n={String(i + 1).padStart(2, "0")} />
              <h3 className="mt-5 font-heading text-xl font-semibold text-heading-dark">
                {it.title}
              </h3>
              <p className="mt-3 text-[13px] leading-[1.8] text-heading-dark/70">
                {it.text}
              </p>
            </li>
          ))}
        </ul>

        {/* Wide card */}
        {/* <div
          data-wide
          className="group mt-5 flex flex-col gap-6 border border-black/[0.06] bg-gradient-to-r from-white via-white to-section/60 p-6 transition-all duration-500 hover:border-secondary/60 hover:shadow-[0_26px_44px_-28px_rgba(10,33,72,0.35)] sm:p-8 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-3xl">
            <Badge n="07" />
            <h3 className="mt-5 font-heading text-xl font-semibold text-heading-dark">
              Dedicated Remedial &amp; Enrichment Support
            </h3>
            <p className="mt-3 text-[13px] leading-[1.8] text-heading-dark/70">
              No child is left behind when concepts require deeper anchoring,
              and no high-velocity learner is held back. Personalised mentoring
              and enrichment opportunities provide reinforcement for developing
              skills and advanced masterclasses for exceptional intellectual
              curiosities.
            </p>
          </div>

          <span className="relative w-fit whitespace-nowrap shrink-0 overflow-hidden bg-primary px-4 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            <span className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[420%]" />
            <span className="relative">Personalized Learning Pathways</span>
          </span>
        </div> */}
      </div>
    </section>
  );
};

export default AcademicsAssessment;
