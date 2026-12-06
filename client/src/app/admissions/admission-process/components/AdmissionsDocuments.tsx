"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { FileText } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
/* TODO: point to your real asset key */
const Families = cloudinary.admissionProcess.apply;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Documents for Your Admission Application";

const GROUPS = [
  {
    no: "01",
    title: "Identity & Wellbeing",
    items: ["Birth Certificate", "Immunization Certificate", "Aadhaar Card"],
  },
  {
    no: "02",
    title: "Learning History",
    items: [
      "Previous School Records, where applicable",
      "Transfer Certificate, where applicable",
    ],
  },
  {
    no: "03",
    title: "Photographs & Supporting Documents",
    items: [
      "Passport-size Photographs",
      "Family Photograph",
      "Address Proof",
      "Other documents required by the school",
    ],
  },
];

/* content stays visible until its trigger fires */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const AdmissionsDocuments: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* left copy */
        whenVisible(
          el.querySelector("[data-copy]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
              { y: 12, opacity: 0, letterSpacing: "0.5em" },
              {
                y: 0,
                opacity: 1,
                letterSpacing: "0.22em",
                duration: 1.3,
                ease: "power4.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-word]"),
              { yPercent: 120, rotateZ: 3 },
              {
                yPercent: 0,
                rotateZ: 0,
                duration: 1.2,
                stagger: 0.06,
                delay: 0.1,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-intro]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 85%",
        );

        /* photo */
        whenVisible(
          el.querySelector("[data-photo]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-frame]"),
              { y: 40, opacity: 0 },
              {
                y: 0,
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
              el.querySelector("[data-cap]"),
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 90%",
        );

        /* parallax lives on [data-img]; reveal never touches it */
        gsap.fromTo(
          "[data-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* one trigger per document group */
        el.querySelectorAll<HTMLElement>("[data-group]").forEach((group) => {
          const q = gsap.utils.selector(group);
          whenVisible(
            group,
            () => {
              gsap.fromTo(
                q("[data-ghead]"),
                { y: 12, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.9,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-doc]"),
                { x: 20, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 0.9,
                  stagger: 0.08,
                  delay: 0.1,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-grule]"),
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 1.3,
                  delay: 0.3,
                  ease: "expo.inOut",
                },
              );
            },
            "top 90%",
          );
        });

        whenVisible(el.querySelector("[data-note]"), () => {
          gsap.fromTo(
            el.querySelector("[data-note]"),
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-10 pb-20`}>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24">
          {/* ---------- Left ---------- */}
          <div>
            <div data-copy>
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a5c14]"
              >
                Before You Apply
              </p>
              <h2
                aria-label={HEADING}
                className="mt-6 max-w-lg font-heading text-3xl sm:text-3xl font-bold leading-[1.15] text-primary md:text-4xl lg:text-5xl"
              >
                <SplitWords text={HEADING} />
              </h2>
              <p
                data-intro
                className="mt-7 max-w-[580px] text-[15px] leading-[1.85] text-heading-dark/75 md:text-base"
              >
                Please keep the following documents ready when submitting your
                admission application. Additional documents may be required
                depending on the student&apos;s circumstances and school
                requirements.
              </p>
            </div>

            {/* Photo */}
            <div data-photo className="relative mt-9 max-w-[600px]">
              <span
                aria-hidden="true"
                className="absolute -bottom-3 left-3 h-full w-full border border-secondary/40"
              />
              <div data-frame className="relative">
                <figure className="relative overflow-hidden shadow-[0_24px_44px_-28px_rgba(10,33,72,0.5)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[600/302]">
                    <div
                      data-img
                      className="absolute inset-x-0 -top-[6%] h-[112%]"
                    >
                      <div data-zoom className="absolute inset-0">
                        <Image
                          src={Families}
                          alt="A group of cheerful school children walking together outdoors"
                          fill
                          sizes="(min-width:1280px) 600px, (min-width:1024px) 45vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div
                      data-cap
                      className="absolute inset-x-3 bottom-3 border-l-2 border-secondary bg-primary/95 px-4 py-3 text-white sm:inset-x-4 sm:bottom-4"
                    >
                      <p className="font-heading text-[13px] italic text-[#f0c96a]">
                        &ldquo;Known individually, trusted to think.&rdquo;
                      </p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.08em] text-white/85">
                        Auren Admissions Advisory · Kadapa Campus
                      </p>
                    </div>
                  </div>
                </figure>
              </div>
            </div>
          </div>

          {/* ---------- Right ---------- */}
          <div>
            {GROUPS.map((g) => (
              <div
                key={g.no}
                data-group
                className="relative pb-5 pt-1 first:pt-0 lg:[&:not(:first-child)]:pt-5"
              >
                <p
                  data-ghead
                  className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#7a5c14]"
                >
                  <span>{g.no}</span>
                  {g.title}
                </p>

                <ul className="mt-4">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      data-doc
                      className="group flex items-center gap-4 py-[9px] text-[15px] text-primary md:text-[17px]"
                    >
                      <FileText
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 text-[#7a5c14] transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        {it}
                      </span>
                    </li>
                  ))}
                </ul>

                <span
                  data-grule
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-full origin-left bg-secondary/40"
                />
              </div>
            ))}

            <p
              data-note
              className="mt-9 text-[12px] leading-relaxed text-heading-dark/75"
            >
              Document requirements may vary depending on the class and
              individual admission circumstances.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsDocuments;
