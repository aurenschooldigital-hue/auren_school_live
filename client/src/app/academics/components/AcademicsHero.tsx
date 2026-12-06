"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitChars } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
const Hero = cloudinary.academics.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const FACTS = [
  { label: "Affiliation Framework", value: "CBSE Pathway (NEP 2020 / NCF)" },
  { label: "Current Offerings", value: "Pre-KG to Grade VIII" },
  { label: "Learning Sanctuary", value: "5.5-Acre Master-Planned Campus" },
  { label: "Our Teaching Approach", value: "Human Inquiry + Responsible Tech" },
];

const goTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const AcademicsHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  // const primaryRef = useMagnetic<HTMLAnchorElement>(0.2);
  // const secondaryRef = useMagnetic<HTMLAnchorElement>(0.2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-eyebrow-line]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "expo.inOut",
        })
          .from("[data-eyebrow]", { x: -16, opacity: 0, duration: 1 }, "-=0.9")
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 4,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.02,
            },
            "-=0.8",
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
            "[data-photo]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", y: 30 },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              y: 0,
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.3,
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0.3,
          )
          .from(
            "[data-divider]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            "-=1.2",
          )
          .from(
            "[data-fact-line]",
            {
              scaleY: 0,
              transformOrigin: "top center",
              duration: 1,
              stagger: 0.1,
              ease: "expo.inOut",
            },
            "-=1",
          )
          .from(
            "[data-fact]",
            { y: 16, opacity: 0, duration: 1, stagger: 0.1 },
            "-=1.1",
          );

        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 8,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 8,
      scale: 1.015,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1200,
      transformOrigin: "center center",
    });
  };
  const onLeave = () =>
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 1,
      ease: "elastic.out(1, 0.75)",
    });

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-20 pb-10`}>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-10 xl:gap-16">
          {/* ---------- Left ---------- */}
          <div>
            <div className="flex items-center gap-4">
              {/* <span
                data-eyebrow-line
                className="block h-px w-12 bg-secondary"
              /> */}
              <p
                data-eyebrow
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-heading-dark sm:text-[11px]"
              >
                Academics · The Heart of the School
              </p>
            </div>

            <h1
              aria-label="Where Knowledge Ignites Meaningful Understanding."
              className="mt-5 max-w-3xl font-heading text-3xl sm:text-3xl font-normal leading-[1.1] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <span className="block">
                <SplitChars text="Where Knowledge Ignites" />
              </span>
              <span className="block italic">
                <SplitChars text="Meaningful Understanding." />
              </span>
            </h1>

            <p
              data-fade
              className="mt-8 max-w-2xl text-[15px] leading-[1.9] text-heading-dark/80"
            >
              At AUREN International School, academics is not an accumulation of
              facts for standardised recall. It is an intentional, rigorous and
              joy-filled journey where every learner learns to question deeply,
              synthesise across disciplines and develop the intellectual
              autonomy necessary to navigate an ever-shifting world.
            </p>
            <p
              data-fade
              className="mt-5 max-w-2xl text-[15px] leading-[1.9] text-heading-dark/80"
            >
              Our academic approach brings together strong conceptual
              foundations, experiential exploration, independent thinking and
              responsible technology to transform knowledge into meaningful
              understanding.
            </p>

            <div data-fade className="mt-9 flex flex-wrap gap-3">
              <a
                // ref={primaryRef}
                href="#academic-stages"
                onClick={goTo("academic-stages")}
                className="group relative inline-flex items-center overflow-hidden bg-heading-dark px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Explore Academic Stages
                </span>
              </a>
              <a
                // ref={secondaryRef}
                href="#assessment"
                onClick={goTo("assessment")}
                className="group relative inline-flex whitespace-nowrap items-center overflow-hidden border border-black/15 bg-white px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-heading-dark"
              >
                <span className="absolute inset-0 translate-y-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-white">
                  View Assessment and Evaluation
                </span>
              </a>
            </div>
          </div>

          {/* ---------- Right : framed photo ---------- */}
          <div onMouseMove={onMove} onMouseLeave={onLeave}>
            <div data-photo className="will-change-[clip-path]">
              <div
                ref={tiltRef}
                className="border border-black/[0.08] bg-white p-2.5 shadow-[0_24px_50px_-28px_rgba(10,33,72,0.4)] will-change-transform"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden">
                  <div
                    data-photo-img
                    className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
                  >
                    <Image
                      src={Hero}
                      alt="Students and a teacher collaborating around a table in a bright classroom"
                      fill
                      priority
                      sizes="(min-width:1280px) 480px, (min-width:1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Fact row ---------- */}
        <div className="relative mt-12 pt-8 lg:mt-14">
          <span
            data-divider
            className="absolute left-0 top-0 h-px w-full bg-black/10"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {FACTS.map((f) => (
              <li key={f.label} className="relative py-1 pl-4 lg:pr-4">
                <span
                  data-fact-line
                  className="absolute left-0 top-0 h-full w-px bg-secondary/60"
                />
                <div data-fact>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-heading-dark/60">
                    {f.label}
                  </p>
                  <p className="mt-2 font-heading text-[17px] font-semibold text-heading-dark">
                    {f.value}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AcademicsHero;
