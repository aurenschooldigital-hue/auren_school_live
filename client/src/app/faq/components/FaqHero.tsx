"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { BadgeCheck, Clock, GraduationCap, Search, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const Hero = cloudinary.faq.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/*
  Talks to <FaqExplorer /> through a window event so both sections stay
  fully independent files:  detail = { query?: string; category?: string }
*/
const FAQ_EVENT = "faq:search";

const POPULAR: { label: string; query?: string; category?: string }[] = [
  { label: "Admissions Process", category: "admissions" },
  { label: "Curriculum Framework", category: "academics" },
  { label: "Residential Life", category: "residential" },
  { label: "Campus Visit", query: "visit" },
];

/* Splits text into words → characters for the cinematic heading reveal */
const SplitWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((word, wi, arr) => (
      <React.Fragment key={wi}>
        <span
          aria-hidden="true"
          className="inline-block overflow-hidden whitespace-nowrap pb-[0.16em] pr-[0.08em] align-bottom"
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

const FaqHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [value, setValue] = useState("");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-eyebrow]", { y: 16, opacity: 0, duration: 1 })
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 5,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.018,
            },
            "-=0.7",
          )
          .from(
            "[data-fade]",
            {
              y: 32,
              opacity: 0,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.9",
          )
          .from(
            "[data-frame]",
            { y: 60, opacity: 0, scale: 0.97, duration: 1.4 },
            0.2,
          )
          .fromTo(
            "[data-clip]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.7,
              ease: "expo.inOut",
            },
            0.3,
          )
          .fromTo(
            "[data-img]",
            { scale: 1.35 },
            { scale: 1, duration: 2.2 },
            0.3,
          )
          .from("[data-strip]", { y: 20, opacity: 0, duration: 1 }, "-=1")
          .from(
            "[data-badge]",
            {
              scale: 0.6,
              opacity: 0,
              y: 30,
              duration: 1.3,
              ease: "back.out(1.8)",
            },
            "-=0.9",
          );

        /* the secretariat badge keeps floating */
        gsap.to("[data-badge-float]", {
          y: -7,
          duration: 2.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        /* smooth parallax – symmetric so the overscan never runs out */
        gsap.fromTo(
          "[data-img]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-clip]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* ---------- 3D tilt on the photo frame ---------- */
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotationY: x * 9,
      rotationX: -y * 9,
      scale: 1.015,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1200,
      transformOrigin: "center center",
    });
  };

  const onLeave = () => {
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 1,
      ease: "elastic.out(1, 0.75)",
    });
  };

  /* ---------- Search wiring ---------- */
  const emit = (detail: { query?: string; category?: string }) =>
    window.dispatchEvent(new CustomEvent(FAQ_EVENT, { detail }));

  const jump = () =>
    document
      .getElementById("faq-explorer")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  const onChange = (v: string) => {
    setValue(v);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => emit({ query: v.trim() }), 260);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (timer.current) clearTimeout(timer.current);
    emit({ query: value.trim() });
    jump();
  };

  const clear = () => {
    setValue("");
    emit({ query: "" });
  };

  const pick = (p: (typeof POPULAR)[number]) => {
    setValue(p.query ?? "");
    emit({ query: p.query ?? "", category: p.category ?? "all" });
    jump();
  };

  /* cursor spotlight inside the search card */
  const onSpot = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    spotRef.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
    spotRef.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-20`}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
          {/* ---------- Left ---------- */}
          <div className="relative z-10">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a5c14]"
            >
              Frequently Asked Questions · Institutional Reassurance
            </p>

            <h1
              aria-label="Questions Worth Asking. Answers That Matter."
              className="mt-3 max-w-xl font-heading text-3xl font-semibold leading-[1.12] text-heading-dark md:text-4xl xl:text-5xl"
            >
              <span className="block">
                <SplitWords text="Questions Worth Asking." />
              </span>
              <span className="block font-medium italic text-secondary">
                <SplitWords text="Answers That Matter." />
              </span>
            </h1>

            <p
              data-fade
              className="mt-6 max-w-xl text-base leading-[1.8] text-heading-dark/80 md:text-lg"
            >
              Choosing a school is an important journey. We&apos;ve gathered
              answers to common questions to help your family discover more
              about AUREN International School with absolute clarity and warmth.
            </p>

            {/* Search */}
            <div
              data-fade
              onMouseMove={onSpot}
              className="group relative mt-8 max-w-[640px] overflow-hidden rounded-md bg-white p-3 shadow-[0_8px_30px_-22px_rgba(10,33,72,0.35)] ring-1 ring-black/[0.04] sm:p-4"
            >
              <div
                ref={spotRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.16), transparent 60%)",
                }}
              />

              <form role="search" onSubmit={onSubmit} className="relative">
                <label className="flex items-center gap-3 rounded-sm bg-section-alt px-4 py-3.5 transition-shadow duration-300 focus-within:shadow-[0_0_0_2px_rgba(198,164,92,0.75)]">
                  <Search size={18} className="shrink-0 text-[#7a5c14]" />
                  <input
                    type="search"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="What would you like to know? (e.g., admissions, boarding, curriculum...)"
                    aria-label="Search frequently asked questions"
                    className="w-full min-w-0 bg-transparent text-sm text-heading-dark outline-none placeholder:text-heading-dark/50 [&::-webkit-search-cancel-button]:hidden"
                  />
                  {value && (
                    <button
                      type="button"
                      onClick={clear}
                      aria-label="Clear search"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-heading-dark/70 transition hover:bg-primary hover:text-white"
                    >
                      <X size={13} />
                    </button>
                  )}
                </label>
              </form>

              <div className="relative mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-heading-dark/70">
                  Popular queries:
                </span>
                {POPULAR.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => pick(p)}
                    className="rounded-[2px] bg-section-alt px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-heading-dark transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trust row */}
            <div
              data-fade
              className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-heading-dark/80"
            >
              <span className="flex items-center gap-2">
                <BadgeCheck size={18} className="text-[#7a5c14]" />
                2026–27 Official Prospectus
              </span>
              <span className="flex items-center gap-2">
                <Clock size={18} className="text-[#7a5c14]" />
                Updated Bi-Weekly
              </span>
            </div>
          </div>

          {/* ---------- Right : photo frame ---------- */}
          <div
            data-frame
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="relative mb-10 lg:mb-0"
          >
            <div
              ref={tiltRef}
              className="relative rounded-md bg-white p-2 shadow-[0_30px_70px_-30px_rgba(10,33,72,0.45)] ring-1 ring-secondary/25 will-change-transform"
            >
              <div
                data-clip
                className="relative aspect-[4/3] w-full overflow-hidden will-change-[clip-path]"
              >
                <div
                  data-img
                  className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
                >
                  <Image
                    src={Hero}
                    alt="Teacher and students collaborating over architectural models in a light-filled studio"
                    fill
                    priority
                    sizes="(min-width:1280px) 700px, (min-width:1024px) 48vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                data-strip
                className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3 pt-3.5 text-xs"
              >
                <span className="flex items-center gap-2 font-semibold uppercase tracking-[0.06em] text-heading-dark">
                  <span className="h-2 w-2 rounded-full bg-[#7a5c14]" />
                 Kadapa - Pulivendula Road
                </span>
                <span className="text-heading-dark/75">
                  Dialogue &amp; Clarity in Inquiry
                </span>
              </div>

              {/* Secretariat badge */}
              <div
                data-badge
                className="absolute -bottom-8 left-2 sm:-left-6 lg:-left-8"
              >
                <div
                  data-badge-float
                  className="flex items-center gap-3 rounded-[3px] bg-heading-dark px-4 py-3 text-white shadow-[0_20px_40px_-15px_rgba(8,20,38,0.7)]"
                >
                  <GraduationCap size={22} className="shrink-0 text-secondary" />
                  <div className="leading-tight">
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-secondary">
                      AUREN Secretariat
                    </p>
                    <p className="mt-0.5 text-[11px] text-white/80">
                      Kadapa Sanctuary
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqHero;
