"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitChars } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: point to the real prospectus file */
// const PROSPECTUS = "/downloads/auren-academic-prospectus.pdf";

const META = [
  "Campus: Kopparthy, Kadapa, Andhra Pradesh",
  "Co-Educational Day & Residential Ecosystem",
  "Affiliation: CBSE Framework Aligned",
];

const AcademicsCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  // const enquireRef = useMagnetic<HTMLAnchorElement>(0.2);
  // const downloadRef = useMagnetic<HTMLAnchorElement>(0.2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.from("[data-eyebrow]", {
          y: 14,
          opacity: 0,
          letterSpacing: "0.55em",
          duration: 1.4,
        })
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 4,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.02,
            },
            "-=0.9",
          )
          .from(
            "[data-fade]",
            { y: 26, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-btn]",
            { y: 24, opacity: 0, duration: 1, stagger: 0.12 },
            "-=0.8",
          )
          .from(
            "[data-rule]",
            { scaleX: 0, duration: 1.6, ease: "expo.inOut" },
            "-=0.8",
          )
          .from(
            "[data-meta]",
            { y: 12, opacity: 0, duration: 0.9, stagger: 0.1 },
            "-=1",
          );

        /* decorative compass: rotates slowly + drifts on scroll */
        gsap.to("[data-compass]", {
          rotation: 360,
          duration: 120,
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
        });
        gsap.fromTo(
          "[data-compass-wrap]",
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* cursor glow */
        const gx = gsap.quickTo(glowRef.current, "x", { duration: 1.2, ease: "power3.out" });
        const gy = gsap.quickTo(glowRef.current, "y", { duration: 1.2, ease: "power3.out" });
        const el = root.current;
        const onMove = (e: MouseEvent) => {
          const r = el?.getBoundingClientRect();
          if (!r) return;
          gx(e.clientX - r.left);
          gy(e.clientY - r.top);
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
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.10] blur-[120px]"
      />

      {/* decorative compass */}
      <div
        data-compass-wrap
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-[420px] w-[420px] -translate-y-1/2 md:block lg:-right-16"
      >
        <svg
          data-compass
          viewBox="0 0 400 400"
          className="h-full w-full"
          fill="none"
        >
          <circle cx="200" cy="200" r="190" stroke="white" strokeOpacity="0.08" strokeWidth="2" />
          <path
            d="M200 20 L226 174 L380 200 L226 226 L200 380 L174 226 L20 200 L174 174 Z"
            fill="white"
            fillOpacity="0.06"
          />
        </svg>
      </div>

      <div className={`${CONTAINER} py-16`}>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p
            data-eyebrow
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            Admissions for Academic Year 2027–2028
          </p>

          <h2
            aria-label="Every Great Journey Begins With a Single Question."
            className="mt-5 font-heading text-3xl font-normal leading-[1.15] text-white sm:text-4xl xl:text-5xl"
          >
            <span className="block">
              <SplitChars text="Every Great Journey Begins" />
            </span>
            <span className="block italic text-secondary">
              <SplitChars text="With a Single Question." />
            </span>
          </h2>

          <p
            data-fade
            className="mt-6 max-w-2xl font-heading text-base leading-[1.8] text-white/80 md:text-lg"
          >
            Discover an academic home where your child will be personally known,
            intellectually challenged, and inspired to discover what they can
            truly become.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <div data-btn>
              <Link
                // ref={enquireRef}
                href="/enquiry"
                className="group whitespace-nowrap relative inline-flex items-center overflow-hidden bg-secondary px-7 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-heading-dark"
              >
                <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative">Enquire About Admissions 2027–28</span>
              </Link>
            </div>
            <div data-btn>
              <Link
                // ref={downloadRef}
                href="/enquiry"
                download
                className="group relative inline-flex items-center overflow-hidden border border-white/40 px-7 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Download Academic Curriculum Prospectus
                </span>
              </Link>
            </div>
          </div>

          <div className="relative mt-12 w-full pt-6">
            <span
              data-rule
              className="absolute left-0 top-0 h-px w-full origin-center bg-white/15"
            />
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-white/60">
              {META.map((m) => (
                <li
                  key={m}
                  data-meta
                  className="flex items-center gap-6 after:inline-block after:h-1 after:w-1 after:rounded-full after:bg-white/40 last:after:hidden"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademicsCta;
