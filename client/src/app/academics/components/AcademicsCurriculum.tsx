"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const COLUMNS = [
  "Knowledge Domain",
  "Foundational (Pre-KG – II)",
  "Preparatory (III – V)",
  "Middle Stage (VI – VIII)",
];

type Row = {
  domain: string;
  sub: string;
  foundational: React.ReactNode;
  preparatory: React.ReactNode;
  middle: React.ReactNode;
};

const ROWS: Row[] = [
  {
    domain: "1. Languages & Literature",
    sub: "Tri-Lingual Framework",
    foundational:
      "Oral storytelling, phonetic awareness, vocabulary games in English & Mother Tongue.",
    preparatory: (
      <>
        Reading comprehension, creative composition, introduction to Hindi and
        Telugu{" "}
        <strong className="font-semibold text-secondary">
          [Options Confirmed on Admission]
        </strong>
        .
      </>
    ),
    middle:
      "Literary analysis, structured persuasive debate, formal grammar, and third language classical appreciation.",
  },
  {
    domain: "2. Mathematical Thinking",
    sub: "Logic & Quantitative Reasoning",
    foundational:
      "Counting beads, spatial geometry blocks, sorting, size comparisons, and joy of numbers.",
    preparatory:
      "Arithmetic operations, fractions, measuring units, perimeter, data visualization charts.",
    middle:
      "Algebraic formulation, coordinate geometry, data analytics, statistics, and deductive proofs.",
  },
  {
    domain: "3. Science & Environment",
    sub: "Observation to Laboratory",
    foundational:
      "Nature walks, weather cycles, animal kingdoms, plant care on our 40-acre campus.",
    preparatory:
      "Environmental Studies (EVS): Water conservation, energy sources, bodily systems, habitat studies.",
    middle:
      "Disciplinary Physics, Chemistry, Biology laboratories, scientific journals, experimental design.",
  },
  {
    domain: "4. Social Perspectives",
    sub: "History, Civics & Earth",
    foundational:
      "Family structures, school community helpers, local neighborhood maps, moral narratives.",
    preparatory:
      "Regional geography of Rayalaseema & India, heritage milestones, democratic civic participation.",
    middle:
      "World civilizations, democratic constitution, environmental geography, economics fundamentals.",
  },
  {
    domain: "5. Visual & Performing Arts",
    sub: "Studio & Stage Expression",
    foundational:
      "Finger painting, clay sculpting, rhythmic movement, nursery percussion.",
    preparatory:
      "Drawing techniques, classical and folk music fundamentals, theatrical role-play.",
    middle:
      "Studio arts, Indian & Western musical instruments, drama production, cultural curation.",
  },
  {
    domain: "6. Physical Mastery & Sports",
    sub: "Endurance & Team Play",
    foundational:
      "Free movement, balance beams, coordination games, playground joy.",
    preparatory:
      "Swimming fundamentals, track athletics, team gameplay basics (football, basketball, cricket).",
    middle:
      "Competitive athletics, inter-house matches, yoga and mental wellness, tactical team sportsmanship.",
  },
  {
    domain: "7. Computational & Maker Ateliers",
    sub: "Technology & Synthesis",
    foundational:
      "Unplugged sequencing games, pattern logic, tactile construction blocks.",
    preparatory:
      "Block-based visual coding (Scratch), digital literacy, responsible screen ethics.",
    middle:
      "Python programming fundamentals, introductory robotics, sensor integration, AI literacy ethics.",
  },
];

const GRID = "lg:grid-cols-[1.05fr_1fr_1fr_1fr]";

const AcademicsCurriculum: React.FC = () => {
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
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 }, "-=0.8")
          .from(
            "[data-rule]",
            { scaleX: 0, transformOrigin: "left center", duration: 1.4, ease: "expo.inOut" },
            "-=0.9",
          );

        const table = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-table]", start: "top 82%" },
        });
        table
          .fromTo(
            "[data-table]",
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 1.5, ease: "expo.inOut" },
          )
          .from(
            "[data-th]",
            { y: 12, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.8",
          )
          .from(
            "[data-row]",
            { y: 30, opacity: 0, duration: 1, stagger: 0.09 },
            "-=0.7",
          );

        gsap.from("[data-foot]", {
          opacity: 0,
          y: 12,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-foot]", start: "top 96%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="curriculum"
      className="relative scroll-mt-20 bg-white"
    >
      <div className={`${CONTAINER} py-20`}>
        {/* Heading */}
        <div data-head-wrap className="relative pb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p
                data-eyebrow
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary"
              >
                Section C · Curriculum and Subjects
              </p>
              <h2
                aria-label="Breadth & Depth of Learning"
                className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text="Breadth & Depth of Learning" />
              </h2>
              <p
                data-fade
                className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/70"
              >
                A comprehensive, interconnected knowledge matrix structured to
                foster multilingual capability, mathematical precision,
                scientific skepticism, and aesthetic appreciation.
              </p>
            </div>
            <p
              data-fade
              className="font-mono text-[10px] text-heading-dark/55 md:text-right"
            >
              [Curriculum Matrix: Pre-KG to Grade VIII]
            </p>
          </div>
          <span
            data-rule
            className="absolute bottom-0 left-0 h-px w-full bg-black/10"
          />
        </div>

        {/* Matrix */}
        <div
          data-table
          role="table"
          aria-label="Curriculum matrix by knowledge domain and stage"
          className="mt-8 overflow-hidden border border-black/[0.1] bg-section/50 shadow-[0_20px_50px_-40px_rgba(10,33,72,0.5)] will-change-[clip-path]"
        >
          {/* header (desktop) */}
          <div
            role="row"
            className={`hidden bg-primary px-6 py-5 lg:grid ${GRID} lg:gap-8`}
          >
            {COLUMNS.map((c) => (
              <div
                key={c}
                data-th
                role="columnheader"
                className="text-[10px] font-bold uppercase tracking-[0.14em] text-white"
              >
                {c}
              </div>
            ))}
          </div>

          {ROWS.map((r) => (
            <div
              key={r.domain}
              data-row
              role="row"
              className={`group relative grid gap-4 border-t border-black/[0.08] px-5 py-6 transition-colors duration-500 first:border-t-0 hover:bg-section sm:px-6 lg:items-center lg:gap-8 lg:py-6 ${GRID} lg:first:border-t`}
            >
              <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />

              <div role="rowheader">
                <p className="font-heading text-[15px] font-bold text-heading-dark">
                  {r.domain}
                </p>
                <p className="mt-1.5 text-[11px] text-heading-dark/60">
                  {r.sub}
                </p>
              </div>

              {[
                { label: COLUMNS[1], v: r.foundational },
                { label: COLUMNS[2], v: r.preparatory },
                { label: COLUMNS[3], v: r.middle },
              ].map((c) => (
                <div
                  key={c.label}
                  role="cell"
                  className="text-[13px] leading-[1.7] text-heading-dark/80"
                >
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.14em] text-secondary lg:hidden">
                    {c.label}
                  </span>
                  {c.v}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-2 text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p data-foot className="text-heading-dark/60">
            * Detailed syllabus subject booklets for each grade are provided
            during orientation.
          </p>
          <p data-foot className="font-mono text-secondary">
            [Editable Matrix — Adaptable to Academic Year Offerings]
          </p>
        </div>
      </div>
    </section>
  );
};

export default AcademicsCurriculum;
