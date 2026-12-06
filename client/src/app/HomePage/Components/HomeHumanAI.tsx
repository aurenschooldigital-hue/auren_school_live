"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "../../../components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Where Human Intelligence Works With Artificial Intelligence.";
const QUOTE =
  "Technology can expand what is possible. Human intelligence gives possibility direction and purpose.";

const COLUMNS = [
  {
    key: "left",
    badge: "H",
    title: "Human Intelligence",
    items: [
      "Independent Thinking & Socratic Questioning",
      "Creativity & Unbounded Imagination",
      "Critical Reasoning & Intuitive Synthesis",
      "Empathy, Compassion & Moral Character",
      "Ethical Judgement & Cultural Stewardship",
    ],
  },
  {
    key: "right",
    badge: "AI",
    title: "Artificial Intelligence",
    items: [
      "Emerging Technologies & Algorithmic Tools",
      "Exploring New Possibilities & Simulations",
      "Responsible Technology Awareness & Ethics",
      "Innovation, Prototyping & Problem Solving",
      "Thoughtful, Discerning Digital Engagement",
    ],
  },
];

const HomeHumanAI: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 82%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.8");

        const card = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: {
            trigger: "[data-card]",
            start: "top 92%",
            once: true,
          },
        });
        card
          .fromTo(
            "[data-card]",
            {
              clipPath: "inset(0 0 100% 0)",
              y: 25,
              opacity: 0,
            },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
            },
          )
          .from(
            "[data-badge]",
            {
              scale: 0.4,
              opacity: 0,
              duration: 1.1,
              stagger: 0.15,
              ease: "back.out(2)",
            },
            "-=0.6",
          )
          .from(
            "[data-coltitle]",
            { x: -20, opacity: 0, duration: 1, stagger: 0.15 },
            "-=0.9",
          )
          // .from(
          //   "[data-item]",
          //   { x: -26, opacity: 0, duration: 1, stagger: 0.07 },
          //   "-=0.8",
          // )
          .fromTo(
            "[data-dot]",
            {
              scale: 0,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 0.6,
              stagger: 0.07,
              ease: "back.out(3)",
            },
            "<",
          )
          .from(
            "[data-qword]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.04 },
            "-=0.6",
          );

        /* light beam travelling down the centre divider */
        const wrap =
          root.current?.querySelector<HTMLElement>("[data-beam-wrap]");
        if (wrap) {
          gsap.fromTo(
            "[data-beam]",
            { y: -96 },
            {
              y: () => wrap.offsetHeight,
              duration: 3.4,
              ease: "power1.inOut",
              repeat: -1,
              repeatDelay: 1,
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-20 pb-10`}>
        {/* Heading */}
        <div
          data-head-wrap
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <p
            data-eyebrow
            className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            The Future of Human Potential
          </p>
          <h2
            aria-label={HEADING}
            className="mt-4 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-primary md:text-4xl lg:text-5xl"
          >
            <SplitWords text={HEADING} />
          </h2>
          <p
            data-fade
            className="mt-4 max-w-3xl text-sm leading-[1.8] text-[#8c6f33] md:text-base"
          >
            Technology is changing how the world thinks, works, and creates. The
            future belongs to learners who can engage with new possibilities
            while retaining the creativity, curiosity, independent judgment,
            empathy, and imagination that make human intelligence essential.
          </p>
        </div>

        {/* Card */}
        <div
          data-card
          className="relative mx-auto mt-12 max-w-6xl overflow-hidden border border-secondary/25 bg-section shadow-[0_40px_80px_-40px_rgba(10,33,72,0.35)] will-change-[clip-path]"
        >
          <div className="grid md:grid-cols-2">
            {COLUMNS.map((c, ci) => (
              <div
                key={c.key}
                className={`relative px-6 py-9 sm:px-10 md:px-12 md:py-11 ${
                  ci === 1
                    ? "border-t border-secondary/25 md:border-l md:border-t-0"
                    : ""
                }`}
              >
                {ci === 1 && (
                  <span
                    data-beam-wrap
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 hidden h-full w-px overflow-hidden md:block"
                  >
                    <span
                      data-beam
                      className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-secondary to-transparent"
                    />
                  </span>
                )}

                <div data-coltitle className="flex items-center gap-3.5">
                  <span
                    data-badge
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-xs font-semibold text-white"
                  >
                    {c.badge}
                  </span>
                  <h3 className="font-heading text-xl font-normal uppercase tracking-[0.06em] text-secondary sm:text-2xl">
                    {c.title}
                  </h3>
                </div>

                <ul className="mt-8 space-y-4">
                  {c.items.map((it) => (
                    <li
                      key={it}
                      data-item
                      className="group flex w-full min-w-0 cursor-default items-start gap-3 text-[15px] text-primary transition-transform duration-500 ease-out hover:translate-x-1.5"
                    >
                      <span
                        data-dot
                        className="relative z-10 mt-2 block h-2 w-2 min-h-2 min-w-2 shrink-0 rounded-full bg-secondary transition-transform duration-300 group-hover:scale-150"
                      />

                      <span className="min-w-0 flex-1 break-words leading-relaxed">
                        {it}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-[#1f2a3d] px-6 py-6 text-center sm:py-7">
            <p
              aria-label={QUOTE}
              className="font-heading text-base italic text-secondary sm:text-lg md:text-xl"
            >
              “
              {QUOTE.split(" ").map((w, i, arr) => (
                <React.Fragment key={i}>
                  <span data-qword className="inline-block">
                    {w}
                  </span>
                  {i < arr.length - 1 ? " " : null}
                </React.Fragment>
              ))}
              ”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeHumanAI;
