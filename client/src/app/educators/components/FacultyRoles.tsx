"use client";

import React, { useRef } from "react";
import {
  HandHelping,
  HeartHandshake,
  Network,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Not Just Teachers. Learning Partners.";

type Role = {
  numeral: string;
  title: string;
  text: string;
  tag: string;
  icon: LucideIcon;
  tone: "gold" | "navy";
};

const ROLES: Role[] = [
  {
    numeral: "I",
    title: "Facilitators",
    text: "Educators create purposeful learning experiences that encourage children to explore, think independently, and build their own understanding.",
    tag: "Guiding Discovery & Synthesis",
    icon: Network,
    tone: "gold",
  },
  {
    numeral: "II",
    title: "Mentors",
    text: "Educators provide thoughtful guidance and support, helping children overcome challenges, build positive habits, and grow in confidence.",
    tag: "Individualised Pastoral Support",
    icon: HandHelping,
    tone: "navy",
  },
  {
    numeral: "III",
    title: "Learning Partners",
    text: "Educators create a collaborative environment where questions, ideas, and meaningful dialogue shape learning.",
    tag: "Reciprocal Intellectual Growth",
    icon: HeartHandshake,
    tone: "gold",
  },
];

/* content stays visible until its trigger fires – see FacultyHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const FacultyRoles: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* heading */
        whenVisible(el.querySelector("[data-head]"), () => {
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
        });

        /* cards → one trigger for the whole row */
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
              el.querySelectorAll("[data-numeral]"),
              { yPercent: 100, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.14,
                delay: 0.3,
                ease: "power4.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-rule]"),
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.2,
                stagger: 0.14,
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
    <section
      ref={root}
      id="roles"
      className="relative scroll-mt-20 bg-[#f4f3ee]"
    >
      <div className={`${CONTAINER} py-20`}>
        <div data-head>
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.24em] text-secondary sm:text-[11px]"
          >
            Role Architecture
          </p>
          <h2
            aria-label={HEADING}
            className="mt-3 font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-primary md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>
          <p
            data-intro
            className="mt-4 max-w-5xl text-[15px] leading-[1.85] text-heading-dark/75 md:text-base"
          >
            At AUREN, the role of an educator extends beyond delivering a
            curriculum. It involves understanding how children think,
            recognising their individual learning needs and creating the
            conditions in which meaningful learning can take place. Our
            educational approach recognises three interconnected roles that
            contribute to a supportive and engaging learning environment.
          </p>
        </div>

        <ul
          data-grid
          className="mt-8 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {ROLES.map((r) => {
            const Icon = r.icon;
            const gold = r.tone === "gold";
            return (
              <li
                key={r.title}
                data-reveal
                className={`flex ${
                  ROLES.length % 2 !== 0 && r === ROLES[ROLES.length - 1]
                    ? "md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full"
                    : ""
                }`}
              >
                <article
                  className={`group relative flex h-full w-full flex-col border bg-white p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-32px_rgba(10,33,72,0.4)] sm:p-8 lg:px-10 lg:py-9 ${
                    gold ? "border-secondary" : "border-primary"
                  }`}
                >
                  <span className="block overflow-hidden">
                    <span
                      data-numeral
                      className={`block font-heading text-5xl font-light leading-none md:text-6xl ${
                        gold ? "text-secondary/35" : "text-[#b4bccf]"
                      }`}
                    >
                      {r.numeral}
                    </span>
                  </span>

                  <h3 className="mt-4 flex items-center gap-3 font-heading text-xl font-medium text-primary md:text-2xl">
                    <Icon
                      size={18}
                      className={`shrink-0 transition-transform duration-500 group-hover:scale-110 ${
                        gold ? "text-secondary" : "text-primary"
                      }`}
                    />
                    {r.title}
                  </h3>

                  <p className="mt-4 max-w-md text-[14.5px] leading-[1.7] text-heading-dark/75">
                    {r.text}
                  </p>

                  <div className="relative mt-auto pt-7">
                    <span
                      data-rule
                      className="absolute left-0 top-0 h-px w-full origin-left bg-black/[0.08]"
                    />
                    <p className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.08em] text-primary/65">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          gold ? "bg-secondary" : "bg-primary"
                        }`}
                      />
                      {r.tag}
                    </p>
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

export default FacultyRoles;
