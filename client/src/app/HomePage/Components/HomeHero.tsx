"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitChars } from "../../../components/ui/SplitText";
import Hero from "@/assets/HomeImages/Banner.webp";

gsap.registerPlugin(useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const FACTS = [
  {
    label: "SCHOOL STARTING YEAR",
    title: "AY 2027–28",
    lines: [
      "A new learning environment designed to prepare children for the future.",
    ],
  },
  {
    label: "CLASSES OFFERED",
    title: "Pre-KG to Grade 8",
    lines: ["Day Scholar and selected Residential facilities available."],
  },
  {
    label: "TEACHING APPROACH",
    title: "NEP 2020 & NCF",
    lines: [
      "A modern teaching approach that focuses on children's overall learning and development.",
    ],
  },
  {
    label: "CAMPUS LOCATION",
    title: "EMC Kopparthy",
    lines: [
      "Kadapa, Andhra Pradesh",
      "A thoughtfully planned learning environment surrounded by nature.",
    ],
  },
];

const HomeHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Calm, dignified entrance for a CBSE International School
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          "[data-banner-img]",
          { opacity: 0, scale: 1.03 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "power2.out",
          },
        )
          .from(
            "[data-badge]",
            { y: -8, opacity: 0, duration: 0.7 },
            "-=0.75",
          )
          .from(
            "[data-char]",
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.85,
              stagger: 0.015,
            },
            "-=0.6",
          )
          .from(
            "[data-fade]",
            {
              y: 18,
              opacity: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.55",
          )
          .from(
            "[data-facts]",
            {
              y: 22,
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
            },
            "-=0.5",
          )
          .from(
            "[data-fact]",
            {
              y: 14,
              opacity: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.5",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-primary">
      {/* ---------- Banner (Exact 3840x1440 aspect ratio — full image visible) ---------- */}
      <div
        data-banner
        className="relative aspect-[16/9] md:aspect-[3840/1440] w-full overflow-hidden bg-primary"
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
            className="object-cover object-center"
          />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-primary/40 via-primary/10 to-transparent" />
      </div>

      {/* ---------- Content ---------- */}
      <div className={`${CONTAINER} pb-18 pt-6`}>
        <p
          data-badge
          className="flex items-center justify-start gap-2 text-[9px] font-medium uppercase tracking-[0.16em] text-white/80 sm:justify-end sm:text-[10px]"
        >
          <BadgeCheck size={15} className="shrink-0 text-secondary" />
          First Batch Admissions • June 2027
        </p>

        <div className="mt-8 grid items-start gap-10 lg:mt-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <h1
              aria-label="Preparing Children for a World Yet to Be Imagined."
              className="font-heading font-normal leading-[1.08] text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
            >
              <span className="block">
                <SplitChars text="Preparing Children for a" />
              </span>
              <span className="block text-secondary">
                <SplitChars text="World Yet to Be Imagined." />
              </span>
            </h1>

            <p
              data-fade
              className="mt-4 font-sans text-base text-secondary/95 md:text-lg"
            >
              Where learnability matters, movement shapes character, and every
              child is encouraged to grow with purpose.
            </p>
          </div>

          <div className="lg:pt-6">
            <p
              data-fade
              className="max-w-xl font-sans text-base leading-[1.75] text-white/85"
            >
              At AUREN, learning goes beyond classrooms and examinations. We
              create meaningful learning experiences that nurture curiosity,
              strengthen character, develop confidence, and prepare children to
              navigate an evolving world.
            </p>

            <div data-fade className="mt-8">
              <Link
                href="/admissions"
                className="group relative inline-flex items-center gap-2 overflow-hidden bg-secondary px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary shadow-[0_20px_40px_-18px_rgba(198,164,92,0.5)] transition-shadow hover:shadow-[0_20px_40px_-12px_rgba(198,164,92,0.75)]"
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
          className="mt-12 grid gap-8 bg-white px-6 py-8 sm:grid-cols-2 sm:px-8 lg:mt-14 lg:grid-cols-4 lg:gap-6"
        >
          {FACTS.map((f) => (
            <div key={f.label} data-fact>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/80">
                {f.label}
              </p>
              <h3 className="mt-3 font-heading text-2xl font-bold text-primary">
                {f.title}
              </h3>
              {f.lines.map((l) => (
                <p
                  key={l}
                  className="mt-1.5 font-sans text-[13px] leading-relaxed text-heading-dark/70"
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