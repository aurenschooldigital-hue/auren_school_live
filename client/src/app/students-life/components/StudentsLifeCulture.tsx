"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Landmark, HeartHandshake } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Culture = cloudinary.studentsLife.culture;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Rooted in Values. Open to the World.";

const BOXES = [
  {
    icon: Landmark,
    title: "Respect for Cultural Roots.",
    text: "Value local traditions, community identity and the cultural perspectives that shape a sense of belonging.",
  },
  {
    icon: HeartHandshake,
    title: "A Connected Learning Community.",
    text: "Encourage relationships built on respect, collaboration, understanding and shared responsibility.",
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

const StudentsLifeCulture: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const card = el.querySelector<HTMLElement>("[data-card]");

        whenVisible(
          card,
          () => {
            /* the big white card */
            gsap.fromTo(
              card,
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );

            /* copy */
            gsap.fromTo(
              el.querySelectorAll("[data-chip]"),
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.1,
                delay: 0.2,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-word]"),
              { yPercent: 120, rotateZ: 3 },
              {
                yPercent: 0,
                rotateZ: 0,
                duration: 1.2,
                stagger: 0.06,
                delay: 0.3,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-fade]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                delay: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-box]"),
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.12,
                delay: 0.8,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );

            /* image side */
            gsap.fromTo(
              el.querySelector("[data-photo]"),
              { x: 40, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 1.3,
                delay: 0.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-zoom]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.8, delay: 0.3, ease: "power2.out" },
            );
            gsap.fromTo(
              el.querySelector("[data-caption]"),
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 85%",
        );

        if (card) {
          gsap.fromTo(
            "[data-img]",
            { yPercent: -5 },
            {
              yPercent: 5,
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

        gsap.to("[data-spark]", {
          rotation: 360,
          duration: 14,
          ease: "none",
          repeat: -1,
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* tilt lives on its own element, away from reveal / parallax */
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const t = tiltRef.current;
    if (!t) return;
    const r = t.getBoundingClientRect();
    gsap.to(t, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 6,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 6,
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
      duration: 1,
      ease: "elastic.out(1, 0.75)",
    });

  return (
    <section
      ref={root}
      id="culture"
      className="relative scroll-mt-20 overflow-hidden bg-[#f8f8f6]"
    >
      <div className={`${CONTAINER} py-20`}>
        <div
          data-card
          className="rounded-[28px] bg-white p-5 shadow-[0_30px_70px_-45px_rgba(10,33,72,0.45)] sm:p-8 lg:p-12 xl:px-14 xl:py-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
            {/* Text */}
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <span
                  data-chip
                  className="bg-[#f1ead8] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#7a5c14]"
                >
                  Culture, Community &amp; Belonging
                </span>
                <span
                  data-chip
                  className="text-[9px] font-medium uppercase tracking-[0.08em] text-heading-dark/70"
                >
                  Local Roots. Global Perspectives.
                </span>
              </div>

              <h2
                aria-label={HEADING}
                className="mt-6 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text={HEADING} />
              </h2>

              <p
                data-fade
                className="mt-5 max-w-2xl text-[14.5px] leading-[1.85] text-heading-dark/70"
              >
                AUREN&apos;s educational vision recognises that children grow
                within communities shaped by culture, relationships and shared
                values. Respecting local traditions while encouraging wider
                perspectives helps learners understand where they belong and how
                they can contribute to the world around them.
              </p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {BOXES.map((b) => {
                  const Icon = b.icon;
                  return (
                    <li key={b.title} data-box>
                      <div className="group h-full rounded-[3px] bg-[#f3f1ea] p-4 transition-all duration-500 hover:-translate-y-1 hover:bg-[#f0ecdf] hover:shadow-[0_18px_32px_-22px_rgba(10,33,72,0.4)]">
                        <p className="flex items-center gap-2 text-[12.5px] font-bold text-heading-dark">
                          <Icon size={15} className="shrink-0 text-[#7a5c14]" />
                          {b.title}
                        </p>
                        <p className="mt-2 text-[12px] leading-[1.7] text-heading-dark/65">
                          {b.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Photo */}
            <div data-photo onMouseMove={onMove} onMouseLeave={onLeave}>
              <div ref={tiltRef}>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-[0_26px_50px_-30px_rgba(10,33,72,0.55)] lg:aspect-[1.9/1]">
                  <div
                    data-img
                    className="absolute inset-x-0 -top-[6%] h-[112%]"
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={Culture}
                        alt="Families and children gathered in a lantern-lit courtyard at the autumn festival"
                        fill
                        sizes="(min-width:1280px) 560px, (min-width:1024px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* <div
                data-caption
                className="mt-4 flex items-center justify-between gap-3 rounded-[4px] bg-[#ecebe5] px-4 py-3 text-[10px] font-medium uppercase tracking-[0.06em] text-heading-dark/70"
              >
                <span>A Community of Shared Values</span>
                <span className="font-bold text-[#7a5c14]">
                  Illustrative Image
                </span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentsLifeCulture;
