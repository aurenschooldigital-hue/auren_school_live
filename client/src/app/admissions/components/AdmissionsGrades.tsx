"use client";

import React, { useRef, useState } from "react";
import { MousePointerClick } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* Talks to a grade-detail section through a window event:
   detail = { grade: number } */
export const GRADE_EVENT = "admissions:grade";

const GRADES = [
  { n: 1, t: "Building Foundations" },
  { n: 2, t: "Learning Through Discovery" },
  { n: 3, t: "Developing Knowledge" },
  { n: 4, t: "Exploring New Ideas" },
  { n: 5, t: "Growing with Confidence" },
  { n: 6, t: "Expanding Perspectives" },
  { n: 7, t: "Thinking Independently" },
  { n: 8, t: "Preparing for Tomorrow" },
];

/* content stays visible until its trigger fires */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const AdmissionsGrades: React.FC<{
  onSelect?: (grade: number) => void;
}> = ({ onSelect }) => {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(1);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* heading block */
        whenVisible(
          el.querySelector("[data-head]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-pill]"),
              { y: 12, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-word]"),
              { yPercent: 120, rotateZ: 3 },
              {
                yPercent: 0,
                rotateZ: 0,
                duration: 1.2,
                stagger: 0.06,
                delay: 0.1,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-fade]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        /* grade cards → one trigger for the whole grid */
        whenVisible(
          el.querySelector("[data-grid]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-reveal]"),
              { y: 36, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.07,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-num]"),
              { yPercent: 100, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.07,
                delay: 0.2,
                ease: "power4.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const select = (n: number) => {
    setActive(n);
    onSelect?.(n);
    window.dispatchEvent(new CustomEvent(GRADE_EVENT, { detail: { grade: n } }));
  };

  return (
    <section ref={root} id="grades" className="relative scroll-mt-20 bg-white">
      <div className={`${CONTAINER} pb-10 pt-20`}>
        <div data-head>
          <p
            data-pill
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            Admissions | Grades 1–8
          </p>

          <h2
            aria-label="Find the Right Beginning. Explore Your Grade."
            className="mt-5 font-heading text-3xl sm:text-3xl font-normal leading-[1.08] text-primary md:text-4xl lg:text-5xl"
          >
            <span className="block">
              <SplitWords text="Find the Right Beginning." />
            </span>
            <span className="block italic text-secondary">
              <SplitWords text="Explore Your Grade." />
            </span>
          </h2>

          <p
            data-fade
            className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/75 md:text-base"
          >
            Every learner begins somewhere. Discover the learning opportunities
            at AUREN International School and explore the right academic
            starting point for your child&apos;s educational journey.
          </p>

          <p
            data-fade
            className="mt-5 flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-secondary sm:text-[11px]"
          >
            <MousePointerClick size={14} className="shrink-0" />
            Select a grade below to explore its admission criteria, inquiry
            framework, and application details.
          </p>

          <h3
            data-fade
            className="mt-12 font-heading text-2xl font-semibold text-heading-dark"
          >
            Choose Your Grade
          </h3>
          <p
            data-fade
            className="mt-2 text-[13px] text-heading-dark/70"
          >
            Explore the academic stages and discover how learning, creativity
            and independent thinking develop at every level.
          </p>
        </div>

        <ul
          data-grid
          className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {GRADES.map((g) => {
            const on = active === g.n;
            return (
              <li key={g.n} data-reveal>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => select(g.n)}
                  className={`group relative block h-full w-full rounded-xl px-4 py-4 text-left transition-all duration-500 ease-out hover:-translate-y-1 sm:px-[18px] sm:py-[18px] ${
                    on
                      ? "border-2 border-[#7a5c14] bg-[#f3f1ea] shadow-[0_14px_26px_-18px_rgba(122,92,20,0.7)]"
                      : "border border-black/[0.06] bg-[#faf9f5] shadow-[0_2px_8px_-4px_rgba(10,33,72,0.25)] hover:border-secondary/60 hover:shadow-[0_18px_30px_-20px_rgba(10,33,72,0.35)]"
                  }`}
                >
                  {on && (
                    <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-[#7a5c14]" />
                  )}
                  <span className="block overflow-hidden">
                    <span
                      data-num
                      className="block font-heading text-3xl font-semibold leading-tight text-heading-dark"
                    >
                      {String(g.n).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="mt-3 block text-[10px] font-bold uppercase tracking-[0.06em] text-heading-dark">
                    Grade {g.n}
                  </span>
                  <span className="mt-1 block text-[13px] text-heading-dark/75">
                    {g.t}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default AdmissionsGrades;
