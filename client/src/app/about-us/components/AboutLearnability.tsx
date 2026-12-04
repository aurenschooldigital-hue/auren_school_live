"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";
import cloudinary from "@/assets/cloudinary";
const ExperienceImg = cloudinary.aboutUs.pillarOne;
const LearnerImg = cloudinary.aboutUs.pillarTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const CARD =
  "group relative overflow-hidden border border-secondary/25 bg-white transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary/60 hover:shadow-[0_30px_50px_-30px_rgba(10,33,72,0.4)]";

const EYEBROW =
  "text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary";

const LinkLabel: React.FC<{ href: string; label: string }> = ({
  href,
  label,
}) => (
  <Link
    href={href}
    className="group/link relative mt-7 inline-flex w-fit items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-heading-dark transition-colors hover:text-secondary"
  >
    <span className="relative">
      {label}
      <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover/link:w-full" />
    </span>
    <ArrowUpRight
      size={12}
      className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
    />
  </Link>
);

const AboutLearnability: React.FC = () => {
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
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.9")
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.3,
          );

        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.3,
            stagger: { each: 0.14, grid: [2, 2], from: "start" },
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.from("[data-inner]", {
          y: 18,
          opacity: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });

        gsap.fromTo(
          "[data-img]",
          { scale: 1.25 },
          {
            scale: 1,
            duration: 2,
            stagger: 0.2,
            ease: "power4.out",
            scrollTrigger: { trigger: "[data-grid]", start: "top 80%" },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-section">
      <div className={`${CONTAINER} py-16`}>
        {/* Heading */}
        <div data-head-wrap className="relative pb-8">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.6fr)]">
            <div>
              <p
                data-eyebrow
                className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
              >
                {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
                Chapter 03 / Four Core Pillars
              </p>
              <h2
                aria-label="Where Learnability Matters."
                className="mt-3 font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text="Where Learnability Matters." />
              </h2>
            </div>
            <p
              data-fade
              className="max-w-md font-heading text-[13px] italic leading-[1.7] text-heading-dark/85 lg:justify-self-end"
            >
              Content can be searched in seconds. Learnability, the capacity to
              unpack, comprehend, evaluate and reimagine knowledge, is the true
              currency of the 21st century.
            </p>
          </div>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/10"
          />
        </div>

        <div
          data-grid
          className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {/* Pillar I */}
          <article data-card className={`${CARD} flex flex-col justify-center`}>
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />
            <div className="p-6 sm:p-8 lg:px-10 lg:py-9">
              <p data-inner className={EYEBROW}>
                Pillar I · Intellectual Rigour
              </p>
              <h3
                data-inner
                className="mt-4 font-heading text-3xl font-semibold text-heading-dark"
              >
                Think Beyond Knowing
              </h3>
              <p
                data-inner
                className="mt-4 max-w-xl text-sm leading-[1.85] text-heading-dark/80"
              >
                Encourage deep understanding, questioning, systematic reasoning
                and conceptual clarity rather than relying only on memorisation.
                Learners are encouraged to explore ideas, examine perspectives
                and develop independent thinking.
              </p>
              <div
                data-inner
                className="mt-7 border-l-2 border-secondary bg-section px-4 py-3.5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-heading-dark">
                  Key Outcome
                </p>
                <p className="mt-1 text-xs leading-relaxed text-heading-dark/70">
                  Curiosity, analytical reasoning, conceptual understanding and
                  independent thought.
                </p>
              </div>
            </div>
          </article>

          {/* Pillar II */}
          <article data-card className={`${CARD} grid sm:grid-cols-2`}>
            <div className="flex flex-col justify-center p-6 sm:p-7 xl:p-8">
              <p data-inner className={EYEBROW}>
                Pillar II · Tangible Reality
              </p>
              <h3
                data-inner
                className="mt-4 font-heading text-3xl font-semibold leading-snug text-heading-dark"
              >
                Learn Through Experience
              </h3>
              <p
                data-inner
                className="mt-3 text-[13px] leading-[1.75] text-heading-dark/75"
              >
                Connect learning with exploration, collaboration, discovery and
                meaningful experiences. Through activity-based, inquiry-led and
                project-oriented learning, children are encouraged to connect
                classroom knowledge with the world around them.
              </p>
              <div data-inner>
                <LinkLabel
                  href="/learning"
                  label="Experiential Immersion"
                />
              </div>
            </div>
            <div className="relative order-first min-h-[240px] overflow-hidden sm:order-none sm:min-h-full">
              <div data-img className="absolute inset-0 will-change-transform">
                <Image
                  src={ExperienceImg}
                  alt="Students studying leaves and soil samples together in a sunlit school garden"
                  fill
                  sizes="(min-width:1280px) 340px, (min-width:640px) 25vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
            </div>
          </article>

          {/* Pillar III */}
          <article data-card className={`${CARD} grid sm:grid-cols-2`}>
            <div className="relative min-h-[240px] overflow-hidden sm:min-h-full">
              <div data-img className="absolute inset-0 will-change-transform">
                <Image
                  src={LearnerImg}
                  alt="A student playing the violin by a window in a music room"
                  fill
                  sizes="(min-width:1280px) 340px, (min-width:640px) 25vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-7 xl:p-8">
              <p data-inner className={EYEBROW}>
                Pillar III · Individual Dignity
              </p>
              <h3
                data-inner
                className="mt-4 font-heading text-3xl font-semibold leading-snug text-heading-dark"
              >
                Recognise Every Learner
              </h3>
              <p
                data-inner
                className="mt-3 text-[13px] leading-[1.75] text-heading-dark/75"
              >
                Every child has a unique identity, ability, interest and
                learning pace. We aspire to create an inclusive learning
                environment that recognises individual potential, encourages
                participation and provides opportunities for every learner to
                flourish.
              </p>
              <div data-inner>
                <LinkLabel href="/learning" label="Learner Agency" />
              </div>
            </div>
          </article>

          {/* Pillar IV */}
          <article
            data-card
            className="group relative flex flex-col justify-center overflow-hidden bg-heading-dark text-white transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-28px_rgba(8,20,38,0.8)]"
          >
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />
            <div className="p-6 sm:p-8 lg:px-10 lg:py-9">
              <p data-inner className={EYEBROW}>
                Pillar IV · Future Readiness
              </p>
              <h3
                data-inner
                className="mt-4 font-heading text-3xl font-semibold"
              >
                Prepare for What Comes Next
              </h3>
              <p
                data-inner
                className="mt-4 max-w-xl text-sm leading-[1.85] text-white/80"
              >
                Develop adaptability, articulate communication, creativity,
                collaboration and systematic problem-solving. Encourage children
                to approach unfamiliar situations with confidence,
                responsibility and an openness to continuous learning.
              </p>
              <div
                data-inner
                className="mt-7 border-l-2 border-secondary bg-white/[0.06] px-4 py-3.5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                  Lifelong Competence
                </p>
                <p className="mt-1 text-xs leading-relaxed text-secondary/90">
                  Resilience, emotional well-being, ethical discernment and the
                  confidence to navigate changing realities.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default AboutLearnability;
