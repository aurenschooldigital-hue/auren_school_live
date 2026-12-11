"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const Hero = cloudinary.eventsNews.hero;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Stat = { label: string; value?: number; suffix?: string; text?: string };

const STATS: Stat[] = [
  { label: "LEARNING EXPERIENCES" },
  { label: "COMMUNITY PARTICIPATION" },
  { label: "TERM-WISE STORIES" },
];

const EventsHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Staggered cinematic text entrance
        tl.from("[data-line]", {
          yPercent: 120,
          rotateZ: 1.5,
          duration: 1.4,
          stagger: 0.15,
        })
          .from(
            "[data-fade]",
            {
              y: 35,
              opacity: 0,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.9",
          )
          // Luxury curtain reveal on hero image
          .fromTo(
            "[data-card]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", opacity: 0.8 },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              opacity: 1,
              duration: 1.8,
              ease: "expo.inOut",
            },
            0.15,
          )
          .fromTo(
            "[data-card-img]",
            { scale: 1.35 },
            { scale: 1, duration: 2.2, ease: "power4.out" },
            0.2,
          )
          .from(
            "[data-caption]",
            {
              y: 40,
              opacity: 0,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=1",
          );

        // Smooth scroll scrub parallax
        gsap.to("[data-card-img]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-card]",
            start: "top center",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        // Elite Count-Up animation
        root.current
          ?.querySelectorAll<HTMLElement>("[data-count]")
          .forEach((el) => {
            const end = Number(el.dataset.count);
            const suffix = el.dataset.suffix ?? "";
            const obj = { v: 0 };
            el.textContent = "0" + suffix;
            gsap.to(obj, {
              v: end,
              duration: 2.5,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
              onUpdate: () => {
                el.textContent = Math.round(obj.v) + suffix;
              },
            });
          });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* Elite Smooth 3D Card Hover Float */
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotationY: x * 10,
      rotationX: -y * 10,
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

  const scrollToCalendar = () =>
    document
      .getElementById("events-calendar")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-20`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16">
          {/* Left Column */}
          <div className="relative z-10">
            <h1 className="max-w-xl font-heading text-3xl font-semibold leading-[1.1] md:text-4xl xl:text-5xl">
              <span className="block overflow-hidden pb-[0.12em]">
                <span
                  data-line
                  className="block text-heading-dark will-change-transform"
                >
                  Stories, Moments &amp; Experiences.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <span
                  data-line
                  className="block font-medium text-secondary will-change-transform"
                >
                  A Community in Motion.
                </span>
              </span>
            </h1>

            <p
              data-fade
              className="mt-6 max-w-xl text-base leading-[1.8] text-heading-dark/80 md:text-lg"
            >
              Discover the moments, ideas, achievements, and experiences that
              bring the AUREN community together. Explore the stories that
              reflect our approach to learning and life beyond the classroom.
            </p>

            {/* Stats Block */}
            <div
              data-fade
              className="mt-8 grid grid-cols-3 gap-2 rounded-md bg-section-alt px-4 py-5 transition-shadow duration-500 hover:shadow-md sm:px-6"
            >
              {STATS.map((s) => (
                <div key={s.label} className="text-left">
                  <p
                    {...(s.value !== undefined
                      ? { "data-count": s.value, "data-suffix": s.suffix }
                      : {})}
                    className="font-heading text-2xl font-semibold text-primary sm:text-3xl"
                  >
                    {s.value !== undefined
                      ? `${s.value}${s.suffix ?? ""}`
                      : s.text}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-heading-dark sm:text-[10px]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              data-fade
              type="button"
              onClick={scrollToCalendar}
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#7a5c14] transition-colors hover:text-primary"
            >
              Explore Our Stories &amp; Calendar
              <ArrowDown
                size={14}
                className="transition-transform duration-300 ease-out group-hover:translate-y-1.5"
              />
            </button>
          </div>

          {/* Right Image Showcase */}
          <div data-card onMouseMove={onMove} onMouseLeave={onLeave}>
            <div
              ref={tiltRef}
              className="relative aspect-[16/12] w-full overflow-hidden rounded-md shadow-[0_30px_70px_-30px_rgba(10,33,72,0.45)] will-change-transform sm:aspect-[16/11]"
            >
              <div
                data-card-img
                className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
              >
                <Image
                  src={Hero}
                  alt="Families and faculty gathered in the sunlit courtyard for the Founders' Garden Reception"
                  fill
                  priority
                  sizes="(min-width:1280px) 760px, (min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-primary/95 via-primary/65 to-transparent" />

              <div
                data-caption
                className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-secondary">
                  AUREN NEWS & UPDATES
                </p>
                <p className="mt-1.5 max-w-xl font-heading text-lg font-medium leading-snug sm:text-xl xl:text-2xl">
                  Founders&apos; Vision Gathering — Learning, Community &
                  Purpose
                </p>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/80 sm:text-sm">
                  Students, educators, parents, and families come together to
                  celebrate learning, community, and the beginning of a new
                  chapter at AUREN International School, Kadapa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsHero;
