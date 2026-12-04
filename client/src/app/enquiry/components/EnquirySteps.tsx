"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Your First Step, Made Simple.";

const STEPS = [
  {
    no: "01",
    label: "Initiation",
    title: "Share Your Interest",
    text: "Tell us a little about your family and what educational hallmarks you are eager to discover at Auren.",
  },
  {
    no: "02",
    label: "Deliberation",
    title: "We Review Your Enquiry",
    text: "Our admissions directors review your child's developmental age group, requirements, and specialized interests.",
  },
  {
    no: "03",
    label: "Dialogue",
    title: "Let’s Connect",
    text: "Our team coordinates a personal consultation or guided walkthrough of our Kadapa campus facilities.",
  },
];

/* content stays visible until its trigger fires – see EnquiryHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const EnquirySteps: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        whenVisible(el.querySelector("[data-head-wrap]"), () => {
          gsap.fromTo(
            el.querySelector("[data-eyebrow]"),
            { y: 12, opacity: 0, letterSpacing: "0.5em" },
            {
              y: 0,
              opacity: 1,
              letterSpacing: "0.28em",
              duration: 1.4,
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
              delay: 0.15,
              ease: "power4.out",
            },
          );
          gsap.fromTo(
            el.querySelector("[data-sub]"),
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              delay: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        });

        /* cards – plain fromTo inside one trigger, cleared afterwards */
        const grid = el.querySelector<HTMLElement>("[data-grid]");
        whenVisible(
          grid,
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-step]"),
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.14,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-num]"),
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 1.1,
                stagger: 0.14,
                delay: 0.25,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-link]"),
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.2,
                stagger: 0.2,
                delay: 0.6,
                ease: "expo.inOut",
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

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} py-16`}>
        <div
          data-head-wrap
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p
            data-eyebrow
            className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#7a5c14]"
          >
            Orientation Cadence
          </p>
          <h2
            aria-label={HEADING}
            className="mt-3 font-heading text-3xl sm:text-3xl font-medium leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>
          <p
            data-sub
            className="mt-3 text-[14px] leading-[1.7] text-heading-dark/70"
          >
            A respectful, transparent introduction designed to prioritize
            dialogue over procedural complexity.
          </p>
        </div>

        <ul
          data-grid
          className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-8"
        >
          {STEPS.map((s) => (
            <li key={s.no} data-step>
              {/* hover lives on the inner element, GSAP on the <li> */}
              <div className="group relative h-full overflow-hidden rounded-[10px] bg-[#f3f2ed] p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:bg-[#f6f0de] hover:shadow-[0_26px_44px_-28px_rgba(10,33,72,0.4)] sm:p-7">
                <span
                  data-link
                  className="absolute left-0 top-0 h-[2px] w-full origin-left bg-secondary/70"
                />

                <span className="block overflow-hidden">
                  <span
                    data-num
                    className="block font-heading text-5xl font-normal leading-none text-[#a8935f] transition-colors duration-500 group-hover:text-[#7a5c14]"
                  >
                    {s.no}
                  </span>
                </span>

                <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.24em] text-heading-dark/70">
                  {s.label}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold text-heading-dark">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs text-[13.5px] leading-[1.8] text-heading-dark/75">
                  {s.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default EnquirySteps;