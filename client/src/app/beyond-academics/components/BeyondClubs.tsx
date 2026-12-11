"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";

const Discovery = cloudinary.beyondAcademics.passion;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Guild = { no: string; tag: string; title: string; text: string };

const GUILDS: Record<string, Guild> = {
  "01": {
    no: "01",
    tag: "Empirical Inquiry",
    title: "Science and Innovation Club",
    text: "Exploring scientific ideas through experiments, observation, investigation and creative problem-solving.",
  },
  "02": {
    no: "02",
    tag: "Literature",
    title: "Literary and Reading Club",
    text: "Developing a love for reading, storytelling, creative writing and language expression.",
  },
  "03": {
    no: "03",
    tag: "Pure Logic",
    title: "Mathematics Club",
    text: "Discovering mathematical thinking through puzzles, patterns, logical challenges and practical applications.",
  },
  "04": {
    no: "04",
    tag: "Ecology",
    title: "Nature and Environment Club",
    text: "Understanding biodiversity, sustainability, conservation and our responsibility towards the natural world.",
  },
  "05": {
    no: "05",
    tag: "Computational Mechanics",
    title: "Robotics and Technology Club",
    text: "Introducing computational thinking, basic coding, robotics concepts and technology-led creativity.",
  },
};

const TOP_RIGHT = [GUILDS["01"], GUILDS["02"]];
const BOTTOM = [GUILDS["03"], GUILDS["04"], GUILDS["05"]];

const GuildCard: React.FC<{ g: Guild }> = ({ g }) => (
  <li
    data-guild
    className="group relative flex flex-col overflow-hidden rounded-lg border border-black/[0.07] bg-white p-6 opacity-100 shadow-[0_2px_12px_-8px_rgba(10,33,72,0.35)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary/60 hover:shadow-[0_26px_44px_-28px_rgba(10,33,72,0.4)]"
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

    <div className="relative flex items-center justify-between gap-3">
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-secondary">
        Guild {g.no}
      </p>
      <span className="rounded-[3px] bg-[#efece6] px-2 py-1 text-[9px] font-medium uppercase tracking-[0.04em] text-heading-dark/80 transition-colors duration-300 group-hover:bg-secondary/25">
        {g.tag}
      </span>
    </div>
    <h3 className="relative mt-4 font-heading text-xl font-semibold text-heading-dark">
      {g.title}
    </h3>
    <p className="relative mt-3 max-w-md text-[12.5px] leading-[1.75] text-heading-dark/60">
      {g.text}
    </p>
  </li>
);

const BeyondClubs: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const observers: IntersectionObserver[] = [];

        // Trigger timeline immediately if visible, otherwise observe viewport entry
        const playOnEnter = (
          el: HTMLElement | null,
          tl: gsap.core.Timeline,
        ) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight + 40 && rect.bottom >= 0) {
            tl.play();
            return;
          }
          const observer = new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) {
                tl.play();
                observer.disconnect();
              }
            },
            // Start slightly before the element reaches the bottom of the viewport
            { rootMargin: "0px 0px 40px 0px", threshold: 0 },
          );
          observer.observe(el);
          observers.push(observer);
        };

        const headWrap = root.current?.querySelector<HTMLElement>("[data-head-wrap]") ?? null;
        const featureEl = root.current?.querySelector<HTMLElement>("[data-feature]") ?? null;

        // Fast header reveal
        const head = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        });
        head
          .from("[data-eyebrow]", {
            y: 10,
            opacity: 0,
            letterSpacing: "0.42em",
            duration: 0.4,
          })
          .from(
            "[data-word]",
            { yPercent: 100, rotateZ: 2, duration: 0.5, stagger: 0.03 },
            0.05,
          )
          .from("[data-fade]", { y: 14, opacity: 0, duration: 0.4 }, 0.2);

        playOnEnter(headWrap, head);

        // Reveal feature card and image immediately without clip-path masking
        const feature = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        });
        feature
          .from("[data-feature]", {
            opacity: 0,
            y: 18,
            duration: 0.45,
          })
          .fromTo(
            "[data-feature-img]",
            { scale: 1.08 },
            { scale: 1, duration: 0.65 },
            0,
          )
          .from(
            "[data-feature-text]",
            { y: 14, opacity: 0, duration: 0.4, stagger: 0.06 },
            0.12,
          );

        playOnEnter(featureEl, feature);

        // Subtle scroll parallax on the feature image
        gsap.fromTo(
          "[data-feature-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-feature]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        return () => {
          observers.forEach((observer) => observer.disconnect());
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-guild]");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={root}
      id="clubs"
      onMouseMove={onMove}
      className="relative scroll-mt-20 bg-section"
    >
      <div className={`${CONTAINER} py-20`}>
        <div
          data-head-wrap
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p
            data-eyebrow
            className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7a5c14]"
          >
            Discovery and Enrichment Clubs
          </p>
          <h2
            aria-label="Every Passion Finds Its Habitat."
            className="mt-4 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Every Passion Finds Its" />{" "}
            <span className="italic">
              <SplitWords text="Habitat." />
            </span>
          </h2>
          <p
            data-fade
            className="mt-3 text-[15px] leading-[1.8] text-heading-dark/65"
          >
            Every child has a natural curiosity, an emerging interest or a
            talent waiting to be explored.
          </p>
        </div>

        {/* Feature + two guilds */}
        <div
          data-guilds
          className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:gap-8"
        >
          <div
            data-feature
            className="group relative min-h-[320px] overflow-hidden rounded-xl bg-primary shadow-[0_30px_60px_-34px_rgba(10,33,72,0.6)] will-change-transform lg:min-h-[390px]"
          >
            <div
              data-feature-img
              className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
            >
              <Image
                src={Discovery}
                alt="A teacher guiding children as they build with cardboard and wooden materials in the discovery lab"
                fill
                priority
                sizes="(min-width:1280px) 860px, (min-width:1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent" />

            <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
              <p
                data-feature-text
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary"
              >
                Tinkering Studio &amp; Innovation Guild
              </p>
              <h3
                data-feature-text
                className="mt-1.5 font-heading text-2xl font-normal text-white sm:text-[28px]"
              >
                Cross-Disciplinary Discovery Lab
              </h3>
              <p
                data-feature-text
                className="mt-1.5 max-w-md text-[12.5px] leading-[1.7] text-white/80"
              >
                Where questions become investigations, ideas become experiments
                and imagination inspires innovation.
              </p>
            </div>
          </div>

          <ul className="flex flex-col justify-between gap-6">
            {TOP_RIGHT.map((g) => (
              <GuildCard key={g.no} g={g} />
            ))}
          </ul>
        </div>

        {/* Remaining guilds */}
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-7">
          {BOTTOM.map((g) => (
            <GuildCard key={g.no} g={g} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BeyondClubs;