"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const BeyondCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const discoverRef = useMagnetic<HTMLAnchorElement>(0.2);
  // const enquireRef = useMagnetic<HTMLAnchorElement>(0.2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.from("[data-rule]", {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.inOut",
        })
          .from(
            "[data-eyebrow]",
            { y: 14, opacity: 0, letterSpacing: "0.55em", duration: 1.4 },
            "-=1",
          )
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            "-=1",
          )
          .from("[data-fade]", { y: 22, opacity: 0, duration: 1.1 }, "-=0.8")
          .from(
            "[data-btn]",
            { y: 24, opacity: 0, duration: 1, stagger: 0.12 },
            "-=0.8",
          )
          .from("[data-meta]", { opacity: 0, y: 10, duration: 1 }, "-=0.6");
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-16`}>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span
            data-rule
            className="mb-8 block h-px w-16 origin-center bg-secondary"
          />

          <p
            data-eyebrow
            className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#7a5c14]"
          >
            Begin Their Journey
          </p>

          <h2
            aria-label="Beyond What They Learn. Into Who They Become."
            className="mt-5 font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Beyond What They Learn." />{" "}
            <span className="italic">
              <SplitWords text="Into Who They Become." />
            </span>
          </h2>

          <p
            data-fade
            className="mt-6 max-w-2xl text-[15px] leading-[1.85] text-heading-dark/70"
          >
            Every child arrives with unique interests, abilities, ideas and
            possibilities. At AUREN, we believe that education should create
            the space for every child to discover, explore, express and grow.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <div data-btn>
              <Link
                // ref={discoverRef}
                href="/gallery"
                className="group relative inline-flex items-center overflow-hidden bg-heading-dark px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Discover the Auren Experience
                </span>
              </Link>
            </div>
            <div data-btn>
              <Link
                // ref={enquireRef}
                href="/enquiry"
                className="group relative inline-flex items-center overflow-hidden border border-secondary bg-secondary px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-heading-dark"
              >
                <span className="absolute inset-0 translate-y-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-white">
                  Enquire About Admissions
                </span>
              </Link>
            </div>
          </div>

          <p
            data-meta
            className="mt-9 font-mono text-[10px] uppercase tracking-[0.1em] text-heading-dark/50"
          >
            Pre-KG to Grade 8 · Academic Year 2027–28 · Kadapa, AP
          </p>
        </div>
      </div>
    </section>
  );
};

export default BeyondCta;