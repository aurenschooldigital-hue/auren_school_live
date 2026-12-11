"use client";

import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Same container as Header / Footer */
const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const GalleryCta: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root.current, start: "top 70%" },
        });

        tl.from("[data-badge]", { y: 20, opacity: 0, scale: 0.9, duration: 1 })
          .from("[data-line]", { yPercent: 115, duration: 1.3 }, "-=0.6")
          .from(
            "[data-fade]",
            { y: 26, opacity: 0, duration: 1, stagger: 0.12 },
            "-=0.9",
          )
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              stagger: 0.2,
              ease: "expo.inOut",
            },
            "-=1",
          )
          .from(
            "[data-quote]",
            { opacity: 0, letterSpacing: "0.4em", duration: 1.6 },
            "-=1.2",
          )
          .from(
            "[data-btn]",
            { y: 24, opacity: 0, duration: 1, stagger: 0.12 },
            "-=1",
          );

        /* cursor-following gold glow */
        const gx = gsap.quickTo(glowRef.current, "x", {
          duration: 1.2,
          ease: "power3.out",
        });
        const gy = gsap.quickTo(glowRef.current, "y", {
          duration: 1.2,
          ease: "power3.out",
        });
        const onMove = (e: MouseEvent) => {
          const r = root.current?.getBoundingClientRect();
          if (!r) return;
          gx(e.clientX - r.left);
          gy(e.clientY - r.top);
        };
        root.current?.addEventListener("mousemove", onMove);

        /* magnetic buttons */
        const cleanups: (() => void)[] = [];
        gsap.utils.toArray<HTMLElement>("[data-magnet]").forEach((el) => {
          const qx = gsap.quickTo(el, "x", {
            duration: 0.6,
            ease: "power3.out",
          });
          const qy = gsap.quickTo(el, "y", {
            duration: 0.6,
            ease: "power3.out",
          });
          const move = (e: MouseEvent) => {
            const r = el.getBoundingClientRect();
            qx((e.clientX - (r.left + r.width / 2)) * 0.25);
            qy((e.clientY - (r.top + r.height / 2)) * 0.35);
          };
          const leave = () => {
            qx(0);
            qy(0);
          };
          el.addEventListener("mousemove", move);
          el.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            el.removeEventListener("mousemove", move);
            el.removeEventListener("mouseleave", leave);
          });
        });

        return () => {
          root.current?.removeEventListener("mousemove", onMove);
          cleanups.forEach((c) => c());
        };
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
      {/* glow */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.12] blur-[110px]"
      />
      <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

      <div className={`${CONTAINER} py-20`}>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span
            data-badge
            className="border border-secondary/60 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-secondary"
          >
            MORE THAN MEMORIES
          </span>

          <h2 className="mt-8 font-heading text-4xl font-semibold leading-[1.1] text-secondary sm:text-5xl xl:text-6xl">
            <span className="block overflow-hidden pb-[0.14em]">
              <span data-line className="block">
                Every Moment Matters. Every Journey Unfolds.
              </span>
            </span>
          </h2>

          <p
            data-fade
            className="mt-6 max-w-3xl text-sm leading-[1.8] text-[#8fa0c8] sm:text-base"
          >
            The school years are filled with moments of discovery, friendships,
            achievements and possibilities. At AUREN, we celebrate every step of
            this journey because each experience contributes to the person a
            child becomes.
          </p>

          {/* quote band */}
          <div className="relative mt-10 w-full py-6 sm:py-7">
            <span
              data-rule
              className="absolute left-0 top-0 h-px w-full bg-white/15"
            />
            <p
              data-quote
              className="font-heading text-[13px] uppercase tracking-[0.14em] text-secondary sm:text-lg sm:tracking-[0.18em]"
            >
              Discover the moments. Experience the journey. Be a part of AUREN.
            </p>
            <span
              data-rule
              className="absolute bottom-0 left-0 h-px w-full bg-white/15"
            />
          </div>

          {/* buttons */}
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <div data-btn className="w-full sm:w-auto">
              <Link
                // data-magnet
                href="/enquiry"
                className="inline-flex w-full items-center justify-center bg-secondary px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-primary transition-colors duration-300 hover:bg-white sm:w-auto"
              >
                Discover AUREN
              </Link>
            </div>
            <div data-btn className="w-full sm:w-auto">
              <Link
                // data-magnet
                href="/admissions"
                className="inline-flex w-full items-center justify-center border border-white px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-white hover:text-primary sm:w-auto"
              >
                Enquire About Admissions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryCta;
