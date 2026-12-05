"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Discover a Different Way of Learning.";

/* content stays visible until its trigger fires – see FacultyHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const FacultyCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const admissionsRef = useMagnetic<HTMLAnchorElement>(0.15);
  // const enquiryRef = useMagnetic<HTMLAnchorElement>(0.15);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const card = el.querySelector<HTMLElement>("[data-card]");

        whenVisible(
          card,
          () => {
            gsap.fromTo(
              card,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
              { y: 12, opacity: 0, letterSpacing: "0.5em" },
              {
                y: 0,
                opacity: 1,
                letterSpacing: "0.2em",
                duration: 1.3,
                delay: 0.2,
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
                delay: 0.3,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-copy]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                delay: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-btn]"),
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.12,
                delay: 0.8,
                ease: "power3.out",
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

  return (
    <section ref={root} className="relative bg-[#f4f3ee]">
      <div className={`${CONTAINER} py-20`}>
        <div
          data-card
          className="border border-black/[0.06] bg-white px-6 py-10 shadow-[0_4px_24px_-18px_rgba(10,33,72,0.3)] sm:px-10 lg:px-16 lg:py-[72px]"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-[820px]">
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
              >
                Academic Year 2027–28
              </p>
              <h2
                aria-label={HEADING}
                className="mt-3 max-w-xl font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-primary md:text-4xl lg:text-5xl"
              >
                <SplitWords text={HEADING} />
              </h2>
              <p
                data-copy
                className="mt-4 max-w-[820px] text-[15px] leading-[1.85] text-heading-dark/75"
              >
                At AUREN International School, we bring together academic
                excellence, experiential learning and future-ready education to
                nurture curious minds, confident individuals and compassionate
                citizens. Every child is encouraged to explore, discover and
                grow.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:items-center">
              <div data-btn>
                <Link
                  // ref={admissionsRef}
                  href="/admissions"
                  className="group relative flex items-center justify-center overflow-hidden bg-primary px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.06em] text-white"
                >
                  <span className="absolute inset-0 translate-y-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                    Explore Admissions 2027–28
                  </span>
                </Link>
              </div>
              <div data-btn>
                <Link
                  // ref={enquiryRef}
                  href="/enquiry"
                  className="group relative flex items-center justify-center overflow-hidden border border-primary bg-white px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.06em] text-primary"
                >
                  <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-white">
                    Make an Enquiry
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacultyCta;
