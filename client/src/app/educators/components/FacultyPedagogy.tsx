"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
/* TODO: point to your real asset keys */
const Pottery = cloudinary.oueEducators.techOne;
const Discovery = cloudinary.oueEducators.techTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "A Different Approach to Teaching. A Deeper Approach to Learning.";

type Item = {
  no: string;
  tag: string;
  title: string;
  text: string;
  tone: "gold" | "navy";
};

const ITEMS: Item[] = [
  {
    no: "01",
    tag: "Differentiated Learning",
    title: "Learning That Responds to the Child",
    text: "Learning experiences are shaped around children's individual readiness, learning needs, pace and potential. The focus is not on expecting every child to learn in exactly the same way, but on creating meaningful opportunities for each learner.",
    tone: "gold",
  },
  {
    no: "02",
    tag: "Co-Construction of Knowledge",
    title: "Knowledge Built Together",
    text: "Children are encouraged to participate actively in building understanding. Through questions, conversations, shared experiences and reflection, learning becomes something they actively create rather than simply receive.",
    tone: "navy",
  },
  {
    no: "03",
    tag: "Experiential Learning",
    title: "Learning Through Experience",
    text: "Learning extends beyond formal instruction. Meaningful experiences, exploration, observation and practical engagement help children connect ideas with the world around them.",
    tone: "gold",
  },
  {
    no: "04",
    tag: "Peer and Collaborative Learning",
    title: "Learning With One Another",
    text: "Children develop understanding through interaction, shared thinking and working together. Collaboration encourages communication, listening, respect for different perspectives and collective problem-solving.",
    tone: "navy",
  },
];

/* content stays visible until its trigger fires – see FacultyHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const Entry: React.FC<{ item: Item }> = ({ item }) => {
  const gold = item.tone === "gold";
  return (
    <div className="relative py-1 pl-5 sm:pl-6">
      <span
        data-bar
        aria-hidden="true"
        className={`absolute left-0 top-0 h-full w-[2px] origin-top ${
          gold ? "bg-secondary" : "bg-primary"
        }`}
      />
      <p
        data-text
        className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
          gold ? "text-secondary" : "text-primary"
        }`}
      >
        {item.no} • {item.tag}
      </p>
      <h3
        data-text
        className="mt-3 font-heading text-xl font-medium leading-snug text-primary md:text-2xl"
      >
        {item.title}
      </h3>
      <p
        data-text
        className="mt-3 max-w-md text-[14.5px] leading-[1.7] text-heading-dark/75"
      >
        {item.text}
      </p>
    </div>
  );
};

const Photo: React.FC<{
  src: ImageProps["src"];
  alt: string;
  caption: string;
}> = ({ src, alt, caption }) => (
  <div data-frame>
    <figure className="group relative overflow-hidden border border-black/[0.08] bg-white p-px">
      <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[2.02/1]">
        <div data-img className="absolute inset-x-0 -top-[6%] h-[112%]">
          <div data-zoom className="absolute inset-0">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(min-width:1280px) 860px, (min-width:1024px) 60vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
            />
          </div>
        </div>
        <figcaption
          data-cap
          className="absolute bottom-0 left-3 border-l-2 border-secondary bg-white px-4 py-2 text-[10px] font-medium uppercase tracking-[0.08em] text-primary shadow-sm sm:left-4"
        >
          {caption}
        </figcaption>
      </div>
    </figure>
  </div>
);

const FacultyPedagogy: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* header */
        whenVisible(el.querySelector("[data-head]"), () => {
          gsap.fromTo(
            el.querySelector("[data-eyebrow]"),
            { y: 12, opacity: 0, letterSpacing: "0.5em" },
            {
              y: 0,
              opacity: 1,
              letterSpacing: "0.24em",
              duration: 1.3,
              ease: "power4.out",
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
              stagger: 0.05,
              delay: 0.1,
              ease: "power4.out",
            },
          );
          gsap.fromTo(
            el.querySelector("[data-intro]"),
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              delay: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
          gsap.fromTo(
            el.querySelector("[data-hrule]"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.6, delay: 0.3, ease: "expo.inOut" },
          );
        });

        /* one trigger per row */
        el.querySelectorAll<HTMLElement>("[data-row]").forEach((row) => {
          const q = gsap.utils.selector(row);
          const fromLeft = row.dataset.imageSide === "left";

          whenVisible(
            row,
            () => {
              gsap.fromTo(
                q("[data-bar]"),
                { scaleY: 0 },
                {
                  scaleY: 1,
                  duration: 1.2,
                  stagger: 0.15,
                  ease: "expo.inOut",
                },
              );
              gsap.fromTo(
                q("[data-text]"),
                { y: 26, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 1,
                  stagger: 0.08,
                  delay: 0.1,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-frame]"),
                { x: fromLeft ? -40 : 40, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 1.3,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-zoom]"),
                { scale: 1.15 },
                { scale: 1, duration: 1.8, ease: "power2.out" },
              );
              gsap.fromTo(
                q("[data-cap]"),
                { y: 14, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.9,
                  delay: 0.7,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
            "top 82%",
          );

          /* parallax lives on [data-img]; the reveal never touches it */
          gsap.fromTo(
            q("[data-img]"),
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="pedagogy"
      className="relative scroll-mt-20 overflow-hidden bg-white"
    >
      <div className={`${CONTAINER} pb-8 pt-16`}>
        {/* Header */}
        <div data-head className="relative pb-8">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div>
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.24em] text-secondary sm:text-[11px]"
              >
                Pedagogical Architecture
              </p>
              <h2
                aria-label={HEADING}
                className="mt-3 max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-primary md:text-4xl lg:text-5xl"
              >
                <SplitWords text={HEADING} />
              </h2>
            </div>
            <p
              data-intro
              className="max-w-sm text-sm leading-[1.9] text-heading-dark/75 lg:justify-self-end lg:pb-2"
            >
              Every child learns differently. At AUREN, teaching responds to the
              learner, the learning need and the possibilities within every
              experience.
            </p>
          </div>
          <span
            data-hrule
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-black/[0.08]"
          />
        </div>

        <div className="mt-10 space-y-10 lg:mt-14 lg:space-y-14">
          {/* Row 1 : text + image right */}
          <div
            data-row
            data-image-side="right"
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-16"
          >
            <div className="space-y-8">
              <Entry item={ITEMS[0]} />
              <Entry item={ITEMS[1]} />
            </div>
            <Photo
              src={Pottery}
              alt="Students working with clay at wooden tables in a brick-walled pottery studio"
              caption="Collaborative Investigation & Inquiry"
            />
          </div>

          {/* Row 2 : image left + text */}
          <div
            data-row
            data-image-side="left"
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)] lg:gap-16"
          >
            <div className="order-2 lg:order-1">
              <Photo
                src={Discovery}
                alt="Children examining leaves with magnifying glasses beside a wooden architectural model"
                caption="Hands-On Experiential Discovery"
              />
            </div>
            <div className="order-1 space-y-8 lg:order-2">
              <Entry item={ITEMS[2]} />
              <Entry item={ITEMS[3]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacultyPedagogy;
