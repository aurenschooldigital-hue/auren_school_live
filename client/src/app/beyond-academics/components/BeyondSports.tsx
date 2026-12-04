"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const Sports = cloudinary.beyondAcademics.move;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const QUOTE =
  "Discipline, resilience, teamwork and the spirit of participation.";

const AREAS = [
  {
    kicker: "Kinetic Arena",
    title: "Indoor & Outdoor Sports",
    text: "Opportunities to develop agility, coordination and sporting skills through individual and team activities.",
    tags: "Badminton · Table Tennis · Basketball · Futsal",
  },
  {
    kicker: "Track & Field",
    title: "Athletics",
    text: "Encouraging speed, endurance, balance and determination through age-appropriate athletic activities.",
    tags: "Running · Long Jump · Endurance Running",
  },
  {
    kicker: "Collective Synchrony",
    title: "Team Games",
    text: "Learning cooperation, communication, strategic thinking and sportsmanship through shared challenges.",
    tags: "Football · Cricket Nets · Volleyball",
  },
  {
    kicker: "Kinetic Equilibrium",
    title: "Yoga & Mindful Fitness",
    text: "Developing flexibility, concentration, body awareness and emotional balance through mindful movement.",
    tags: "Pranayama · Postural Balance · Core Strength",
  },
  {
    kicker: "Somatic Literacy",
    title: "Physical Wellness",
    text: "Building healthy habits through movement, fitness awareness and an understanding of personal well-being.",
    tags: "Nutritional Science · Ergonomics · Recovery Cycles",
  },
  {
    kicker: "Championship Character",
    title: "Sports Competitions",
    text: "Celebrating participation, determination, fair play and the ability to learn from both success and setbacks.",
    tags: "Inter-House Leagues · Annual Sports Gala · Meets",
  },
];

const BeyondSports: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 82%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-line]",
            { yPercent: 115, duration: 1.2, stagger: 0.14 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.8");

        const photo = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-photo]", start: "top 82%" },
        });
        photo
          .fromTo(
            "[data-photo]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.7,
              ease: "expo.inOut",
            },
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0,
          )
          .from(
            "[data-ov]",
            { y: 20, opacity: 0, duration: 1, stagger: 0.1 },
            "-=1",
          )
          .from(
            "[data-qword]",
            { y: 14, opacity: 0, duration: 0.8, stagger: 0.04 },
            "-=0.9",
          );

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

        /* count-up for the stats */
        root.current
          ?.querySelectorAll<HTMLElement>("[data-count]")
          .forEach((el) => {
            const end = Number(el.dataset.count);
            const suffix = el.dataset.suffix ?? "";
            const o = { v: 0 };
            el.textContent = `0${suffix}`;
            gsap.to(o, {
              v: end,
              duration: 2,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
              onUpdate: () => {
                el.textContent = `${Math.round(o.v)}${suffix}`;
              },
            });
          });

        /* Area cards animation */
        const grid = root.current?.querySelector<HTMLElement>("[data-grid]");

        const cards = grid?.querySelectorAll<HTMLElement>("[data-area]");

        if (grid && cards?.length) {
          ScrollTrigger.create({
            trigger: grid,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.fromTo(
                cards,
                {
                  y: 60,
                  opacity: 0,
                  scale: 0.98,
                },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
                  duration: 1.1,
                  stagger: 0.1,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-area]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} id="sports" className="relative scroll-mt-20 bg-white">
      <div className={`${CONTAINER} py-16`}>
        {/* Heading */}
        <div data-head-wrap className="max-w-5xl">
          <p
            data-eyebrow
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7a5c14]"
          >
            Dimension 03 · Move
          </p>
          <h2
            aria-label="Play is not just an activity. It is a way of learning. A way of life."
            className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <span className="block overflow-hidden pb-[0.12em]">
              <span data-line className="block">
                Play is not just an activity.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em] italic">
              <span data-line className="block">
                It is a way of learning. A way of life.
              </span>
            </span>
          </h2>
          <p
            data-fade
            className="mt-4 text-[15px] leading-[1.8] text-heading-dark/70"
          >
            Through movement, practice and play, children discover the value of
            discipline, perseverance and teamwork. Physical education helps them
            develop coordination, resilience, confidence and respect for others.
            At AUREN, we believe that an active child is also a growing learner.
            Sports and physical activities provide opportunities to challenge
            limitations, celebrate participation and develop the habits of a
            healthy and balanced life.
          </p>
        </div>

        {/* Photo */}
        <div
          data-photo
          className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-xl shadow-[0_30px_60px_-34px_rgba(10,33,72,0.6)] will-change-[clip-path] sm:aspect-[16/8] lg:aspect-[1526/540]"
        >
          <div
            data-photo-img
            className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
          >
            <Image
              src={Sports}
              alt="Students passing a baton during a relay race on the school athletics track"
              fill
              sizes="(min-width:1280px) 1360px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-primary/95 via-primary/55 to-transparent" />

          <div className="absolute inset-x-5 bottom-5 flex flex-col gap-4 sm:inset-x-8 sm:bottom-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                data-ov
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary"
              >
                Athletic Philosophy
              </p>
              <p
                aria-label={QUOTE}
                className="mt-1.5 font-heading text-lg italic text-white sm:text-xl md:text-2xl"
              >
                {QUOTE.split(" ").map((w, i, arr) => (
                  <React.Fragment key={i}>
                    <span data-qword className="inline-block">
                      {w}
                    </span>
                    {i < arr.length - 1 ? " " : null}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div
              data-ov
              className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 sm:text-[11px]"
            >
              <p className="flex items-baseline gap-2">
                <span
                  data-count="12"
                  data-suffix="+"
                  className="text-base font-bold text-secondary sm:text-lg"
                >
                  12+
                </span>
                Acres Dedicated Sports Arena
              </p>
              <p className="flex items-baseline gap-2">
                <span
                  data-count="6"
                  className="text-base font-bold text-secondary sm:text-lg"
                >
                  6
                </span>
                Comprehensive Disciplines
              </p>
            </div>
          </div>
        </div>

        {/* Area cards */}
        <ul
          data-grid
          onMouseMove={onMove}
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10"
        >
          {AREAS.map((a, i) => (
            <li
              key={a.title}
              data-area
              className="group relative flex flex-col overflow-hidden rounded-lg border border-black/[0.07] bg-section p-6 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary/60 hover:shadow-[0_28px_48px_-28px_rgba(10,33,72,0.4)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.14), transparent 62%)",
                }}
              />
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <p className="relative font-mono text-[10px] uppercase tracking-[0.14em] text-secondary">
                Area {String(i + 1).padStart(2, "0")} · {a.kicker}
              </p>
              <h3 className="relative mt-3 font-heading text-xl font-bold text-heading-dark">
                {a.title}
              </h3>
              <p className="relative mt-2 text-[13px] leading-[1.75] text-heading-dark/65">
                {a.text}
              </p>
              <p className="relative mt-auto pt-5 text-[10px] font-bold uppercase tracking-[0.06em] text-heading-dark/80">
                {a.tags}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BeyondSports;
