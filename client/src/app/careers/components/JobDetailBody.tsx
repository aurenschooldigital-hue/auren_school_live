"use client";

import React, { useMemo, useRef } from "react";
import Image from "next/image";
import {
  BookOpen,
  ClipboardList,
  Heart,
  Home,
  Leaf,
  Lightbulb,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";

const Banner = cloudinary.carrers.banner;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

export interface JobOpening {
  _id: string;
  jobTitle: string;
  department: string[];
  gradeLevels: string[];
  location: string;
  employmentModality: string[];
  remunerationBandAndTenor?: string[];
  responsibilities: string;
  requiredQualifications?: string[];
  publishingChannels?: {
    publicPortal?: boolean;
    tesGlobal?: boolean;
    linkedinEducation?: boolean;
  };
  status: "Draft" | "Published" | "Inactive" | "Closed";
  requisitionNumber?: string;
  closingDate?: string | Date | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobDetailBodyProps {
  job: JobOpening;
}

type ParticularItem = {
  label: string;
  value: string;
};

type DutyItem = {
  icon: LucideIcon;
  title: string;
  text?: string;
};

const DUTY_ICONS: LucideIcon[] = [
  Leaf,
  Lightbulb,
  TrendingUp,
  Users,
  Heart,
  BookOpen,
];

const QUOTE =
  "“We cultivate a classroom that moves at the speed of genuine understanding—honoring the quiet child’s deep reflection as much as the outspoken child’s inquiry.”";

const capitalizeFirst = (str: string) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

const parseResponsibilities = (raw?: string): DutyItem[] => {
  if (!raw || !raw.trim()) return [];

  const cleaned = raw.trim();
  let items: string[] = [];

  if (cleaned.includes("\n")) {
    items = cleaned
      .split(/\r?\n+/)
      .map((line) => line.replace(/^[\s•\-*\d.)]+/, "").trim())
      .filter(Boolean);
  } else if (cleaned.includes(";")) {
    items = cleaned
      .split(/\s*;\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
  } else {
    // Handles comma-separated responsibility clauses (e.g., "Plan lessons, assess progress, and mentor students.")
    items = cleaned
      .replace(/,\s+and\s+/gi, ", ")
      .split(/\s*,\s*/)
      .map((part) => part.replace(/\.$/, "").trim())
      .filter(Boolean);
  }

  return items.map((entry, idx) => {
    const colonIdx = entry.indexOf(":");
    if (colonIdx > 0 && colonIdx < 60) {
      return {
        icon: DUTY_ICONS[idx % DUTY_ICONS.length],
        title: capitalizeFirst(entry.slice(0, colonIdx).trim()),
        text: entry.slice(colonIdx + 1).trim(),
      };
    }
    return {
      icon: DUTY_ICONS[idx % DUTY_ICONS.length],
      title: capitalizeFirst(entry),
    };
  });
};

const formatRemuneration = (parts?: string[]): string => {
  if (!Array.isArray(parts) || parts.length === 0) return "";
  const cleaned = parts.map((p) => p.trim()).filter(Boolean);
  if (cleaned.length === 0) return "";

  // Reconstructs comma-split currency segments (e.g. ["₹80", "000 - ₹1", "20", "000 per month"])
  return cleaned.reduce((acc, curr, idx) => {
    if (idx === 0) return curr;
    return /^\d/.test(curr) ? `${acc},${curr}` : `${acc} · ${curr}`;
  }, "");
};

const formatClosingDate = (rawDate?: string | Date | null): string => {
  if (!rawDate) return "";
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
};

const Head: React.FC<{ num: string; eyebrow: string; title: string }> = ({
  num,
  eyebrow,
  title,
}) => (
  <div data-sec-head className="mb-6">
    <div className="flex items-center gap-4">
      <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a5c14]">
        {num} / {eyebrow}
      </p>
      <span data-rule className="h-px flex-1 origin-left bg-black/10" />
    </div>
    <h2 className="mt-3 font-heading text-2xl font-semibold text-heading-dark md:text-3xl">
      {title}
    </h2>
  </div>
);

const JobDetailBody: React.FC<JobDetailBodyProps> = ({ job }) => {
  const root = useRef<HTMLElement>(null);

  const duties = useMemo(
    () => parseResponsibilities(job?.responsibilities),
    [job?.responsibilities],
  );

  const qualifications = useMemo(
    () =>
      (job?.requiredQualifications || [])
        .map((q) => q.trim())
        .filter(Boolean),
    [job?.requiredQualifications],
  );

  const experienceSummary = useMemo(() => {
    const expItems = qualifications.filter((q) =>
      /experience|years?/i.test(q),
    );
    return expItems.join(" · ");
  }, [qualifications]);

  const departmentText = useMemo(
    () => (job?.department || []).map((d) => d.trim()).filter(Boolean).join(" · "),
    [job?.department],
  );

  const gradeLevelsText = useMemo(
    () => (job?.gradeLevels || []).map((g) => g.trim()).filter(Boolean).join(", "),
    [job?.gradeLevels],
  );

  const modalityText = useMemo(
    () =>
      (job?.employmentModality || [])
        .map((m) => m.trim())
        .filter(Boolean)
        .join(" · "),
    [job?.employmentModality],
  );

  const remunerationText = useMemo(
    () => formatRemuneration(job?.remunerationBandAndTenor),
    [job?.remunerationBandAndTenor],
  );

  const closingDateText = useMemo(
    () => formatClosingDate(job?.closingDate),
    [job?.closingDate],
  );

  const leftParticulars: ParticularItem[] = useMemo(
    () =>
      [
        { label: "Official Designation", value: job?.jobTitle?.trim() || "" },
        { label: "Department", value: departmentText },
        { label: "Grade Levels", value: gradeLevelsText },
        { label: "Campus Location", value: job?.location?.trim() || "" },
      ].filter((item) => Boolean(item.value)),
    [job?.jobTitle, job?.location, departmentText, gradeLevelsText],
  );

  const rightParticulars: ParticularItem[] = useMemo(
    () =>
      [
        { label: "Employment Modality", value: modalityText },
        { label: "Remuneration Band & Tenor", value: remunerationText },
        { label: "Experience Requirements", value: experienceSummary },
        { label: "Application Closing Date", value: closingDateText },
      ].filter((item) => Boolean(item.value)),
    [modalityText, remunerationText, experienceSummary, closingDateText],
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* banner */
        const b = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-banner]", start: "top 88%" },
        });
        b.from("[data-banner]", { y: 50, opacity: 0, duration: 1.2 })
          .fromTo(
            "[data-banner-clip]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .fromTo("[data-banner-img]", { scale: 1.3 }, { scale: 1, duration: 2 }, 0.1)
          .from(
            "[data-banner-cap]",
            { y: 14, opacity: 0, duration: 1, stagger: 0.1 },
            0.9,
          );

        gsap.fromTo(
          "[data-banner-img]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-banner]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* section headings + animated rules */
        gsap.utils.toArray<HTMLElement>("[data-sec-head]").forEach((h) => {
          const tl = gsap.timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: h, start: "top 88%" },
          });
          tl.from(h.querySelector("p"), { y: 12, opacity: 0, duration: 0.9 })
            .from(
              h.querySelector("[data-rule]"),
              { scaleX: 0, duration: 1.5, ease: "expo.inOut" },
              0,
            )
            .from(
              h.querySelector("h2"),
              { y: 28, opacity: 0, duration: 1.1 },
              0.1,
            );
        });

        /* paragraphs */
        ScrollTrigger.batch("[data-p]", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, {
              y: 26,
              opacity: 0,
              duration: 1,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }),
        });

        /* quote */
        const q = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-quote]", start: "top 90%" },
        });
        q.fromTo(
          "[data-quote]",
          { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 1.4,
            ease: "expo.inOut",
          },
        )
          .from(
            "[data-qword]",
            { yPercent: 120, duration: 1, stagger: 0.02 },
            0.4,
          )
          .from("[data-qfoot]", { y: 12, opacity: 0, duration: 0.8 }, "-=0.5");

        /* duties */
        ScrollTrigger.batch("[data-duty]", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, {
              x: -30,
              opacity: 0,
              duration: 1,
              stagger: 0.1,
              ease: "power4.out",
              clearProps: "transform,opacity",
            }),
        });

        /* profile cards */
        ScrollTrigger.batch("[data-pcard]", {
          start: "top 92%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, {
              y: 44,
              opacity: 0,
              scale: 0.98,
              duration: 1.1,
              stagger: 0.12,
              ease: "power4.out",
              clearProps: "transform,opacity",
            }),
        });

        /* particulars */
        gsap.from("[data-part]", {
          y: 22,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-particulars]", start: "top 85%" },
        });
        gsap.from("[data-foot]", {
          y: 18,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-foot]", start: "top 96%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [job?._id] },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pb-20 pt-10`}>
        {/* Banner */}
        <div data-banner className="relative">
          <div
            data-banner-clip
            className="relative aspect-[16/10] w-full overflow-hidden rounded-md shadow-[0_24px_50px_-30px_rgba(10,33,72,0.45)] will-change-[clip-path] sm:aspect-[16/7] lg:aspect-[4.6/1]"
          >
            <div
              data-banner-img
              className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
            >
              <Image
                src={Banner}
                alt="Teacher guiding young students in a sunlit inquiry learning atelier overlooking green hills"
                fill
                priority
                sizes="(min-width:1280px) 1280px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-3 text-white sm:p-4">
              <p
                data-banner-cap
                className="text-[9px] font-semibold uppercase tracking-[0.18em] text-secondary sm:text-[10px]"
              >
                Inquiry Learning Atelier &middot; Penna Basin Campus
              </p>
              {job?.location && (
                <p
                  data-banner-cap
                  className="text-[10px] text-white/85 sm:text-xs"
                >
                  {job.location}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 01 About */}
        <div className="mt-12 md:mt-14">
          <Head num="01" eyebrow="Educational Philosophy" title="About the Role" />
          <p
            data-p
            className="max-w-5xl text-sm leading-[1.85] text-heading-dark/80 md:text-[15px]"
          >
            At AUREN International School, foundational education is conceived
            not as the passive transmission of settled curricula, but as an
            intentional awakening of intellect, perceptual discipline, and
            boundless wonder. Nestled in the quiet sanctuary lands of Kadapa,
            our educators operate as contemplative guides who orchestrate
            multi-sensory inquiry journeys.
          </p>
          {(job?.jobTitle || job?.responsibilities) && (
            <p
              data-p
              className="mt-4 max-w-3xl text-sm leading-[1.85] text-heading-dark/80 md:text-[15px]"
            >
              {job?.jobTitle
                ? `In the role of ${job.jobTitle}${
                    gradeLevelsText ? ` (${gradeLevelsText})` : ""
                  }${departmentText ? ` within ${departmentText}` : ""}${
                    job.location ? ` at ${job.location}` : ""
                  }, ${
                    job.responsibilities
                      ? job.responsibilities.charAt(0).toLowerCase() +
                        job.responsibilities.slice(1)
                      : "you will champion student growth and scholarly excellence."
                  }`
                : job?.responsibilities}
            </p>
          )}

          <figure
            data-quote
            className="mt-9 rounded-sm bg-section-alt px-5 py-4 will-change-[clip-path] sm:px-6"
          >
            <blockquote className="font-heading text-[15px] font-semibold italic leading-snug text-heading-dark md:text-lg">
              {QUOTE.split(" ").map((w, i) => (
                <span
                  key={i}
                  className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom"
                >
                  <span data-qword className="inline-block will-change-transform">
                    {w}
                  </span>
                </span>
              ))}
            </blockquote>
            <figcaption
              data-qfoot
              className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-heading-dark/75"
            >
              &mdash; Academic Director, Faculty of Primary Pedagogy
            </figcaption>
          </figure>
        </div>

        {/* 02 Duties / Responsibilities */}
        {duties.length > 0 && (
          <div className="mt-14">
            <Head num="02" eyebrow="Scope of Practice" title="What You’ll Do" />
            <p
              data-p
              className="mb-5 max-w-lg text-[13px] leading-[1.75] text-heading-dark/75"
            >
              Your stewardship encompasses curricular design, pedagogical
              execution, pastoral mentorship, and collaborative community
              building:
            </p>

            <ul className="divide-y divide-black/[0.06]">
              {duties.map((d, idx) => {
                const Icon = d.icon;
                return (
                  <li
                    key={`${d.title}-${idx}`}
                    data-duty
                    className="group flex gap-3.5 py-4 first:pt-0 sm:gap-4"
                  >
                    <Icon
                      size={16}
                      className="mt-1.5 shrink-0 text-[#7a5c14] transition-transform duration-500 group-hover:scale-125"
                    />
                    <div>
                      <h3 className="font-heading text-base font-semibold text-heading-dark transition-transform duration-500 group-hover:translate-x-1 md:text-lg">
                        {d.title}
                      </h3>
                      {d.text && (
                        <p className="mt-1 max-w-4xl text-[13px] leading-[1.75] text-heading-dark/75">
                          {d.text}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* 03 Profile / Required Qualifications */}
        {qualifications.length > 0 && (
          <div className="mt-14">
            <Head
              num="03"
              eyebrow="Candidate Profile"
              title="What We’re Looking For"
            />
            <div className="grid gap-4 md:grid-cols-2">
              {qualifications.map((qual, idx) => {
                const isExperience = /experience|years?/i.test(qual);
                return (
                  <article
                    key={`${qual}-${idx}`}
                    data-pcard
                    className="group relative overflow-hidden rounded-sm bg-section-alt p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_26px_44px_-26px_rgba(10,33,72,0.3)]"
                  >
                    <span className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7a5c14]">
                      {isExperience
                        ? "Experience Requirement"
                        : "Required Qualification"}
                    </p>
                    <h3 className="mt-1.5 font-heading text-lg font-semibold text-heading-dark md:text-xl">
                      {qual}
                    </h3>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Appointment overview */}
        <div data-particulars className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-heading text-xl font-semibold text-heading-dark md:text-2xl">
              <ClipboardList size={18} className="text-[#7a5c14]" />
              Appointment Overview &amp; Particulars
            </h2>
            {job?.requisitionNumber && (
              <span className="rounded-[3px] bg-section-alt px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-heading-dark/75">
                Ref: {job.requisitionNumber}
              </span>
            )}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-12">
            {[leftParticulars, rightParticulars].map((col, i) => (
              <dl key={i} className="space-y-5">
                {col.map((it) => (
                  <div key={it.label} data-part>
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-heading-dark/70">
                      {it.label}
                    </dt>
                    <dd className="mt-1 font-heading text-base font-semibold leading-snug text-heading-dark md:text-lg">
                      {it.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>

          <div
            data-foot
            className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-between gap-2 rounded-sm bg-section-alt px-4 py-3 text-[11px] text-heading-dark/75 sm:flex-row"
          >
            <span className="flex items-center gap-2 text-center sm:text-left">
              <Home size={13} className="shrink-0 text-[#7a5c14]" />
              Subsidized faculty housing and full medical coverage provided on
              campus.
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.1em] text-[#7a5c14]">
              AUREN Institutional Code 130882
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobDetailBody;