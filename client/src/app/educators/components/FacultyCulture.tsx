"use client";

import React, { useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import {
  BookOpen,
  Infinity as InfinityIcon,
  RotateCw,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
/* TODO: point to your real asset keys */
const CultureOne = cloudinary.oueEducators.personOne;
const CultureTwo = cloudinary.oueEducators.personTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const POINTS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: RotateCw,
    title: "Continuous Growth",
    text: "Encouraging regular reflection, professional development and the refinement of classroom practices.",
  },
  {
    icon: BookOpen,
    title: "New Perspectives",
    text: "Remaining informed about evolving educational approaches, child development, contemporary teaching practices and emerging ideas that can enrich the learning experience.",
  },
  {
    icon: InfinityIcon,
    title: "Growing Together",
    text: "Building a professional culture where educators share knowledge, exchange experiences and learn collaboratively.",
  },
];

const PHOTOS: {
  src: ImageProps["src"];
  alt: string;
  pos: string;
  speed: number;
  shadow: string;
}[] = [
  {
    src: CultureOne,
    alt: "A senior educator listening thoughtfully during a faculty discussion",
    pos: "left-0 top-0",
    speed: -3,
    shadow: "",
  },
  {
    src: CultureTwo,
    alt: "An educator reading and taking notes at a desk beside a garden window",
    pos: "bottom-0 right-0",
    speed: 3,
    shadow: "shadow-[0_26px_50px_-24px_rgba(10,33,72,0.55)]",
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

const FacultyCulture: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* text column */
        whenVisible(
          el.querySelector("[data-text-col]"),
          () => {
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
                stagger: 0.06,
                delay: 0.1,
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
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-rule]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.4, delay: 0.8, ease: "expo.inOut" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-point]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.12,
                delay: 1,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 85%",
        );

        /* collage */
        whenVisible(
          el.querySelector("[data-collage]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-reveal]"),
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                stagger: 0.2,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-zoom]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.8, stagger: 0.2, ease: "power2.out" },
            );
          },
          "top 88%",
        );

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      /* collage depth – desktop only; lives on the outer [data-float] */
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          el.querySelectorAll<HTMLElement>("[data-float]").forEach((node) => {
            const s = Number(node.dataset.speed ?? 3);
            gsap.fromTo(
              node,
              { yPercent: -s },
              {
                yPercent: s,
                ease: "none",
                scrollTrigger: {
                  trigger: node,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1.2,
                },
              },
            );
          });
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-10 pb-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          {/* Text */}
          <div data-text-col>
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.24em] text-secondary sm:text-[11px]"
            >
              Faculty Culture &amp; Scholarship
            </p>
            <h2
              aria-label="Those Who Guide Learning Never Stop Learning."
              className="mt-3 max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.12] text-primary md:text-4xl lg:text-5xl"
            >
              <span className="block">
                <SplitWords text="Those Who Guide" />
              </span>
              <span className="block">
                <SplitWords text="Learning Never Stop Learning." />
              </span>
            </h2>

            <div className="mt-5 max-w-[600px] space-y-5 text-[15px] leading-[1.85] text-heading-dark/75">
              <p data-fade>
                Education is constantly evolving, and so is the responsibility
                of an educator. At AUREN, we value teachers who approach their
                profession with curiosity, reflect on their practices and remain
                receptive to new perspectives in education.
              </p>
              <p data-fade>
                A culture of professional learning encourages educators to
                refine their teaching approaches, exchange ideas with colleagues
                and respond thoughtfully to the changing needs of learners.
              </p>
            </div>

            <div className="relative mt-5 max-w-[600px] pt-8">
              <span
                data-rule
                className="absolute left-0 top-0 h-px w-full origin-left bg-black/[0.08]"
              />
              <ul className="space-y-6">
                {POINTS.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.title} data-point className="group flex gap-4">
                      <Icon
                        size={18}
                        className="mt-1 shrink-0 text-secondary transition-transform duration-500 group-hover:scale-110 group-[:nth-child(3)]:text-primary"
                      />
                      <div>
                        <h3 className="font-heading text-base font-medium text-primary md:text-lg">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 max-w-lg text-[13px] leading-[1.7] text-heading-dark/70">
                          {p.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Collage */}
          <div
            data-collage
            className="relative mx-auto h-[340px] w-full max-w-[640px] sm:h-[460px] lg:mx-0 lg:h-[500px] lg:max-w-none"
          >
            {PHOTOS.map((p, index) => (
              <div
                key={p.alt}
                data-float
                data-speed={p.speed}
                onClick={() =>
                  setActivePhoto((prev) => (prev === index ? null : index))
                }
                className={`absolute h-[88%] w-[62%] cursor-pointer ${p.pos} ${
                  activePhoto === index ? "z-30" : "z-0"
                }`}
              >
                <div data-reveal className="h-full w-full">
                  <div
                    className={`group relative h-full w-full overflow-hidden ${p.shadow}`}
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        sizes="(min-width:1280px) 520px, (min-width:1024px) 34vw, 62vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacultyCulture;
