"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitChars } from "../../../components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
import Hero from "@/assets/HomeImages/Banner.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const FACTS = [
  {
    label: "Inception Epoch",
    title: "AY 2027–28",
    lines: [
      "A new learning environment designed for a future-focused generation.",
    ],
  },
  {
    label: "Grade Spectrum",
    title: "Pre-KG to Grade 8",
    lines: ["Day Scholar & Select Pastoral Residential cohorts."],
  },
  {
    label: "Pedagogical Framework",
    title: "NEP 2020 & NCF",
    lines: [
      "A seamless approach to learning rooted in contemporary educational frameworks.",
    ],
  },
  {
    label: "Ecological Habitat",
    title: "EMC Kopparthy",
    lines: [
      "Kadapa, Andhra Pradesh",
      "A thoughtfully planned learning environment surrounded by nature.",
    ],
  },
];

const HomeHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const ctaRef = useMagnetic<HTMLAnchorElement>(0.3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // ==========================================
      // 1. BIG SCREENS (Desktops / Laptops: 1024px+)
      // ==========================================
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

          tl.fromTo(
            "[data-banner-img]",
            {
              scale: 0.35,
              xPercent: 40,
              opacity: 0,
              borderRadius: "16px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
              transformOrigin: "center bottom",
            },
            {
              xPercent: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power3.out",
            },
          )

            .to(
              "[data-banner-img]",
              {
                scale: 1,
                xPercent: 0,
                yPercent: 0,
                borderRadius: "0px",
                boxShadow: "0 0px 0px 0px rgba(0, 0, 0, 0)",
                duration: 1.6,
                ease: "expo.inOut",
              },
              "+=0.15",
            )
            .from("[data-badge]", { y: -12, opacity: 0, duration: 1 }, "-=0.6")
            .from(
              "[data-char]",
              {
                yPercent: 118,
                rotateZ: 4,
                transformOrigin: "0% 100%",
                duration: 1.3,
                stagger: 0.022,
              },
              "-=0.7",
            )
            .from(
              "[data-fade]",
              {
                y: 28,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: "power3.out",
              },
              "-=0.8",
            )

            .fromTo(
              "[data-facts]",
              {
                clipPath: "inset(0 0 100% 0)",
                y: 35,
                opacity: 0,
              },
              {
                clipPath: "inset(0 0 0% 0)",
                y: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
              },
              "-=1.2",
            )
            .from(
              "[data-fact]",
              {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.65",
            );
        },
      );

      // ==========================================
      // 2. MOBILE & TABLETS (< 1024px)
      // ==========================================
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

          tl.fromTo(
            "[data-banner]",
            { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.5,
              ease: "expo.inOut",
            },
          )
            .fromTo(
              "[data-banner-img]",
              { scale: 1.05 },
              { scale: 1, duration: 2 },
              0,
            )
            .from("[data-badge]", { y: -12, opacity: 0, duration: 1 }, "-=0.8")
            .from(
              "[data-char]",
              {
                yPercent: 118,
                rotateZ: 4,
                transformOrigin: "0% 100%",
                duration: 1.3,
                stagger: 0.022,
              },
              "-=0.7",
            )
            .from(
              "[data-fade]",
              {
                y: 28,
                opacity: 0,
                duration: 1.2,
                stagger: 0.1,
                ease: "power3.out",
              },
              "-=0.9",
            )

            .fromTo(
              "[data-facts]",
              {
                clipPath: "inset(0 0 100% 0)",
                y: 35,
                opacity: 0,
              },
              {
                clipPath: "inset(0 0 0% 0)",
                y: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
              },
              "-=1.2",
            )
            .from(
              "[data-fact]",
              {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.65",
            );
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-primary">
      {/* ---------- Banner ---------- */}
      <div
        data-banner
        className="relative aspect-[1728/560] w-full overflow-hidden bg-primary will-change-[clip-path]"
      >
        <div
          data-banner-img
          className="absolute inset-0 overflow-hidden will-change-transform"
        >
          <Image
            src={Hero}
            alt="The entrance of Auren International School surrounded by gardens"
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-primary/30 to-transparent" />
      </div>

      {/* ---------- Content ---------- */}
      <div className={`${CONTAINER} pb-6 pt-6`}>
        <p
          data-badge
          className="flex items-center justify-start gap-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white/75 sm:justify-end sm:text-[10px]"
        >
          <BadgeCheck size={15} className="shrink-0 text-secondary" />
          Inaugural Cohort Admissions • June 2027
        </p>

        <div className="mt-8 grid items-start gap-10 lg:mt-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <h1
              aria-label="Preparing Children for a World Yet to Be Imagined."
              className="font-heading font-normal leading-[1.08] text-white text-4xl sm:text-4xl md:text-5xl lg:text-6xl"
            >
              <span className="block">
                <SplitChars text="Preparing Children for a" />
              </span>
              <span className="block italic text-secondary">
                <SplitChars text="World Yet to Be Imagined." />
              </span>
            </h1>

            <p
              data-fade
              className="mt-4 font-heading text-lg italic text-secondary md:text-xl"
            >
              Where learnability matters, movement shapes character, and every
              child is encouraged to grow with purpose.
            </p>
          </div>

          <div className="lg:pt-8">
            <p
              data-fade
              className="max-w-xl text-base leading-[1.75] text-white/80"
            >
              At AUREN, learning goes beyond classrooms and examinations. We
              create meaningful learning experiences that nurture curiosity,
              strengthen character, develop confidence, and prepare children to
              navigate an evolving world.
            </p>

            <div data-fade className="mt-8">
              <Link
                // ref={ctaRef}
                href="/admissions"
                className="group relative inline-flex items-center gap-2 overflow-hidden bg-secondary px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary shadow-[0_20px_40px_-18px_rgba(198,164,92,0.6)]"
              >
                <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative">Begin Your Auren Journey</span>
                <ArrowRight
                  size={14}
                  className="relative transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Fact strip */}
        <div
          data-facts
          className="mt-12 grid gap-8 bg-white px-6 py-8 will-change-[clip-path,transform,opacity] sm:grid-cols-2 sm:px-8 lg:mt-14 lg:grid-cols-4 lg:gap-6"
        >
          {FACTS.map((f) => (
            <div key={f.label} data-fact>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/80">
                {f.label}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-primary">
                {f.title}
              </h3>
              {f.lines.map((l) => (
                <p
                  key={l}
                  className="mt-1.5 text-[13px] leading-relaxed text-heading-dark/70"
                >
                  {l}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
