"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const Hero = cloudinary.gallery.hero;
const CardOne = cloudinary.gallery.cardOne;
const CardTwo = cloudinary.gallery.cardTwo;
const CardThree = cloudinary.gallery.cardThree;

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Same container as Header / Footer */
const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: replace with your real images (put them in /public/gallery) */
const MAIN_IMAGE = {
  src: Hero,
  alt: "Students lying in a circle surrounded by confetti and musical instruments",
  kicker: "Culture",
  title: "Quadrangle & Cloister Atrium",
  place: "Kadapa",
};

/* Floating polaroid – each hover reveals the next one */
const FLOATING = [
  {
    src: CardOne,
    alt: "Student painting botanical watercolour",
    caption: "Linen Studio Folio",
  },
  {
    src: CardTwo,
    alt: "Students working together in the library",
    caption: "Reading Room Folio",
  },
  {
    src: CardThree,
    alt: "Children performing on stage",
    caption: "Stage & Voice Folio",
  },
];

// const STATS = [
//   { value: 8, pad: 2, suffix: "", label: "Curated Folios" },
//   { value: 120, pad: 0, suffix: "+", label: "Archival Frames" },
//   { value: 2026, pad: 0, suffix: "", label: "Termly Monograph" },
// ];

const GalleryHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const zRef = useRef(1);
  const busyRef = useRef(false);
  const [caption, setCaption] = useState(FLOATING[0].caption);

  /* ---------- Entrance + parallax + counters ---------- */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.from("[data-eyebrow]", { y: 18, opacity: 0, duration: 1 })
          .from(
            "[data-line]",
            { yPercent: 115, duration: 1.3, stagger: 0.14 },
            "-=0.7",
          )
          .from(
            "[data-fade]",
            { y: 28, opacity: 0, duration: 1, stagger: 0.12 },
            "-=0.9",
          )
          .from(
            "[data-main]",
            {
              clipPath: "inset(0 0 100% 0)",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-main-img]",
            { scale: 1.3, duration: 2, ease: "expo.out" },
            0.1,
          )
          .from(
            "[data-float]",
            { y: 70, opacity: 0, rotate: -6, duration: 1.3 },
            "-=1",
          );

        /* image parallax */
        gsap.fromTo(
          "[data-main-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-main]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        /* idle floating of the polaroid */
        if (floatRef.current) {
          gsap.to(floatRef.current, {
            y: -12,
            duration: 2.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }

        /* count-up stats */
        root.current
          ?.querySelectorAll<HTMLElement>("[data-count]")
          .forEach((el) => {
            const end = Number(el.dataset.count);
            const pad = Number(el.dataset.pad ?? 0);
            const suffix = el.dataset.suffix ?? "";
            const obj = { v: 0 };
            el.textContent = "0".padStart(pad, "0") + suffix;
            gsap.to(obj, {
              v: end,
              duration: 2.2,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 92%", once: true },
              onUpdate: () => {
                el.textContent =
                  String(Math.round(obj.v)).padStart(pad, "0") + suffix;
              },
            });
          });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMainImageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = mainImageRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    gsap.to(el, {
      rotationX: rotateX,
      rotationY: rotateY,
      scale: 1.03,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 900,
      transformOrigin: "center",
    });
  };

  const onMainImageLeave = () => {
    gsap.to(mainImageRef.current, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 0.7,
      ease: "power3.out",
    });
  };
  /* ---------- Hover → next image wipes in ---------- */
  const swapImage = () => {
    if (busyRef.current) return;
    busyRef.current = true;

    const next = (activeRef.current + 1) % FLOATING.length;
    const layer = layerRefs.current[next];

    if (!layer) {
      busyRef.current = false;
      return;
    }

    zRef.current += 1;

    gsap.set(layer, {
      zIndex: zRef.current,
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 0,
    });

    const img = layer.querySelector("img");

    const tl = gsap.timeline({
      onComplete: () => {
        busyRef.current = false;
      },
    });

    tl.to(
      layer,
      {
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
      },
      0,
    );

    if (img) {
      tl.fromTo(
        img,
        {
          scale: 1.25,
          rotation: -3,
        },
        {
          scale: 1,
          rotation: 0,
          duration: 1.1,
          ease: "power3.out",
        },
        0,
      );
    }

    activeRef.current = next;
    setCaption(FLOATING[next].caption);
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-20`}>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
          {/* ---------- Left ---------- */}
          <div className="relative z-10">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7a5c14] sm:text-[11px]"
            >
              Auren International School · Monograph
            </p>

            <h1 className="mt-4 font-heading font-semibold text-3xl leading-[1.05] sm:text-3xl xl:text-5xl md:text-4xl">
              <span className="block overflow-hidden pb-[0.12em]">
                <span data-line className="block text-heading-dark">
                  A World of Moments.
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <span data-line className="block font-medium text-secondary">
                  A Life of Learning.
                </span>
              </span>
            </h1>

            <p
              data-fade
              className="mt-6 max-w-xl text-base leading-[1.8] text-heading-dark/75 md:text-lg"
            >
              Every moment at AUREN tells a story. From curious discoveries and
              creative expressions to meaningful friendships and everyday
              achievements, our gallery captures the experiences that shape a
              child&apos;s journey.
            </p>
            <p
              data-fade
              className="mt-3 max-w-xl text-base leading-[1.8] text-heading-dark/75 md:text-lg"
            >
              Explore the moments, people and places that bring the AUREN
              experience to life. Each photograph offers a glimpse into a
              learning community where knowledge grows, talents emerge and
              memories are made.
            </p>

            {/* Stats */}
            {/* <div
              data-fade
              className="mt-10 grid grid-cols-3 gap-2 rounded-2xl bg-section-alt px-4 py-6 shadow-[0_8px_30px_-18px_rgba(10,33,72,0.35)] sm:px-8 lg:mt-12 lg:max-w-[560px] xl:max-w-none"
            >
              {STATS.map((s) => (
                <div key={s.label} className="text-left">
                  <p
                    data-count={s.value}
                    data-pad={s.pad}
                    data-suffix={s.suffix}
                    className="font-heading font-semibold text-3xl text-primary sm:text-4xl"
                  >
                    {String(s.value).padStart(s.pad, "0")}
                    {s.suffix}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7a5c14] sm:text-[10px] sm:tracking-[0.18em]">
                    {s.label}
                  </p>
                </div>
              ))}
            </div> */}
          </div>

          {/* ---------- Right ---------- */}
          <div className="relative mb-12 lg:mb-0">
            {/* Main image */}
            <div
              data-main
              onMouseMove={onMainImageMove}
              onMouseLeave={onMainImageLeave}
              className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl shadow-[0_30px_70px_-30px_rgba(10,33,72,0.5)] sm:aspect-[16/10]"
            >
              <div
                ref={mainImageRef}
                data-main-img
                className="absolute inset-x-0 -top-[7%] h-[114%]"
              >
                <Image
                  src={MAIN_IMAGE.src}
                  alt={MAIN_IMAGE.alt}
                  fill
                  priority
                  sizes="(min-width:1280px) 760px, (min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white sm:bottom-6 sm:left-6 sm:right-6">
                <div className="pl-24 sm:pl-36 lg:pl-40 xl:pl-44">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-secondary">
                    {MAIN_IMAGE.kicker}
                  </p>
                  <p className="mt-1 font-heading text-lg leading-tight sm:text-2xl">
                    {MAIN_IMAGE.title}
                  </p>
                  <p className="text-xs text-white/70">{MAIN_IMAGE.place}</p>
                </div>
                <Camera size={22} className="shrink-0 text-secondary" />
              </div>
            </div>

            {/* Floating polaroid – hover = next image */}
            <div
              data-float
              className="absolute -bottom-9 left-3 z-20 sm:-bottom-10 sm:left-4 lg:-left-14 xl:-left-20"
            >
              <div ref={floatRef}>
                <div
                  onPointerEnter={swapImage}
                  onClick={swapImage}
                  className="w-[132px] -rotate-[3deg] cursor-pointer bg-white p-1.5 pb-7 shadow-[0_25px_50px_-15px_rgba(10,33,72,0.45)] transition-transform duration-500 ease-out hover:rotate-[1.5deg] hover:scale-[1.04] sm:w-[170px] sm:p-2 sm:pb-8 lg:w-[190px] xl:w-[220px]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-section-alt">
                    {FLOATING.map((f, i) => (
                      <div
                        key={f.src}
                        ref={(el) => {
                          layerRefs.current[i] = el;
                        }}
                        className="absolute inset-0"
                        style={{
                          clipPath:
                            i === 0
                              ? "inset(0% 0% 0% 0%)"
                              : "inset(100% 0% 0% 0%)",
                          zIndex: i === 0 ? 1 : 0,
                        }}
                      >
                        <Image
                          src={f.src}
                          alt={f.alt}
                          fill
                          sizes="(min-width:1280px) 220px, 170px"
                          className="object-cover"
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                  <p className="absolute bottom-2 left-3 text-[8px] font-semibold uppercase tracking-[0.12em] text-heading-dark sm:bottom-2.5 sm:text-[10px]">
                    {caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryHero;
