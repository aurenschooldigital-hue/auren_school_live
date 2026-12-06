"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";

const Pottery = cloudinary.oueEducators.techOne;
const Discovery = cloudinary.oueEducators.techTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Learning Doesn't Happen in Just One Way.";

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
    tag: "Formal Learning",
    title: "Structured Academic Foundations",
    text: "Structured learning experiences provide the foundation for academic understanding. Educators organise lessons, introduce concepts, encourage questioning and guide children through progressive learning objectives.",
    tone: "gold",
  },
  {
    no: "02",
    tag: "Informal Learning",
    title: "Everyday Discovery & Dialogue",
    text: "Some of the most meaningful learning moments emerge through conversations, observations and everyday interactions. Educators encourage spontaneous questions, thoughtful discussions and the exchange of ideas beyond structured lessons.",
    tone: "navy",
  },
  {
    no: "03",
    tag: "Experiential Learning",
    title: "Learning Through Direct Engagement",
    text: "Learning becomes more meaningful when children have opportunities to engage directly with ideas. Educators create opportunities for practical application, demonstrations, investigations and activities that connect understanding with experience.",
    tone: "gold",
  },
  {
    no: "04",
    tag: "Collaborative Learning",
    title: "Shared Thinking & Teamwork",
    text: "Learning becomes richer when children share ideas, work together and learn from one another. Educators encourage group activities, peer discussions and collaborative projects that help children develop communication, teamwork and mutual understanding.",
    tone: "navy",
  },
];

/* content stays visible until its trigger fires */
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
        {item.no}. {item.tag}
      </p>
      <h3
        data-text
        className="mt-3 font-heading text-xl font-medium leading-snug text-primary md:text-2xl"
      >
        {item.title}
      </h3>
      <p
        data-text
        className="mt-3 max-w-md text-[14px] leading-[1.7] text-heading-dark/75"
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
              unoptimized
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
      id="learning-environments"
      className="relative scroll-mt-20 overflow-hidden bg-white"
    >
      <div className={`${CONTAINER} pb-10 pt-20`}>
        {/* Header */}
        <div data-head className="relative pb-8">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
            <div>
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.24em] text-secondary sm:text-[11px]"
              >
                Different Learning Environments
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
              className="max-w-sm text-sm leading-[1.8] text-heading-dark/75 lg:justify-self-end lg:pb-2"
            >
              At AUREN, learning grows through instruction, interaction, and
              real-world experiences, connecting what children learn with what
              they experience.
            </p>
          </div>
          <span
            data-hrule
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-black/[0.08]"
          />
        </div>

        <div className="mt-10 space-y-10 lg:mt-14 lg:space-y-14">
          {/* Row 1 : Formal & Informal (Text Left, Image Right) */}
          <div
            data-row
            data-image-side="right"
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.4fr)] lg:gap-14"
          >
            <div className="space-y-8">
              <Entry item={ITEMS[0]} />
              <Entry item={ITEMS[1]} />
            </div>
            <Photo
              src={Pottery}
              alt="Educators guiding students through structured concept building and spontaneous discussion"
              caption="Formal &amp; Informal Learning Environments"
            />
          </div>

          {/* Row 2 : Experiential & Collaborative (Image Left, Text Right) */}
          <div
            data-row
            data-image-side="left"
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.95fr)] lg:gap-14"
          >
            <div className="order-2 lg:order-1">
              <Photo
                src={Discovery}
                alt="Students actively exploring hands-on materials and collaborating in a project setting"
                caption="Experiential &amp; Collaborative Discovery"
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