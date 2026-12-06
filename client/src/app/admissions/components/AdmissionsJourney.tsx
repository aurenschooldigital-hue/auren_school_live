"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowRightCircle,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
/* TODO: point to your real asset key */
const Families = cloudinary.admission.journey;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Step = {
  no: string;
  title: string;
  text: string;
  meta: string;
  icon: LucideIcon;
};

const STEPS: Step[] = [
  {
    no: "01",
    title: "Make an Enquiry",
    text: "Share your details with our admissions team. Tell us about your child and the grade you are interested in.",
    meta: "Takes less than 2 minutes online",
    icon: Clock,
  },
  {
    no: "02",
    title: "Connect With Us",
    text: "Our admissions team will guide you through the school's educational philosophy, admission requirements and next steps.",
    meta: "Personalised phone, email, or video conversation",
    icon: Phone,
  },
  {
    no: "03",
    title: "Arrange a Visit",
    text: "Explore the school environment, discover the learning spaces and understand the educational opportunities at AUREN.",
    meta: "Guided private walkthrough by senior educator",
    icon: MapPin,
  },
  {
    no: "04",
    title: "Application and Next Steps",
    text: "Complete the application process, submit the required documents and receive guidance on the subsequent admission formalities.",
    meta: "Clear transparent timeline without artificial haste",
    icon: ArrowRightCircle,
  },
];

