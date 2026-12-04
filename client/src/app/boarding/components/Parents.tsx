"use client";

import React, { useRef } from "react";
import { CalendarDays, Headset, MailCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const POINTS = [
  {
    icon: MailCheck,
    t: "Clear Dialogue",
    d: "Regular, structured updates regarding academic and personal wellbeing.",
  },
  {
    icon: CalendarDays,
    t: "Welcoming Visits",
    d: "Thoughtfully scheduled visiting weekends and family community days.",
  },
  {
    icon: Headset,
    t: "Dedicated Liaison",
    d: "A direct parental point of contact for routine communications.",
  },
];

const Parents: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wrap = el.querySelector("[data-wrap]");
        if (!wrap) return;

        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: {
            trigger: wrap,
            start: "top 85%",
            once: true,
          },
        });

        tl.from(el.querySelector("[data-bar]"), {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 1.2,
          ease: "expo.inOut",
        })
          .from(
            el.querySelector("[data-eyebrow]"),
            {
              y: 14,
              opacity: 0,
              duration: 1,
            },
            0.2,
          )
          .from(
            el.querySelectorAll("[data-word]"),
            {
              yPercent: 120,
              rotateZ: 3,
              duration: 1.2,
              stagger: 0.06,
            },
            0.3,
          )
          .from(
            el.querySelector("[data-fade]"),
            {
              y: 20,
              opacity: 0,
              duration: 1,
              clearProps: "transform,opacity",
            },
            "-=0.8",
          )
          .from(
            el.querySelectorAll("[data-point]"),
            {
              y: 24,
              opacity: 0,
              duration: 1,
              stagger: 0.12,
              clearProps: "transform,opacity",
            },
            "-=0.9",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-section">
      <div className={`${CONTAINER} py-16`}>
        <div
          data-wrap
          className="relative grid items-center gap-8 bg-white p-6 shadow-[0_24px_50px_-36px_rgba(10,33,72,0.4)] sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)] lg:gap-12 lg:px-12 lg:py-10"
        >
          <span
            data-bar
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-secondary"
          />

          <div>
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
            >
              Home &amp; Academy Harmony
            </p>
            <h2
              aria-label="Growing Together. With Families."
              className="mt-3 font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl"
            >
              <span className="block">
                <SplitWords text="Growing Together." />
              </span>
              <span className="block">
                <SplitWords text="With Families." />
              </span>
            </h2>
            <p
              data-fade
              className="mt-4 max-w-sm text-sm leading-[1.75] text-heading-dark/80"
            >
              We see residential life not as a separation from family, but as an
              intentional extension of family values.
            </p>
          </div>

          <ul className="grid items-stretch gap-4 sm:grid-cols-3">
            {POINTS.map((p) => (
              <li
                key={p.t}
                data-point
                className="group bg-section p-5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-30px_rgba(10,33,72,0.35)]"
              >
                <p.icon
                  size={18}
                  strokeWidth={1.6}
                  className="text-secondary transition-transform duration-500 group-hover:scale-110"
                />
                <h3 className="mt-3 font-heading text-lg font-semibold leading-snug text-heading-dark">
                  {p.t}
                </h3>
                <p className="mt-2 text-xs leading-[1.7] text-heading-dark/75">
                  {p.d}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Parents;
