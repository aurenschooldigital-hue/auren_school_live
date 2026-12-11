"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import { Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";

const Tall = cloudinary.studentsLife.tableOne;
const ThinkingOne = cloudinary.studentsLife.tableTwo;
const ThinkingTwo = cloudinary.studentsLife.tableThree;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "School Is More Than the Timetable.";

const SMALL: {
  kicker: string;
  text: string;
  src: ImageProps["src"];
  alt: string;
  offset: boolean;
  speed: number;
}[] = [
  {
    kicker: "Thinking & Discovery",
    text: "Encouraging imagination, curiosity and the freedom to approach ideas in different ways.",
    src: ThinkingOne,
    alt: "Students assembling a small robot together at a workshop table",
    offset: false,
    speed: 3,
  },
  {
    kicker: "Thinking & Discovery",
    text: "Developing the habit of exploring possibilities, understanding challenges and finding thoughtful solutions.",
    src: ThinkingTwo,
    alt: "Children building with wooden blocks while a teacher looks on",
    offset: true,
    speed: -3,
  },
];

const MINI = [
  {
    title: "Individual Growth",
    text: "Recognising every learner's abilities, interests, needs and individual pace.",
    gold: false,
  },
  {
    title: "Whole-Child Development",
    text: "Valuing intellectual, physical, emotional, social and ethical growth.",
    gold: true,
  },
];

const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const StudentsLifeTimetable: React.FC = () => {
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
            el.querySelectorAll("[data-word]"),
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.05,
              ease: "power3.out",
            },
          );
        });

        /* intro paragraph */
        whenVisible(el.querySelector("[data-intro]"), () => {
          gsap.fromTo(
            el.querySelector("[data-intro]"),
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        });

        /* each image card / panel reveal */
        el.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node) => {
          whenVisible(
            node,
            () => {
              gsap.fromTo(
                node,
                { y: 36, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 1,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
            "top 92%",
          );
        });

        /* mini cards inside the panel */
        whenVisible(el.querySelector("[data-panel]"), () => {
          gsap.fromTo(
            el.querySelectorAll("[data-mini]"),
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              delay: 0.25,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      /* subtle parallax on small collage cards only (keeps tall left card height-locked) */
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          el.querySelectorAll<HTMLElement>("[data-float]").forEach((node) => {
            const s = Number(node.dataset.speed ?? 3);
            gsap.fromTo(
              node,
              { yPercent: -s },
              {
                yPercent: s,
                ease: "none",
                scrollTrigger: {
                  trigger: node,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2,
                },
              },
            );
          });
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="school-life"
      className="relative scroll-mt-20 overflow-hidden bg-white"
    >
      <div className={`${CONTAINER} pt-10 pb-20`}>
        <h2
          data-head
          aria-label={HEADING}
          className="mx-auto max-w-2xl text-center font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
        >
          <SplitWords text={HEADING} />
        </h2>

        {/* Stretches left tall image to match exact right column height across lg, xl, 2xl */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10 xl:gap-12">
          {/* ---------- Left : tall image ---------- */}
          <div className="relative flex flex-col">
            <div data-reveal className="flex flex-1 flex-col">
              <figure className="group relative flex flex-1 flex-col overflow-hidden rounded-lg border border-black/[0.06] bg-white p-1.5 shadow-[0_26px_50px_-34px_rgba(10,33,72,0.5)]">
                <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-[6px] lg:aspect-auto lg:min-h-[480px]">
                  <Image
                    src={Tall}
                    alt="Students and a teacher in a relaxed circle discussing ideas in a bright classroom"
                    fill
                    unoptimized
                    sizes="(min-width:1280px) 600px, (min-width:1024px) 42vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-heading-dark/85 via-heading-dark/45 to-transparent" />
                  <figcaption className="absolute inset-x-5 bottom-5">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
                      Collaboration &amp; Connection
                    </p>
                    <p className="mt-1.5 font-heading text-lg font-semibold leading-snug text-white sm:text-xl">
                      Every interaction offers an opportunity to listen, share
                      ideas and learn from one another.
                    </p>
                  </figcaption>
                </div>
              </figure>
            </div>

            <span
              aria-hidden="true"
              className="absolute -top-3 right-5 z-10 flex size-8 items-center justify-center rounded-md bg-[#7a5c14] text-white shadow-md"
            >
              <Users size={15} />
            </span>
          </div>

          {/* ---------- Right ---------- */}
          <div className="flex flex-col justify-between">
            <div>
              <p
                data-intro
                className="mx-auto max-w-3xl text-center text-[14.5px] leading-[1.85] text-heading-dark/70"
              >
                School is a place to discover interests, develop friendships,
                explore ideas, and grow into an individual with confidence,
                curiosity, and character. At AUREN, student life extends beyond
                academic learning to embrace the many experiences that shape a
                child&apos;s journey.
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-5">
                {SMALL.map((s) => (
                  <div
                    key={s.text}
                    data-float
                    data-speed={s.speed}
                    className={s.offset ? "sm:mt-8" : ""}
                  >
                    <div data-reveal>
                      <figure className="group relative overflow-hidden rounded-lg border border-black/[0.06] bg-white p-1.5 shadow-[0_22px_44px_-30px_rgba(10,33,72,0.5)]">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] lg:aspect-[5/4] xl:aspect-[4/3]">
                          <Image
                            src={s.src}
                            alt={s.alt}
                            fill
                            unoptimized
                            sizes="(min-width:1280px) 360px, (min-width:640px) 30vw, 100vw"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-heading-dark/85 to-transparent" />
                          <figcaption className="absolute inset-x-3 bottom-3">
                            <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-secondary">
                              {s.kicker}
                            </p>
                            <p className="mt-1 font-heading text-[12px] leading-snug text-white">
                              {s.text}
                            </p>
                          </figcaption>
                        </div>
                      </figure>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel — Stacks on lg (1024px) so mini cards never overflow; side-by-side on xl+ */}
            <div
              data-panel
              data-reveal
              className="mt-8 grid items-center gap-5 rounded-xl bg-[#eeece5] p-5 sm:p-6 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]"
            >
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#7a5c14]">
                  A Day of Discovery
                </p>
                <h3 className="mt-2 font-heading text-xl font-normal text-heading-dark md:text-2xl">
                  Learning Beyond Lessons
                </h3>
                <p className="mt-2 max-w-md text-[12.5px] leading-[1.75] text-heading-dark/65">
                  A learning experience shaped by curiosity, participation,
                  exploration, meaningful interaction, and opportunities to
                  discover new ideas.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {MINI.map((m) => (
                  <div
                    key={m.title}
                    data-mini
                    className="flex flex-col justify-center rounded-md bg-white p-4 text-center shadow-[0_2px_10px_-8px_rgba(10,33,72,0.4)]"
                  >
                    <p
                      className={`font-heading text-[12px] font-bold uppercase leading-snug break-words ${
                        m.gold ? "text-[#7a5c14]" : "text-heading-dark"
                      }`}
                    >
                      {m.title}
                    </p>
                    <p className="mt-2.5 text-[11px] leading-[1.6] text-heading-dark/65">
                      {m.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentsLifeTimetable;