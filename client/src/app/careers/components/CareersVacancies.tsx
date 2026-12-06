"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Clock, Home, MapPin, RefreshCw } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

interface RawJobOpening {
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
  createdAt?: string | Date;
}

interface JobOpeningsListResponse {
  success?: boolean;
  message?: string;
  data?: RawJobOpening[];
}

type Job = {
  id: string;
  category: string;
  type: string;
  title: string;
  description: string;
  location: string;
  timing: string;
  housing: boolean;
  gradeLevels: string[];
  departments: string[];
  href: string;
};

const ALL_STAGES = "All Stages & Grades";
const ALL_SUBJECTS = "All Subjects & Disciplines";
const STEP = 3;

const formatShortDate = (rawDate?: string | Date | null): string => {
  if (!rawDate) return "";
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
};

const normalizeJob = (raw: RawJobOpening): Job => {
  const departments = (raw.department || [])
    .map((d) => d.trim())
    .filter(Boolean);
  const gradeLevels = (raw.gradeLevels || [])
    .map((g) => g.trim())
    .filter(Boolean);
  const modalities = (raw.employmentModality || [])
    .map((m) => m.trim())
    .filter(Boolean);

  const closingFormatted = formatShortDate(raw.closingDate);
  const createdFormatted = formatShortDate(raw.createdAt);

  const timing = closingFormatted
    ? `Closes ${closingFormatted}`
    : createdFormatted
    ? `Posted ${createdFormatted}`
    : "";

  return {
    id: raw._id,
    category: departments[0] || "Academic",
    type: modalities.join(" · ") || "Full-Time",
    title: raw.jobTitle,
    description: raw.responsibilities || "",
    location: raw.location,
    timing,
    housing: modalities.some((m) => /residential|housing/i.test(m)),
    gradeLevels,
    departments,
    href: `/careers/${raw._id}`,
  };
};

const Select: React.FC<{
  value: string;
  onChange: (v: string) => void;
  options: string[];
  label: string;
}> = ({ value, onChange, options, label }) => (
  <div className="relative min-w-0 flex-1 sm:w-[240px] sm:flex-none">
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full cursor-pointer appearance-none rounded-sm border border-black/[0.05] bg-section-alt py-2.5 pl-4 pr-10 text-xs font-semibold tracking-[0.04em] text-heading-dark shadow-sm outline-none transition-shadow duration-300 hover:shadow-md focus:shadow-[0_0_0_2px_rgba(198,164,92,0.75)]"
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
    <ChevronDown
      size={14}
      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-heading-dark/70"
    />
  </div>
);

const CareersVacancies: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const firstRender = useRef(true);
  const prevCount = useRef(STEP);

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stage, setStage] = useState(ALL_STAGES);
  const [subject, setSubject] = useState(ALL_SUBJECTS);
  const [count, setCount] = useState(STEP);
  const [spin, setSpin] = useState(false);

