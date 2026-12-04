"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const StageOne = cloudinary.academics.horizonOne;
const StageTwo = cloudinary.academics.horizonTwo;
const StageThree = cloudinary.academics.horizonThree;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Stage = {
  no: string;
  tag: string;
  title: string;
  ages: string;
  intro: string;
  points: { lead: string; text: string }[];
  status: string;
  note: string;
  src: ImageProps["src"];
  alt: string;
};

const STAGES: Stage[] = [
  {
    no: "01",
    tag: "[Early Years Foundation]",
    title: "The Foundational Stage",
    ages: "Pre-KG to Class II · Ages 3 to 8",
    intro:
      "In these foundational years, the primary classroom is conceived as an ecosystem of discovery. Learning is grounded in play, sensory engagement, physical coordination, and the organic joy of oral language immersion.",
    points: [
      {
        lead: "Sensory & Motor Mastery",
        text: "Tactile manipulatives, outdoor nature walks, and rhythm-based kinesthetics.",
      },
      {
        lead: "Early Numeracy & Phonics",
        text: "Playful, narrative listening and pattern recognition through high-stakes-free exploration.",
      },
      {
        lead: "Emotional Belonging",
        text: "Establishing secure social relationships and nurturing child self-expression.",
      },
    ],
    status: "Stage Status: Foundational",
    note: "NEP 2020 · NCF Foundational Stage",
    src: StageOne,
    alt: "Young children exploring natural objects with magnifying glasses around a table",
  },
  {
    no: "02",
    tag: "[Building Conceptual Scaffolds]",
    title: "The Preparatory Stage",
    ages: "Classes III to V · Ages 8 to 11",
    intro:
      "A purposeful transition from unstructured play to structured conceptual thinking. Learners explore how the world functions through applied discovery, experiential science and mathematical reasoning grounded in concrete representations.",
    points: [
      {
        lead: "Integrated Environmental Studies (EVS)",
        text: "Linking ecological awareness with societal realities.",
      },
      {
        lead: "Mathematical Fluency",
        text: "Problem formation, spatial visualisation and everyday arithmetic operations.",
      },
      {
        lead: "Bilingual Fluency & Expression",
        text: "Writing, debating and collaborative storytelling in English and Indian languages.",
      },
    ],
    status: "Stage Status: Active",
    note: "21st-Century Skills",
    src: StageTwo,
    alt: "Students studying molecular models in a science laboratory",
  },
  {
    no: "03",
    tag: "[Intellectual Independence]",
    title: "The Middle Stage",
    ages: "Classes VI to VIII · Ages 11 to 14",
    intro:
      "Students enter specialised subject disciplines, integrating abstract ideas and testing scientific models inside maker studios and laboratories. Critical thinking, historical analysis and coding literacy take centre stage.",
    points: [
      {
        lead: "Scientific Inquiry & Laboratories",
        text: "Experimental protocol, data collection, and rational induction.",
      },
      {
        lead: "Computational & Maker Literacy",
        text: "Algorithmic logic, physical computing, and digital ethics.",
      },
      {
        lead: "Future Bridge",
        text: "Groundwork for CBSE Secondary Examinations (Classes IX & X) with rigorous scholarly habits.",
      },
    ],
    status: "Stage Status: Progressive Development",
    note: "Future Extension: Grades IX–XII",
    src: StageThree,
    alt: "Middle school students working on a DNA model in a maker laboratory",
  },
];

