"use client";

import React, { useRef } from "react";
import { FileText } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: update whenever the terms are revised */
const LAST_UPDATED = "26/11/2026";
const EFFECTIVE_DATE = "26/11/2026";
const EDITION = "Public Edition v2.1";

/* Splits text into words → characters for the cinematic heading reveal */
const SplitWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((word, wi, arr) => (
      <React.Fragment key={wi}>
        <span
          aria-hidden="true"
          className="inline-block overflow-hidden whitespace-nowrap pb-[0.16em] pr-[0.06em] align-bottom"
        >
          {Array.from(word).map((ch, ci) => (
            <span
              key={ci}
              data-char
              className="inline-block will-change-transform"
            >
              {ch}
            </span>
          ))}
        </span>
        {wi < arr.length - 1 ? " " : null}
      </React.Fragment>
    ))}
  </>
);

const TermsHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const mouseRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 5,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.03,
            },
            "-=0.7",
          )
          .from(
            "[data-underline]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.3,
              ease: "expo.inOut",
            },
            "-=0.8",
          )
          .from(
            "[data-fade]",
            {
              y: 30,
              opacity: 0,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.9",
          )
          .from(
            "[data-meta]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.9",
          )
          .fromTo(
            "[data-ring]",
            { strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 2.6,
              stagger: 0.3,
              ease: "power2.inOut",
            },
            0.2,
          )
          .from(
            "[data-dot]",
            {
              scale: 0,
              opacity: 0,
              duration: 1,
              stagger: 0.15,
              svgOrigin: "300 300",
            },
            "-=0.8",
          );

        /* the two dots slowly orbit their rings (opposite directions) */
        gsap.set("[data-orbit]", { svgOrigin: "300 300" });
        gsap.to("[data-orbit='a']", {
          rotation: 360,
          duration: 70,
          ease: "none",
          repeat: -1,
        });
        gsap.to("[data-orbit='b']", {
          rotation: -360,
          duration: 50,
          ease: "none",
          repeat: -1,
        });

        /* scroll parallax drift */
        gsap.to("[data-rings-scroll]", {
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        /* gentle mouse parallax */
        const qx = gsap.quickTo(mouseRef.current, "x", {
          duration: 1.4,
          ease: "power3.out",
        });
        const qy = gsap.quickTo(mouseRef.current, "y", {
          duration: 1.4,
          ease: "power3.out",
        });
        const el = root.current;
        const onMove = (e: MouseEvent) => {
          const r = el?.getBoundingClientRect();
          if (!r) return;
          qx(((e.clientX - r.left) / r.width - 0.5) * -40);
          qy(((e.clientY - r.top) / r.height - 0.5) * -30);
        };
        el?.addEventListener("mousemove", onMove);
        return () => el?.removeEventListener("mousemove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden border-b border-black/[0.06] bg-section"
    >
      {/* soft side panel */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[32%] bg-gradient-to-l from-section-alt/60 to-transparent lg:block" />

      {/* decorative gold rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-130px] top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 md:block"
      >
        <div data-rings-scroll className="h-full w-full">
          <div ref={mouseRef} className="h-full w-full">
            <svg
              viewBox="0 0 600 600"
              className="h-full w-full overflow-visible"
              fill="none"
            >
              <g data-orbit="a">
                <circle
                  data-ring
                  cx="300"
                  cy="300"
                  r="280"
                  pathLength={1}
                  strokeDasharray="1"
                  className="stroke-secondary/80"
                  strokeWidth="1.2"
                />
                <circle
                  data-dot
                  cx="580"
                  cy="300"
                  r="4.5"
                  className="fill-secondary"
                />
              </g>
              <g data-orbit="b">
                <circle
                  data-ring
                  cx="300"
                  cy="300"
                  r="214"
                  pathLength={1}
                  strokeDasharray="1"
                  className="stroke-secondary/80"
                  strokeWidth="1.2"
                />
                <circle
                  data-dot
                  cx="300"
                  cy="86"
                  r="3.5"
                  className="fill-secondary"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <div className={`${CONTAINER} relative py-16 md:py-20`}>
        <p
          data-eyebrow
          className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14] sm:text-[11px]"
        >
          Auren International School / Legal &amp; Governance
        </p>

        <h1
          aria-label="Terms & Conditions"
          className="mt-3 font-heading text-3xl font-semibold leading-[1.1] text-primary sm:text-4xl xl:text-5xl"
        >
          <SplitWords text="Terms & Conditions" />
        </h1>

        <span
          data-underline
          className="mt-5 block h-[3px] w-20 bg-secondary"
        />

        <p
          data-fade
          className="mt-8 max-w-3xl text-base leading-[1.8] text-heading-dark/80 md:text-lg"
        >
          Welcome to the official website of{" "}
          <strong className="font-semibold text-heading-dark">
            AUREN International School, Kadapa
          </strong>
          . By accessing or using this website, you agree to the terms and
          conditions outlined below. Please read them carefully before using the
          website or submitting any information through it.
        </p>

        {/* meta row */}
        <div className="mt-8 flex max-w-3xl flex-wrap items-center gap-x-8 gap-y-3 border-t border-black/[0.08] pt-5 text-xs">
          <span
            data-meta
            className="flex items-center gap-2 font-semibold uppercase tracking-[0.02em] text-heading-dark"
          >
            <FileText size={14} className="text-secondary" />
            Website Terms of Use
          </span>

          <span data-meta className="flex items-center gap-2 text-heading-dark/60">
            Last Updated:
            <span className="rounded-[3px] border border-black/10 bg-white px-2 py-1 text-heading-dark">
              {LAST_UPDATED}
            </span>
          </span>

          <span data-meta className="flex items-center gap-2 text-heading-dark/60">
            Effective Date:
            <span className="rounded-[3px] border border-black/10 bg-white px-2 py-1 text-heading-dark">
              {EFFECTIVE_DATE}
            </span>
          </span>

          <span
            data-meta
            className="flex items-center gap-2 font-medium text-emerald-700"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            {EDITION}
          </span>
        </div>
      </div>
    </section>
  );
};

export default TermsHero;
