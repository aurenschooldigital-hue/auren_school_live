"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Welcome to Auren International School, Kadapa";

const PARAS = [
  "Choosing the right school is one of the most significant decisions a parent makes, as it lays the foundation for a child’s future. At Auren International School, we believe that education is not merely about acquiring knowledge but about discovering potential, nurturing individuality and developing the confidence to embrace life’s opportunities.",
  "We invite you to explore a learning environment where curiosity is encouraged, ideas are valued, values are strengthened and every child is given the opportunity to grow and excel. With a commitment to academic excellence, holistic development and meaningful learning experiences, we aspire to nurture young minds who are knowledgeable, compassionate, confident and prepared for the future.",
  "At Auren, every child’s journey matters. We look forward to being a part of yours.",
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

const AdmissionsWelcome: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* left column */
        whenVisible(
          el.querySelector("[data-left]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
              { y: 12, opacity: 0, letterSpacing: "0.5em" },
              {
                y: 0,
                opacity: 1,
                letterSpacing: "0.2em",
                duration: 1.3,
                ease: "power4.out",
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
              el.querySelector("[data-rule]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.2, delay: 0.5, ease: "expo.inOut" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-tag]"),
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.12,
                delay: 0.7,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 85%",
        );

        /* right column paragraphs */
        whenVisible(
          el.querySelector("[data-right]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-para]"),
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.14,
                delay: 0.15,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 85%",
        );

        /* closing line */
        whenVisible(
          el.querySelector("[data-closing]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-closerule]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.4, ease: "expo.inOut" },
            );
            gsap.fromTo(
              el.querySelector("[data-closeline]"),
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 1.2,
                delay: 0.2,
                ease: "power4.out",
              },
            );
          },
          "top 92%",
        );

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-[#f6f4ee]">
      <div className={`${CONTAINER} py-16 lg:py-20`}>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          {/* Left */}
          <div data-left>
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]"
            >
              Welcome to Auren
            </p>

            <h2
              aria-label={HEADING}
              className="mt-5 max-w-xl font-heading text-3xl sm:text-3xl font-bold leading-[1.15] text-primary md:text-4xl lg:text-5xl"
            >
              <SplitWords text={HEADING} />
            </h2>

            <span
              data-rule
              className="mt-8 block h-px w-16 origin-left bg-secondary"
            />

            <p
              aria-label="A place to discover who they can become."
              className="mt-9 font-heading text-2xl italic leading-[1.5] text-primary md:text-[26px]"
            >
              <span data-tag className="block">
                A place to discover
              </span>
              <span data-tag className="block">
                who they can become.
              </span>
            </p>
          </div>

          {/* Right */}
          <div>
            <div data-right className="space-y-7 lg:space-y-8">
              {PARAS.map((p) => (
                <p
                  key={p.slice(0, 20)}
                  data-para
                  className="max-w-[960px] text-[15px] leading-[2] text-heading-dark/75 md:text-base"
                >
                  {p}
                </p>
              ))}
            </div>

            <div data-closing className="relative mt-14 pt-9 lg:mt-24">
              <span
                data-closerule
                className="absolute left-0 top-0 h-px w-full origin-left bg-secondary/40"
              />
              <p className="overflow-hidden pb-[0.14em] font-heading text-2xl text-primary md:text-3xl">
                <span data-closeline className="block will-change-transform">
                  At Auren, every child’s journey matters.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsWelcome;
