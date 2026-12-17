"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Hero = cloudinary.enquiry.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/*
  Animation rules (same as the students-life page):
  - content is visible by default; it is only hidden at the moment its
    trigger fires (fromTo inside onEnter) → can never get stuck invisible
  - GSAP never animates an element that also has a CSS transition
  - every below-the-fold block has its own ScrollTrigger (once: true)
  - reveal + parallax live on different elements, clearProps after reveal
*/
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const EnquiryHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* band 1 – above the fold, plays on load */
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .fromTo(
            "[data-top-eyebrow]",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, clearProps: "transform,opacity" },
          )
          .fromTo(
            "[data-top-word]",
            { yPercent: 120, rotateZ: 3 },
            { yPercent: 0, rotateZ: 0, duration: 1.2, stagger: 0.07 },
            "-=0.7",
          )
          .fromTo(
            "[data-top-fade]",
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.1, clearProps: "transform,opacity" },
            "-=0.8",
          );

        /* band 2 copy */
        whenVisible(
          el.querySelector("[data-feature]"),
          () => {
            gsap.fromTo(
              el.querySelectorAll("[data-word]"),
              { yPercent: 120, rotateZ: 3 },
              {
                yPercent: 0,
                rotateZ: 0,
                duration: 1.2,
                stagger: 0.07,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-fade]"),
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.1,
                delay: 0.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 82%",
        );

        /* photo card – own trigger */
        const photo = el.querySelector<HTMLElement>("[data-photo]");
        whenVisible(
          photo,
          () => {
            gsap.fromTo(
              photo,
              { x: 40, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 1.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-zoom]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.8, ease: "power2.out" },
            );
            gsap.fromTo(
              el.querySelector("[data-badge]"),
              { y: -14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.7,
                ease: "back.out(1.7)",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-overlay]"),
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 90%",
        );

        if (photo) {
          gsap.fromTo(
            "[data-parallax]",
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: photo,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        }

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const goToForm = () =>
    document
      .getElementById("enquiry-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section ref={root} className="relative overflow-hidden">
      {/* ---------- Band 1 : page title ---------- */}
      <div className="bg-white">
        <div className={`${CONTAINER} pt-20 pb-10`}>
          <p
            data-top-eyebrow
            className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#7a5c14]"
          >
            Admissions Inquiry &amp; Early Dialogue
          </p>
          <h1
            aria-label="Begin an Enquiry"
            className="mt-3 font-heading text-3xl sm:text-3xl font-medium leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            {"Begin an Enquiry".split(" ").map((w, i, arr) => (
              <React.Fragment key={i}>
                <span
                  aria-hidden="true"
                  className="inline-block overflow-hidden pb-[0.18em] align-bottom"
                >
                  <span data-top-word className="inline-block">
                    {w}
                  </span>
                </span>
                {i < arr.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </h1>
          <p
            data-top-fade
            className="mt-3 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/75"
          >
            Share your details to connect with our founding admissions team. We
            look forward to learning about your family and child.
          </p>
        </div>
      </div>

      {/* ---------- Band 2 : feature ---------- */}
      <div data-feature className="bg-section">
        <div className={`${CONTAINER} py-20`}>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            {/* copy */}
            <div>
              <h2
                aria-label="Let's Begin Your AUREN Journey."
                className="max-w-xl font-heading text-3xl leading-[1.12] text-heading-dark sm:text-4xl lg:text-5xl xl:text-[3.4rem]"
              >
                <span className="font-semibold">
                  <SplitWords text="Let’s Begin Your" />
                </span>{" "}
                <span className="font-normal italic text-secondary">
                  <SplitWords text="AUREN Journey." />
                </span>
              </h2>

              <p
                data-fade
                className="mt-6 max-w-lg text-[15px] leading-[1.85] text-heading-dark/80 md:text-base"
              >
                Every educational journey begins with a question, a
                conversation, and a possibility. Tell us a little about your
                family&apos;s interests, and take the first deliberate step
                toward discovering AUREN.
              </p>

              <div data-fade className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={goToForm}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-[3px] bg-primary px-6 py-3 text-[13px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(10,33,72,0.8)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                    Start Your Enquiry
                  </span>
                  <ArrowDown
                    size={15}
                    className="relative transition-all duration-500 group-hover:translate-y-0.5 group-hover:text-heading-dark"
                  />
                </button>

                <Link
                  href="/about-us"
                  className="group inline-flex items-center gap-2 text-[13px] font-semibold text-heading-dark"
                >
                  <span className="relative">
                    Explore AUREN
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
                  </span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              <p
                data-fade
                className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px]"
              >
                <span className="flex items-center gap-2 font-bold uppercase tracking-[0.04em] text-heading-dark">
                  <ShieldCheck size={15} className="text-[#7a5c14]" />
                  AY 2026–27 Admittance
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-black/20 sm:block" />
                <span className="text-heading-dark/65">
                  Non-binding dialogue &amp; preliminary evaluation
                </span>
              </p>
            </div>

            {/* photo */}
            <div data-photo className="relative">
              <figure className="rounded-md bg-white p-1 shadow-[0_30px_60px_-34px_rgba(10,33,72,0.55)] ring-1 ring-black/[0.05]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] lg:aspect-[1.9/1]">
                  <div
                    data-parallax
                    className="absolute inset-x-0 -top-[6%] h-[112%]"
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={Hero}
                        alt="A father and mother walking hand in hand with their young child toward the school building"
                        fill
                        priority
                        sizes="(min-width:1280px) 640px, (min-width:1024px) 48vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    data-overlay
                    className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[4px] bg-white/90 px-4 py-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4"
                  >
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#7a5c14]">
                        Kadapa - Pulivendula Road
                      </p>
                      <p className="mt-1 font-heading text-[15px] font-bold text-heading-dark sm:text-lg">
                        A Space for Human Flourishing
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-section text-[#7a5c14]">
                      <GraduationCap size={16} />
                    </span>
                  </div>
                </div>
              </figure>

              <span
                data-badge
                className="absolute -top-3 right-3 flex items-center gap-1.5 rounded-[3px] bg-[#fdd98b] px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.06em] text-heading-dark shadow-md sm:right-4"
              >
                <BookOpen size={12} />
                Inquiry Dossier
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryHero;
