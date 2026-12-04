"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Flower2, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const BoysImg = cloudinary.boardings.spaceOne;
const GirlsImg = cloudinary.boardings.spaceTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type House = {
  chapter: string;
  badge: string;
  badgeClass: string;
  title: string;
  text: string;
  features: { icon: LucideIcon; t: string; d: string }[];
  cta: string;
  src: ImageProps["src"];
  alt: string;
  side: "left" | "right";
};

const HOUSES: House[] = [
  {
    chapter: "Chapter 01 // Dedicated Residence",
    badge: "House 01: Boys' Hostel",
    badgeClass: "bg-heading-dark text-white",
    title: "Quiet Strength & Studious Focus",
    text: "Designed to balance energetic engagement with restful evening calm. The boys' hostel features comfortable personal spaces, organized reading rooms, and shared study lounges positioned to overlook the quiet courtyards of the campus.",
    features: [
      {
        icon: ShieldCheck,
        t: "Dedicated Residential Boundaries",
        d: "Independent security and living perimeters specifically maintained for the boys' hostel.",
      },
      {
        icon: BookOpen,
        t: "Supervised Academic Evening Hours",
        d: "Atmosphere tailored for focused revision, self-study, and peaceful evening winding down.",
      },
    ],
    cta: "Inquiries regarding boys' cohort allocations",
    src: BoysImg,
    alt: "Boys studying at a long oak table in a book-lined study lounge",
    side: "right",
  },
  {
    chapter: "Chapter 02 // Dedicated Residence",
    badge: "House 02: Girls' Hostel",
    badgeClass: "bg-secondary text-white",
    title: "Serene Haven & Peer Encouragement",
    text: "An inviting, sun-drenched sanctuary centered around mutual encouragement and intellectual curiosity. The girls' residential hostel offers calm communal sitting spaces, quiet study alcoves, and a safe, nurturing environment to grow in confidence.",
    features: [
      {
        icon: ShieldCheck,
        t: "Dedicated Residential Boundaries",
        d: "Independent security and living facilities uniquely dedicated to the girls' hostel.",
      },
      {
        icon: Flower2,
        t: "Warm Domestic Harmony",
        d: "Tranquil environments designed for reading, healthy dialogue, and restorative rest.",
      },
    ],
    cta: "Inquiries regarding girls' cohort allocations",
    src: GirlsImg,
    alt: "Girls studying together around a wooden table in a sunlit sitting room",
    side: "left",
  },
];

const Spaces: React.FC = () => {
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
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.8");

        gsap.utils.toArray<HTMLElement>("[data-house]").forEach((house) => {
          const q = gsap.utils.selector(house);
          const fromLeft = house.dataset.side === "left";

          gsap
            .timeline({
              defaults: { ease: "power4.out" },
              scrollTrigger: { trigger: house, start: "top 80%" },
            })
            .fromTo(
              q("[data-band]"),
              { clipPath: "inset(0 0 100% 0)" },
              { clipPath: "inset(0 0 0% 0)", duration: 1.5, ease: "expo.inOut" },
            )
            .fromTo(q("[data-img]"), { scale: 1.25 }, { scale: 1, duration: 2.2 }, 0)
            .from(
              q("[data-panel]"),
              { x: fromLeft ? -50 : 50, opacity: 0, duration: 1.3 },
              0.6,
            )
            .from(
              q("[data-inner]"),
              { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 },
              "-=0.9",
            );

          gsap.fromTo(
            q("[data-img]"),
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: house,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} py-16`}>
        <div
          data-head-wrap
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Dedicated Sanctum
          </p>
          <h2
            aria-label="Two Spaces. One Sense of Belonging."
            className="mt-3 font-heading text-3xl sm:text-3xl leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <span className="block font-semibold">
              <SplitWords text="Two Spaces." />
            </span>
            <span className="block font-normal italic text-secondary">
              <SplitWords text="One Sense of Belonging." />
            </span>
          </h2>
          <p
            data-fade
            className="mt-5 max-w-2xl text-sm leading-[1.8] text-heading-dark/75 md:text-base"
          >
            Auren provides strictly separate hostel accommodation for boys and
            girls, with dedicated residential spaces designed for comfort, quiet
            study, and warm camaraderie.
          </p>
        </div>
      </div>

      <div className="space-y-6 pb-16">
        {HOUSES.map((h) => (
          <article
            key={h.badge}
            data-house
            data-side={h.side}
            className="relative overflow-hidden"
          >
            {/* image band */}
            <div
              data-band
              className="relative h-[260px] w-full overflow-hidden will-change-[clip-path] sm:h-[340px] lg:absolute lg:inset-0 lg:h-full"
            >
              <div
                data-img
                className="absolute inset-x-0 -top-[4%] h-[108%] will-change-transform"
              >
                <Image
                  src={h.src}
                  alt={h.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-transparent via-heading-dark/40 to-heading-dark/60"
              />
            </div>

            {/* panel */}
            <div
              className={`${CONTAINER} relative py-8 lg:flex lg:min-h-[500px] lg:items-center lg:py-12 ${
                h.side === "right" ? "lg:justify-end" : "lg:justify-start"
              }`}
            >
              <div
                data-panel
                className="w-full border border-black/[0.06] rounded-md bg-white p-6 shadow-[0_30px_60px_-30px_rgba(10,33,72,0.5)] sm:p-7 lg:max-w-[520px] lg:bg-white/95 lg:backdrop-blur-sm"
              >
                <div
                  data-inner
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] pb-3"
                >
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    {h.chapter}
                  </p>
                  <span
                    className={`px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] ${h.badgeClass}`}
                  >
                    {h.badge}
                  </span>
                </div>

                <h3
                  data-inner
                  className="mt-4 font-heading text-2xl font-semibold leading-snug text-heading-dark md:text-[28px]"
                >
                  {h.title}
                </h3>
                <p
                  data-inner
                  className="mt-3 text-[13px] leading-[1.8] text-heading-dark/75"
                >
                  {h.text}
                </p>

                <ul className="mt-5 space-y-3">
                  {h.features.map((f) => (
                    <li key={f.t} data-inner className="flex gap-3">
                      <f.icon
                        size={16}
                        strokeWidth={1.6}
                        className="mt-0.5 shrink-0 text-secondary"
                      />
                      <div>
                        <p className="text-xs font-semibold text-heading-dark">
                          {f.t}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-heading-dark/70">
                          {f.d}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div
                  data-inner
                  className="mt-5 flex flex-col gap-3 border-t border-black/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <Link
                    href="/enquiry"
                    className="group/link inline-flex w-fit items-center gap-2 border-b border-secondary pb-1 text-[10px] font-bold uppercase tracking-[0.1em] text-heading-dark transition-colors hover:text-secondary"
                  >
                    <span className="max-w-[160px] leading-snug">{h.cta}</span>
                    <ArrowRight
                      size={12}
                      className="shrink-0 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                  </Link>
                  <p className="max-w-[200px] text-[10px] italic leading-snug text-heading-dark/55">
                    * Approved photography will reflect verified operational
                    campus facilities upon opening.
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Spaces;
