"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Sparkle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
// import { useMagnetic } from "@/components/ui/useMagnetic";

/* TODO: point this to your real careers hero asset key */
const Hero = cloudinary.carrers.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const CareersHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  // const exploreRef = useMagnetic<HTMLButtonElement>(0.12);
  // const talentRef = useMagnetic<HTMLButtonElement>(0.12);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-topbar]", { y: -16, opacity: 0, duration: 1 })
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-line]",
            { yPercent: 120, rotateZ: 1.5, duration: 1.4, stagger: 0.15 },
            0.3,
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
            "[data-btn]",
            {
              x: 50,
              opacity: 0,
              duration: 1.2,
              stagger: 0.12,
              ease: "back.out(1.4)",
            },
            "-=1.1",
          )
          .from("[data-frame]", { y: 70, opacity: 0, duration: 1.4 }, 0.5)
          .fromTo(
            "[data-clip]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.8,
              ease: "expo.inOut",
            },
            0.6,
          )
          .fromTo(
            "[data-img]",
            { scale: 1.35 },
            { scale: 1, duration: 2.2 },
            0.6,
          )
          .from(
            "[data-caption]",
            { y: 40, opacity: 0, duration: 1.2, ease: "power3.out" },
            "-=1.1",
          )
          .from("[data-note]", { opacity: 0, y: 14, duration: 1 }, "-=0.8");

        /* floating sparkle */
        gsap.to("[data-sparkle]", {
          y: -8,
          rotate: 45,
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* 3D tilt on the photo frame (pointer devices only) */
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotationY: x * 4,
      rotationX: -y * 4,
      scale: 1,
      duration: 0.7,
      ease: "power2.out",
      transformPerspective: 1600,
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

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pb-12 pt-6 md:pt-8`}>
        {/* Top bar */}
        <div data-topbar className="relative">
          <div className="flex flex-col gap-1.5 pb-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a5c14]">
              Careers at AUREN · Faculty &amp; Professional Appointments
            </p>
            <p className="flex flex-wrap items-center gap-x-3 text-[10px] font-medium uppercase tracking-[0.12em] text-heading-dark/70">
              <span>Kadapa Sanctuary, AP</span>
              <span className="h-1 w-1 rounded-full bg-secondary" />
              <span>Est. Faculty Fellowship 2026</span>
            </p>
          </div>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/[0.08]"
          />
        </div>

        {/* Heading + CTAs */}
        <div className="mt-10 grid items-end gap-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_400px]">
          <div className="relative z-10">
            <h1 className="max-w-xl font-heading text-4xl font-semibold leading-[1.08] text-heading-dark md:text-5xl xl:text-6xl">
              <span className="block overflow-hidden pb-[0.12em]">
                <span data-line className="block will-change-transform">
                  Make a Difference
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <span data-line className="block will-change-transform">
                  That Matters.
                </span>
              </span>
            </h1>

            <p
              data-fade
              className="mt-6 max-w-xl text-base leading-[1.8] text-heading-dark/80"
            >
              At AUREN, education is shaped by the people who inspire curiosity,
              encourage confidence and help young minds discover what they can
              become. Explore the opportunity to be part of a meaningful
              journey.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 lg:pb-1">
            <div data-btn>
              <button
                // ref={exploreRef}
                type="button"
                onClick={() => scrollToId("careers-vacancies")}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-16px_rgba(198,164,92,0.9)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Explore Opportunities</span>
              </button>
            </div>
            <div data-btn>
              <button
                // ref={talentRef}
                type="button"
                onClick={() => scrollToId("careers-talent")}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-[#efeeea] px-6 py-3.5 text-sm font-semibold text-heading-dark"
              >
                <span className="absolute inset-0 -translate-x-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-white">
                  Join Talent Community
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Image */}
        <div
          data-frame
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="mt-8 md:mt-10"
        >
          <div
            ref={tiltRef}
            className="relative overflow-hidden rounded-md shadow-[0_30px_70px_-30px_rgba(10,33,72,0.45)] will-change-transform"
          >
            {/* 2560 x 1440 = 16:9, so no crop on any device */}
            <div
              data-clip
              className="relative aspect-[16/9] w-full overflow-hidden will-change-[clip-path]"
            >
              <div data-img className="absolute inset-0 will-change-transform">
                <Image
                  src={Hero}
                  alt="Teacher and students in discussion around a globe in a warm, book-lined classroom"
                  fill
                  priority
                  sizes="(min-width:1536px) 1600px, (min-width:1280px) 1280px, 100vw"
                  className="object-cover object-center"
                />
              </div>

              {/* gradient only where the caption overlays the image */}
              <div className="absolute inset-x-0 bottom-0 hidden h-[60%] bg-gradient-to-t from-primary/90 via-primary/40 to-transparent sm:block" />

              <div
                data-sparkle
                className="absolute bottom-24 right-6 hidden text-secondary/70 sm:block lg:bottom-20 lg:right-8"
              >
                <Sparkle size={34} strokeWidth={1.2} />
              </div>

              {/* caption on image: tablet and desktop */}
              <div
                data-caption
                className="absolute bottom-6 left-6 hidden max-w-sm border-l-2 border-secondary bg-heading-dark/95 px-5 py-3.5 text-white backdrop-blur-sm sm:block lg:bottom-8 lg:left-8 lg:max-w-[420px]"
              >
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-secondary">
                  Pedagogical Fellowship
                </p>
                <p className="mt-1.5 font-heading text-base font-medium leading-snug sm:text-lg">
                  Where scholarly rigor meets compassionate mentorship.
                </p>
              </div>

              <p
                data-note
                className="absolute bottom-4 right-4 hidden max-w-[260px] text-right text-[10px] leading-snug text-white/75 md:block lg:bottom-6 lg:right-8"
              >
                • Representative educational photography reflects the
                educational philosophy of AUREN International School.
              </p>
            </div>

            {/* caption below image: mobile only, so it never covers the photo */}
            <div className="border-l-2 border-secondary bg-heading-dark px-4 py-3.5 text-white sm:hidden">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-secondary">
                Pedagogical Fellowship
              </p>
              <p className="mt-1.5 font-heading text-base font-medium leading-snug">
                Where scholarly rigor meets compassionate mentorship.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersHero;