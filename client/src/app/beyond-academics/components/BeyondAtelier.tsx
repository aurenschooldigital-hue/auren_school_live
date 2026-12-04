"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Atelier = cloudinary.beyondAcademics.explore;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const STUDIOS = [
  {
    kicker: "01 / Drawing & Painting",
    title: "Observation & Pigment",
    text: "Botanical sketching, perspective drafting, charcoal contouring, gouache, watercolours, and botanical pigment harvesting from campus flora.",
  },
  {
    kicker: "02 / Craft & Design",
    title: "Applied Craftsmanship",
    text: "Loom weaving, geometric origami paper engineering, rudimentary joinery, bookbinding, and regional textile preservation methodologies.",
  },
  {
    kicker: "03 / Sculpture",
    title: "Spatial Architecture",
    text: "Discovering shape, texture, balance and structure through clay modelling, sculpture and three-dimensional art.",
  },
  {
    kicker: "04 / Art Exhibitions",
    title: "Creative Expression",
    text: "Celebrating imagination and individuality by giving children opportunities to present, share and appreciate creative work.",
  },
];

const BeyondAtelier: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-top]", start: "top 78%" },
        });

        /* the photo opens like a spreading wash of paint */
        tl.fromTo(
          "[data-photo]",
          { clipPath: "circle(0% at 0% 100%)" },
          {
            clipPath: "circle(150% at 0% 100%)",
            duration: 2,
            ease: "power2.inOut",
          },
        )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0,
          )
          .from("[data-caption]", { y: 24, opacity: 0, duration: 1.1 }, "-=1")
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 }, 0.3)
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.4,
          )
          .fromTo(
            "[data-fade]",
            {
              y: 24,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.9",
          );

        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
        gsap.fromTo(
          "[data-studio]",
          {
            y: 40,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "[data-grid]",
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 6,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 6,
      scale: 1.012,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1200,
      transformOrigin: "center center",
    });
  };
  const onLeave = () =>
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 1,
      ease: "elastic.out(1, 0.75)",
    });

  const onCardMove = (e: React.MouseEvent<HTMLUListElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-studio]",
    );
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section ref={root} id="atelier" className="relative scroll-mt-20 bg-white">
      <div className={`${CONTAINER} py-16`}>
        <div
          data-top
          className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14"
        >
          {/* Photo */}
          <div onMouseMove={onMove} onMouseLeave={onLeave}>
            <div ref={tiltRef} className="will-change-transform">
              <div
                data-photo
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-[0_30px_60px_-34px_rgba(10,33,72,0.55)] will-change-[clip-path]"
              >
                <div
                  data-photo-img
                  className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                >
                  <Image
                    src={Atelier}
                    alt="Children painting at easels and shaping clay in a natural-light atelier"
                    fill
                    sizes="(min-width:1280px) 760px, (min-width:1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div
                  data-caption
                  className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[4px] bg-heading-dark/85 px-4 py-3 text-xs text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4"
                >
                  <span>Clay Pottery Studio &amp; Natural Light Atelier</span>
                  <span className="shrink-0 font-mono text-[10px] text-secondary">
                    Tactile Arts Studio
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <p
              data-eyebrow
              className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#7a5c14]"
            >
              Atelier Studios &amp; Tactile Exploration
            </p>
            <h2
              aria-label="Where Imagination Takes Physical Form."
              className="mt-4 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <SplitWords text="Where Imagination Takes" />{" "}
              <span className="italic">
                <SplitWords text="Physical Form." />
              </span>
            </h2>
            <p
              data-fade
              className="mt-5 text-[14.5px] leading-[1.85] text-heading-dark/70"
            >
              Creativity begins when children are encouraged to imagine,
              experiment and express themselves freely. At AUREN, visual and
              creative arts offer opportunities to explore colours, textures,
              materials, forms and ideas. Through drawing, painting, craft,
              design and three-dimensional expression, children learn to observe
              closely, think creatively and transform imagination into tangible
              creations.
            </p>

            <div
              data-fade
              className="mt-6 rounded-lg border border-black/[0.06] bg-section p-5 transition-all duration-500 hover:border-secondary/60 hover:shadow-[0_20px_36px_-26px_rgba(10,33,72,0.4)]"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.04em] text-heading-dark">
                Creativity Meets Innovation
              </p>
              <p className="mt-1.5 text-[12px] leading-[1.75] text-heading-dark/65">
                From traditional artistic techniques to contemporary creative
                exploration, children are encouraged to experiment with
                materials, discover new approaches and develop their own
                creative voice.
              </p>
            </div>
          </div>
        </div>

        <ul
          data-grid
          onMouseMove={onCardMove}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {STUDIOS.map((s) => (
            <li
              key={s.title}
              data-studio
              className="group relative overflow-hidden rounded-lg border border-black/[0.07] bg-section p-6 opacity-100 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary/60 hover:shadow-[0_28px_48px_-28px_rgba(10,33,72,0.4)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(198,164,92,0.14), transparent 62%)",
                }}
              />
              <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />

              <p className="relative font-mono text-[10px] uppercase tracking-[0.1em] text-secondary">
                {s.kicker}
              </p>
              <h3 className="relative mt-4 font-heading text-lg font-bold text-heading-dark">
                {s.title}
              </h3>
              <p className="relative mt-3 text-[12px] leading-[1.75] text-heading-dark/60">
                {s.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BeyondAtelier;
