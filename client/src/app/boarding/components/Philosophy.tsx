"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Ethos = cloudinary.boardings.ethos;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const CARD_BASE =
  "group relative flex flex-col overflow-hidden border-t-2 bg-white p-6 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.45)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-30px_rgba(10,33,72,0.4)] sm:p-7";

const TALL = [
  {
    n: "01",
    tag: "Community",
    t: "Belonging",
    d: "A welcoming community where each student finds their voice, authentic friendships, and a deep sense of security from day one.",
    foot: "Fostering mutual safety & warmth",
    border: "border-secondary",
  },
  {
    n: "02",
    tag: "Autonomy",
    t: "Independence",
    d: "Everyday opportunities to practice thoughtful self-governance, time mindfulness, and personal responsibility within guided boundaries.",
    foot: "Self-regulation & purpose",
    border: "border-heading-dark",
  },
];

const SIDE = [
  {
    n: "03",
    tag: "Fellowship",
    t: "Friendship",
    d: "Shared evening conversations, mutual respect, and collaborative living that nurture bonds outlasting school years.",
    border: "border-secondary",
  },
  {
    n: "04",
    tag: "Character",
    t: "Growth",
    d: "A holistic sanctuary supporting young scholars as they evolve emotionally, socially, and intellectually.",
    border: "border-heading-dark",
  },
];

const Philosophy: React.FC = () => {
  const root = useRef<HTMLElement>(null);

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
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.9");

        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.3,
            stagger: 0.14,
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.from("[data-inner]", {
          y: 18,
          opacity: 0,
          duration: 1,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });

        gsap.fromTo(
          "[data-photo-img]",
          { scale: 1.25 },
          {
            scale: 1,
            duration: 2,
            ease: "power4.out",
            scrollTrigger: { trigger: "[data-grid]", start: "top 80%" },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-section">
      <div className={`${CONTAINER} py-20`}>
        <div
          data-head-wrap
          className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-12"
        >
          <div>
            <p
              data-eyebrow
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
            >
              {/* <span
                aria-hidden="true"
                className="h-px w-6 bg-secondary sm:w-8"
              /> */}
              01 / Foundational Ethos
            </p>
            <h2
              aria-label="The Meaning of Home."
              className="mt-3 max-w-md font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <SplitWords text="The Meaning of Home." />
            </h2>
          </div>
          <p
            data-fade
            className="max-w-2xl font-heading text-lg leading-[1.55] text-heading-dark md:text-xl lg:pt-6"
          >
            “More than a place to stay—a meaningful residential experience
            creates opportunities for connection, confidence, responsibility and
            personal growth.”
          </p>
        </div>

        <div
          data-grid
          className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-3"
        >
          {/* 01 + 02 : tall cards */}
          {TALL.map((c) => (
            <article
              key={c.n}
              data-card
              className={`${CARD_BASE} ${c.border} lg:row-span-2 lg:min-h-[435px]`}
            >
              <div data-inner className="flex items-start justify-between">
                <span className="font-heading text-4xl text-secondary/45">
                  {c.n}
                </span>
                <span className="pt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-heading-dark/70">
                  {c.tag}
                </span>
              </div>
              <h3
                data-inner
                className="mt-5 font-heading text-2xl font-normal text-heading-dark"
              >
                {c.t}
              </h3>
              <p
                data-inner
                className="mt-3 max-w-[300px] text-[13px] leading-[1.85] text-heading-dark/75"
              >
                {c.d}
              </p>
              <p
                data-inner
                className="mt-auto border-t border-black/[0.08] pt-4 text-[10px] font-semibold tracking-[0.06em] text-heading-dark/70"
              >
                <span className="block h-10" />
                {c.foot}
              </p>
            </article>
          ))}

          {/* Image */}
          <figure
            data-card
            className="relative min-h-[380px] overflow-hidden sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-0"
          >
            <div data-photo-img className="absolute inset-0 will-change-transform">
              <Image
                src={Ethos}
                alt="Students in school uniform sketching flowers together in a garden courtyard"
                fill
                sizes="(min-width:1280px) 340px, (min-width:1024px) 24vw, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 text-white">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#eadfc0]">
                Observation
              </span>
              <span className="mt-0.5 block font-heading text-lg">
                Patience &amp; Habit
              </span>
            </figcaption>
          </figure>

          {/* 03 + 04 */}
          {SIDE.map((c) => (
            <article
              key={c.n}
              data-card
              className={`${CARD_BASE} ${c.border} justify-center`}
            >
              <div data-inner className="flex items-start justify-between">
                <span className="font-heading text-4xl text-secondary/45">
                  {c.n}
                </span>
                <span className="pt-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-heading-dark/70">
                  {c.tag}
                </span>
              </div>
              <h3
                data-inner
                className="mt-3 font-heading text-xl font-normal text-heading-dark"
              >
                {c.t}
              </h3>
              <p
                data-inner
                className="mt-2 text-xs leading-[1.8] text-heading-dark/75"
              >
                {c.d}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
