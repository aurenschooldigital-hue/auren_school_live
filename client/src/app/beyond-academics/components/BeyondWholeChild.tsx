"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const PILLARS = [
  {
    title: "Physical Development",
    text: "Building strength, coordination and physical well-being.",
  },
  {
    title: "Creativity",
    text: "Imagining possibilities and expressing original ideas.",
  },
  {
    title: "Expression",
    text: "Developing communication, performance and artistic confidence.",
  },
  {
    title: "Collaboration",
    text: "Learning teamwork, cooperation and shared responsibility.",
  },
  {
    title: "Confidence",
    text: "Developing courage to explore, participate and take initiative.",
  },
  {
    title: "Curiosity",
    text: "Encouraging questions, exploration and discovery.",
  },
  {
    title: "Leadership",
    text: "Nurturing responsibility, initiative and positive influence.",
  },
  {
    title: "Life Skills",
    text: "Developing practical abilities for everyday life.",
  },
  {
    title: "Individual Potential",
    text: "Recognising and nurturing every child's unique abilities.",
  },
  {
    title: "Moral Grounding",
    text: "Cultivating integrity, empathy and respect.",
  },
];

const BeyondWholeChild: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 80%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          )
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.2,
              ease: "expo.inOut",
            },
            "-=0.7",
          )
          .fromTo(
            "[data-quote]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "expo.inOut" },
            0.2,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          );

        gsap.from("[data-sub]", {
          y: 14,
          opacity: 0,
          letterSpacing: "0.5em",
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-sub]", start: "top 90%" },
        });

        const grid = root.current?.querySelector<HTMLElement>("[data-grid]");

        const cards = grid?.querySelectorAll<HTMLElement>("[data-pillar]");

        if (grid && cards?.length) {
          ScrollTrigger.create({
            trigger: grid,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                cards,
                {
                  y: 50,
                  opacity: 0,
                  scale: 0.97,
                },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 1,
                  stagger: 0.08,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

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
    <section
      ref={root}
      id="whole-child"
      className="relative border-b border-[#E7E2D9] scroll-mt-20 bg-white"
    >
      <div className={`${CONTAINER} pb-20`}>
        <div
          data-head-wrap
          className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
            >
              Development of the Whole Child
            </p>
            <h2
              aria-label="Nurturing Mind, Movement, and Imagination in Equal Measure."
              className="mt-4 max-w-xl font-heading text-3xl font-normal leading-[1.2] text-heading-dark md:text-4xl lg:text-[2.6rem]"
            >
              <SplitWords text="Nurturing Mind, Movement, and Imagination in" />{" "}
              <span className="italic">
                <SplitWords text="Equal Measure." />
              </span>
            </h2>
            <span data-rule className="mt-5 block h-px w-14 bg-secondary" />
          </div>

          <div>
            <blockquote
              data-quote
              className="border-l-2 border-secondary pl-5 will-change-[clip-path]"
            >
              <p className="font-heading text-xl italic leading-snug text-heading-dark md:text-2xl">
                “Education at AUREN is not merely an accumulation of knowledge;
                it is an awakening of curiosity, character, creativity and
                confidence.”
              </p>
            </blockquote>
            <p
              data-fade
              className="mt-6 text-[15px] leading-[1.85] text-heading-dark/70"
            >
              We believe that every child possesses unique abilities waiting to
              be discovered and nurtured. Our co-curricular approach brings
              together physical development, creative expression, intellectual
              exploration and social interaction to create a balanced learning
              experience. By encouraging children to participate, experiment,
              collaborate and challenge themselves, we aim to nurture
              individuals who are confident in their abilities, respectful of
              others and prepared to embrace life&apos;s opportunities.
            </p>
          </div>
        </div>

        <p
          data-sub
          className="mt-16 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-heading-dark/60"
        >
          Nurturing the Potential Within Every Child
        </p>

        <ul
          data-grid
          onMouseMove={onMove}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        >
          {PILLARS.map((p, i) => (
            <li
              key={p.title}
              data-pillar
              className="group relative overflow-hidden rounded-[6px] border border-black/[0.06] bg-white px-4 py-6 text-center shadow-[0_2px_10px_-8px_rgba(10,33,72,0.4)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary/60 hover:shadow-[0_22px_38px_-24px_rgba(10,33,72,0.45)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.16), transparent 65%)",
                }}
              />
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <p className="relative font-mono text-[12px] text-secondary transition-colors duration-500 group-hover:text-[#7a5c14]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="relative mt-2 text-[15px] font-semibold text-heading-dark">
                {p.title}
              </h3>
              <p className="relative mx-auto mt-2 max-w-[190px] text-[13px] leading-[1.7] text-heading-dark/60">
                {p.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BeyondWholeChild;
