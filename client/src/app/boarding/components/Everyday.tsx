"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const StudyImg = cloudinary.boardings.rythmOne;
const CraftImg = cloudinary.boardings.rythmTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const RHYTHMS = [
  { t: "Dawn", d: "Crisp morning courtyards and purposeful preparation." },
  { t: "Twilight", d: "Gathering for tea, unhurried dialogue, and recreation." },
  { t: "Nightfall", d: "Restful sanctum and peaceful domestic order." },
];

const Everyday: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.9")
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.3,
          );

        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.3,
            stagger: 0.14,
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.fromTo(
          "[data-img]",
          { scale: 1.25 },
          {
            scale: 1,
            duration: 2,
            stagger: 0.2,
            ease: "power4.out",
            scrollTrigger: { trigger: "[data-grid]", start: "top 80%" },
          },
        );

        gsap.from("[data-inner]", {
          y: 18,
          opacity: 0,
          duration: 1,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });

        gsap.from("[data-quote-rule]", {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-quote]", start: "top 85%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-[#efede8]">
      <div className={`${CONTAINER} py-20`}>
        {/* Heading */}
        <div data-head-wrap className="relative pb-8">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)]">
            <div>
              <p
                data-eyebrow
                className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
              >
                {/* <span
                  aria-hidden="true"
                  className="h-px w-6 bg-secondary sm:w-8"
                /> */}
                02 / Everyday Rhythms
              </p>
              <h2
                aria-label="Everyday Moments. Lasting Memories."
                className="mt-3 max-w-2xl font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text="Everyday Moments. Lasting Memories." />
              </h2>
            </div>
            <p
              data-fade
              className="max-w-md text-[13px] leading-[1.75] text-heading-dark/80 lg:justify-self-end"
            >
              The subtle beauty of boarding lies not in rigid regimentation, but
              in unhurried daily rituals that build character and ease.
            </p>
          </div>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/10"
          />
        </div>

        <div
          data-grid
          className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-6"
        >
          {/* Large journal card */}
          <article
            data-card
            className="group flex flex-col bg-white p-5 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.45)] sm:p-7"
          >
                                 <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[420px] lg:flex-1">
              <div data-img className="absolute inset-0 will-change-transform">
                <Image
                  src={StudyImg}
                  alt="Four students laughing together in a dorm room with a guitar and laptops"
                  fill
                  sizes="(min-width:1280px) 760px, (min-width:1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <p
              data-inner
              className="mt-4 text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary"
            >
              Journal Note · Afternoon Intellectual Inquiry
            </p>
            <h3
              data-inner
              className="mt-2 font-heading text-xl font-medium text-heading-dark md:text-2xl"
            >
              The Focus of Study &amp; Collaborative Thought
            </h3>
            <p
              data-inner
              className="mt-2 max-w-xl text-[13px] leading-[1.8] text-heading-dark/75"
            >
              Dedicated evening quiet hours where independent curiosity,
              reading, and academic homework find uninterrupted space with
              faculty mentors readily accessible.
            </p>
          </article>

          {/* Right column */}
          <div className="flex flex-col gap-5 lg:gap-6">
            <article
              data-card
                className="group grid items-center gap-4 bg-white p-4 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.45)] sm:grid-cols-[270px_minmax(0,1fr)] lg:flex lg:flex-1 lg:flex-col lg:items-stretch lg:gap-5 lg:p-5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:h-[200px] lg:h-auto lg:min-h-[280px] lg:flex-1">
                <div
                  data-img
                  className="absolute inset-0 will-change-transform"
                >
                  <Image
                    src={CraftImg}
                    alt="Students chatting over tea around a low table in a bright common room"
                    fill
                    sizes="(min-width:640px) 160px, 100vw"
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
                  />
                </div>
              </div>
              <div>
                <p
                  data-inner
                  className="text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary"
                >
                  Hand &amp; Mind
                </p>
                <h3
                  data-inner
                  className="mt-1.5 font-heading text-lg font-medium text-heading-dark"
                >
                  Craftsmanship &amp; Prep
                </h3>
                <p
                  data-inner
                  className="mt-1.5 text-xs leading-[1.7] text-heading-dark/75"
                >
                  Evening hands-on projects, artistic reflection, and tactile
                  pursuits beyond digital screens.
                </p>
              </div>
            </article>

            <article
              data-card
              className="flex flex-col bg-white p-6 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.45)] sm:p-7"
            >
              <blockquote data-quote className="relative pl-5">
                <span
                  data-quote-rule
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-[2px] bg-secondary"
                />
                <p
                  data-inner
                  className="font-heading text-lg italic leading-[1.55] text-heading-dark md:text-xl"
                >
                  “Residential life is not an extension of the classroom; it is
                  the hearth where friendships deepen and character takes quiet
                  root.”
                </p>
                <footer
                  data-inner
                  className="mt-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-heading-dark/70"
                >
                  — AUREN Editorial Journal
                </footer>
              </blockquote>

              <dl className="mt-6 space-y-2.5">
                {RHYTHMS.map((r) => (
                  <div
                    key={r.t}
                    data-inner
                    className="flex gap-3 text-xs leading-relaxed"
                  >
                    <dt className="w-[60px] shrink-0 pt-px text-[10px] font-semibold tracking-[0.04em] text-secondary">
                      {r.t}
                    </dt>
                    <dd className="text-heading-dark/75">{r.d}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Everyday;
