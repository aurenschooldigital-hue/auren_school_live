"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
import cloudinary from "@/assets/cloudinary";

const Journey = cloudinary.aboutUs.journey;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const STEPS = [
  {
    num: "01",
    title: "What AUREN Brings",
    tag: "The Beginning",
    paras: [
      "The idea behind AUREN is rooted in the belief that every child deserves an opportunity to discover their abilities, develop their individuality and grow with confidence.",
      "Education should go beyond textbooks and examinations. It should encourage children to question, explore, think independently, express ideas and transform what they learn into meaningful experiences.",
    ],
    footer: "Conceived to serve curious minds in Putampalli & beyond",
  },
  {
    num: "02",
    title: "The Belief Behind the Vision",
    tag: "Core Positioning",
    paras: [
      "AUREN embraces a learning approach where curiosity meets creativity, knowledge connects with experience, and human intelligence works alongside artificial intelligence.",
    ],
  },
];

const AboutJourney: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
          .from(
            "[data-word]",
            { yPercent: 110, opacity: 0, duration: 0.95, stagger: 0.05 },
            0.1,
          )
          .from("[data-fade]", { y: 20, opacity: 0, duration: 0.9 }, "-=0.6")
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.2,
              ease: "expo.inOut",
            },
            0.2,
          );

        /* photo — clean clip reveal without scale blur */
        const photo = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: "[data-photo-wrap]", start: "top 85%" },
        });
        photo
          .from("[data-back]", { x: -16, y: 16, opacity: 0, duration: 1 })
          .fromTo(
            "[data-photo]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.3,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-cap]",
            { y: 16, opacity: 0, duration: 0.8, stagger: 0.08 },
            "-=0.7",
          );

        /* timeline */
        gsap.fromTo(
          "[data-sub]",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-sub]",
              start: "top 95%",
              once: true,
            },
          },
        );

             gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          const seg = step.querySelector("[data-vline]");
          if (!seg) return;
          gsap.fromTo(
            seg,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: step,
                start: "top 75%",
                end: "bottom 55%",
                scrub: 1,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: step,
              start: "top 95%",
              once: true,
            },
          });

          tl.fromTo(
            step.querySelector("[data-node]"),
            { scale: 0.6, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              ease: "back.out(2)",
            },
          )
            .fromTo(
              step.querySelector("[data-stepcard]"),
              { x: 20, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.7 },
              "-=0.25",
            )
            .fromTo(
              step.querySelectorAll("[data-stepfade]"),
              { y: 10, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, stagger: 0.05 },
              "-=0.35",
            );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-8 pb-20`}>
        {/* Heading */}
        <div data-head-wrap className="relative pb-8">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
            <div>
              <p
                data-eyebrow
                className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-secondary sm:text-[11px]"
              >
                The Beginning of a Vision
              </p>
              <h2
                aria-label="Where every Vision Becomes a Journey."
                className="mt-4 max-w-xl font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text="Where every Vision Becomes a" />{" "}
                <span className="text-secondary">
                  <SplitWords text="Journey." />
                </span>
              </h2>
            </div>
            <p
              data-fade
              className="max-w-md text-sm leading-[1.8] text-heading-dark/70 md:text-base lg:justify-self-end"
            >
              Every meaningful journey begins with an idea. A belief that
              something can be different, something can be better, and something
              meaningful can be created for future generations.
            </p>
          </div>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/10"
          />
        </div>

        {/* Balanced 0.85 : 1.15 Grid so Image height matches Timeline height */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          {/* Photo — exact 2400x2520 ratio, zero cut-off */}
          <div data-photo-wrap className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
            <span
              data-back
              aria-hidden="true"
              className="absolute -inset-2.5 z-0 rounded-2xl bg-[#f3ede0] shadow-[0_30px_60px_-30px_rgba(10,33,72,0.3)]"
            />
            <div
              data-photo
              className="relative aspect-[2400/2520] w-full overflow-hidden rounded-xl will-change-[clip-path]"
            >
              <div data-photo-img className="absolute inset-0">
                <Image
                  src={Journey}
                  alt="Smiling students in school uniforms collaborating together in a bright classroom"
                  fill
                  unoptimized
                  priority
                  sizes="(min-width:1280px) 540px, (min-width:1024px) 42vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-heading-dark/85 via-heading-dark/40 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p
                  data-cap
                  className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
                >
                  <span className="size-1.5 rounded-full bg-secondary" />
                  Foundational Impetus
                </p>
                <p
                  data-cap
                  className="mt-2 max-w-md font-heading text-lg italic leading-snug sm:text-xl"
                >
                  “A school shaped by a vision. A learning journey designed for
                  the future.”
                </p>
                <p
                  data-cap
                  className="mt-3 text-[10px] uppercase tracking-[0.1em] text-white/70"
                >
                  AUREN Campus Reserve · Putampalli, Kadapa
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            {/* <div data-sub className="relative pb-3">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-heading-dark">
                <span className="size-1.5 rounded-full bg-secondary" />
                Founding Progression
              </p>
              <span className="absolute inset-x-0 bottom-0 h-px bg-black/[0.08]" />
            </div> */}

             <ol data-steps className="relative mt-8 space-y-4 lg:mt-10">
              {STEPS.map((s, i) => (
                <li key={s.num} data-step className="relative pl-12">
                  {/* line segment: this node → next node (none after the last step) */}
                  {i < STEPS.length - 1 && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-14 left-[11px] top-10 w-px bg-secondary/20"
                      />
                      <span
                        data-vline
                        aria-hidden="true"
                        className="absolute -bottom-14 left-[11px] top-10 w-px bg-secondary will-change-transform"
                      />
                    </>
                  )}
                  <span
                    data-node
                    className="absolute left-0 top-7 flex size-6 items-center justify-center rounded-full border-2 border-secondary bg-white"
                  >
                    <span className="size-1.5 rounded-full bg-secondary" />
                  </span>

                  <article
                    data-stepcard
                    className="group rounded-lg border border-black/[0.06] bg-white p-5 shadow-[0_6px_24px_-18px_rgba(10,33,72,0.35)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-secondary/50 hover:shadow-[0_26px_44px_-26px_rgba(10,33,72,0.3)] sm:p-6"
                  >
                    <header
                      data-stepfade
                      className="flex flex-wrap items-center justify-between gap-2"
                    >
                      <h3 className="flex items-baseline gap-3 font-heading text-xl font-medium text-heading-dark sm:text-2xl">
                        <span className="text-[10px] font-semibold tracking-[0.1em] text-secondary">
                          {s.num}
                        </span>
                        {s.title}
                      </h3>
                      <span className="rounded-[3px] bg-section-alt px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-heading-dark/70">
                        {s.tag}
                      </span>
                    </header>

                    <div className="mt-3 space-y-4">
                      {s.paras.map((p) => (
                        <p
                          key={p}
                          data-stepfade
                          className="max-w-xl text-[13px] leading-[1.75] text-heading-dark/75"
                        >
                          {p}
                        </p>
                      ))}
                    </div>

                    {s.footer && (
                      <p
                        data-stepfade
                        className="mt-4 border-t border-black/[0.06] pt-3 text-[11px] text-heading-dark/70"
                      >
                        <span className="text-secondary">Origin:</span>{" "}
                        <span className="italic">{s.footer}</span>
                      </p>
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutJourney;