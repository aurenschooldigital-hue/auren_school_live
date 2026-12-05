"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { FilePenLine, Phone } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const FaqUnanswered: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  // const enquiryRef = useMagnetic<HTMLAnchorElement>(0.12);
  // const contactRef = useMagnetic<HTMLAnchorElement>(0.12);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 78%" },
        });

        tl.fromTo(
          "[data-card]",
          {
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
            y: 40,
          },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            y: 0,
            duration: 1.5,
            ease: "expo.inOut",
          },
        )
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 }, 0.6)
          .from("[data-line]", { yPercent: 120, rotateZ: 1.5, duration: 1.3 }, 0.7)
          .from(
            "[data-rule]",
            { scaleX: 0, transformOrigin: "left center", duration: 1.4, ease: "expo.inOut" },
            0.9,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1, stagger: 0.1 },
            "-=1",
          )
          .from(
            "[data-btn]",
            { x: 50, opacity: 0, duration: 1.2, stagger: 0.12 },
            "-=1.1",
          );

        /* cursor-following gold glow inside the card */
        const gx = gsap.quickTo(glowRef.current, "x", { duration: 1.2, ease: "power3.out" });
        const gy = gsap.quickTo(glowRef.current, "y", { duration: 1.2, ease: "power3.out" });
        const card = root.current?.querySelector<HTMLElement>("[data-card]");
        const onMove = (e: MouseEvent) => {
          if (!card) return;
          const r = card.getBoundingClientRect();
          gx(e.clientX - r.left);
          gy(e.clientY - r.top);
        };
        card?.addEventListener("mousemove", onMove);
        return () => card?.removeEventListener("mousemove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-[#f4f3ee]">
      <div className={`${CONTAINER} py-20`}>
        <div
          data-card
          className="relative overflow-hidden rounded-xl bg-white px-6 py-8 shadow-[0_4px_24px_-18px_rgba(10,33,72,0.35)] will-change-[clip-path] sm:px-10 sm:py-10 lg:px-12"
        >
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/[0.13] blur-[90px]"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            {/* Text */}
            <div className="max-w-2xl">
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a5c14]"
              >
                Unanswered Inquiries?
              </p>
              <h2 className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-3xl lg:text-4xl">
                <span className="block overflow-hidden pb-[0.14em]">
                  <span data-line className="block will-change-transform">
                    Didn&apos;t Find What You Were Looking For?
                  </span>
                </span>
              </h2>
              <span
                data-rule
                className="mt-2 block h-px w-24 bg-secondary"
              />
              <p
                data-fade
                className="mt-4 max-w-xl text-base leading-[1.8] text-heading-dark/80"
              >
                Every family&apos;s questions are important. If you need more
                tailored information regarding educational adaptations,
                admissions eligibility, or residential details, our leadership
                team welcomes your enquiry.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex w-full flex-col gap-2.5 lg:w-[420px] xl:w-[475px]">
              <div data-btn>
                <Link
                  // ref={enquiryRef}
                  href="/enquiry"
                  className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[3px] bg-heading-dark px-6 py-3.5 text-sm font-medium text-white"
                >
                  <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <FilePenLine
                    size={17}
                    className="relative transition-colors duration-500 group-hover:text-heading-dark"
                  />
                  <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                    Make an Enquiry
                  </span>
                </Link>
              </div>

              <div data-btn>
                <Link
                  // ref={contactRef}
                  href="/contact-us"
                  className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[3px] bg-[#efeeea] px-6 py-3.5 text-sm font-medium text-heading-dark"
                >
                  <span className="absolute inset-0 -translate-x-full bg-primary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <Phone
                    size={16}
                    className="relative transition-colors duration-500 group-hover:text-white"
                  />
                  <span className="relative transition-colors duration-500 group-hover:text-white">
                    Contact Auren
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqUnanswered;