/* content stays visible until its trigger fires */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const AdmissionsJourney: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const ctaRef = useMagnetic<HTMLAnchorElement>(0.1);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* left column text */
        whenVisible(
          el.querySelector("[data-left]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-eyebrow]"),
              { y: 12, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-eyerule]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.2, ease: "expo.inOut" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-word]"),
              { yPercent: 120, rotateZ: 3 },
              {
                yPercent: 0,
                rotateZ: 0,
                duration: 1.2,
                stagger: 0.06,
                delay: 0.1,
                ease: "power4.out",
              },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-fade]"),
              { y: 22, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-rule]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.4, delay: 0.7, ease: "expo.inOut" },
            );
          },
          "top 85%",
        );

        /* photo */
        whenVisible(
          el.querySelector("[data-photo]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-frame]"),
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-zoom]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.8, ease: "power2.out" },
            );
            gsap.fromTo(
              el.querySelector("[data-cap]"),
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.6,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        /* parallax lives on [data-img]; the reveal never touches it */
        gsap.fromTo(
          "[data-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* timeline progress line (a static track is always visible) */
        gsap.fromTo(
          "[data-vline]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: "[data-steps]",
              start: "top 70%",
              end: "bottom 60%",
              scrub: 1,
            },
          },
        );

        /* one trigger per step */
        el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
          const q = gsap.utils.selector(step);
          whenVisible(
            step,
            () => {
              gsap.fromTo(
                q("[data-node]"),
                { scale: 0.5, opacity: 0 },
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.9,
                  ease: "back.out(2)",
                  clearProps: "transform,opacity",
                },
              );
              gsap.fromTo(
                q("[data-card]"),
                { x: 36, opacity: 0 },
                {
                  x: 0,
                  opacity: 1,
                  duration: 1.1,
                  delay: 0.1,
                  ease: "power3.out",
                  clearProps: "transform,opacity",
                },
              );
            },
            "top 88%",
          );
        });

        /* footer row */
        whenVisible(el.querySelector("[data-foot]"), () => {
          gsap.fromTo(
            el.querySelector("[data-footrule]"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.4, ease: "expo.inOut" },
          );
          gsap.fromTo(
            el.querySelectorAll("[data-footitem]"),
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.12,
              delay: 0.2,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
          );
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const goToFaq = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("faq");
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={root}
      id="journey"
      className="relative scroll-mt-20 overflow-hidden bg-white"
    >
      <div className={`${CONTAINER} pt-10 pb-20`}>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-14 xl:gap-20">
          {/* ---------- Left ---------- */}
          <div data-left>
            <p
              data-eyebrow
              className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7a5c14] sm:text-[11px]"
            >
              {/* <span
                data-eyerule
                aria-hidden="true"
                className="block h-px w-6 origin-left bg-secondary"
              /> */}
              Your Journey Starts Here
            </p>

            <h2
              aria-label="A Thoughtful First Step. A World of Possibilities."
              className="mt-4 max-w-md font-heading text-3xl sm:text-3xl font-medium leading-[1.05] text-primary md:text-4xl lg:text-5xl"
            >
              <span className="block">
                <SplitWords text="A Thoughtful First Step." />
              </span>
              <span className="block italic text-[#7a5c14]">
                <SplitWords text="A World of Possibilities." />
              </span>
            </h2>

            <p
              data-fade
              className="mt-6 max-w-sm text-[15px] leading-[1.8] text-heading-dark/80"
            >
              Choosing a school is an important family decision. Our admissions
              journey is designed to help you understand Auren, explore the
              learning experience, and find the right next step for your child.
            </p>

            <span
              data-rule
              className="mt-7 block h-px w-full max-w-[270px] origin-left bg-black/15"
            />

            {/* Photo */}
            <div data-photo className="relative mt-7 max-w-[510px]">
              <span
                aria-hidden="true"
                className="absolute -bottom-3 left-3 h-full w-full border border-black/10"
              />
              <div data-frame className="relative">
                <figure className="relative overflow-hidden shadow-[0_24px_44px_-28px_rgba(10,33,72,0.5)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[500/255]">
                    <div
                      data-img
                      className="absolute inset-x-0 -top-[6%] h-[112%]"
                    >
                      <div data-zoom className="absolute inset-0">
                        <Image
                          src={Families}
                          alt="A group of cheerful school children walking together outdoors"
                          fill
                          sizes="(min-width:1280px) 510px, (min-width:1024px) 40vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div
                      data-cap
                      className="absolute inset-x-3 bottom-3 border-l-2 border-secondary bg-primary/95 px-4 py-3 text-white sm:inset-x-3.5"
                    >
                      <p className="font-heading text-[13px] italic text-[#f0c96a]">
                        &ldquo;Known individually, trusted to think.&rdquo;
                      </p>
                      <p className="mt-1 text-[9px] uppercase tracking-[0.08em] text-white/85">
                        Auren Admissions Advisory · Kadapa Campus
                      </p>
                    </div>
                  </div>
                </figure>
              </div>
            </div>

            <p
              data-fade
              className="mt-10 flex items-center gap-2 text-[11px] text-heading-dark/70"
            >
              Follow the 4-step consultation flow
              <ArrowRight size={11} />
            </p>
          </div>

          {/* ---------- Right ---------- */}
          <div>
            <ol data-steps className="relative space-y-6 lg:space-y-9">
              <span
                aria-hidden="true"
                className="absolute bottom-10 left-5 top-10 w-px bg-secondary/30"
              />
              <span
                data-vline
                aria-hidden="true"
                className="absolute bottom-10 left-5 top-10 w-px bg-secondary will-change-transform"
              />

              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const last = i === STEPS.length - 1;
                return (
                  <li
                    key={s.no}
                    data-step
                    className="relative pl-14 sm:pl-[72px]"
                  >
                    <span
                      data-node
                      className={`absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-secondary text-[11px] font-bold ${
                        last
                          ? "bg-primary text-[#f0c96a]"
                          : "bg-white text-primary"
                      }`}
                    >
                      {s.no}
                    </span>

                    <div data-card>
                      <article className="group border border-black/[0.06] bg-white px-5 py-5 shadow-[0_2px_8px_-5px_rgba(10,33,72,0.25)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-secondary/50 hover:shadow-[0_22px_38px_-24px_rgba(10,33,72,0.35)] sm:px-6 lg:px-[22px] lg:py-6">
                        <header className="flex items-start justify-between gap-3">
                          <h3 className="font-heading text-xl font-medium text-primary md:text-2xl">
                            {s.title}
                          </h3>
                          <span className="mt-1.5 shrink-0 text-[10px] font-bold uppercase tracking-[0.12em] text-[#7a5c14]">
                            Step {s.no}
                          </span>
                        </header>
                        <p className="mt-3 max-w-xl text-[14px] leading-[1.7] text-heading-dark/80">
                          {s.text}
                        </p>
                        <p className="mt-4 flex items-center gap-2 text-[11px] text-heading-dark/65">
                          <Icon size={12} className="shrink-0 text-[#7a5c14]" />
                          {s.meta}
                        </p>
                      </article>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* footer row */}
            <div data-foot className="relative mt-10 pt-6 lg:mt-14">
              <span
                data-footrule
                className="absolute left-0 top-0 h-px w-full origin-left bg-black/10"
              />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div data-footitem>
                  <Link
                    // ref={ctaRef}
                    href="/admissions/admission-process"
                    className="group relative flex w-full items-center justify-between gap-8 overflow-hidden bg-primary px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white sm:w-auto sm:min-w-[315px]"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                    <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                      Begin Your Admissions Enquiry
                    </span>
                    <ArrowRight
                      size={14}
                      className="relative transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-heading-dark"
                    />
                  </Link>
                </div>

                <a
                  data-footitem
                  href="#faq"
                  onClick={goToFaq}
                  className="group inline-flex items-center gap-1 text-[13px] font-medium text-primary transition-colors hover:text-[#7a5c14]"
                >
                  Questions about admissions? Explore FAQs
                  <ChevronRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionsJourney;