useEffect(() => {
    let active = true;

    const fetchJobs = async () => {
      try {
        const res = await api.get<JobOpeningsListResponse>(
          `${SummaryApi.getAllJobOpenings.url}?limit=50`
        );
        const json = res.data;

        if (json?.success === false) {
          throw new Error(json.message || "Failed to load job openings");
        }

        const rawList = Array.isArray(json?.data) ? json.data : [];
        const publicPublished = rawList.filter(
          (item) =>
            item.status === "Published" &&
            item.publishingChannels?.publicPortal !== false
        );

        if (active) {
          setJobs(publicPublished.map(normalizeJob));
          setError("");
        }
      } catch (err: unknown) {
        if (active) {
          const axiosMsg = (
            err as { response?: { data?: { message?: string } } }
          )?.response?.data?.message;
          setError(
            axiosMsg ||
              (err instanceof Error
                ? err.message
                : "Unable to load vacancies right now.")
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchJobs();
    return () => {
      active = false;
    };
  }, []);

const stages = useMemo(
    () => [
      ALL_STAGES,
      ...Array.from(new Set(jobs.flatMap((j) => j.gradeLevels).filter(Boolean))),
    ],
    [jobs]
  );

  const subjects = useMemo(
    () => [
      ALL_SUBJECTS,
      ...Array.from(new Set(jobs.flatMap((j) => j.departments).filter(Boolean))),
    ],
    [jobs]
  );

  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (stage === ALL_STAGES || j.gradeLevels.includes(stage)) &&
          (subject === ALL_SUBJECTS || j.departments.includes(subject))
      ),
    [jobs, stage, subject]
  );
  const visible = filtered.slice(0, count);
  const hasMore = filtered.length > count;
  const hasJobs = jobs.length > 0;

  /* Scroll reveals */
  useGSAP(
    () => {
      if (loading || !hasJobs) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head]", {
          y: 40,
          opacity: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 88%" },
        });

        gsap.from("[data-filter]", {
          y: 22,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 88%" },
        });

        if (visible.length > 0) {
          gsap.from("[data-card]", {
            y: 70,
            opacity: 0,
            scale: 0.98,
            duration: 1.3,
            stagger: 0.14,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: "[data-grid]", start: "top 88%" },
          });
        }

        if (hasMore) {
          gsap.from("[data-more]", {
            y: 20,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-more]", start: "top 98%" },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [loading, hasJobs] }
  );

  /* Re-flow on filter / load more */
  useEffect(() => {
    if (loading) return;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const list = gridRef.current;
    if (!list) return;
    const from = count > prevCount.current ? prevCount.current : 0;
    const targets = Array.from(list.children).slice(from);
    if (targets.length) {
      gsap.fromTo(
        targets,
        { y: 36, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
    prevCount.current = count;
  }, [stage, subject, count, loading]);

  const changeStage = (v: string) => {
    setStage(v);
    setCount(STEP);
    prevCount.current = STEP;
  };
  const changeSubject = (v: string) => {
    setSubject(v);
    setCount(STEP);
    prevCount.current = STEP;
  };

  const loadMore = () => {
    setSpin(true);
    setTimeout(() => setSpin(false), 700);
    setCount((c) => c + STEP);
  };

  /* backend returned nothing (loading / error / no vacancies): hide the section */
  if (!hasJobs) return null;

  return (
    <section
      ref={root}
      id="careers-vacancies"
      className="relative scroll-mt-20 bg-white"
    > 
      <div className={`${CONTAINER} pt-20 pb-10`}>
        {/* Heading + filters */}
        <div
          data-head-wrap
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-md">
            <p
              data-head
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]"
            >
              Active Recruitment &middot; Vacancies
            </p>
            <h2
              data-head
              className="mt-2 font-heading text-3xl font-semibold leading-[1.1] text-heading-dark md:text-4xl xl:text-5xl"
            >
              Find Your Place at Auren.
            </h2>
            <p
              data-head
              className="mt-3 text-sm leading-relaxed text-heading-dark/80 md:text-[15px]"
            >
              Explore opportunities to bring your experience, passion and
              perspective to the Auren learning community.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:pb-1">
            <div data-filter className="min-w-0 flex-1 sm:flex-none">
              <Select
                label="Filter by stage"
                value={stage}
                onChange={changeStage}
                options={stages}
              />
            </div>
            <div data-filter className="min-w-0 flex-1 sm:flex-none">
              <Select
                label="Filter by subject"
                value={subject}
                onChange={changeSubject}
                options={subjects}
              />
            </div>
          </div>
        </div>

        {/* Cards */}
        <div data-grid className="mt-8 md:mt-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-md border-t-2 border-[#7a5c14]/30 bg-section"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-md border border-red-200 bg-section px-6 py-10 text-center text-sm text-red-600">
              {error}
            </div>
          ) : visible.length === 0 ? (
            <div className="rounded-md border border-dashed border-secondary/60 bg-section px-6 py-14 text-center">
              <p className="font-heading text-xl font-semibold text-heading-dark">
                No open roles match these filters
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-heading-dark/75">
                Try a broader selection, or join our Talent Community and we
                will reach out when a suitable role opens.
              </p>
              <button
                type="button"
                onClick={() => {
                  changeStage(ALL_STAGES);
                  changeSubject(ALL_SUBJECTS);
                }}
                className="mt-5 rounded-[3px] bg-section-alt px-5 py-2.5 text-sm font-medium text-heading-dark transition-colors hover:bg-secondary/30"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <ul
              ref={gridRef}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((j) => (
                <li key={j.id} data-card className="will-change-transform">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-md border-t-2 border-[#7a5c14] bg-section p-5 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_28px_45px_-24px_rgba(10,33,72,0.3)] sm:p-6">
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-secondary/[0.12] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-[2px] bg-[#fddfa0]/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#7a5c14]">
                        {j.category}
                      </span>
                      <span className="text-[11px] font-medium text-heading-dark/75">
                        {j.type}
                      </span>
                    </div>

                    <h3 className="relative mt-4 font-heading text-xl font-semibold leading-snug text-heading-dark transition-colors duration-300 group-hover:text-primary md:text-[22px]">
                      <Link href={j.href}>{j.title}</Link>
                    </h3>

                    <p className="relative mt-3 max-w-sm text-[13px] leading-[1.75] text-heading-dark/75 line-clamp-3">
                      {j.description}
                    </p>

                    <div className="relative mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-heading-dark/80">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} className="shrink-0" />
                        {j.location}
                      </span>
                     {j.timing && (
                        <span className="flex items-center gap-1.5">
                          {j.housing ? (
                            <Home size={12} className="shrink-0" />
                          ) : (
                            <Clock size={12} className="shrink-0" />
                          )}
                          {j.timing}
                        </span>
                      )}
                    </div>

                    <div className="relative mt-auto pt-7">
                      <Link
                        href={j.href}
                        className="group/btn relative flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-heading-dark px-5 py-3 text-xs font-semibold tracking-[0.04em] text-white"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
                        <span className="relative transition-colors duration-500 group-hover/btn:text-heading-dark">
                          Apply for Role
                        </span>
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Load more */}
        {hasMore && (
          <div data-more className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={loadMore}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-[3px] bg-heading-dark px-8 py-4 text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(8,20,38,0.7)]"
            >
              <span className="absolute inset-0 translate-y-full bg-primary transition-transform duration-500 ease-out group-hover:translate-y-0" />
              <RefreshCw
                size={16}
                className={`relative text-secondary ${
                  spin
                    ? "animate-spin"
                    : "transition-transform duration-700 group-hover:rotate-180"
                }`}
              />
              <span className="relative">Load More</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default CareersVacancies;