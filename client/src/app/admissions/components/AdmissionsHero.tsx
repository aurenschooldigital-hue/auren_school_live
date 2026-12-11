"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
/* TODO: point to your real asset keys */
const BannerDesktop = cloudinary.admission.bannerDesktop;
const BannerMobile = cloudinary.admission.bannerMobile;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Begin Your Child's Journey with AUREN.";

const AdmissionsHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const enquiryRef = useMagnetic<HTMLAnchorElement>(0.12);
  // const journeyRef = useMagnetic<HTMLAnchorElement>(0.12);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* above the fold → plays on load; content is visible by default */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            "[data-zoom]",
            { scale: 1.15 },
            { scale: 1, duration: 2.2, ease: "power2.out" },
            0,
          )
          .fromTo(
            "[data-eyebrow]",
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              clearProps: "transform,opacity",
            },
            0.1,
          )
          .fromTo(
            "[data-eyerule]",
            { scaleX: 0 },
            { scaleX: 1, duration: 1.4, ease: "expo.inOut" },
            0.2,
          )
          .fromTo(
            "[data-word]",
            { yPercent: 120, rotateZ: 3 },
            { yPercent: 0, rotateZ: 0, duration: 1.2, stagger: 0.06 },
            0.2,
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
            { x: 40, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            "-=0.9",
          );

        /* parallax lives on [data-parallax]; the zoom lives on [data-zoom] */
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const goToJourney = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document
      .getElementById("journey")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={root}
      className="relative isolate flex overflow-hidden bg-heading-dark text-white md:min-h-[560px] md:items-center lg:min-h-[620px] xl:min-h-[700px] 2xl:min-h-[600px]"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          data-parallax
          className="absolute inset-x-0 -top-[10%] h-[120%]"
        >
          <div data-zoom className="absolute inset-0">
            {/* Mobile banner (below md) */}
            <Image
              src={BannerMobile}
              alt="Excited schoolchildren in uniform celebrating with raised arms"
              fill
              priority
              sizes="100vw"
              className="block object-cover object-center md:hidden"
            />
            {/* Desktop banner (md and above) */}
            <Image
              src={BannerDesktop}
              alt="Excited schoolchildren in uniform celebrating with raised arms"
              fill
              priority
              sizes="100vw"
              className="hidden object-cover object-center md:block"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-heading-dark/70 via-heading-dark/55 to-heading-dark/35" />
        <div className="absolute inset-0 bg-heading-dark/15" />
      </div>

      <div className={`${CONTAINER} py-20`}>
        <p
          data-eyebrow
          className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f0c96a] sm:text-[11px]"
        >
          Admissions &amp; Prospective Families
          {/* <span
            data-eyerule
            aria-hidden="true"
            className="hidden h-px w-28 origin-left bg-gradient-to-r from-secondary/60 to-transparent sm:block"
          /> */}
        </p>

        <h1
          aria-label={HEADING}
          className="mt-4 max-w-6xl font-heading text-3xl sm:text-3xl font-medium leading-[1.12] md:text-4xl lg:mt-5 lg:text-5xl xl:text-6xl"
        >
          <SplitWords text={HEADING} />
        </h1>

        <p
          data-fade
          className="mt-4 inline-flex max-w-full items-center gap-2 bg-primary/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-white sm:text-[10px] lg:mt-6"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#fdd58b]" />
          <span>
            Planned for Pre-KG to Grade 8 · Subject to statutory approvals and
            operational readiness
          </span>
        </p>

        <div className="mt-7 grid items-center gap-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
          <p
            data-fade
            className="max-w-2xl text-[15px] leading-[1.8] text-white/90 md:text-base xl:text-lg"
          >
            Choosing the right school is an important step towards shaping your
            child&apos;s future. At AUREN International School, we welcome
            families who believe in meaningful learning, strong values and
            holistic development.
          </p>

          <div className="flex w-full flex-col gap-2 lg:w-[380px] xl:w-[484px]">
            <div data-btn>
              <Link
                // ref={enquiryRef}
                href="/enquiry"
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden bg-[#fdd58b] px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-heading-dark"
              >
                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Initiate an Enquiry</span>
                <ArrowRight
                  size={15}
                  className="relative transition-transform duration-500 group-hover:translate-x-1.5"
                />
              </Link>
            </div>
            <div data-btn>
              <Link
                // ref={journeyRef}
                href="#journey"
                onClick={goToJourney}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden bg-primary/95 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-white"
              >
                <span className="absolute inset-0 translate-y-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Explore Admission Journey
                </span>
                <ChevronDown
                  size={15}
                  className="relative transition-all duration-500 group-hover:translate-y-1 group-hover:text-heading-dark"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsHero;