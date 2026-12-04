"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Car,
  Check,
  Compass,
  Copy,
  Lock,
  MapPin,
  Plane,
  ShieldCheck,
  Train,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
const Gateway = cloudinary.contactUs.groundOne;
const Cloisters = cloudinary.contactUs.groundTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const COORDS = "14°28'48.2\"N 78°44'21.1\"E";
/* decimal form of the coordinates above */
const MAP_SRC =
  "https://www.google.com/maps?q=14.48006,78.73919&z=12&output=embed";

const ARTERIES = [
  {
    icon: Plane,
    name: "Kadapa Regional Airport (CDP)",
    a: "18 km",
    b: "~25 mins",
  },
  {
    icon: Train,
    name: "Kadapa Junction Railway Station (HX)",
    a: "14 km",
    b: "~20 mins",
  },
  {
    icon: Car,
    name: "Rayachoty & Pulivendula Arteries",
    a: "Direct Access",
    b: "NH 40 / State Express",
  },
];

const TILES = [
  {
    src: Gateway,
    label: "East Quadrant Masterplan Gateway",
    alt: "Stone and glass entrance gateway beside a reflecting pool at dusk",
  },
  {
    src: Cloisters,
    label: "Courtyard Academic Cloisters",
    alt: "Aerial view of the campus buildings, sports field and courtyards",
  },
];

const ContactMap: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const dossierRef = useMagnetic<HTMLAnchorElement>(0.15);
  const [copied, setCopied] = useState(false);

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

        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.3,
            stagger: 0.14,
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.from("[data-inner]", {
          y: 16,
          opacity: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });

        gsap.from("[data-chip]", {
          y: 14,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-map]", start: "top 75%" },
        });

        gsap.fromTo(
          "[data-tile-wrap]",
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.5,
            stagger: 0.18,
            ease: "expo.inOut",
            scrollTrigger: { trigger: "[data-tiles]", start: "top 88%" },
          },
        );
        gsap.fromTo(
          "[data-tile-img]",
          { scale: 1.3 },
          {
            scale: 1,
            duration: 2.2,
            stagger: 0.18,
            ease: "power4.out",
            scrollTrigger: { trigger: "[data-tiles]", start: "top 88%" },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const copyCoords = async () => {
    try {
      await navigator.clipboard.writeText(COORDS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — fail silently */
    }
  };

  const goVisit = (e: React.MouseEvent) => {
    e.preventDefault();
    document
      .getElementById("visit")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={root}
      id="campus-map"
      className="relative scroll-mt-20 bg-section"
    >
      <div className={`${CONTAINER} py-16`}>
        <div data-head-wrap>
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Geographic Grounding
          </p>
          <h2
            aria-label="Campus Territory & Arrival Logistics"
            className="mt-3 max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Campus Territory & Arrival Logistics" />
          </h2>
        </div>

        <div
          data-grid
          className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.2fr)] lg:gap-8"
        >
          {/* ---------- Left : address card ---------- */}
          <article
            data-card
            className="bg-white p-6 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.4)] sm:p-7"
          >
            <p
              data-inner
              className="text-[10px] font-bold uppercase tracking-[0.1em] text-secondary"
            >
              Official Cadastral Address
            </p>
            <h3
              data-inner
              className="mt-3 font-heading text-xl font-semibold text-heading-dark md:text-2xl"
            >
              Electronic Manufacturing Cluster (EMC)
            </h3>
            <address
              data-inner
              className="mt-3 max-w-sm text-[15px] not-italic leading-[1.7] text-heading-dark/80"
            >
              Kopparthy Industrial &amp; Knowledge Corridor, Kadapa District,
              Andhra Pradesh 516003, Republic of India.
            </address>

            <div
              data-inner
              className="mt-5 flex items-center justify-between gap-3 bg-section px-4 py-3"
            >
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-semibold text-heading-dark">
                <Compass size={15} className="text-secondary" />
                {COORDS}
              </p>
              <button
                type="button"
                onClick={copyCoords}
                aria-label="Copy coordinates"
                className="flex items-center gap-1.5 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-heading-dark transition-colors hover:bg-heading-dark hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary"
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <p
              data-inner
              className="mt-7 text-[10px] font-bold uppercase tracking-[0.1em] text-heading-dark"
            >
              Regional Transit Arteries
            </p>
            <ul className="mt-3 space-y-2.5">
              {ARTERIES.map((a) => (
                <li
                  key={a.name}
                  data-inner
                  className="flex items-center justify-between gap-4 bg-section px-4 py-3.5"
                >
                  <p className="flex items-center gap-3 text-[13px] text-heading-dark">
                    <a.icon
                      size={16}
                      strokeWidth={1.7}
                      className="shrink-0 text-secondary"
                    />
                    {a.name}
                  </p>
                  <p className="shrink-0 text-right text-[11px] leading-snug text-heading-dark/80">
                    <span className="block font-semibold text-heading-dark">
                      {a.a}
                    </span>
                    <span className="block font-mono text-[10px] tracking-[0.02em]">
                      {a.b}
                    </span>
                  </p>
                </li>
              ))}
            </ul>

            <div
              data-inner
              className="mt-5 bg-[#ebe9e4] px-5 py-4"
            >
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.1em] text-heading-dark">
                <Lock size={13} className="text-secondary" />
                Access Protocol Notice
              </p>
              <p className="mt-2 max-w-sm text-xs leading-[1.75] text-heading-dark/75">
                Visits are currently restricted to pre-scheduled masterplan
                walkthroughs and advisory colloquia. Unscheduled entry is
                restricted due to ongoing civil construction safety protocols.
              </p>
            </div>
          </article>

          {/* ---------- Right : map + tiles ---------- */}
          <div className="space-y-5">
            <div
              data-card
              className="bg-white p-4 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.4)] sm:p-4"
            >
              <div
                data-map
                className="relative aspect-[4/3] w-full overflow-hidden bg-section sm:aspect-[16/9] lg:aspect-[2.2/1] lg:min-h-[380px]"
              >
                <iframe
                  title="Map showing the Auren campus at EMC Kopparthy, Kadapa"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />

                <div
                  data-chip
                  className="pointer-events-none absolute left-3 top-3 hidden bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_-18px_rgba(10,33,72,0.5)] sm:block"
                >
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.06em] text-heading-dark">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-secondary"
                    />
                    Auren Site Perimeter
                  </p>
                  <p className="mt-1 text-[11px] text-heading-dark/75">
                    Sector 4, Kopparthy Mega Cluster
                  </p>
                </div>

                <div
                  data-chip
                  className="pointer-events-none absolute bottom-3 left-3 hidden max-w-[300px] bg-white/95 px-4 py-3 shadow-[0_14px_30px_-18px_rgba(10,33,72,0.5)] md:block"
                >
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.06em] text-heading-dark">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-secondary"
                    />
                    Kopparthy Educational District
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-heading-dark/75">
                    Convenient transit link to Kadapa City Center via Rayachoty
                    &amp; Pulivendula highway arteries.
                  </p>
                </div>

                <div
                  data-chip
                  className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-3 bg-heading-dark px-4 py-3 text-white shadow-[0_14px_30px_-18px_rgba(10,33,72,0.7)] sm:flex"
                >
                  <MapPin size={16} className="text-[#eadfc0]" />
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#eadfc0]">
                      Target Landmark
                    </p>
                    <p className="text-[13px] font-semibold">
                      EMC Gateway Circle
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-inner
                className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-heading-dark/80">
                  <li className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="font-heading text-sm font-bold text-heading-dark"
                    >
                      P
                    </span>
                    Visitor Parking at Gate 01
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-secondary" />
                    Security Clearance Checkpoint
                  </li>
                </ul>
                <a
                  // ref={dossierRef}
                  href="#visit"
                  onClick={goVisit}
                  className="group relative inline-flex w-full items-center justify-between gap-6 overflow-hidden bg-heading-dark px-5 py-3.5 text-[13px] font-semibold text-white sm:w-fit"
                >
                  <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                    Request Route Dossier
                  </span>
                  <ArrowRight
                    size={14}
                    className="relative transition-colors duration-500 group-hover:text-heading-dark"
                  />
                </a>
              </div>
            </div>

            <div data-tiles className="grid gap-5 sm:grid-cols-2">
              {TILES.map((t) => (
                <figure
                  key={t.label}
                  data-tile-wrap
                  className="group relative aspect-[16/9] overflow-hidden will-change-[clip-path]"
                >
                  <div
                    data-tile-img
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={t.src}
                      alt={t.alt}
                      fill
                      sizes="(min-width:1280px) 420px, (min-width:640px) 30vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-heading-dark/85 to-transparent"
                  />
                  <figcaption className="absolute bottom-3 left-4 right-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                    {t.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
