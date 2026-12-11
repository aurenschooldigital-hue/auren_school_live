"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
import cloudinary from "@/assets/cloudinary";
const Logo = cloudinary.aboutUs.logo;
const Frontier = cloudinary.aboutUs.frontier;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Where Human Intelligence Works With Artificial Intelligence.";

const ITEMS = [
  {
    t: "Human Thinking",
    d: "Cultivating irreplaceable human capacities: moral nuance, profound empathy, and original imaginative vision.",
  },
  {
    t: "Creativity & Innovation",
    d: "Harnessing generative mechanisms to amplify artistic expression, architectural design, and scientific hypotheses.",
  },
  {
    t: "Responsible AI",
    d: "Understanding algorithmic bias, data ethics, digital sovereignty, and the moral boundaries of automated decision-making.",
  },
  {
    t: "Future Readiness",
    d: "Equipping young minds not to compete with machines on calculations, but to govern them with discernment and wisdom.",
  },
];

const AboutFrontier: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 82%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.8");

        /* 3D Logo Animation */
        gsap.to("[data-logo-3d]", {
          rotationY: 0,
          duration: 45,
          ease: "none",
          repeat: -1,
        });

        gsap.to("[data-logo-float]", {
          y: -8,
          rotationZ: 2,
          duration: 8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        /* image */
        const photo = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-photo-wrap]", start: "top 85%" },
        });
        photo
          .fromTo(
            "[data-photo]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.6,
              ease: "expo.inOut",
            },
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0,
          )
          .from("[data-cap]", { y: 12, opacity: 0, duration: 1 }, "-=1");

        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo-wrap]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* items */
        gsap.from("[data-itemline]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.4,
          stagger: 0.12,
          ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-items]", start: "top 85%" },
        });
        gsap.from("[data-item]", {
          y: 24,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-items]", start: "top 85%" },
        });

        /* quote */
        const q = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-quote-wrap]", start: "top 90%" },
        });
        q.from("[data-qrule]", {
          scaleX: 0,
          duration: 1.6,
          ease: "expo.inOut",
        }).from(
          "[data-qline]",
          { yPercent: 120, duration: 1.2, stagger: 0.15 },
          0.3,
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative isolate overflow-hidden bg-heading-dark text-white"
    >
      {/* ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(24,58,112,0.45),transparent_55%)]"
      />

      {/* 3D Floating Logo */}
      {/* 3D Floating Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3%] top-8 -z-10 hidden h-[300px] w-[300px] opacity-[0.30] md:block lg:right-[5%] lg:h-[400px] lg:w-[400px]"
      >
        <div
          data-logo-float
          className="h-full w-full"
          style={{ perspective: "1000px" }}
        >
          <div
            data-logo-3d
            className="relative h-full w-full"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* Front Logo */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(0deg)",
              }}
            >
              <Image
                src={Logo}
                alt=""
                fill
                sizes="(min-width: 1024px) 400px, 300px"
                className="object-contain"
              />
            </div>

            {/* Back Logo */}
            <div
              className="absolute inset-0"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            >
              <Image
                src={Logo}
                alt=""
                fill
                sizes="(min-width: 1024px) 400px, 300px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} py-20`}>
        <div data-head-wrap className="max-w-4xl">
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
            Chapter 05 / The Next Frontier
          </p>
          <h2
            aria-label={HEADING}
            className="mt-4 max-w-3xl font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-white md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>
          <p
            data-fade
            className="mt-5 max-w-3xl text-sm leading-[1.8] text-secondary/80 md:text-base"
          >
            Technology is not simply a subject to be learned; it is a pathway to
            progress. AUREN&apos;s educational philosophy recognises the
            importance of helping children understand, engage with and respond
            responsibly to a world shaped by technology and artificial
            intelligence.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 xl:gap-20">
          {/* Image */}
          <figure data-photo-wrap>
            <div className="border border-white/10 bg-[#0f1b30] p-2">
              <div
                data-photo
                className="relative aspect-[4/3] w-full overflow-hidden will-change-[clip-path] lg:aspect-[1.55/1]"
              >
                <div
                  data-photo-img
                  className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                >
                  <Image
                    src={Frontier}
                    alt="Teacher and students collaborating over notebooks, leaves and a tablet in a bright learning lab"
                    fill
                    sizes="(min-width:1280px) 580px, (min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <figcaption
              data-cap
              className="mt-3 text-center text-[10px] uppercase tracking-[0.14em] text-secondary/90"
            >
              The Human-Machine Equilibrium Lab · Putampalli
            </figcaption>
          </figure>

          {/* Items */}
          <div
            data-items
            className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:gap-x-6 xl:gap-x-6"
          >
            {ITEMS.map((it) => (
              <div key={it.t} className="group relative pt-5">
                <span
                  data-itemline
                  className="absolute left-0 top-0 h-px w-full bg-secondary/70 transition-colors duration-500 group-hover:bg-secondary"
                />
                <div data-item>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-secondary transition-transform duration-500 group-hover:translate-x-1">
                    {it.t}
                  </h3>
                  <p className="mt-3 max-w-[300px] text-xs leading-[1.8] text-white/70">
                    {it.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div data-quote-wrap className="mx-auto mt-16 max-w-3xl text-center">
          <span data-qrule className="mx-auto block h-px w-full bg-white/10" />
          <p className="mt-9 font-heading text-xl leading-snug sm:text-2xl lg:text-[28px]">
            <span className="block overflow-hidden pb-[0.14em]">
              <span
                data-qline
                className="block text-white will-change-transform"
              >
                Technology can expand what is possible.
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.14em]">
              <span
                data-qline
                className="block italic text-secondary will-change-transform"
              >
                Human intelligence gives possibility direction and purpose.
              </span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutFrontier;
