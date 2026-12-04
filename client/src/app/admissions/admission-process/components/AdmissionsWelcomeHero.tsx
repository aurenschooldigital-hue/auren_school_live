"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
/* TODO: point to your real asset keys */
const WelcomeOne = cloudinary.admissionProcess.bannerOne;
const WelcomeTwo = cloudinary.admissionProcess.bannerTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/*
  Animation rules (same as the other fixed pages):
  - content is visible by default; it is only hidden at the moment its
    trigger fires (fromTo inside onEnter) → can never get stuck invisible
  - GSAP never animates an element that also has a CSS transition
  - reveal + parallax + zoom live on different nested elements
*/
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const AdmissionsWelcomeHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const enquiryRef = useMagnetic<HTMLAnchorElement>(0.1);
  // const processRef = useMagnetic<HTMLAnchorElement>(0.1);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* above the fold → plays on load */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            "[data-eyebrow]",
            { y: 12, opacity: 0, letterSpacing: "0.5em" },
            {
              y: 0,
              opacity: 1,
              letterSpacing: "0.24em",
              duration: 1.3,
              clearProps: "transform,opacity",
            },
          )
          .fromTo(
            "[data-word]",
            { yPercent: 120, rotateZ: 3 },
            { yPercent: 0, rotateZ: 0, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .fromTo(
            "[data-fade]",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            "-=0.8",
          )
          .fromTo(
            "[data-btn]",
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            "-=0.8",
          );

        /* images → own trigger */
        whenVisible(
          el.querySelector("[data-images]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-frame]"),
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                stagger: 0.16,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-zoom]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.8, stagger: 0.16, ease: "power2.out" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-accent]"),
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 1.2,
                delay: 0.5,
                stagger: 0.16,
                ease: "expo.inOut",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-foot]"),
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                delay: 0.7,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 96%",
        );

        /* parallax lives on [data-img]; reveal & zoom never touch it */
        el.querySelectorAll<HTMLElement>("[data-frame]").forEach((frame) => {
          gsap.fromTo(
            frame.querySelector("[data-img]"),
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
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

  const goToProcess = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const t = document.getElementById("process");
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pb-10 pt-8 md:pt-10`}>
        {/* Text */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p
            data-eyebrow
            className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#7a5c14] sm:text-[10px]"
          >
            A Warm Welcome. A World of Possibility.
          </p>

          <h1
            aria-label="Your Child's Journey Begins Here."
            className="mt-6 font-heading text-4xl sm:text-4xl font-semibold leading-[1.1] text-primary md:text-5xl lg:text-6xl"
          >
            <span className="block">
              <SplitWords text="Your Child’s Journey" />
            </span>
            <span className="block">
              <SplitWords text="Begins Here." />
            </span>
          </h1>

          <p
            data-fade
            className="mt-7 max-w-[840px] text-[15px] leading-[1.85] text-heading-dark/75 md:text-base"
          >
            Choosing the right school is one of the most significant decisions a
            parent makes. At AUREN International School, we believe education is
            not merely about acquiring knowledge but about discovering
            potential, nurturing individuality and developing the confidence to
            embrace life&apos;s opportunities.
          </p>

          <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <div data-btn>
              <Link
                // ref={enquiryRef}
                href="/enquiry"
                className="group relative flex w-full items-center justify-between gap-8 overflow-hidden bg-primary px-5 py-4 text-[13px] font-medium text-white sm:w-[316px]"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Begin Your Admission Enquiry
                </span>
                <ArrowRight
                  size={15}
                  className="relative transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-heading-dark"
                />
              </Link>
            </div>
            <div data-btn>
              <a
                // ref={processRef}
                href="#process"
                onClick={goToProcess}
                className="group relative flex w-full items-center justify-between gap-8 overflow-hidden border border-black/15 bg-white px-5 py-4 text-[13px] font-medium text-primary sm:w-[316px]"
              >
                <span className="absolute inset-0 translate-y-full bg-primary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-white">
                  Explore the Admission Process
                </span>
                <ArrowRight
                  size={15}
                  className="relative text-secondary transition-all duration-500 group-hover:translate-x-1.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="mt-10 md:mt-12">
          <div
            data-images
            className="grid gap-4 lg:grid-cols-[minmax(0,2.22fr)_minmax(0,1fr)] lg:gap-4"
          >
            <div data-frame>
              <figure className="relative overflow-hidden rounded-[6px] shadow-[0_24px_44px_-30px_rgba(10,33,72,0.45)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-[320px] xl:h-[380px] 2xl:h-[440px]">
                  <div
                    data-img
                    className="absolute inset-x-0 -top-[6%] h-[112%]"
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={WelcomeOne}
                        alt="Three children studying a botanical sketchbook together in a timber-framed library"
                        fill
                        priority
                        sizes="(min-width:1280px) 920px, (min-width:1024px) 68vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <span
                    data-accent
                    aria-hidden="true"
                    className="absolute left-0 top-0 z-10 h-[3px] w-12 origin-left bg-secondary"
                  />
                </div>
              </figure>
            </div>

            <div data-frame>
              <figure className="relative overflow-hidden rounded-[6px] shadow-[0_24px_44px_-30px_rgba(10,33,72,0.45)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-[320px] xl:h-[380px] 2xl:h-[440px]">
                  <div
                    data-img
                    className="absolute inset-x-0 -top-[6%] h-[112%]"
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={WelcomeTwo}
                        alt="A teacher and a young child playing with a wooden maze toy"
                        fill
                        sizes="(min-width:1280px) 420px, (min-width:1024px) 30vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <span
                    data-accent
                    aria-hidden="true"
                    className="absolute left-[55%] top-0 z-10 h-[3px] w-8 origin-left bg-secondary"
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <p
              data-foot
              className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#7a5c14] sm:text-[10px]"
            >
              Curiosity. Confidence. Character.
            </p>
            <p
              data-foot
              className="flex items-center gap-1.5 text-xs font-medium text-primary"
            >
              A new chapter, together.
              <ArrowDown size={12} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsWelcomeHero;
