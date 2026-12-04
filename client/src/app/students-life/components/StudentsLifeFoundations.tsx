"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import {
  BookOpen,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Lightbulb,
  Palette,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
// import { SplitWords } from "@/components/ui/SplitText";
const StrandOne = cloudinary.studentsLife.experienceOne;
const StrandTwo = cloudinary.studentsLife.experienceTwo;
const StrandThree = cloudinary.studentsLife.experienceThree;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Three Foundations of a Meaningful School Life.";

type FloatCard =
  | { kind: "quote"; text: string; by: string }
  | { kind: "note"; kicker: string; text: string }
  | { kind: "values"; title: string; lines: string[] };

type Strand = {
  no: string;
  title: string;
  paragraphs: string[];
  points: { icon: LucideIcon; label: string }[];
  src: ImageProps["src"];
  alt: string;
  float: FloatCard;
  reverse: boolean;
};

const STRANDS: Strand[] = [
  {
    no: "Strand 01",
    title: "Inquiry & Intellectual Curiosity.",
    paragraphs: [
      "Auren's learning philosophy values curiosity as the starting point of understanding. Children should be encouraged to ask questions, investigate ideas, connect concepts and develop the confidence to think independently.",
      "Technology can expand what children explore, but curiosity, independent thinking and responsible judgement must guide how it is used. The vision brings human intelligence and Artificial Intelligence together thoughtfully.",
      "From asking the first question to developing an independent perspective, curiosity makes learning meaningful.",
    ],
    points: [
      { icon: BookOpen, label: "Inquiry and Observation" },
      { icon: FlaskConical, label: "Critical Thinking" },
      { icon: Lightbulb, label: "Interdisciplinary Exploration" },
    ],
    src: StrandOne,
    alt: "Students and a teacher studying together in a library with a whiteboard of equations",
    float: {
      kind: "quote",
      text: "“Here, curiosity is treated not as a distraction, but as the primary engine of intellect.”",
      by: "— The Auren Philosophy",
    },
    reverse: false,
  },
  {
    no: "Strand 02",
    title: "Creative Expression & Physical Growth.",
    paragraphs: [
      "A meaningful education recognises the importance of imagination, expression, movement and wellbeing. At AUREN, children have opportunities to discover interests, develop creativity, and understand the value of physical and emotional balance.",
      "Every child deserves the opportunity to explore their strengths, express their individuality, and develop confidence through meaningful experiences.",
    ],
    points: [
      { icon: Palette, label: "Imagination and Expression" },
      { icon: Sparkles, label: "Creative Exploration" },
      { icon: HeartPulse, label: "Physical and Emotional Wellbeing" },
    ],
    src: StrandTwo,
    alt: "Students painting at easels in a bright art studio overlooking green hills",
    float: {
      kind: "note",
      kicker: "Imagination & Wellbeing",
      text: "The philosophy values creativity, expression, movement and emotional balance.",
    },
    reverse: true,
  },
  {
    no: "Strand 03",
    title: "Belonging, Wellbeing & Character.",
    paragraphs: [
      "A positive learning community grows through relationships, mutual respect, and shared responsibility. AUREN values empathy, collaboration, ethical awareness, and a sense of belonging as essential parts of growing.",
      "Learning to understand ourselves and respect others is an essential part of growing. Our approach encourages a safe, supportive culture where teachers act as facilitators, mentors, and learning partners.",
    ],
    points: [
      { icon: Users, label: "Respect and Empathy" },
      { icon: Utensils, label: "Collaboration and Friendship" },
      { icon: HeartHandshake, label: "Responsibility and Citizenship" },
    ],
    src: StrandThree,
    alt: "Students and a teacher sharing a meal around a long wooden table",
    float: {
      kind: "values",
      title: "Shared Human Values",
      lines: ["Respect, integrity and responsibility", "A sense of belonging"],
    },
    reverse: false,
  },
];

