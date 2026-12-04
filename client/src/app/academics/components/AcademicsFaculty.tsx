"use client";

import React, { useRef } from "react";
import Image, { type ImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
const Principal = cloudinary.academics.staffOne;
const FacultyOne = cloudinary.academics.staffTwo;
const FacultyTwo = cloudinary.academics.staffThree;
const FacultyThree = cloudinary.academics.staffFour;
const FacultyFour = cloudinary.academics.staffFive;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: replace mock profiles with real faculty */
const PRINCIPAL = {
  name: "Dr. Meera Nandakumar",
  role: "Principal / Head of School · Ph.D. in Education (Curriculum & Instruction), M.Sc., B.Ed.",
  quote:
    "“An academic community must be a sanctuary of high standards and gentle patience. At AUREN, our faculty does not regard children as vessels to be filled, but as sacred fires to be kindled. We lead by balancing classical intellectual rigor with profound pastoral care, cultivating both sharp intellects and honorable hearts.”",
  chips: [
    "20+ Years Leadership in CBSE & International Schools",
    "NEP Curriculum Specialist",
    "[Mock Profile Placeholder]",
  ],
  src: Principal,
};

type Mentor = {
  role: string;
  name: string;
  creds: string;
  bio: string;
  src: ImageProps["src"];
};

const MENTORS: Mentor[] = [
  {
    role: "Coordinator: Pre-KG to Class II",
    name: "Mrs. Ananya Sharma",
    creds: "M.Ed. Early Childhood, B.Ed.",
    bio: "Specialist in sensory-based early learning and phonetic play architectures with 12 years of nursery-to-primary mentorship experience.",
    src: FacultyOne,
  },
  {
    role: "Coordinator: Classes VI to VIII",
    name: "Mr. Rajesh Varma",
    creds: "M.Sc. (Physics), B.Ed.",
    bio: "Curriculum architect guiding lab-based STEM investigations and preparing middle graders for CBSE secondary transitions.",
    src: FacultyTwo,
  },
  {
    role: "Lead STEM & Mathematics",
    name: "Mr. K. S. Ramanathan",
    creds: "M.Sc. Applied Mathematics, B.Ed.",
    bio: "Champion of spatial problem solving, mathematical modeling, and making numbers intuitive rather than intimidating.",
    src: FacultyThree,
  },
  {
    role: "Humanities & Creative Arts",
    name: "Ms. Gayatri Sen",
    creds: "M.A. English Literature, M.F.A.",
    bio: "Fosters expressive writing, classical literature appreciation, and interdisciplinary studio artistry across cohorts.",
    src: FacultyFour,
  },
];

const AcademicsFaculty: React.FC = () => {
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
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.4,
              ease: "expo.inOut",
            },
            "-=0.9",
          );

        /* principal feature */
        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: "[data-principal]", start: "top 78%" },
          })
          .from("[data-principal]", { y: 60, opacity: 0, duration: 1.3 })
          .fromTo(
            "[data-p-photo]",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "expo.inOut" },
            0.1,
          )
          .fromTo(
            "[data-p-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2 },
            0.1,
          )
          .from(
            "[data-p-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            0.4,
          )
          .from(
            "[data-p-line]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.2,
              ease: "expo.inOut",
            },
            "-=0.9",
          )
          .from(
            "[data-chip]",
            { y: 14, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.6",
          );

        gsap.fromTo(
          "[data-p-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-p-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        gsap.to("[data-spark]", {
          rotation: 360,
          duration: 14,
          ease: "none",
          repeat: -1,
        });

        /* mentor cards */

        /* mentor cards */
        const mentorGrid =
          root.current?.querySelector<HTMLElement>("[data-mentors]");

        const mentorCards =
          mentorGrid?.querySelectorAll<HTMLElement>("[data-mentor]");

        if (mentorGrid && mentorCards?.length) {
          gsap.fromTo(
            mentorCards,
            {
              y: 60,
              autoAlpha: 0,
              scale: 0.98,
            },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              duration: 1.1,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: mentorGrid,
                start: "top 85%",
                toggleActions: "play none none none",
                invalidateOnRefresh: true,
              },
            },
          );
        }

        gsap.from("[data-note]", {
          opacity: 0,
          y: 14,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-note]", start: "top 96%" },
        });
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
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p
                data-eyebrow
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary"
              >
                Section F · Teaching Faculty &amp; Mentors
              </p>
              <h2
                aria-label="Our Academic Mentors & Leadership"
                className="mt-3 max-w-xl font-heading text-3xl font-normal leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
              >
                <SplitWords text="Our Academic Mentors & Leadership" />
              </h2>
              <p
                data-fade
                className="mt-4 text-[15px] leading-[1.8] text-heading-dark/70"
              >
                Passionate educators dedicated to pedagogical excellence,
                individual care, and intellectual integrity. At AUREN, mentors
                inspire by example.
              </p>
            </div>
            <p
              data-fade
              className="w-fit border border-black/10 bg-white px-3 py-2 font-mono text-[10px] uppercase text-heading-dark/65"
            >
              [Editable Faculty Roster — Mock Profiles]
            </p>
          </div>
          <span
            data-rule
            className="absolute bottom-0 left-0 h-px w-full bg-black/10"
          />
        </div>

        {/* Principal */}
        <article
          data-principal
          className="mt-10 grid items-center gap-8 border border-black/[0.06] bg-white p-5 sm:p-8 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-12 lg:p-10"
        >
          <div
            data-p-photo
            className="relative aspect-[1/0.97] w-full overflow-hidden will-change-[clip-path]"
          >
            <div
              data-p-img
              className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
            >
              <Image
                src={PRINCIPAL.src}
                alt={`${PRINCIPAL.name}, Principal of Auren International School`}
                fill
                sizes="(min-width:1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p
              data-p-fade
              className="text-[10px] font-bold uppercase tracking-[0.16em] text-secondary"
            >
              Institutional Leadership
            </p>
            <h3
              data-p-fade
              className="mt-2 font-heading text-3xl font-normal text-heading-dark md:text-4xl"
            >
              {PRINCIPAL.name}
            </h3>
            <p
              data-p-fade
              className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.04em] text-heading-dark/60"
            >
              {PRINCIPAL.role}
            </p>
            <span data-p-line className="mt-4 block h-px w-12 bg-secondary" />
            <p
              data-p-fade
              className="mt-5 max-w-2xl font-heading text-[15px] leading-[1.9] text-heading-dark/80"
            >
              {PRINCIPAL.quote}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {PRINCIPAL.chips.map((c) => (
                <span
                  key={c}
                  data-chip
                  className="bg-section px-3 py-2 text-[11px] text-heading-dark/75 transition-colors duration-300 hover:bg-secondary/20"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Mentors */}
        <ul
          data-mentors
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {MENTORS.map((m) => (
            <li
              key={m.name}
              data-mentor
              className="group flex flex-col border border-black/[0.06] bg-white p-5 transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary/60 hover:shadow-[0_28px_48px_-28px_rgba(10,33,72,0.4)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={m.src}
                  alt={m.name}
                  fill
                  sizes="(min-width:1280px) 320px, (min-width:640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
                />
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-secondary transition-transform duration-700 ease-out group-hover:scale-x-100" />
              </div>

              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-secondary">
                {m.role}
              </p>
              <h3 className="mt-1.5 font-heading text-lg font-semibold text-heading-dark">
                {m.name}
              </h3>
              <p className="mt-1 font-mono text-[10px] text-heading-dark/55">
                {m.creds}
              </p>
              <p className="mt-3 font-heading text-[12.5px] leading-[1.8] text-heading-dark/75">
                {m.bio}
              </p>

              <p className="mt-auto border-t border-black/10 pt-3 font-mono text-[10px] text-heading-dark/50">
                <span className="block h-4" />
                [Mock Profile Placeholder]
              </p>
            </li>
          ))}
        </ul>

        <p
          data-note
          className="mt-8 border border-dashed border-black/20 px-4 py-4 text-center text-[11px] leading-relaxed text-heading-dark/70"
        >
          Faculty appointments are governed by CBSE guidelines and rigorous
          pedagogical evaluations. Full institutional faculty dossiers and
          subject mentor allocations are published upon session commencement.
        </p>
      </div>
    </section>
  );
};

export default AcademicsFaculty;
