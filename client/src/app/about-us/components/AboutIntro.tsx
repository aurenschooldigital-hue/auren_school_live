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
  { n: "Pillar 01", t: "Curiosity-Led Inquiry" },
  { n: "Pillar 02", t: "Learner-Centred Pedagogy" },
  { n: "Pillar 03", t: "Responsible Innovation" },
  { n: "Pillar 04", t: "Rooted in Kadapa, Open to the World" },
];

const AboutIntro: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from("[data-loc]", { y: 14, opacity: 0, duration: 1 }, 0)
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.2,
          )
          .fromTo(
            "[data-photo]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.7,
              ease: "expo.inOut",
            },
            0.5,
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0.5,
          )
          .from(
            "[data-chip]",
            { x: -24, opacity: 0, duration: 1, ease: "power3.out" },
            "-=1.1",
          )
          .from("[data-caption]", { y: 12, opacity: 0, duration: 1 }, "-=0.8")
          .from(
            "[data-card]",
            { x: 50, opacity: 0, duration: 1.3 },
            0.7,
          )
          .from(
            "[data-fade]",
            { y: 22, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.9",
          )
          .from(
            "[data-pillar]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.7",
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

        gsap.to("[data-spark]", {
          rotation: 360,
          duration: 14,
          ease: "none",
          repeat: -1,
        });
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
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 5,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 5,
      scale: 1.01,
      duration: 0.7,
      ease: "power2.out",
      transformPerspective: 1400,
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
    <section ref={root} className="relative overflow-hidden">
      <div className={`${CONTAINER} pt-16 pb-8`}>
        {/* Top bar */}
        <div className="relative flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
            Chapter 01 / About Auren International School
          </p>
          <p
            data-loc
            className="flex items-center gap-2 text-xs font-bold text-heading-dark/80"
          >
            <MapPin size={13} className="text-secondary" />
            EMC Kopparthy · Kadapa, AP
          </p>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/10"
          />
        </div>

        <h2
          aria-label="An Education That Opens the World."
          className="mt-8 max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-heading-dark md:text-4xl lg:text-5xl"
        >
          <SplitWords text="An Education That Opens" />{" "}
          <span className="italic">
            <SplitWords text="the World." />
          </span>
        </h2>

        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1.43fr)_minmax(0,1fr)] lg:gap-10">
          {/* Image */}
          <figure onMouseMove={onMove} onMouseLeave={onLeave}>
            <div ref={tiltRef} className="will-change-transform">
              <div
                data-photo
                className="relative aspect-[4/3] w-full overflow-hidden border border-secondary/30 shadow-[0_30px_70px_-34px_rgba(10,33,72,0.45)] will-change-[clip-path] sm:aspect-[16/10] lg:aspect-[1.74/1]"
              >
                <div
                  data-photo-img
                  className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                >
                  <Image
                    src={Intro}
                    alt="Young children exploring natural materials with magnifying glasses in a bright classroom"
                    fill
                    priority
                    sizes="(min-width:1280px) 800px, (min-width:1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <span
                  data-chip
                  className="absolute left-2.5 top-2.5 bg-heading-dark px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-white sm:left-3 sm:top-3 sm:text-[10px]"
                >
                  Auren Continental Grounds · 14.47° N, 78.82° E
                </span>
              </div>
            </div>
            <figcaption
              data-caption
              className="mt-2.5 font-heading text-[11px] italic text-heading-dark/60"
            >
              Scholars collaborating on multi-disciplinary field analyses at the
              Kopparthy Campus commons.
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
              className="mt-4 font-heading text-xl leading-[1.5] text-heading-dark"
            >
              Auren International School is built around a belief that education
              should go beyond the acquisition of knowledge. It should nurture
              curiosity, strengthen thinking, encourage discovery and help every
              child develop the ability to learn, adapt and contribute to a
              changing world.
            </p>
            <p
              data-fade
              className="mt-4 text-sm leading-[1.75] text-heading-dark/80"
            >
              Located in Kadapa, Andhra Pradesh, Auren aspires to create a
              meaningful learning environment where academic foundations,
              individual potential, strong values and future-ready thinking come
              together.
            </p>

            <div className="mt-6 grid gap-x-6 gap-y-4 border-t border-black/[0.08] pt-5 sm:grid-cols-2">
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
