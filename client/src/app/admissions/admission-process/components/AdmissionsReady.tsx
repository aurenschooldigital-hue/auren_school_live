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

/* content stays visible until its trigger fires */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const AdmissionsReady: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  // const enquiryRef = useMagnetic<HTMLAnchorElement>(0.12);
  // const faqRef = useMagnetic<HTMLAnchorElement>(0.12);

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
              el.querySelector("[data-copy]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-btn]"),
              { x: 40, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.12,
                delay: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        /* slow ambient drift + cursor glow (never touches the content) */
        gsap.to("[data-orb]", {
          x: 80,
          y: -16,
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
      className="relative isolate border-b border-white overflow-hidden bg-primary text-white"
    >
      <div
        data-orb
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-secondary/[0.10] blur-[100px]"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.09] blur-[100px]"
      />

      <div className={`${CONTAINER} py-12 md:py-14`}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f0c96a]"
            >
              Commence the Dialogue
            </p>
            <h2
              aria-label="Ready to begin?"
              className="mt-2 font-heading text-4xl font-medium leading-[1.1] md:text-5xl"
            >
              <SplitWords text="Ready to begin?" />
            </h2>
            <p
              data-copy
              className="mt-3 max-w-xl text-[15px] leading-[1.8] text-white/90 md:text-base"
            >
              Take the initial step toward an enduring scholastic home. Our
              admissions team is prepared to welcome your family and walk
              alongside you.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 lg:w-[360px] xl:w-[418px]">
            <div data-btn>
              <Link
                // ref={enquiryRef}
                href="/enquiry"
                className="group relative flex w-full items-center justify-center overflow-hidden bg-[#fdd58b] px-6 py-3.5 text-sm font-medium text-heading-dark"
              >
                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Start an Enquiry</span>
              </Link>
            </div>
            <div data-btn>
              <Link
                // ref={faqRef}
                href="/faq"
                className="group relative flex w-full items-center justify-center overflow-hidden bg-white px-6 py-3.5 text-sm font-medium text-[#7a5c14]"
              >
                <span className="absolute inset-0 translate-y-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Frequently Asked Questions
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsReady;