const AcademicsHorizons: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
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

        /* one scoped timeline per stage card */
        el.querySelectorAll<HTMLElement>("[data-stage]").forEach((stage) => {
          const q = gsap.utils.selector(stage);
          const reverse = stage.dataset.reverse === "true";

          gsap
            .timeline({
              defaults: { ease: "power4.out" },
              scrollTrigger: { trigger: stage, start: "top 78%" },
            })
            .from(stage, { y: 60, opacity: 0, duration: 1.2 })
            .fromTo(
              q("[data-img-wrap]"),
              {
                clipPath: reverse
                  ? "inset(0 0 0 100%)"
                  : "inset(0 100% 0 0)",
              },
              {
                clipPath: "inset(0 0% 0 0%)",
                duration: 1.6,
                ease: "expo.inOut",
              },
              0.1,
            )
            .fromTo(q("[data-img]"), { scale: 1.3 }, { scale: 1, duration: 2 }, 0.1)
            .from(q("[data-numeral]"), { yPercent: 60, opacity: 0, duration: 1.4 }, 0.2)
            .from(
              q("[data-s-fade]"),
              { y: 22, opacity: 0, duration: 1, stagger: 0.08 },
              0.3,
            )
            .from(
              q("[data-bullet]"),
              { x: -20, opacity: 0, duration: 1, stagger: 0.1 },
              "-=0.6",
            )
            .from(q("[data-foot]"), { opacity: 0, duration: 1 }, "-=0.5");

          /* parallax inside the photo */
          gsap.fromTo(
            q("[data-img]"),
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: stage,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );

          /* the faded numeral drifts a little faster */
          gsap.to(q("[data-numeral]"), {
            yPercent: -25,
            ease: "none",
            scrollTrigger: {
              trigger: stage,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="academic-stages" className="relative scroll-mt-20 bg-white">
      <div className={`${CONTAINER} pt-8 pb-16`}>
        {/* Heading */}
        <div data-head-wrap className="relative pb-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p
                data-eyebrow
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary"
              >
                Section A · Academic Programme
              </p>
              <h2
                aria-label="The Three Developmental Horizons"
                className="mt-3 max-w-2xl font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text="The Three Developmental Horizons" />
              </h2>
              <p
                data-fade
                className="mt-4 text-[15px] leading-[1.8] text-heading-dark/75"
              >
                Constructed around the National Education Policy (NEP) 2020 and
                the National Curriculum Framework (NCF), AUREN delivers a
                progressive continuum of learning that supports children
                through their developmental journey, with planned progression
                through the school years.
              </p>
            </div>

            <span
              data-fade
              className="w-fit border border-secondary/40 bg-section px-3 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-heading-dark"
            >
              Progressive Co-Educational Structure
            </span>
          </div>
          <span
            data-rule
            className="absolute bottom-0 left-0 h-px w-full bg-black/10"
          />
        </div>

        {/* Stage cards */}
        <div className="mt-10 space-y-8 lg:space-y-10">
          {STAGES.map((s, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={s.no}
                data-stage
                data-reverse={reverse}
                className="grid items-center gap-8 border border-black/[0.06] bg-section p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10"
              >
                {/* text */}
                <div className={`relative ${reverse ? "lg:order-2" : ""}`}>
                  <span
                    data-numeral
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-1 -top-8 select-none font-heading text-8xl font-light italic leading-none text-secondary/35"
                  >
                    {s.no}
                  </span>

                  <p
                    data-s-fade
                    className="relative text-[10px] font-bold uppercase tracking-[0.14em] text-secondary"
                  >
                    {s.tag}
                  </p>
                  <h3
                    data-s-fade
                    className="relative mt-2 font-heading text-2xl font-normal text-heading-dark md:text-3xl"
                  >
                    {s.title}
                  </h3>
                  <p
                    data-s-fade
                    className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-heading-dark/65"
                  >
                    {s.ages}
                  </p>
                  <span
                    data-s-fade
                    className="mt-3 block h-px w-9 bg-secondary"
                  />

                  <p
                    data-s-fade
                    className="mt-5 max-w-lg text-[14px] leading-[1.85] text-heading-dark/80"
                  >
                    {s.intro}
                  </p>

                  <ul className="mt-5 max-w-lg space-y-2.5">
                    {s.points.map((p) => (
                      <li
                        key={p.lead}
                        data-bullet
                        className="group flex gap-2.5 text-[13px] leading-[1.7] text-heading-dark/75"
                      >
                        <span className="mt-px text-secondary transition-transform duration-300 group-hover:translate-x-1">
                          ›
                        </span>
                        <p>
                          <strong className="font-semibold text-heading-dark">
                            {p.lead}:
                          </strong>{" "}
                          {p.text}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div
                    data-foot
                    className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-4 font-mono text-[10px] uppercase tracking-[0.06em] text-heading-dark/55"
                  >
                    <span>{s.status}</span>
                    <span>{s.note}</span>
                  </div>
                </div>

                {/* image */}
                <div className={reverse ? "lg:order-1" : ""}>
                  <div
                    data-img-wrap
                    className="relative aspect-[4/3] w-full overflow-hidden border border-black/5 bg-white p-0 will-change-[clip-path]"
                  >
                    <div
                      data-img
                      className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
                    >
                      <Image
                        src={s.src}
                        alt={s.alt}
                        fill
                        sizes="(min-width:1280px) 600px, (min-width:1024px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademicsHorizons;
