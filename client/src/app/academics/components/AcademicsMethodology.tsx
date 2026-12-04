"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const METHODS = [
  {
    title: "Activity-Based Learning",
    tag: "Tactile",
    text: "Engaging children through purposeful doing, physical manipulation of concrete apparatus, and kinesthetic exploration that transforms passive observation into lively cognition.",
    foot: "Concrete to Abstract",
  },
  {
    title: "Experiential Learning",
    tag: "Field & Action",
    text: "Rooted in Kolb's learning cycle—concrete experience, reflective observation, abstract conceptualisation, and active experimentation within our 40-acre natural campus environment.",
    foot: "Reflective Practice",
  },
  {
    title: "Project-Based Learning",
    tag: "Synthesis",
    text: "In-depth multi-week collaborative inquiries addressing authentic, complex real-world prompts, culminating in public student exhibitions and substantive solutions.",
    foot: "Real-World Impact",
  },
  {
    title: "Inquiry-Based Learning",
    tag: "Curiosity",
    text: "Harnessing questions as the engine of discovery. Learners investigate, formulate hypotheses, gather evidence and defend their conclusions through reasoned thinking.",
    foot: "Student Questioning",
  },
  {
    title: "Collaborative Learning",
    tag: "Team Synergy",
    text: "Structured peer dialogues, team problem solving, and collective deliberation cultivate empathy, articulate communication, and mutual intellectual accountability.",
    foot: "Shared Discovery",
  },
  {
    title: "Multisensory Learning",
    tag: "Cognition",
    text: "Simultaneously stimulating visual, auditory, and kinesthetic neural pathways ensures deeper cognitive encoding, especially beneficial for varied learning temperaments.",
    foot: "Holistic Retention",
  },
  {
    title: "Technology-Supported",
    tag: "Augmented Mind",
    text: "Thoughtful digital tools amplify human judgement, simulation modelling and creative ideation while replacing mindless repetition with contemplation and intentional growth.",
    foot: "Human-Tech Synthesis",
  },
  {
    title: "Differentiated Instruction",
    tag: "Personalised",
    text: "Honoring divergent learning paces by scaffolding content, offering variable challenge tiers, and ensuring every student is neither left behind nor intellectually held back.",
    foot: "Individual Mastery",
  },
];

const QUOTE =
  "Technology can expand what is possible. Human intelligence gives possibility direction and purpose.";

const AcademicsMethodology: React.FC = () => {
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

        const grid = root.current?.querySelector("[data-grid]");

        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-method]",
          root.current,
        );

        if (grid && cards.length) {
          gsap.fromTo(
            cards,
            {
              y: 60,
              autoAlpha: 0,
              scale: 0.98,
            },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              duration: 1,
              stagger: {
                each: 0.12,
                from: "start",
              },
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: grid,
                start: "top 85%",
                toggleActions: "play none none none",
                // markers: true,
              },
            },
          );
        }

        const bar = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-bar]", start: "top 90%" },
        });
        bar
          .fromTo(
            "[data-bar]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "expo.inOut" },
          )
          .from(
            "[data-qword]",
            { y: 14, opacity: 0, duration: 0.8, stagger: 0.035 },
            "-=0.6",
          )
          .from(
            "[data-bar-fade]",
            { opacity: 0, y: 10, duration: 1, stagger: 0.1 },
            "-=0.6",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-method]",
    );
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const goCurriculum = (e: React.MouseEvent) => {
    e.preventDefault();
    document
      .getElementById("curriculum")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={root} className="relative bg-section">
      <div className={`${CONTAINER} py-16`}>
        <div data-head-wrap className="max-w-4xl">
          <p
            data-eyebrow
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary"
          >
            Section B · Teaching and Learning Methodology
          </p>
          <h2
            aria-label="How Learning Takes Place at AUREN"
            className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="How Learning Takes Place at AUREN" />
          </h2>
          <p
            data-fade
            className="mt-4 text-[15px] leading-[1.8] text-heading-dark/70"
          >
            A tapestry of evidence-informed pedagogical approaches transforming
            every lesson into lasting understanding, resilience, and curiosity.
          </p>
        </div>

        <ul
          data-grid
          onMouseMove={onMove}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {METHODS.map((m, i) => (
            <li
              key={m.title}
              data-method
              className="group relative flex flex-col overflow-hidden border border-black/[0.06] bg-white p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary/60 hover:shadow-[0_28px_48px_-28px_rgba(10,33,72,0.4)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.14), transparent 62%)",
                }}
              />
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <div className="relative flex items-baseline justify-between">
                <span className="font-heading text-xl font-semibold text-secondary transition-transform duration-500 group-hover:translate-x-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-bold text-[9px] uppercase tracking-[0.14em] text-heading-dark/80">
                  {m.tag}
                </span>
              </div>

              <h3 className="relative mt-5 font-heading text-lg font-semibold text-heading-dark">
                {m.title}
              </h3>
              <p className="relative mt-3 text-[12.5px] leading-[1.8] text-heading-dark/70">
                {m.text}
              </p>

              <p className="relative mt-auto border-t border-black/10 pt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-heading-dark/55 transition-colors duration-500 group-hover:text-heading-dark">
                <span className="block h-6" />
                {m.foot}
              </p>
            </li>
          ))}
        </ul>

        {/* Quote bar */}
        <div
          data-bar
          className="mt-10 flex flex-col gap-5 border-l-4 border-secondary bg-primary px-6 py-6 will-change-[clip-path] sm:px-9 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p
              aria-label={QUOTE}
              className="font-heading text-lg text-white sm:text-xl"
            >
              “
              {QUOTE.split(" ").map((w, i, arr) => (
                <React.Fragment key={i}>
                  <span data-qword className="inline-block">
                    {w}
                  </span>
                  {i < arr.length - 1 ? " " : null}
                </React.Fragment>
              ))}
              ”
            </p>
            <p data-bar-fade className="mt-1 text-xs text-white/60">
              Guiding Pedagogical Tenet at AUREN International School
            </p>
          </div>

          <a
            data-bar-fade
            href="#curriculum"
            onClick={goCurriculum}
            className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-secondary transition-colors hover:text-white"
          >
            View Curriculum Domains
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AcademicsMethodology;
