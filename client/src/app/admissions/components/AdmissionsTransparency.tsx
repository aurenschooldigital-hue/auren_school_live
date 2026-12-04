"use client";

import React, { useRef } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Hourglass,
  ShieldCheck,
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

const HEADING = "A Clear Beginning. A Confident Future.";

type Card = {
  label: string;
  title: string;
  lines?: string[];
  list?: { icon: LucideIcon; text: string }[];
  note: { icon: LucideIcon; text: string };
  bold?: boolean;
};

/* TODO: confirm all statements with the approved school copy */
const CARDS: Card[] = [
  {
    label: "Admission Scope",
    title: "Pre-KG to Grade 8",
    lines: [
      "Proposed entry levels across early years, primary and middle school.",
      "Admissions subject to statutory approvals and operational readiness.",
    ],
    note: {
      icon: Users,
      text: "Capped cohort sizes for bespoke faculty mentoring",
    },
  },
  {
    label: "Session Horizon",
    title: "ACADEMIC SESSION 2027–28",
    lines: [
      "Preparing for a new academic journey with meaningful learning experiences.",
      "Admission timelines will be announced officially.",
    ],
    note: {
      icon: Clock,
      text: "Public notifications published immediately upon gazetting",
    },
  },
  {
    label: "Our Approach",
    title: "Holistic Learning",
    bold: true,
    list: [
      {
        icon: CheckCircle2,
        text: "Academic excellence, creativity, values and future-ready skills.",
      },
      {
        icon: CheckCircle2,
        text: "Child-centred educational philosophy.",
      },
      {
        icon: Hourglass,
        text: "Affiliation document clearances in administrative review",
      },
    ],
    note: {
      icon: ShieldCheck,
      text: "Compliance-first governance philosophy",
    },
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

const AdmissionsTransparency: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        whenVisible(
          el.querySelector("[data-head]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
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
              el.querySelector("[data-intro]"),
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        /* cards → one trigger for the row */
        whenVisible(
          el.querySelector("[data-grid]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-reveal]"),
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.14,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-topbar]"),
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.2,
                stagger: 0.14,
                delay: 0.2,
                ease: "expo.inOut",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-inner]"),
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.05,
                delay: 0.4,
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
      <div className={`${CONTAINER} py-16`}>
        {/* Header */}
        <div
          data-head
          className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)]"
        >
          <div>
            <p
              data-eyebrow
              className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7a5c14] sm:text-[11px]"
            >
              <ClipboardList size={16} className="shrink-0" />
              Institutional Transparency
            </p>
            <h2
              aria-label={HEADING}
              className="mt-2 font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-primary md:text-4xl lg:text-5xl"
            >
              <SplitWords text={HEADING} />
            </h2>
          </div>
          <p
            data-intro
            className="max-w-md text-[13px] leading-[1.75] text-heading-dark/70 lg:justify-self-end"
          >
            Explore our proposed academic entry levels, admission timelines and
            institutional readiness as we prepare to welcome our first learners.
          </p>
        </div>

        {/* Cards */}
        <ul
          data-grid
          className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-10"
        >
          {CARDS.map((c) => {
            const NoteIcon = c.note.icon;

            return (
              <li
  key={c.label}
  data-reveal
  className={`flex ${
    CARDS.length % 2 !== 0 && c === CARDS[CARDS.length - 1]
      ? "md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full"
      : ""
  }`}
>
                <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-[4px] bg-white px-6 pb-6 pt-8 shadow-[0_6px_22px_-16px_rgba(10,33,72,0.3)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(10,33,72,0.35)] sm:px-7">
                  <span
                    data-topbar
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] origin-left bg-[#fdd58b]"
                  />

                  <p
                    data-inner
                    className="text-[10px] font-bold uppercase tracking-[0.1em] text-heading-dark/80"
                  >
                    {c.label}
                  </p>
                  <h3
                    data-inner
                    className={`mt-5 font-heading text-2xl text-primary ${
                      c.bold ? "font-bold" : "font-medium"
                    }`}
                  >
                    {c.title}
                  </h3>

                  {c.lines && (
                    <div className="mt-2 max-w-sm space-y-0.5 text-[13px] leading-[1.55] text-heading-dark/75">
                      {c.lines.map((l) => (
                        <p key={l} data-inner>
                          {l}
                        </p>
                      ))}
                    </div>
                  )}

                  {c.list && (
                    <ul className="mt-3 space-y-2.5">
                      {c.list.map((it) => {
                        const Icon = it.icon;
                        return (
                          <li
                            key={it.text}
                            data-inner
                            className="flex items-start gap-2 text-[13px] leading-snug text-heading-dark/75"
                          >
                            <Icon
                              size={14}
                              className="mt-0.5 shrink-0 text-[#7a5c14]"
                            />
                            {it.text}
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  <div
                    data-inner
                    className="mt-auto flex items-center gap-2.5 rounded-[3px] bg-[#f4f3ee] px-3 py-2.5 text-[12.5px] text-heading-dark/85"
                  >
                    <NoteIcon size={15} className="shrink-0 text-[#7a5c14]" />
                    {c.note.text}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default AdmissionsTransparency;
