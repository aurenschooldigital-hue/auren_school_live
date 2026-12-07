"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const SLOTS = [
  {
    time: "04:00 PM – 04:45 PM",
    label: "Evening Refreshments",
    title: "Tea, Seasonal Fruit & Courtyard Unwind",
    text: "Scholars unwind in the shaded courtyard with freshly made herbal infusions, buttermilk, seasonal fruits, and informal chats with resident house staff.",
  },
  {
    time: "04:45 PM – 06:00 PM",
    label: "Outdoor Vitality",
    title: "Athletics, Swimming & Outdoor Discovery",
    text: "Structured physical recreation including pool laps, basketball, badminton, or naturalist trails across the Putampalli reserve grounds.",
  },
  {
    time: "06:15 PM – 07:45 PM",
    label: "Intellectual Prep",
    title: "Quiet Archival Study & Academic Tutorial Assistance",
    text: "Scholars enter the silent oak study halls. Subject faculty are on duty for one-on-one clarifying tutorials, homework coaching, and laboratory write-ups.",
  },
  {
    time: "07:45 PM – 08:45 PM",
    label: "Commensal Dining",
    title: "Communal Dining & House Dialogue",
    text: "A shared, slow evening dinner featuring balanced hot courses. House tables rotate conversing on global affairs, literature, and school life.",
  },
  {
    time: "08:45 PM – 09:30 PM",
    label: "Introspective Rest",
    title: "Reading, Journaling & Silent Reflection",
    text: "Screens remain safely stored away. Scholars read fiction, write reflective journals, connect with home via designated communications suites, and prepare their berths.",
  },
  {
    time: "09:30 PM",
    label: "Restoration",
    title: "Lights Out & Restorative Sleep",
    text: "House corridors fall silent. Resident tutors complete evening pastoral check-ins, allowing a clean 8 to 9 hours of uninterrupted restorative slumber.",
  },
];

const Evening: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const observers: IntersectionObserver[] = [];

        // Trigger animation once the element is visibly inside the viewport
        const playOnEnter = (
          el: HTMLElement | null,
          tl: gsap.core.Timeline,
        ) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight - 40 && rect.bottom >= 0) {
            tl.play();
            return;
          }
          const observer = new IntersectionObserver(
            (entries) => {
              if (entries[0]?.isIntersecting) {
                tl.play();
                observer.disconnect();
              }
            },
            // Wait until 40px inside the bottom edge so the animation is clearly seen
            { rootMargin: "0px 0px -40px 0px", threshold: 0 },
          );
          observer.observe(el);
          observers.push(observer);
        };

        // Balanced header reveal
        const headWrap =
          root.current?.querySelector<HTMLElement>("[data-head-wrap]") ?? null;
        const head = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        });
        head
          .from("[data-eyebrow]", { y: 12, opacity: 0, duration: 0.55 })
          .from(
            "[data-word]",
            { yPercent: 110, rotateZ: 2.5, duration: 0.75, stagger: 0.045 },
            0.06,
          )
          .from("[data-fade]", { y: 18, opacity: 0, duration: 0.65 }, 0.25);

        playOnEnter(headWrap, head);

        // Draw the timeline spine smoothly as the user scrolls
        gsap.fromTo(
          "[data-spine]",
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: "[data-timeline]",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.8,
            },
          },
        );

        // Smooth, clearly visible reveal for each timeline slot (~0.75s)
        gsap.utils.toArray<HTMLElement>("[data-slot]").forEach((slot) => {
          const q = gsap.utils.selector(slot);
          const card = q("[data-slot-card]");
          const dot = q("[data-dot]");
          const inner = q("[data-slot-inner]");

          const tl = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out" },
          });

          tl.from(dot, {
            scale: 0,
            duration: 0.45,
            ease: "back.out(2)",
          })
            .from(
              card,
              {
                x: 36,
                opacity: 0,
                duration: 0.65,
                clearProps: "transform,opacity",
              },
              0.06,
            )
            .from(
              inner,
              {
                y: 12,
                opacity: 0,
                duration: 0.55,
                stagger: 0.08,
                clearProps: "transform,opacity",
              },
              0.16,
            );

          playOnEnter(slot, tl);
        });

        return () => {
          observers.forEach((observer) => observer.disconnect());
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} py-20`}>
        {/* Heading */}
        <div
          data-head-wrap
          className="grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)]"
        >
          <div>
            <p
              data-eyebrow
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
            >
              {/* <span
                aria-hidden="true"
                className="h-px w-6 bg-secondary sm:w-8"
              /> */}
              Diurnal Cycle
            </p>
            <h2
              aria-label="A Typical Residential Evening"
              className="mt-3 font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <SplitWords text="A Typical Residential Evening" />
            </h2>
          </div>
          <p
            data-fade
            className="max-w-sm text-[13px] leading-[1.75] text-heading-dark/75 lg:justify-self-end"
          >
            A deliberate sequence designed to slow the day’s tempo, ensuring
            intellectual consolidation without cognitive fatigue.
          </p>
        </div>

        {/* Timeline */}
        <ol data-timeline className="relative mt-12 space-y-5">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[11px] top-6 w-px bg-black/10"
          />
          <span
            data-spine
            aria-hidden="true"
            className="absolute bottom-6 left-[11px] top-6 w-px bg-secondary/70"
          />

          {SLOTS.map((s, i) => (
            <li
              key={s.time}
              data-slot
              className="relative grid grid-cols-[24px_minmax(0,1fr)] items-center gap-4 sm:gap-8"
            >
              <span
                data-dot
                aria-hidden="true"
                className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-4 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)] ${
                  i % 2 === 0 ? "bg-secondary" : "bg-heading-dark"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>

              {/* Avoid transition-all so CSS transitions do not conflict with GSAP transforms */}
              <div
                data-slot-card
                className="group grid gap-3 border border-secondary/25 bg-white p-5 transition-[border-color,box-shadow] duration-500 ease-out hover:border-secondary/60 hover:shadow-[0_26px_44px_-30px_rgba(10,33,72,0.35)] sm:p-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] md:items-center md:gap-8"
              >
                <div data-slot-inner>
                  <p className="font-mono text-[13px] font-semibold text-heading-dark">
                    <time>{s.time}</time>
                  </p>
                  <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
                    {s.label}
                  </p>
                </div>
                <div data-slot-inner>
                  <h3 className="font-heading text-lg font-semibold text-heading-dark transition-transform duration-500 group-hover:translate-x-1">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-xs leading-[1.75] text-heading-dark/75">
                    {s.text}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Evening;