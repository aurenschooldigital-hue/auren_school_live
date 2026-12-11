"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: replace answers with approved school copy */
const FAQS = [
  {
    q: "What are the best schools in Kadapa for future-ready education?",
    a: "AUREN International School, Kadapa is a new-age school focused on meaningful, experiential, and future-ready learning. The school aims to develop curiosity, creativity, critical thinking, communication, collaboration, and strong values alongside academic learning.",
  },
  {
    q: "Is AUREN International School a CBSE school in Kadapa?",
    a: "AUREN International School is being developed with a CBSE-aligned approach, incorporating the principles of NEP 2020 and the National Curriculum Framework (NCF). The learning approach focuses on conceptual understanding, experiential learning, competency development, and holistic growth.",
  },
  {
    q: "Where is AUREN International School located in Kadapa?",
    a: "AUREN International School is located in Kadapa, Andhra Pradesh, and is being developed as a future-focused learning environment for children. Parents can contact the school for location details, campus visits, and admission enquiries.",
  },
  {
    q: "When will AUREN International School start admissions?",
    a: "AUREN International School is preparing to welcome students for the Academic Year 2027–28. Parents interested in admissions can contact the school for information about available grades, eligibility, application procedures, and important admission dates.",
  },
  {
    q: "Why should parents choose AUREN International School in Kadapa?",
    a: "AUREN focuses on more than academic performance. Its approach brings together academic foundations, experiential learning, creativity, technology, values, communication, collaboration, and future-ready skills to help children become confident and capable learners prepared for an evolving world.",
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

/* ------------------------------------------------------------------ */
/*  Accordion item – height is animated by GSAP only (no CSS height    */
/*  transition on the panel, so the two never fight).                  */
/* ------------------------------------------------------------------ */
const FaqItem: React.FC<{
  id: string;
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}> = ({ id, q, a, open, onToggle }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.killTweensOf(panel);

    if (open) {
      gsap.fromTo(
        panel,
        { height: 0 },
        {
          height: "auto",
          duration: reduce ? 0 : 0.7,
          ease: "power3.out",
          onComplete: () => ScrollTrigger.refresh(),
        },
      );
      const inner = panel.firstElementChild;
      if (inner && !reduce) {
        gsap.fromTo(
          inner,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
        );
      }
    } else {
      gsap.to(panel, {
        height: 0,
        duration: reduce ? 0 : 0.45,
        ease: "power3.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
  }, [open]);

  return (
    <li data-reveal>
      <div
        className={`overflow-hidden rounded-lg bg-white transition-shadow duration-500 ${
          open
            ? "shadow-[0_22px_40px_-26px_rgba(10,33,72,0.4)]"
            : "shadow-[0_2px_8px_-5px_rgba(10,33,72,0.25)] hover:shadow-[0_16px_30px_-22px_rgba(10,33,72,0.35)]"
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
        >
          <span
            className={`font-heading text-base font-medium leading-snug transition-colors duration-300 sm:text-lg ${
              open ? "text-[#7a5c14]" : "text-heading-dark"
            }`}
          >
            {q}
          </span>
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center text-heading-dark transition-transform duration-500 ${
              open ? "rotate-180" : ""
            }`}
          >
            <ChevronDown size={18} />
          </span>
        </button>

        <div
          id={`${id}-panel`}
          ref={panelRef}
          role="region"
          aria-hidden={!open}
          className="h-0 overflow-hidden"
        >
          <div className="px-5 pb-6 sm:px-7">
            <div className="mb-4 h-px w-full bg-secondary/40" />
            <p className="max-w-3xl text-sm leading-[1.85] text-heading-dark/75">
              {a}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};

const AdmissionsFaq: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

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
              { y: 12, opacity: 0, letterSpacing: "0.5em" },
              {
                y: 0,
                opacity: 1,
                letterSpacing: "0.24em",
                duration: 1.3,
                ease: "power4.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-title]"),
              { yPercent: 110 },
              {
                yPercent: 0,
                duration: 1.2,
                delay: 0.1,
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
                delay: 0.45,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        whenVisible(
          el.querySelector("[data-list]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-reveal]"),
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.09,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 90%",
        );

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="faq" className="relative scroll-mt-20 bg-[#f4f3ee]">
      <div className={`${CONTAINER} py-20`}>
        <div data-head className="mx-auto max-w-3xl text-center">
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7a5c14]"
          >
            Answers for Families
          </p>
          <h2 className="mt-2 font-heading text-3xl sm:text-3xl font-semibold leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl">
            <span className="block overflow-hidden pb-[0.14em]">
              <span data-title className="block will-change-transform">
                Frequently Asked Questions
              </span>
            </span>
          </h2>
          <p
            data-sub
            className="mt-2 text-sm leading-relaxed text-heading-dark/70"
          >
            Clarity on common institutional inquiries during our pre-launch
            developmental phase.
          </p>
        </div>

        <ul
          data-list
          className="mx-auto mt-10 max-w-[895px] space-y-2 md:mt-12"
        >
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              id={`adm-faq-${i}`}
              q={f.q}
              a={f.a}
              open={openIdx === i}
              onToggle={() => setOpenIdx((cur) => (cur === i ? null : i))}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AdmissionsFaq;
