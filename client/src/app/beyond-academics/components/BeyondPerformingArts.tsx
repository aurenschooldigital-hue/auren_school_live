"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Performing = cloudinary.beyondAcademics.express;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const DISCIPLINES = [
  {
    title: "Instrumental & Vocal Music",
    text: "Foundational grounding in Hindustani, Carnatic, and Western classical syntax; violin, keyboard, percussion, and choral harmony.",
    tags: "Pitch · Raga · Metered Rhythm",
  },
  {
    title: "Dance & Kinetic Movement",
    text: "Indian classical heritage mudras harmonized with expressive contemporary dance, building somatic rhythm and space control.",
    tags: "Choreography · Posture · Balance",
  },
  {
    title: "Theatre & Dramatic Arts",
    text: "Dramatic monologue, improvisational ensemble, classical script deconstruction, stagecraft mechanics, and empathetic persona study.",
    tags: "Stage Presence · Voice Projection",
  },
  {
    title: "Public Speaking & Rhetoric",
    text: "Classical oratorical argumentation, impromptu debate, persuasive speech composition, and dignified parliamentary dialogue.",
    tags: "Rhetoric · Dialectic · Oratory",
  },
  {
    title: "Cultural Assemblies",
    text: "Weekly student-curated symposia, seasonal solstices, and heritage festivals providing genuine audience exposure without artificial competition.",
    tags: "Solstice Galas · Assemblies",
  },
];

const BeyondPerformingArts: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-top]", start: "top 78%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .fromTo(
            "[data-quote]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "expo.inOut" },
            "-=0.8",
          )
          .fromTo(
            "[data-photo]",
            { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.7,
              ease: "expo.inOut",
            },
            0.2,
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0.2,
          )
          .from("[data-caption]", { y: 24, opacity: 0, duration: 1.1 }, "-=1");

        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* tiny equalizer beside "AUREN Arts Wing" */
        gsap.fromTo(
          "[data-eq]",
          { scaleY: 0.25 },
          {
            scaleY: 1,
            duration: 0.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            stagger: { each: 0.13, repeat: -1, yoyo: true },
          },
        );

        gsap.fromTo(
          "[data-disc]",
          {
            y: 40,
            opacity: 0,
            scale: 0.98,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-grid]",
              start: "top 95%",
              once: true,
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
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 6,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 6,
      scale: 1.012,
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

  const onCardMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-disc]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={root}
      id="performing-arts"
      className="relative scroll-mt-20 bg-section"
    >
      <div className={`${CONTAINER} py-16`}>
        <div
          data-top
          className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
        >
          {/* Left */}
          <div>
            <p
              data-eyebrow
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7a5c14]"
            >
              Dimension 04 · Create &amp; Express
            </p>
            <h2
              aria-label="Expression That Finds Its Sovereign Voice."
              className="mt-4 max-w-xl font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <SplitWords text="Expression That Finds Its" />{" "}
              <span className="italic">
                <SplitWords text="Sovereign Voice." />
              </span>
            </h2>
            <p
              data-fade
              className="mt-6 max-w-md text-[15px] leading-[1.85] text-heading-dark/70"
            >
              Performing arts at AUREN are not superficial stage routines; they
              are rigorous disciplines of internal emotional calibration,
              auditory discernment, and embodied presence. Students learn to
              command space with poise and convey subtle truths without
              inhibition.
            </p>
            <blockquote
              data-quote
              className="mt-8 max-w-md border-l-2 border-secondary py-1 pl-5 will-change-[clip-path]"
            >
              <p className="font-heading text-lg italic leading-snug text-heading-dark/85">
                “When words fall short, melody, movement, and theatre allow
                young hearts to articulate what matters most.”
              </p>
            </blockquote>
          </div>

          {/* Right */}
          <div onMouseMove={onMove} onMouseLeave={onLeave}>
            <div ref={tiltRef} className="will-change-transform">
              <div
                data-photo
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-[0_30px_60px_-34px_rgba(10,33,72,0.6)] will-change-[clip-path] lg:aspect-[870/480]"
              >
                <div
                  data-photo-img
                  className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                >
                  <Image
                    src={Performing}
                    alt="A student playing the cello while classmates rehearse in the acoustic amphitheatre"
                    fill
                    sizes="(min-width:1280px) 760px, (min-width:1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div
                  data-caption
                  className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[4px] bg-heading-dark/85 px-4 py-3 text-xs text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4"
                >
                  <span>Acoustic Amphitheatre &amp; Black Box Theatre</span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-secondary">
                    <span
                      className="flex h-3 items-end gap-[2px]"
                      aria-hidden="true"
                    >
                      {[0, 1, 2, 3].map((n) => (
                        <span
                          key={n}
                          data-eq
                          className="block h-3 w-[2px] origin-bottom bg-secondary"
                        />
                      ))}
                    </span>
                    AUREN Arts Wing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disciplines */}
        <ul
          data-grid
          onMouseMove={onCardMove}
          className="mt-12 grid gap-1 sm:grid-cols-2 lg:grid-cols-5"
        >
          {DISCIPLINES.map((d, i) => (
            <li
              key={d.title}
              data-disc
              className={`group relative flex flex-col overflow-hidden rounded-lg border border-black/[0.07] bg-white p-6 opacity-100 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary/60 hover:shadow-[0_28px_48px_-28px_rgba(10,33,72,0.4)] ${
                i === 4
                  ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full"
                  : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.14), transparent 62%)",
                }}
              />
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <p className="relative font-mono text-[10px] uppercase tracking-[0.14em] text-secondary">
                Discipline {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="relative mt-5 font-heading text-lg font-bold leading-snug text-heading-dark">
                {d.title}
              </h3>
              <p className="relative mt-3 text-[12px] leading-[1.75] text-heading-dark/60">
                {d.text}
              </p>
              <p className="relative mt-auto border-t border-black/10 pt-4 text-[9px] font-medium uppercase tracking-[0.06em] text-heading-dark/75">
                <span className="block h-5" />
                {d.tags}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BeyondPerformingArts;
