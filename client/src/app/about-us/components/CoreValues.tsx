"use client";

import React, { useRef } from "react";
import {
  BadgeCheck,
  Heart,
  Lightbulb,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* Two interlocking rings (Collaboration) */
const RingsIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="8.5" cy="12" r="4.5" />
    <circle cx="15.5" cy="12" r="4.5" />
  </svg>
);

type Value = {
  no: string;
  title: string;
  text: string;
  icon: React.ReactNode;
};

const ICON_SIZE = 24;
const ICON_STROKE = 1.5;

const TOP_VALUES: Value[] = [
  {
    no: "01",
    title: "Integrity",
    text: "Acting with honesty, fairness and moral courage, and taking responsibility for one’s actions.",
    icon: <ShieldCheck size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
  },
  {
    no: "02",
    title: "Respect",
    text: "Recognising every individual’s dignity, valuing differences and listening with kindness.",
    icon: <Users size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
  },
  {
    no: "03",
    title: "Empathy",
    text: "Understanding others’ feelings and responding with compassion.",
    icon: <Heart size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
  },
  {
    no: "04",
    title: "Excellence",
    text: "Striving for one’s best through dedication, perseverance and continuous improvement.",
    icon: <Star size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
  },
];

const BOTTOM_VALUES: Value[] = [
  {
    no: "05",
    title: "Responsibility",
    text: "Being accountable, caring for the community and making thoughtful choices.",
    icon: <BadgeCheck size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
  },
  {
    no: "06",
    title: "Curiosity",
    text: "Having the courage to question, explore and discover new possibilities.",
    icon: <Lightbulb size={ICON_SIZE} strokeWidth={ICON_STROKE} />,
  },
  {
    no: "07",
    title: "Collaboration",
    text: "Listening, sharing ideas and achieving meaningful outcomes together.",
    icon: <RingsIcon size={ICON_SIZE} />,
  },
];

const ValueItem: React.FC<{ v: Value }> = ({ v }) => (
  <li data-value className="border-t border-black/10 pt-6">
    <span className="block text-secondary">{v.icon}</span>
    <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-heading-dark md:text-[13px]">
      {v.no} · {v.title}
    </h3>
    <p className="mt-3 text-sm leading-relaxed text-heading-dark/75 md:text-[15px]">
      {v.text}
    </p>
  </li>
);

const CoreValues: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-value]", {
          y: 24,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: root.current, start: "top 85%" },
        });

        gsap.from("[data-vhead]", {
          y: 20,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: "[data-vhead-wrap]", start: "top 90%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} py-20`}>
        {/* Row 1: four values */}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {TOP_VALUES.map((v) => (
            <ValueItem key={v.title} v={v} />
          ))}
        </ul>

        {/* Heading row */}
        <div
          data-vhead-wrap
          className="mt-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10 lg:mt-18"
        >
          <div>
            <p
              data-vhead
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-heading-dark"
            >
              Chapter 05 / Ethical Compass &amp; Culture
            </p>
            <h2
              data-vhead
              className="mt-5 font-heading text-2xl font-semibold text-heading-dark md:text-3xl"
            >
              The Values That Anchor Our Community.
            </h2>
          </div>
          <p
            data-vhead
            className="max-w-xl text-sm leading-relaxed text-heading-dark/80 md:pb-1 md:text-right md:text-[15px]"
          >
            Values at AUREN are more than words. They are the principles we nurture
            through everyday learning, relationships and meaningful experiences.
          </p>
        </div>

        {/* Row 2: three values */}
        <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {BOTTOM_VALUES.map((v) => (
            <ValueItem key={v.title} v={v} />
          ))}
        </ul>

        {/* Teamwork & Friendship quote */}
        <div
          data-value
          className="mt-10 border-t border-black/10 pt-6 lg:mt-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-heading-dark md:text-[13px]">
            Teamwork &amp; Friendship
          </p>
          <p className="mt-3 font-heading text-lg italic leading-snug text-heading-dark/80 md:text-xl">
            “Individually a voice, together a symphony of reasoned action.”
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;