"use client";

import React, { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const EMAIL = "admissions@aurenschool.edu.in";
const PHONE_LABEL = "+91 (08562) 294 800";
const PHONE_HREF = "tel:+9108562294800";

const FAQS = [
  {
    q: "Is hostel accommodation safe for students?",
    a: "AUREN International School places student safety and wellbeing at the centre of its residential approach, with appropriate supervision, structured routines, and a supportive living environment.",
  },
  {
    q: "What is the daily routine for hostel students?",
    a: "At AUREN International School, residential life is designed to balance study, rest, sports, recreation, creative activities, social interaction, and personal routines.",
  },
  {
    q: "Do hostel students get academic support?",
    a: "Yes. AUREN International School provides a structured environment for residential students to manage their study schedules and receive appropriate guidance and support from educators and residential staff.",
  },
  {
    q: "What facilities are available for residential students?",
    a: "AUREN International School’s residential programme is planned to provide students with comfortable living spaces and access to learning, recreational, sports, and community-oriented experiences.",
  },
  {
    q: "At what age can students join the hostel?",
    a: "Residential eligibility at AUREN International School will depend on the grades and residential programme offered for the relevant academic year. Parents can contact the admissions team for current eligibility details.",
  },
  {
    q: "Will students have time for sports and activities?",
    a: "Yes. AUREN International School aims to make residential life more than academics, with opportunities for sports, recreation, creative activities, social interaction, and meaningful experiences beyond the classroom.",
  },
];

const Faqs: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .from("[data-help]", { x: -30, opacity: 0, duration: 1.2 }, "-=0.8");

        gsap.fromTo(
          "[data-faq]",
          { y: 40, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: "[data-faqs]",
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-[#f5f5f5]">
      <div className={`${CONTAINER} py-16`}>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-14 xl:gap-20">
          {/* Left */}
          <div data-head-wrap className="lg:sticky lg:top-28">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
            >
              Inquiries &amp; Information
            </p>
            <h2
              aria-label="Questions About Residential Life?"
              className="mt-3 font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <SplitWords text="Questions About Residential Life?" />
            </h2>
            <p
              data-fade
              className="mt-5 max-w-sm text-sm leading-[1.8] text-heading-dark/75"
            >
              Find clarity on accommodations, daily rhythms, and admissions
              readiness. For specific cohort inquiries, our admissions team is
              here to assist.
            </p>

            <div
              data-help
              className="mt-7 max-w-md border-l-2 border-secondary bg-white px-5 py-4"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-heading-dark">
                Need direct consultation?
              </p>
              <p className="mt-2 text-xs leading-[1.8] text-heading-dark/75">
                Reach our admissions team via{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-medium text-secondary underline-offset-2 hover:underline"
                >
                  {EMAIL}
                </a>{" "}
                or call{" "}
                <a
                  href={PHONE_HREF}
                  className="whitespace-nowrap font-medium text-secondary underline-offset-2 hover:underline"
                >
                  {PHONE_LABEL}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Accordion */}
          <ul data-faqs className="space-y-3">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li
                  key={f.q}
                  data-faq
                  className={`bg-white shadow-[0_10px_28px_-24px_rgba(10,33,72,0.5)] transition-shadow duration-500 ${
                    isOpen
                      ? "shadow-[0_22px_40px_-28px_rgba(10,33,72,0.4)]"
                      : ""
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-heading-dark transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary md:text-lg"
                    >
                      {f.q}
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className={`shrink-0 text-secondary transition-transform duration-500 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-black/[0.06] px-5 py-4 text-[13px] leading-[1.8] text-heading-dark/75">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
