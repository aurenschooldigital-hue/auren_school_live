"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const QUOTE =
  "“Every story at AUREN begins with a shared experience, nurtured in light, curiosity, and mutual respect.”";

const EventsEthos: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.from("[data-card]", { y: 60, opacity: 0, duration: 1.3 })
          // Elegant horizontal unmasking of the quote box
          .fromTo(
            "[data-quote]",
            { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.4,
              ease: "expo.inOut",
            },
            0.2,
          )
          .from("[data-eyebrow]", { y: 15, opacity: 0, duration: 0.9 }, 0.6)
          .from(
            "[data-word]",
            { yPercent: 120, duration: 1, stagger: 0.025, ease: "power4.out" },
            0.7,
          )
          .from(
            "[data-qfoot]",
            { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.6",
          )
          .from("[data-line]", { yPercent: 120, duration: 1.2 }, 0.6)
          .from(
            "[data-fade]",
            { y: 25, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.8",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-[#f4f3ee]">
      <div className={`${CONTAINER} py-20`}>
        <div
          data-card
          className="rounded-xl bg-white px-4 py-6 shadow-[0_4px_24px_-18px_rgba(10,33,72,0.35)] sm:px-8 sm:py-10 lg:px-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 xl:gap-12">
            {/* Quote block */}
            <div
              data-quote
              className="rounded-r-sm border-l-4 border-[#7a5c14] bg-[#fdf8e7] px-6 py-8 will-change-[clip-path] sm:px-8"
            >
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]"
              >
                Pedagogical Ethos
              </p>

              <p className="mt-3 font-heading text-lg font-medium italic leading-snug text-heading-dark md:text-xl lg:text-2xl">
                {QUOTE.split(" ").map((w, i) => (
                  <span
                    key={i}
                    className="mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom"
                  >
                    <span data-word className="inline-block will-change-transform">
                      {w}
                    </span>
                  </span>
                ))}
              </p>

              <div className="mt-8">
                <p
                  data-qfoot
                  className="text-[11px] font-bold uppercase tracking-[0.04em] text-heading-dark"
                >
                  From the Pastoral Council
                </p>
                <p data-qfoot className="mt-0.5 text-xs text-heading-dark/75">
                  Founding Principles of Relational Scholarship
                </p>
              </div>
            </div>

            {/* Text */}
            <div className="max-w-xl">
              <p
                data-fade
                className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#7a5c14]"
              >
                The Living Campus
              </p>

              <h2 className="mt-2 font-heading text-2xl font-semibold leading-[1.15] text-heading-dark md:text-3xl lg:text-4xl">
                <span className="block overflow-hidden pb-[0.12em]">
                  <span data-line className="block will-change-transform">
                    Every Story Begins with a Shared Experience.
                  </span>
                </span>
              </h2>

              <p
                data-fade
                className="mt-4 text-[15px] leading-[1.8] text-heading-dark/80"
              >
                Our events and chronicle stories are not isolated
                milestones—they reflect the everyday rhythm of life at AUREN.
                From communal dining in the Sunlit Refectory to unhurried
                mathematical discovery under shaded cloisters, each moment
                reinforces student wellbeing and intellectual vitality.
              </p>

              <Link
                data-fade
                href="/a-day-at-auren"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-heading-dark transition-colors hover:text-secondary"
              >
                <span className="relative">
                  Explore Life at AUREN (A Day at AUREN)
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
                </span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsEthos;