"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
/* TODO: point these to your real asset keys */
const StudioImg = cloudinary.carrers.cardOne;
const GuildImg = cloudinary.carrers.cardTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const LEFT_CARDS = [
  {
    title: "Inspiring Learning",
    text: "Crafting resonant inquiry frameworks that welcome spirited questions and illuminate first principles.",
  },
  {
    title: "Thinking Creatively",
    text: "Weaving multidisciplinary approaches into daily instruction, from mathematical proofs to architectural form.",
  },
];

const RIGHT_CARDS = [
  {
    title: "Learning Together",
    text: "Engaging in weekly peer lesson clinics and transdisciplinary curricular design circles.",
  },
  {
    title: "Building Connections",
    text: "Grounding academic rigor in humane pastoral presence, empathy, and active listening.",
  },
];

const Card: React.FC<{ title: string; text: string }> = ({ title, text }) => (
  <div
    data-card
    className="group relative overflow-hidden rounded-sm bg-section-alt p-5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_24px_40px_-24px_rgba(10,33,72,0.3)] sm:p-6"
  >
    <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />
    <h3 className="font-heading text-lg font-semibold leading-snug text-heading-dark transition-transform duration-500 group-hover:translate-x-1 md:text-xl">
      {title}
    </h3>
    <p className="mt-2 max-w-[300px] text-[13px] leading-[1.7] text-heading-dark/75">
      {text}
    </p>
  </div>
);

const CareersPedagogy: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* heading */
        gsap.from("[data-head]", {
          y: 40,
          opacity: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 88%" },
        });

        /* each image: curtain wipe + zoom settle (+ parallax, except natural-size image) */
        gsap.utils.toArray<HTMLElement>("[data-photo]").forEach((photo) => {
          const clip = photo.querySelector("[data-clip]");
          const inner = photo.querySelector("[data-inner]");
          const label = photo.querySelector("[data-label]");
          const isNatural = photo.hasAttribute("data-natural");

          const tl = gsap.timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: photo, start: "top 85%" },
          });

          tl.from(photo, { y: 60, opacity: 0, duration: 1.3 })
            .fromTo(
              clip,
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.6,
                ease: "expo.inOut",
              },
              0.1,
            )
            .fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 2 }, 0.1)
            .from(
              label,
              { x: -24, opacity: 0, duration: 1, ease: "power3.out" },
              0.9,
            );

          /* parallax needs the oversize box, so skip it for the natural-size image */
          if (!isNatural) {
            gsap.fromTo(
              inner,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: "none",
                scrollTrigger: {
                  trigger: photo,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2,
                },
              },
            );
          }
        });

        /* quote */
        const q = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-quote]", start: "top 88%" },
        });
        q.fromTo(
          "[data-quote]",
          { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", opacity: 0.6 },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            opacity: 1,
            duration: 1.4,
            ease: "expo.inOut",
          },
        )
          .from(
            "[data-qword]",
            { yPercent: 120, duration: 1, stagger: 0.03 },
            0.4,
          )
          .from(
            "[data-qfoot]",
            { y: 14, opacity: 0, duration: 0.9 },
            "-=0.5",
          );

        /* cards */
        ScrollTrigger.batch("[data-card]", {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 40,
              opacity: 0,
              scale: 0.98,
              duration: 1.1,
              stagger: 0.12,
              ease: "power4.out",
              clearProps: "transform,opacity",
            }),
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const QUOTE =
    "“Great teaching is not the delivery of an unyielding syllabus; it is the ignition of an enduring curiosity.”";

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-10 pb-20`}>
        {/* Heading */}
        <div data-head-wrap>
          <p
            data-head
            className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]"
          >
            Pedagogical Realm · The Educator&apos;s Craft
          </p>
          <h2
            data-head
            className="mt-2 max-w-4xl font-heading text-3xl font-semibold leading-[1.1] text-heading-dark md:text-4xl xl:text-5xl"
          >
            Every Day Is an Opportunity to Inspire.
          </h2>
        </div>

        {/* items-stretch: right column grows to the left column's height on desktop */}
        <div className="mt-8 grid items-stretch gap-5 md:mt-10 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:gap-6">
          {/* ===== Left ===== */}
          <div className="flex flex-col gap-4">
            <div
              data-photo
              data-natural
              className="relative rounded-md shadow-[0_24px_50px_-30px_rgba(10,33,72,0.45)] ring-1 ring-secondary/40"
            >
              {/* natural ratio: image sets its own height, zero crop */}
              <div
                data-clip
                className="relative w-full overflow-hidden rounded-md will-change-[clip-path]"
              >
                <div data-inner className="will-change-transform">
                  <Image
                    src={StudioImg}
                    alt="Teacher sitting beside a young student in a bright, plant-filled atrium"
                    width={0}
                    height={0}
                    sizes="(min-width:1280px) 800px, (min-width:1024px) 58vw, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
                <span
                  data-label
                  className="absolute bottom-3 left-3 bg-heading-dark px-3 py-2 text-[11px] font-semibold tracking-[0.04em] text-white shadow-md sm:bottom-4 sm:left-4"
                >
                  Design &amp; Technology Inquiry Studio
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {LEFT_CARDS.map((c) => (
                <Card key={c.title} {...c} />
              ))}
            </div>
          </div>

          {/* ===== Right ===== */}
          <div className="flex flex-col gap-5">
            {/* mobile/tablet: fixed 16/10. desktop: fills all free height (no bottom gap) */}
            <div
              data-photo
              className="relative rounded-md shadow-[0_24px_50px_-30px_rgba(10,33,72,0.45)] ring-1 ring-secondary/40 lg:min-h-[320px] lg:flex-1"
            >
              <div
                data-clip
                className="relative aspect-[16/10] w-full overflow-hidden rounded-md will-change-[clip-path] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
              >
                <div
                  data-inner
                  className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                >
                  <Image
                    src={GuildImg}
                    alt="Senior educator smiling thoughtfully in a bright, book-filled study space"
                    fill
                    sizes="(min-width:1280px) 560px, (min-width:1024px) 40vw, 100vw"
                    className="object-cover object-[50%_30%]"
                  />
                </div>
                <span
                  data-label
                  className="absolute bottom-3 left-3 bg-heading-dark px-3 py-2 text-[11px] font-semibold tracking-[0.04em] text-white shadow-md sm:bottom-4 sm:left-4"
                >
                  Observational Life Sciences Guild
                </span>
              </div>
            </div>

            <figure
              data-quote
              className="rounded-r-sm border-l-4 border-[#7a5c14] bg-section-alt px-6 py-7 will-change-[clip-path] sm:px-8"
            >
              <blockquote className="font-heading text-lg font-medium italic leading-[1.55] text-heading-dark md:text-xl">
                {QUOTE.split(" ").map((w, i) => (
                  <span
                    key={i}
                    className="mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom"
                  >
                    <span
                      data-qword
                      className="inline-block will-change-transform"
                    >
                      {w}
                    </span>
                  </span>
                ))}
              </blockquote>
              <figcaption
                data-qfoot
                className="mt-4 text-xs text-heading-dark/75"
              >
                —{" "}
                <span className="font-bold text-heading-dark">
                  Academic Leadership Charter
                </span>
                , Auren International School
              </figcaption>
            </figure>

            <div className="grid gap-4 sm:grid-cols-2">
              {RIGHT_CARDS.map((c) => (
                <Card key={c.title} {...c} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersPedagogy;