"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitChars } from "@/components/ui/SplitText";
const Hero = cloudinary.beyondAcademics.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* each chip jumps to its section on this page */
const CHIPS = [
  { label: "Holistic Co-Curricular Architecture", id: "whole-child" },
  { label: "Physical & Athletic Mastery", id: "sports" },
  { label: "Visual & Performing Arts", id: "performing-arts" },
  { label: "Discovery & Enrichment Clubs", id: "clubs" },
];

const goTo = (id: string) => () =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const BeyondHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-pill]", {
          y: 14,
          opacity: 0,
          scale: 0.92,
          duration: 1.1,
          ease: "back.out(1.6)",
        })
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 4,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.02,
            },
            "-=0.7",
          )
          .from(
            "[data-fade]",
            {
              y: 26,
              opacity: 0,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.9",
          );

        /* Image card reveal - independent from heading timeline */
        const card = root.current?.querySelector<HTMLElement>("[data-card]");
        const cardImage =
          root.current?.querySelector<HTMLElement>("[data-card-img]");

        if (card && cardImage) {
          gsap.fromTo(
            card,
            {
              autoAlpha: 0,
              y: 30,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                toggleActions: "play none none none",
              },
            },
          );

          gsap.fromTo(
            cardImage,
            {
              scale: 1.15,
            },
            {
              scale: 1,
              duration: 1.5,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                toggleActions: "play none none none",
              },
            },
          );
        }

        gsap.fromTo(
          "[data-card-img]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-card]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        gsap.to("[data-arrow]", {
          y: 4,
          duration: 0.9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-section">
      <div className={`${CONTAINER} py-10 sm:py-12 lg:py-16`}>
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <p
            data-pill
            className="inline-flex items-center gap-2.5 rounded-full border border-secondary/30 bg-section-alt px-4 py-1.5 text-[9px] font-medium uppercase tracking-[0.22em] text-heading-dark sm:text-[10px]"
          >
            Dimension 03 &amp; 04
            <span className="h-1 w-1 rounded-full bg-secondary" />
            Education Beyond Textbooks
          </p>

          <h1
            aria-label="The World Is Their Classroom."
            className="mt-5 font-heading text-[30px] font-normal leading-[1.15] text-heading-dark sm:mt-6 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
          >
            <SplitChars text="The World Is Their" />{" "}
            <span className="italic">
              <SplitChars text="Classroom." />
            </span>
          </h1>

          <p
            data-fade
            className="mt-5 max-w-5xl text-[14px] leading-[1.8] text-heading-dark/70 sm:mt-7 sm:text-base sm:leading-[1.85] md:text-lg"
          >
            Learning does not end with lessons or textbooks. It continues
            through movement, creativity, exploration, collaboration and
            meaningful experiences that help children discover their abilities
            and understand the world around them. At AUREN, education extends
            beyond the classroom, creating opportunities for every child to
            explore interests, develop talents, build meaningful relationships
            and discover the many dimensions of their potential.
          </p>
        </div>

        {/* Image card */}
        <div
          data-card
          className="relative mt-8 aspect-[3/4] w-full overflow-hidden rounded-lg shadow-[0_40px_80px_-40px_rgba(10,33,72,0.55)] will-change-[clip-path] sm:mt-12 sm:aspect-[16/9] lg:aspect-[16/7]"
        >
          <div
            data-card-img
            className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
          >
            <Image
              src={Hero}
              alt="Students sketching and observing plants together in a campus garden"
              fill
              priority
              sizes="(min-width:1280px) 1360px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

          <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            <ul className="flex flex-wrap gap-2">
              {CHIPS.map((c, i) => (
                <li key={c.id} data-chip>
                  <button
                    type="button"
                    onClick={goTo(c.id)}
                    className={`rounded-[4px] border px-3 py-2 text-[9px] font-medium uppercase tracking-[0.08em] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary hover:text-secondary sm:text-[11px] ${
                      i === 0
                        ? "border-secondary/70 bg-heading-dark/70 text-secondary"
                        : "border-white/25 bg-heading-dark/70 text-white"
                    }`}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>

            <button
              data-explore
              type="button"
              onClick={goTo("whole-child")}
              className="group mt-4 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-secondary transition-colors hover:text-white sm:text-[11px]"
            >
              Explore Beyond Learning
              <ArrowDown data-arrow size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeyondHero;
