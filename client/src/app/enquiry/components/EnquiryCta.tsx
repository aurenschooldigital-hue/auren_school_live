"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Your Auren Journey Starts with a Conversation.";

/* content stays visible until its trigger fires – see EnquiryHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const EnquiryCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  // const submitRef = useMagnetic<HTMLButtonElement>(0.2);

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
              { y: 12, opacity: 0, letterSpacing: "0.55em" },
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
                delay: 0.15,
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
              { y: 22, opacity: 0 },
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
          "top 88%",
        );

        /* ambient light – never touches the content */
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

  const goToForm = () =>
    document
      .getElementById("enquiry-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      ref={root}
      className="relative isolate overflow-hidden bg-heading-dark text-white"
    >
      <div
        data-orb
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-[#fdd98b]/[0.07] blur-[110px]"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fdd98b]/[0.07] blur-[110px]"
      />

      <div className={`${CONTAINER} py-14 md:py-16`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            data-eyebrow
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#fdd98b]"
          >
            The First Conversation
          </p>

          <h2
            aria-label={HEADING}
            className="mt-4 max-w-2xl font-heading text-3xl font-normal leading-[1.2] text-white md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>

          <p
            data-copy
            className="mt-5 max-w-xl text-[15px] leading-[1.8] text-white/85"
          >
            We look forward to learning more about your family&apos;s interests
            and welcoming you to our intentional learning sanctuary.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <div data-btn>
              <button
                // ref={submitRef}
                type="button"
                onClick={goToForm}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-[3px] bg-[#fdd98b] px-6 py-3 text-[13px] font-semibold text-heading-dark shadow-[0_18px_36px_-18px_rgba(253,217,139,0.6)]"
              >
                <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative">Submit an Enquiry</span>
                <ArrowUp
                  size={15}
                  className="relative transition-transform duration-500 group-hover:-translate-y-0.5"
                />
              </button>
            </div>

            <div data-btn>
              <Link
                href="/admissions"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold text-white"
              >
                <span className="relative">
                  View Admissions Criteria
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#fdd98b] transition-all duration-500 group-hover:w-full" />
                </span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryCta;
