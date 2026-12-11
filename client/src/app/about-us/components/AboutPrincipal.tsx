"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
import cloudinary from "@/assets/cloudinary";
const Principal = cloudinary.aboutUs.head;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Nurturing Minds to Wonder, Daring Hearts to Care.";

/* TODO: replace with the approved letter */
const PARAS = [
  "When we founded AUREN International School in the serene landscape of Putampalli, we asked ourselves what a school in this decade must truly provide. The world is saturated with information; data flows instantly into the palms of our children. Therefore, instruction alone is no longer an educational distinction.",
  "Our sacred duty is to awaken within every learner the courage to ask original questions, the discipline to verify truth through rigorous experiment, and the empathy to recognize their interdependence with others. Here, education is not a frenzied race toward a uniform finish line; it is a bespoke expedition of self-discovery.",
  "Whether your child is drawn to mathematical proof, classical music, sustainable agriculture, or artificial intelligence, they will find teachers who listen intently and mentors who guide them with genuine devotion. We warmly welcome your family to walk this transformative journey alongside us.",
];

const AboutPrincipal: React.FC = () => {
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
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          );

        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-card]", start: "top 82%" },
        });
        tl.fromTo(
          "[data-card]",
          { clipPath: "inset(0 0 100% 0)", y: 40 },
          {
            clipPath: "inset(0 0 0% 0)",
            y: 0,
            duration: 1.4,
            ease: "expo.out",
            clearProps: "clipPath,transform",
          },
        )
          .from("[data-frame]", { y: 40, opacity: 0, duration: 1.3 }, 0.3)
          .fromTo(
            "[data-portrait]",
            { clipPath: "inset(0 0 100% 0)" },
            {
              clipPath: "inset(0 0 0% 0)",
              duration: 1.5,
              ease: "expo.inOut",
            },
            0.4,
          )
          .fromTo(
            "[data-portrait-img]",
            { scale: 1.25 },
            { scale: 1, duration: 2 },
            0.4,
          )
          .from(
            "[data-meta]",
            { y: 16, opacity: 0, duration: 1, stagger: 0.1 },
            "-=1",
          )
          .from(
            "[data-letter]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.12 },
            0.5,
          )
          .from(
            "[data-sigrule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.4,
              ease: "expo.inOut",
            },
            "-=0.8",
          )
          .from(
            "[data-sig]",
            { y: 16, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.8",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-section">
      <div className={`${CONTAINER} py-20`}>
        <div data-head-wrap>
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
            Chapter 10 / From the Principal&apos;s Desk
          </p>
          <h2
            aria-label={HEADING}
            className="mt-3 max-w-6xl font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>
        </div>

        <div
          data-card
          className="mt-10 border border-secondary/30 bg-white px-5 py-8 will-change-[clip-path] sm:px-8 sm:py-10 lg:px-16 lg:py-14"
        >
          <div className="grid items-start gap-10 lg:grid-cols-[276px_minmax(0,1fr)] lg:gap-20 xl:gap-28 2xl:gap-20">
            {/* Portrait */}
            <div data-frame className="mx-auto w-full max-w-[276px] lg:mx-0">
              <div className="border border-secondary p-2.5">
                <div
                  data-portrait
                  className="relative aspect-[3/4] w-full overflow-hidden will-change-[clip-path]"
                >
                  <div
                    data-portrait-img
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={Principal}
                      alt="Dr. Meera Nandakumar, Head of School, standing in a wood-panelled study"
                      fill
                      sizes="(min-width:1024px) 276px, 60vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <p
                  data-meta
                  className="font-heading text-lg font-bold text-heading-dark"
                >
                  Dr. Meera Nandakumar
                </p>
                <p data-meta className="mt-1 text-xs text-heading-dark/85">
                  Head of School, AUREN International School
                </p>
                <p data-meta className="mt-1 text-[11px] text-secondary">
                  Ph.D. Education (Edinburgh), M.Sc. (Madras)
                </p>
              </div>
            </div>

            {/* Letter */}
            <div className="lg:pt-8">
              <p
                data-letter
                className="font-heading text-base italic text-heading-dark md:text-lg"
              >
                &quot;Dear Parents, Scholars, and Friends of AUREN,&quot;
              </p>

              <div className="mt-4 max-w-2xl space-y-5 2xl:max-w-none">
                {PARAS.map((p) => (
                  <p
                    key={p.slice(0, 24)}
                    data-letter
                    className="text-sm leading-[1.85] text-heading-dark/80"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="relative mt-5 flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <span
                  data-sigrule
                  className="absolute left-0 top-0 h-px w-full bg-black/[0.08]"
                />
                <p
                  data-sig
                  className="font-heading text-xl italic text-heading-dark sm:text-2xl"
                >
                  Meera Nandakumar
                </p>
                <p
                  data-sig
                  className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
                >
                  Office of the Head of School
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPrincipal;
