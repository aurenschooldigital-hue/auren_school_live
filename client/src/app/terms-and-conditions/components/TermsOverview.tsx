"use client";

import React, { useRef } from "react";
import { Building2, MessageCircle, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "A Clear Understanding of How This Website Works";

const PILLARS = [
  {
    icon: Building2,
    title: "Website Information",
    text: "Verified institutional information covering academic philosophy, campus masterplan milestones, and educational stages.",
  },
  {
    icon: MessageCircle,
    title: "Communication",
    text: "Official channels to submit family enquiries, register for guided campus tours, and engage with the founding secretariat.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Use",
    text: "Clear institutional expectations for lawful, respectful, and authentic engagement with digital school resources.",
  },
];

const TermsOverview: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-divider]",
            {
              scaleY: 0,
              transformOrigin: "top center",
              duration: 1.4,
              ease: "expo.inOut",
            },
            0.2,
          )
          .from(
            "[data-pillar]",
            { y: 50, opacity: 0, duration: 1.2, stagger: 0.14 },
            0.4,
          )
          .fromTo(
            "[data-icon]",
            { scale: 0.5, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.1,
              stagger: 0.14,
              ease: "back.out(2)",
              clearProps: "transform",
            },
            0.6,
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative border-b border-black/[0.06] bg-white"
    >
      <div className={`${CONTAINER} py-20`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,500px)_minmax(0,1fr)] lg:gap-0">
          {/* Left */}
          <div className="max-w-xl lg:pr-10">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]"
            >
              Institutional Overview
            </p>

            <h2
              aria-label={HEADING}
              className="mt-2 font-heading text-2xl font-semibold leading-[1.2] text-primary md:text-3xl"
            >
              {HEADING.split(" ").map((w, i, arr) => (
                <React.Fragment key={i}>
                  <span
                    aria-hidden="true"
                    className="inline-block overflow-hidden pb-[0.16em] align-bottom"
                  >
                    <span
                      data-word
                      className="inline-block will-change-transform"
                    >
                      {w}
                    </span>
                  </span>
                  {i < arr.length - 1 ? " " : null}
                </React.Fragment>
              ))}
            </h2>

            <p
              data-fade
              className="mt-4 text-sm leading-[1.8] text-heading-dark/70"
            >
              This website provides information about Auren International
              School, its educational approach, campus life, admissions
              information, events, and opportunities to connect with the school.
            </p>
          </div>

          {/* Right */}
          <div className="relative lg:pl-12 xl:pl-16">
            <span
              data-divider
              className="absolute left-0 top-0 hidden h-full w-px bg-black/10 lg:block"
            />

            <ul className="grid gap-8 sm:grid-cols-3 sm:gap-6 xl:gap-10">
              {PILLARS.map((p) => {
                const Icon = p.icon;
                return (
                  <li key={p.title} data-pillar>
                    <div className="group cursor-default">
                      {/* GSAP animates this wrapper only */}
                      <span data-icon className="block w-fit">
                        {/* CSS hover lives on the inner circle */}
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/50 bg-[#fdf8e7] text-[#7a5c14] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-secondary group-hover:bg-secondary group-hover:text-white group-hover:shadow-[0_14px_24px_-12px_rgba(198,164,92,0.9)]">
                          <Icon size={16} strokeWidth={1.8} />
                        </span>
                      </span>

                      <h3 className="relative mt-4 block w-fit font-sans text-sm font-semibold text-primary">
                        {p.title}
                        <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
                      </h3>

                      <p className="mt-2 max-w-[260px] text-xs leading-[1.8] text-heading-dark/65">
                        {p.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsOverview;
