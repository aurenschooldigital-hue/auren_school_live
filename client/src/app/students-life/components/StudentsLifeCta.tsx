"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Experience the Life of an AUREN Learner.";

/* content stays visible until its trigger fires – see StudentsLifeHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const StudentsLifeCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  // const enquireRef = useMagnetic<HTMLAnchorElement>(0.2);
  // const discoverRef = useMagnetic<HTMLAnchorElement>(0.2);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        whenVisible(
          el,
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-line]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.2, ease: "expo.inOut" },
            );
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
              { y: 12, opacity: 0, letterSpacing: "0.5em" },
              {
                y: 0,
                opacity: 1,
                letterSpacing: "0.3em",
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
                delay: 0.2,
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
          "top 85%",
        );

        /* slow ambient drift + cursor glow (never touches the content) */
        gsap.to("[data-orb]", {
          x: 80,
          y: -20,
          duration: 8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        const gx = gsap.quickTo(glowRef.current, "x", {
          duration: 1.2,
          ease: "power3.out",
        });
        const gy = gsap.quickTo(glowRef.current, "y", {
          duration: 1.2,
          ease: "power3.out",
        });
        const onMove = (e: MouseEvent) => {
          const r = el.getBoundingClientRect();
          gx(e.clientX - r.left);
          gy(e.clientY - r.top);
        };
        el.addEventListener("mousemove", onMove);

        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => el.removeEventListener("mousemove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-heading-dark/40 via-transparent to-white/[0.05]" />
      <div
        data-orb
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-secondary/[0.09] blur-[110px]"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.09] blur-[110px]"
      />

      <div className={`${CONTAINER} py-20`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex items-center gap-4">
            {/* <span
              data-line
              className="block h-px w-8 origin-right bg-secondary sm:w-9"
            /> */}
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary"
            >
              Your Child&apos;s Next Chapter
            </p>
            {/* <span
              data-line
              className="block h-px w-8 origin-left bg-secondary sm:w-9"
            /> */}
          </div>

          <h2
            aria-label={HEADING}
            className="mt-6 font-heading text-3xl sm:text-3xl font-normal leading-[1.2] text-white md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>

          <p
            data-copy
            className="mt-6 max-w-2xl text-[14.5px] leading-[1.8] text-[#8e9cc0]"
          >
            Discover an educational vision that values curiosity, creativity,
            meaningful relationships and the development of every child.
            Explore what makes the AUREN approach distinctive and take the next
            step in understanding the school&apos;s learning philosophy.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div data-btn>
              <Link
                // ref={enquireRef}
                href="/enquiry"
                className="group relative inline-flex items-center overflow-hidden bg-secondary px-7 py-3.5 text-[13px] font-semibold text-heading-dark"
              >
                <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative">Enquire for Admissions</span>
              </Link>
            </div>
            <div data-btn>
              <Link
                // ref={discoverRef}
                href="/gallery"
                className="group relative inline-flex items-center gap-2 overflow-hidden bg-white px-7 py-3.5 text-[13px] font-semibold text-heading-dark"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Discover AUREN</span>
                <ArrowRight
                  size={15}
                  className="relative transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentsLifeCta;
