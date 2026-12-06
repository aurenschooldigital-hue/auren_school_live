"use client";

import React, { useRef } from "react";
import { ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: update when the policy is sealed / revised */
// const DOC_CODE = "POL-PRIV-2026-v1.0";
const LAST_UPDATED = "05-12-2026";
const EFFECTIVE_CYCLE = "AY 2026-2027 Admissions";
const STANDARD = "India DPDP Act 2023 & Global Standards";

/* Splits text into words → characters for the cinematic heading reveal */
const SplitWords: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(" ").map((word, wi, arr) => (
      <React.Fragment key={wi}>
        <span
          aria-hidden="true"
          className="inline-block overflow-hidden whitespace-nowrap pb-[0.18em] pr-[0.08em] align-bottom"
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

const PrivacyHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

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
              stagger: 0.025,
            },
            "-=0.7",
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
            "[data-line-base]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            "-=1",
          )
          .from(
            "[data-line-seg]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.2,
              ease: "expo.inOut",
            },
            "-=1.1",
          )
          /* info card: curtain reveal, then rows */
          .fromTo(
            "[data-card]",
            {
              clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
              y: 30,
            },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              y: 0,
              duration: 1.5,
              ease: "expo.inOut",
            },
            0.5,
          )
          .from(
            "[data-row]",
            { x: 24, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.7",
          );

        /* typewriter for the document code */
        const el = root.current?.querySelector<HTMLElement>("[data-type]");
        if (el) {
          el.textContent = "";
          const o = { p: 0 };
          gsap.to(o, {
            p: 1,
            duration: 1.3,
            delay: 1.2,
            ease: "none",
            // onUpdate: () => {
            //   el.textContent = DOC_CODE.slice(
            //     0,
            //     Math.round(o.p * DOC_CODE.length),
            //   );
            // },
          });
        }

        /* card sheen sweep once the card has landed */
        gsap.fromTo(
          sheenRef.current,
          { xPercent: -120 },
          { xPercent: 220, duration: 1.6, delay: 1.7, ease: "power2.inOut" },
        );

        /* background rings */
        gsap.to("[data-spin]", {
          rotation: 360,
          duration: 160,
          ease: "none",
          repeat: -1,
        });
        gsap.to("[data-drift]", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* ---------- tilt + spotlight on the info card ---------- */
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(el, {
      rotationY: x * 8,
      rotationX: -y * 8,
      scale: 1.015,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1100,
      transformOrigin: "center center",
    });

    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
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
    <section ref={root} className="relative overflow-hidden bg-section">
      {/* faint decorative rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
      >
        <div data-drift className="absolute inset-0">
          <div className="absolute -right-28 top-[18%] h-[560px] w-[560px] rounded-full border border-black/[0.05]" />
          <div
            data-spin
            className="absolute -bottom-52 -left-44 h-[440px] w-[440px] rounded-full border border-dashed border-black/[0.08]"
          />
        </div>
      </div>

      <div className={`${CONTAINER} relative py-20`}>
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,470px)] lg:gap-12">
          {/* ---------- Left ---------- */}
          <div>
            <p
              data-eyebrow
              className="text-[10px] font-medium uppercase tracking-[0.18em] sm:text-[11px]"
            >
              <span className="font-bold text-[#7a5c14]">
                Auren International School
              </span>
              <span className="mx-2 text-heading-dark/40">/</span>
              <span className="text-heading-dark/70">Legal &amp; Governance</span>
            </p>

            <h1
              aria-label="Privacy Policy & Responsible Data Management"
              className="mt-3 font-heading text-3xl font-semibold leading-[1.12] text-heading-dark sm:text-4xl xl:text-5xl"
            >
              <span className="block">
                <SplitWords text="Privacy Policy &" />
              </span>
              <span className="block font-medium italic text-[#7a5c14]">
                <SplitWords text="Responsible Data Management" />
              </span>
            </h1>

            <p
              data-fade
              className="mt-6 max-w-2xl text-base leading-[1.8] text-heading-dark/80 md:text-lg"
            >
              Please review how Auren International School collects, protects,
              manages, and respects personal information submitted by
              prospective families, enrolled students, guardians, educators, and
              community members across our digital and campus touchpoints.
            </p>
          </div>

          {/* ---------- Right : info card ---------- */}
          <div onMouseMove={onMove} onMouseLeave={onLeave} className="w-full">
            <div data-card className="will-change-[clip-path]">
              <div
                ref={tiltRef}
                className="relative overflow-hidden rounded-md bg-white p-5 shadow-[0_20px_50px_-30px_rgba(10,33,72,0.4)] ring-1 ring-black/[0.04] will-change-transform sm:p-6"
              >
                {/* cursor spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), rgba(198,164,92,0.14), transparent 60%)",
                  }}
                />
                {/* entrance sheen */}
                <div
                  ref={sheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-80"
                  style={{ transform: "translateX(-120%)" }}
                />

                <div className="relative space-y-3.5 text-[11px]">
                  {/* <div data-row className="flex items-center justify-between gap-4">
                    <span className="font-semibold uppercase tracking-[0.04em] text-heading-dark">
                      Document Code
                    </span>
                    <span
                      data-type
                      className="inline-block min-w-[9.5rem] rounded-[3px] bg-[#eceae3] px-2.5 py-1 text-center font-mono text-[11px] text-heading-dark"
                    >
                      {DOC_CODE}
                    </span>
                  </div> */}

                  <div data-row className="flex items-center justify-between gap-4">
                    <span className="font-semibold uppercase tracking-[0.04em] text-heading-dark">
                      Last Updated
                    </span>
                    <span className="text-right font-mono text-heading-dark/80">
                      {LAST_UPDATED}
                    </span>
                  </div>

                  <div data-row className="flex items-center justify-between gap-4">
                    <span className="font-semibold uppercase tracking-[0.04em] text-heading-dark">
                      Effective Cycle
                    </span>
                    <span className="text-right font-mono text-[#7a5c14]">
                      {EFFECTIVE_CYCLE}
                    </span>
                  </div>

                  <div
                    data-row
                    className="flex items-center gap-2.5 border-t border-black/[0.06] pt-3.5 font-semibold tracking-[0.02em] text-heading-dark"
                  >
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary/40" />
                      <ShieldCheck
                        size={15}
                        className="relative text-[#7a5c14]"
                      />
                    </span>
                    {STANDARD}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* divider with dark accent segment */}
        <div className="relative mt-10 h-px w-full">
          <span
            data-line-base
            className="absolute inset-0 bg-black/[0.1]"
          />
          <span
            data-line-seg
            className="absolute left-0 top-0 h-px w-28 bg-heading-dark"
          />
        </div>
      </div>
    </section>
  );
};

export default PrivacyHero;
