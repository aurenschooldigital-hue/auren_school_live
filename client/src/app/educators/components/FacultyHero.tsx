"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { BookOpen, Lightbulb, Sparkles, Users } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
/* TODO: point to your real asset key */
const Hero = cloudinary.oueEducators.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const STRIP = [
  { icon: Users, label: "Thoughtful Mentorship" },
  { icon: Lightbulb, label: "Inquiry-Led Teaching" },
  { icon: BookOpen, label: "A Culture of Continuous Learning" },
  { icon: Sparkles, label: "A Shared Commitment to Education" },
];

/*
  Animation rules (same as the Students Life page):
  - content is visible by default; it is only hidden at the moment its
    trigger fires (fromTo inside onEnter) → can never get stuck invisible
  - GSAP never animates an element that also has a CSS transition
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

const FacultyHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const philosophyRef = useMagnetic<HTMLAnchorElement>(0.15);
  // const rolesRef = useMagnetic<HTMLAnchorElement>(0.15);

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
            "[data-eyebrow]",
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              clearProps: "transform,opacity",
            },
          )
          .fromTo(
            "[data-eyerule]",
            { scaleX: 0 },
            { scaleX: 1, duration: 1.2, ease: "expo.inOut" },
            0,
          )
          .fromTo(
            "[data-word]",
            { yPercent: 120, rotateZ: 3 },
            { yPercent: 0, rotateZ: 0, duration: 1.2, stagger: 0.06 },
            0.1,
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
          )
          .fromTo(
            "[data-btn]",
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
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
              el.querySelectorAll("[data-strip]"),
              { y: 14, opacity: 0 },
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

  const goTo =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-20`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
          {/* Left */}
          <div>
            <p
              data-eyebrow
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-secondary sm:text-[11px]"
            >
              {/* <span
                data-eyerule
                aria-hidden="true"
                className="block h-px w-6 origin-left bg-secondary sm:w-8"
              /> */}
              Chapter 06 • Our Educators &amp; Academic Faculty
            </p>

            <h1
              aria-label="The People Behind the Way We Learn."
              className="mt-5 max-w-2xl font-heading text-3xl sm:text-3xl font-medium leading-[1.1] text-primary md:text-4xl lg:text-5xl xl:text-6xl"
            >
              <span className="block">
                <SplitWords text="The People Behind the" />
              </span>
              <span className="block">
                <SplitWords text="Way We Learn." />
              </span>
            </h1>

            <p
              data-fade
              className="mt-5 max-w-xl font-heading text-lg italic leading-[1.6] text-primary md:text-xl"
            >
              &ldquo;Teaching is not only about what a child learns. It is also
              about how a child learns.&rdquo;
            </p>
          </div>

          {/* Right */}
          <div className="lg:pt-6">
            <p
              data-fade
              className="max-w-lg text-[15px] leading-[1.8] text-heading-dark/75"
            >
              At AUREN, educators shape meaningful learning experiences by
              inspiring independent thinking, encouraging curiosity and
              recognising every child&apos;s unique potential. We value teachers
              who lead with knowledge, purpose and a passion for learning.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div data-btn>
                <a
                  // ref={philosophyRef}
                  href="#pedagogy"
                  onClick={goTo("pedagogy")}
                  className="group relative inline-flex items-center overflow-hidden bg-primary px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white"
                >
                  <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                    Explore Our Philosophy
                  </span>
                </a>
              </div>
              <div data-btn>
                <a
                  // ref={rolesRef}
                  href="#roles"
                  onClick={goTo("roles")}
                  className="group relative inline-flex items-center overflow-hidden border border-primary bg-white px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary"
                >
                  <span className="absolute inset-0 translate-y-full bg-primary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-white">
                    Meet Faculty Roles
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Image card */}
        <figure
          data-card
          className="mt-10 overflow-hidden border border-black/[0.06] bg-[#f2f4f9] pt-5 sm:pt-9"
        >
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[2.9/1]">
              <div
                data-parallax
                className="absolute inset-x-0 -top-[8%] h-[116%]"
              >
                <div data-zoom className="absolute inset-0">
                  <Image
                    src={Hero}
                    alt="A teacher in conversation with students on the steps of a sunlit stone courtyard"
                    fill
                    priority
                    sizes="(min-width:1280px) 1280px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-x-4 gap-y-3 bg-primary px-5 py-4 sm:grid-cols-2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex lg:items-center lg:justify-between lg:bg-primary/95 lg:px-5 lg:py-0 lg:h-14">
              {STRIP.map((s) => {
                const Icon = s.icon;
                return (
                  <li
                    key={s.label}
                    data-strip
                    className="flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white"
                  >
                    <Icon size={14} className="shrink-0 text-secondary" />
                    {s.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </figure>
      </div>
    </section>
  );
};

export default FacultyHero;
