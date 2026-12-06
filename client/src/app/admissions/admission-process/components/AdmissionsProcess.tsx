"use client";

import React, { useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  FileText,
  Flag,
  Home,
  Mail,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Step = {
  no: string;
  title: string;
  text: string;
  icon: LucideIcon;
  /* desktop placement in the snake layout */
  place: string;
  /* connector on the desktop head row */
  line: "arrow-right" | "arrow-left" | "edge" | "none";
  /* vertical connector at the turn */
  turn?: "down" | "up";
  final?: boolean;
};

const STEPS: Step[] = [
  {
    no: "01",
    title: "Submit an Online Enquiry",
    text: "Share your interest in Auren and tell us about your child.",
    icon: Mail,
    place: "lg:col-start-1 lg:row-start-1",
    line: "arrow-right",
  },
  {
    no: "02",
    title: "Visit Our Campus",
    text: "Experience our learning environment and explore the school.",
    icon: Home,
    place: "lg:col-start-2 lg:row-start-1",
    line: "arrow-right",
  },
  {
    no: "03",
    title: "Obtain the Application Form",
    text: "Receive the admission application form and relevant information.",
    icon: FileText,
    place: "lg:col-start-3 lg:row-start-1",
    line: "arrow-right",
  },
  {
    no: "04",
    title: "Submit Your Application",
    text: "Complete the application and submit the required documents.",
    icon: Upload,
    place: "lg:col-start-4 lg:row-start-1",
    line: "edge",
    turn: "down",
  },
  {
    no: "05",
    title: "Interaction or Assessment",
    text: "Participate in an interaction or assessment, where applicable.",
    icon: Users,
    place: "lg:col-span-2 lg:col-start-3 lg:row-start-2",
    line: "edge",
    turn: "up",
  },
  {
    no: "06",
    title: "Admission Confirmation",
    text: "Receive confirmation regarding your child's admission.",
    icon: CheckSquare,
    place: "lg:col-start-2 lg:row-start-2",
    line: "arrow-left",
  },
  {
    no: "07",
    title: "Complete Enrolment",
    text: "Complete the necessary enrolment formalities to begin your journey at Auren.",
    icon: Flag,
    place: "lg:col-start-1 lg:row-start-2",
    line: "arrow-left",
    final: true,
  },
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

const AdmissionsProcess: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* header */
        whenVisible(
          el.querySelector("[data-head]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
              { y: 12, opacity: 0, letterSpacing: "0.5em" },
              {
                y: 0,
                opacity: 1,
                letterSpacing: "0.22em",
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
              el.querySelectorAll("[data-fade]"),
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                delay: 0.45,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        /* each step has its own trigger */
        el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
          const q = gsap.utils.selector(step);
          whenVisible(
            step,
            () => {
              gsap.fromTo(
                step,
                { y: 32, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 1.1,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-line]"),
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 1.3,
                  delay: 0.25,
                  ease: "expo.inOut",
                },
              );
              gsap.fromTo(
                q("[data-turn]"),
                { scaleY: 0 },
                {
                  scaleY: 1,
                  duration: 1,
                  delay: 0.9,
                  ease: "expo.inOut",
                },
              );
              gsap.fromTo(
                q("[data-arrow]"),
                { opacity: 0 },
                {
                  opacity: 1,
                  duration: 0.8,
                  delay: 0.9,
                  clearProps: "opacity",
                },
              );
            },
            "top 90%",
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="process"
      className="relative scroll-mt-20 overflow-hidden bg-white"
    >
      <div className={`${CONTAINER} pt-20 pb-10`}>
        {/* Header */}
        <div
          data-head
          className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a5c14]"
            >
              The Admission Journey
            </p>
            <h2
              aria-label="Your Journey to Auren"
              className="mt-4 font-heading text-3xl sm:text-3xl font-semibold leading-[1.12] text-primary md:text-4xl lg:text-5xl"
            >
              <SplitWords text="Your Journey to Auren" />
            </h2>
            <p
              data-fade
              className="mt-3 text-[15px] text-heading-dark/75 md:text-base"
            >
              A simple, guided process to help your family take the next step.
            </p>
          </div>
          <p
            data-fade
            className="text-[9px] font-medium uppercase tracking-[0.1em] text-[#7a5c14] lg:mr-[10%] lg:pb-5"
          >
            Seven steps. One meaningful beginning.
          </p>
        </div>

        {/* Steps – snake layout on desktop, plain list below */}
        <ol className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <li
                key={s.no}
                data-step
                className={`relative lg:pb-16 lg:pr-6 ${s.place}`}
              >
                {/* head: icon, number, connector */}
                <div className="relative flex h-[78px] items-center">
                  <span
                    className={`flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full ${
                      s.final
                        ? "bg-primary text-secondary"
                        : "bg-[#f3f1ea] text-primary"
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.5} />
                  </span>

                  <span
                    data-line
                    aria-hidden="true"
                    className={`absolute left-[78px] top-1/2 hidden h-px origin-left bg-black/30 ${
                      s.line === "none"
                        ? "lg:hidden"
                        : "lg:block lg:w-[calc(100%-78px+1.5rem)]"
                    }`}
                  />

                  <span className="relative z-10 ml-3 bg-white px-1.5 font-heading text-xl font-light text-[#7a5c14] lg:bg-white">
                    {s.no}
                  </span>

                  {s.line === "arrow-right" && (
                    <span
                      data-arrow
                      aria-hidden="true"
                      className="absolute right-[10%] top-1/2 z-10 hidden -translate-y-[calc(50%+3px)] bg-white px-1 text-[#7a5c14] lg:block"
                    >
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </span>
                  )}
                  {s.line === "arrow-left" && (
                    <span
                      data-arrow
                      aria-hidden="true"
                      className="absolute right-[10%] top-1/2 z-10 hidden -translate-y-[calc(50%+3px)] bg-white px-1 text-[#7a5c14] lg:block"
                    >
                      <ArrowLeft size={16} strokeWidth={1.5} />
                    </span>
                  )}
                </div>

                {/* body */}
                <h3 className="mt-7 font-heading text-xl font-bold leading-snug text-primary md:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-5 max-w-[300px] text-[15px] leading-[1.85] text-heading-dark/75">
                  {s.text}
                </p>

                {/* turn connector at the right edge (desktop) */}
                {s.turn === "down" && (
                  <span
                    data-turn
                    aria-hidden="true"
                    className="absolute bottom-0 right-[-1px] top-[39px] z-0 hidden w-px origin-top bg-black/30 lg:block"
                  />
                )}
                {s.turn === "up" && (
                  <span
                    data-turn
                    aria-hidden="true"
                    className="absolute right-[-1px] top-0 z-0 hidden h-[39px] w-px origin-bottom bg-black/30 lg:block"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default AdmissionsProcess;
