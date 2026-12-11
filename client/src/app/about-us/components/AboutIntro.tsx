"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
import cloudinary from "@/assets/cloudinary";

const Intro = cloudinary.aboutUs.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const PILLARS = [
  { n: "OUR PURPOSE", t: "Shaping Tomorrow's Thinkers" },
  { n: "OUR BELIEF", t: "Learning with Purpose" },
  { n: "OUR PROMISE", t: "Empower Child, Endless Possibilities" },
  { n: "OUR ROOTS", t: "Rooted in Kadapa. Inspired by the World" },
];

const AboutIntro: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
          .from("[data-loc]", { y: 14, opacity: 0, duration: 0.9 }, 0)
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.2,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-word]",
            { yPercent: 110, opacity: 0, duration: 0.95, stagger: 0.05 },
            0.15,
          )
          .fromTo(
            "[data-photo]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.3,
              ease: "expo.inOut",
            },
            0.35,
          )
          .from("[data-caption]", { y: 12, opacity: 0, duration: 0.8 }, "-=0.6")
          .from("[data-card]", { x: 36, opacity: 0, duration: 1 }, 0.45)
          .from(
            "[data-fade]",
            { y: 18, opacity: 0, duration: 0.85, stagger: 0.1 },
            "-=0.7",
          )
          .from(
            "[data-pillar]",
            { y: 14, opacity: 0, duration: 0.75, stagger: 0.08 },
            "-=0.6",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 4,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 4,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1400,
      transformOrigin: "center center",
    });
  };

  const onLeave = () =>
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.8,
      ease: "power3.out",
    });

  return (
    <section ref={root} className="relative overflow-hidden">
      <div className={`${CONTAINER} pt-20 pb-10`}>
        {/* Top bar */}
        <div className="relative flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Chapter 01 / About AUREN International School
          </p>
          <p
            data-loc
            className="flex items-center gap-2 text-xs font-bold text-heading-dark/80"
          >
            <MapPin size={13} className="text-secondary" />
            Putampalli, Near YVU · Kadapa, AP
          </p>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/10"
          />
        </div>

        <h2
          aria-label="Education That Opens the World."
          className="mt-8 max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-heading-dark md:text-4xl lg:text-5xl"
        >
          <SplitWords text="Education That Opens" />{" "}
          <span className="text-secondary">
            <SplitWords text="the World." />
          </span>
        </h2>

        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.43fr)_minmax(0,1fr)] lg:gap-10">
          {/* Image — matches right card height on lg+, keeps all 5 students centered */}
          <figure
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="flex flex-col"
          >
            <div ref={tiltRef} className="flex-1 flex flex-col">
              <div
                data-photo
                className="relative aspect-[16/10] w-full flex-1 overflow-hidden border border-secondary/30 shadow-[0_30px_70px_-34px_rgba(10,33,72,0.45)] will-change-[clip-path] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[430px]"
              >
                <div data-photo-img className="absolute inset-0">
                  <Image
                    src={Intro}
                    alt="Students collaborating on robotics and technology projects at AUREN International School"
                    fill
                    unoptimized
                    priority
                    sizes="(min-width:1280px) 960px, (min-width:1024px) 60vw, 100vw"
                    className="object-cover object-[20%_center]"
                  />
                </div>
              </div>
            </div>
            <figcaption
              data-caption
              className="mt-2.5 font-heading text-[11px] italic text-heading-dark/60"
            >
              Scholars collaborating on multi-disciplinary field analyses at the
              AUREN Kadapa Campus commons.
            </figcaption>
          </figure>

          {/* Card */}
          <div
            data-card
            className="flex flex-col justify-center border border-secondary/30 bg-white p-6"
          >
            <p
              data-fade
              className="text-[10px] font-bold uppercase tracking-[0.28em] text-secondary"
            >
              Foundational Proposition
            </p>
            <p
              data-fade
              className="mt-3 font-heading text-lg xl:text-xl leading-[1.5] text-heading-dark"
            >
              AUREN International School is built around a belief that education
              should go beyond the acquisition of knowledge. It should nurture
              curiosity, strengthen thinking, encourage discovery and help every
              child develop the ability to learn, adapt and contribute to a
              changing world.
            </p>
            <p
              data-fade
              className="mt-3.5 text-sm leading-[1.7] text-heading-dark/80"
            >
              Located in Kadapa, Andhra Pradesh, AUREN aspires to create a
              meaningful learning environment where academic foundations,
              individual potential, strong values and future-ready thinking come
              together.
            </p>

            <div className="mt-5 grid gap-x-6 gap-y-3.5 border-t border-black/[0.08] pt-4 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <div key={p.n} data-pillar>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-secondary">
                    {p.n}
                  </p>
                  <p className="mt-1 text-sm font-medium text-heading-dark">
                    {p.t}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;