/* content stays visible until its trigger fires – see StudentsLifeHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const FloatingCard: React.FC<{ card: FloatCard }> = ({ card }) => {
  if (card.kind === "quote") {
    return (
      <div className="mx-3 -mt-5 max-w-[320px] bg-primary p-5 text-white shadow-[0_26px_44px_-22px_rgba(10,33,72,0.7)] lg:absolute lg:-bottom-9 lg:-left-8 lg:mx-0 lg:mt-0">
        <p className="font-heading text-[15px] italic leading-snug">
          {card.text}
        </p>
        <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-secondary">
          {card.by}
        </p>
      </div>
    );
  }
  if (card.kind === "note") {
    return (
      <div className="mx-3 -mt-5 max-w-[320px] bg-[#e6e3dc] p-4 shadow-[0_20px_36px_-22px_rgba(10,33,72,0.45)] lg:absolute lg:-top-7 lg:right-6 lg:mx-0 lg:mt-0">
        <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7a5c14]">
          {card.kicker}
        </p>
        <p className="mt-1.5 text-[12.5px] leading-snug text-heading-dark/80">
          {card.text}
        </p>
      </div>
    );
  }
  return (
    <div className="mx-3 -mt-5 flex max-w-[300px] gap-3 bg-[#e9e7e1] p-4 shadow-[0_20px_36px_-22px_rgba(10,33,72,0.45)] lg:absolute lg:-bottom-6 lg:-right-4 lg:mx-0 lg:mt-0">
      <ShieldCheck size={18} className="mt-0.5 shrink-0 text-[#7a5c14]" />
      <div>
        <p className="text-[11px] font-bold text-heading-dark">{card.title}</p>
        {card.lines.map((l) => (
          <p key={l} className="mt-1 text-[11px] text-heading-dark/65">
            {l}
          </p>
        ))}
      </div>
    </div>
  );
};

const StudentsLifeFoundations: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* header */
        whenVisible(el.querySelector("[data-head-wrap]"), () => {
          gsap.fromTo(
            el.querySelectorAll("[data-head-word]"),
            { yPercent: 120, rotateZ: 3 },
            {
              yPercent: 0,
              rotateZ: 0,
              duration: 1.2,
              stagger: 0.05,
              ease: "power4.out",
            },
          );
          gsap.fromTo(
            el.querySelectorAll("[data-head-fade]"),
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        });

        /* one trigger per strand */
        el.querySelectorAll<HTMLElement>("[data-strand]").forEach((strand) => {
          const q = gsap.utils.selector(strand);
          const reverse = strand.dataset.reverse === "true";

          whenVisible(
            strand,
            () => {
              gsap.fromTo(
                q("[data-text]"),
                { y: 30, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 1.1,
                  stagger: 0.08,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-line]"),
                { scaleX: 0 },
                { scaleX: 1, duration: 1.2, ease: "expo.inOut" },
              );
              gsap.fromTo(
                q("[data-frame]"),
                { x: reverse ? -40 : 40, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 1.3,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-zoom]"),
                { scale: 1.15 },
                { scale: 1, duration: 1.8, ease: "power2.out" },
              );
              gsap.fromTo(
                q("[data-float-card]"),
                { y: 30, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 1,
                  delay: 0.6,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
            "top 82%",
          );

          /* parallax lives on [data-img]; reveal never touches it */
          gsap.fromTo(
            q("[data-img]"),
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: strand,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="foundations" className="relative scroll-mt-20 bg-[#f4f3ee]">
      <div className={`${CONTAINER} py-12 lg:py-16`}>
        {/* Header */}
        <div
          data-head-wrap
          className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16"
        >
          <div className="max-w-3xl">
            <p
              data-head-fade
              className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
            >
              The Student Experience
            </p>
            <h2
              aria-label={HEADING}
              className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
            >
              {HEADING.split(" ").map((w, i, arr) => (
                <React.Fragment key={i}>
                  <span
                    aria-hidden="true"
                    className="inline-block overflow-hidden pb-[0.18em] align-bottom"
                  >
                    <span data-head-word className="inline-block">
                      {w}
                    </span>
                  </span>
                  {i < arr.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </h2>
          </div>
          <p
            data-head-fade
            className="max-w-md text-[14px] leading-[1.8] text-heading-dark/65 lg:pt-8"
          >
            A child&apos;s growth is shaped by more than academic achievement.
            It develops through the ability to think independently, express
            creatively, connect with others, and understand the world with
            empathy and responsibility.
          </p>
        </div>

        {/* Strands */}
        <div className="mt-10 md:mt-12 space-y-12 lg:space-y-16">
          {STRANDS.map((s) => (
            <article
              key={s.no}
              data-strand
              data-reverse={s.reverse}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12"
            >
              {/* text */}
              <div className={s.reverse ? "lg:order-2" : ""}>
                <p
                  data-text
                  className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7a5c14]"
                >
                  {s.no}
                  {/* <span
                    data-line
                    className="block h-px w-10 origin-left bg-secondary"
                  /> */}
                </p>
                <h3
                  data-text
                  className="mt-5 font-heading text-2xl font-semibold leading-tight text-heading-dark md:text-3xl"
                >
                  {s.title}
                </h3>
                <div className="mt-5 max-w-xl space-y-4">
                  {s.paragraphs.map((p) => (
                    <p
                      key={p}
                      data-text
                      className="text-[14px] leading-[1.85] text-heading-dark/70"
                    >
                      {p}
                    </p>
                  ))}
                </div>
                <ul className="mt-6 space-y-3">
                  {s.points.map((pt) => {
                    const Icon = pt.icon;
                    return (
                      <li key={pt.label} data-text>
                        <div className="group flex items-center gap-3 text-[13px] font-medium text-heading-dark">
                          <Icon
                            size={17}
                            className="shrink-0 text-[#7a5c14] transition-transform duration-300 group-hover:scale-110"
                          />
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            {pt.label}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* image + floating card */}
              <div className={`relative ${s.reverse ? "lg:order-1" : ""}`}>
                <div data-frame>
                  <figure className="group rounded-md bg-white p-2.5 shadow-[0_26px_50px_-34px_rgba(10,33,72,0.5)] sm:p-3">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px]">
                      <div
                        data-img
                        className="absolute inset-x-0 -top-[6%] h-[112%]"
                      >
                        <div data-zoom className="absolute inset-0">
                          <Image
                            src={s.src}
                            alt={s.alt}
                            fill
                            sizes="(min-width:1280px) 680px, (min-width:1024px) 50vw, 100vw"
                            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      </div>
                    </div>
                  </figure>
                </div>

                <div data-float-card>
                  <FloatingCard card={s.float} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentsLifeFoundations;
