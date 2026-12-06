"use client";

import React, { useRef } from "react";
import { ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const STATS = [
  {
    label: "Campus Location", // or "Administrative Center"
    value: "Putampalli, Kadapa",
    sub: "Near Yogi Vemana University, AP - 516004",
  },
  {
    label: "Helpline Hours",
    value: "09:00 AM — 05:30 PM IST",
    sub: "Monday to Saturday",
  },
  {
    label: "Response Protocol",
    value: "< 24 Working Hours",
    sub: "Priority dossier routing",
  },
  {
    label: "Civil Status",
    value: "Phase I Active",
    sub: "Scheduled visits by permit",
  },
];

const ContactSecretariat: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });
        head
          .fromTo(
            "[data-badge]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "expo.inOut" },
          )
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.8");

        const strip = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-strip]", start: "top 90%" },
        });
        strip
          .fromTo(
            "[data-strip]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "expo.inOut" },
          )
          .from(
            "[data-stat]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.1 },
            "-=0.6",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} pt-20 pb-10`}>
        <div data-head-wrap>
          <p
            data-badge
            className="inline-flex items-center gap-2 bg-section px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-heading-dark/80 will-change-[clip-path]"
          >
            <ShieldCheck size={13} className="text-secondary" />
            Pre-Inaugural Secretariat Desk Active — EMC Kopparthy, Kadapa
          </p>
          <h2
            aria-label="Connect with the Auren Secretariat."
            className="mt-5 max-w-4xl font-heading text-3xl sm:text-3xl font-medium leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Connect with the" />{" "}
            <span className="italic text-secondary">
              <SplitWords text="Auren Secretariat." />
            </span>
          </h2>
          <p
            data-fade
            className="mt-5 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/75"
          >
            Whether seeking admissions guidance, campus masterplan
            consultations, or institutional governance information, our
            secretariat team is prepared to assist you with scholarly
            dedication.
          </p>
        </div>

        <ul
          data-strip
          className="mt-9 grid gap-x-6 gap-y-6 bg-section px-6 py-6 will-change-[clip-path] sm:grid-cols-2 lg:grid-cols-4 lg:px-7"
        >
          {STATS.map((s) => (
            <li key={s.label} data-stat>
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
                {s.label}
              </p>
              <p className="mt-2 font-heading text-lg font-medium text-heading-dark">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-heading-dark/65">{s.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ContactSecretariat;
