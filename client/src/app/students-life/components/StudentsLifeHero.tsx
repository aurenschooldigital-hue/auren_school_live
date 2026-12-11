"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Hero = cloudinary.studentsLife.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const STATS = [
  { label: "Pastoral Model", value: "Day & Residential Care" },
  { label: "Demographic", value: "Co-Educational Community" },
  { label: "Sanctuary", value: "A Thoughtfully Planned Campus" },
  { label: "Mentorship", value: "Guidance & Student Support" },
];

/*
  Animation rules used in this file (and the others in this page):
  - content is visible by default; it is only hidden at the moment its
    trigger fires (fromTo inside onEnter) → can never get stuck invisible
  - GSAP never animates an element that also has a CSS transition
  - every below-the-fold block has its own ScrollTrigger (once: true)
  - reveal + parallax live on different elements, clearProps after reveal
*/
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const StudentsLifeHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* above the fold → plays on load */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            "[data-word]",
            { yPercent: 120, rotateZ: 3 },
            { yPercent: 0, rotateZ: 0, duration: 1.2, stagger: 0.06 },
          )
          .fromTo(
            "[data-fade]",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            "-=0.8",
          );

        /* image card → own trigger */
        const card = el.querySelector<HTMLElement>("[data-card]");
        whenVisible(
          card,
          () => {
            gsap.fromTo(
              card,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-zoom]"),
              { scale: 1.12 },
              { scale: 1, duration: 1.8, ease: "power2.out" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-stat]"),
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 96%",
        );

        if (card) {
          gsap.fromTo(
            "[data-parallax]",
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        }

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const goTo = (e: React.MouseEvent) => {
    e.preventDefault();
    document
      .getElementById("school-life")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-20 pb-10`}>
        <h1
          aria-label="Where Friendship, Belonging, and Purpose Flourish."
          className="max-w-4xl font-heading text-3xl sm:text-3xl font-normal leading-[1.12] text-heading-dark md:text-4xl lg:text-5xl xl:text-6xl"
        >
          <SplitWords text="Where Friendship, Belonging, and" />{" "}
          <span className="italic text-secondary">
            <SplitWords text="Purpose Flourish." />
          </span>
        </h1>

        <p
          data-fade
          className="mt-6 max-w-xl text-[15px] leading-[1.8] text-heading-dark/70"
        >
          The student experience at AUREN extends far beyond academic
          achievement. It is defined by everyday moments of friendship, shared
          discovery, personal reflection, and the quiet confidence that comes
          from being known, respected, and valued.
        </p>

        {/* Image card */}
        <div
          data-card
          className="relative mt-8 overflow-hidden rounded-[4px] shadow-[0_40px_80px_-40px_rgba(10,33,72,0.55)]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[1025/470]">
            <div
              data-parallax
              className="absolute inset-x-0 -top-[8%] h-[116%]"
            >
              <div data-zoom className="absolute inset-0">
                <Image
                  src={Hero}
                  alt="Students gathered on brick steps in the communal amphitheatre during morning assembly"
                  fill
                  priority
                  sizes="(min-width:1280px) 1360px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* <span className="absolute left-3 top-3 bg-heading-dark px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-secondary sm:text-[9px]">
              Communal Amphitheatre · Morning Assembly · 14.47° N, 78.82° E
            </span> */}
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-5 bg-heading-dark px-5 py-5 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid-cols-4 lg:bg-heading-dark/95">
            {STATS.map((s) => (
              <li
                key={s.label}
                data-stat
                className="border-l border-secondary/70 pl-3"
              >
                <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-secondary">
                  {s.label}
                </p>
                <p className="mt-1.5 font-heading text-[13px] text-white sm:text-[15px]">
                  {s.value}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div data-fade className="mt-8 flex flex-wrap gap-3">
          <a
            href="#school-life"
            onClick={goTo}
            className="group relative inline-flex items-center overflow-hidden bg-heading-dark px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
          >
            <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
              Discover the Student Experience
            </span>
          </a>
          <Link
            href="/boarding"
            className="group relative inline-flex items-center gap-2 overflow-hidden border border-black/15 bg-white px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-heading-dark"
          >
            <span className="absolute inset-0 translate-y-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative transition-colors duration-500 group-hover:text-white">
              Explore Pastoral Care ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StudentsLifeHero;
