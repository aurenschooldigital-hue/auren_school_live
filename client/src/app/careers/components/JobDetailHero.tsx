"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowDown, Check, ChevronLeft, Share2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

export interface RawJobDetail {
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

interface OneJobResponse {
  success?: boolean;
  message?: string;
  data?: RawJobDetail;
  jobOpening?: RawJobDetail;
}

export interface JobDetailHeroProps {
  onJobLoaded?: (job: RawJobDetail | null) => void;
}

type MetaItem = {
  label: string;
  value: string;
  highlight?: boolean;
};

const formatRemuneration = (parts?: string[]): string => {
  if (!Array.isArray(parts) || parts.length === 0) return "";
  const cleaned = parts.map((p) => p.trim()).filter(Boolean);
  if (cleaned.length === 0) return "";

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

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

const JobDetailHero: React.FC<JobDetailHeroProps> = ({ onJobLoaded }) => {
  const params = useParams();
  const id = String(params?.role || params?.id || "");
  const root = useRef<HTMLElement>(null);
const onJobLoadedRef = useRef(onJobLoaded);
  useEffect(() => {
    onJobLoadedRef.current = onJobLoaded;
  }, [onJobLoaded]);

  // const applyRef = useMagnetic<HTMLButtonElement>(0.12);
  // const shareRef = useMagnetic<HTMLButtonElement>(0.12);
  const [job, setJob] = useState<RawJobDetail | null>(null);
  const [loading, setLoading] = useState(() => Boolean(id));
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) {
      onJobLoadedRef.current?.(null);
      return;
    }

    let active = true;

    const fetchJob = async () => {
      try {
        const cfg = SummaryApi.getJobOpeningById(id);
        const res = await api.get<OneJobResponse>(cfg.url);
        const json = res.data;

        if (json?.success === false) {
          throw new Error(json.message || "Job opening not found");
        }

        const detail = json?.data || json?.jobOpening || null;
        if (!detail) {
          throw new Error("Job opening not found");
        }

        if (active) {
          setJob(detail);
          setError("");
          onJobLoadedRef.current?.(detail);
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
                : "Failed to load role details")
          );
          onJobLoadedRef.current?.(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchJob();
    return () => {
      active = false;
    };
  }, [id]);

  useGSAP(
    () => {
      if (loading || !job) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
          .from(
            "[data-line]",
            { yPercent: 120, rotateZ: 1.5, duration: 1.4 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 28, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.9",
          )
          .fromTo(
            "[data-meta]",
            { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.5,
              ease: "expo.inOut",
            },
            "-=0.8",
          )
          .from(
            "[data-cell]",
            { y: 16, opacity: 0, duration: 0.9, stagger: 0.07 },
            "-=0.7",
          )
          .from(
            "[data-btn]",
            { y: 22, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.7",
          );

        /* pulse on the closing date dot */
        gsap.to("[data-pulse]", {
          scale: 1.6,
          opacity: 0.35,
          duration: 1.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [loading, job?._id] },
  );

  const share = async () => {
    const data = { title: document.title, url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      /* user cancelled */
    }
  };

  const departmentText = useMemo(
    () =>
      (job?.department || [])
        .map((d) => d.trim())
        .filter(Boolean)
        .join(" · "),
    [job?.department],
  );

  const gradeLevelsText = useMemo(
    () =>
      (job?.gradeLevels || [])
        .map((g) => g.trim())
        .filter(Boolean)
        .join(", "),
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

  const metaItems: MetaItem[] = useMemo(
    () =>
      [
        { label: "Grade Levels", value: gradeLevelsText },
        { label: "Campus Location", value: job?.location?.trim() || "" },
        { label: "Employment Modality", value: modalityText },
        { label: "Remuneration", value: remunerationText },
        {
          label: "Closing Date",
          value: closingDateText,
          highlight: true,
        },
      ].filter((m) => Boolean(m.value)),
    [
      gradeLevelsText,
      job?.location,
      modalityText,
      remunerationText,
      closingDateText,
    ],
  );

  if (loading) {
    return (
      <section className="relative overflow-hidden bg-white">
        <div className={`${CONTAINER} pb-10 pt-10 md:pt-14 space-y-5`}>
          <div className="h-4 w-48 animate-pulse rounded bg-black/5" />
          <div className="h-12 w-2/3 animate-pulse rounded bg-black/5" />
          <div className="h-6 w-full max-w-2xl animate-pulse rounded bg-black/5" />
          <div className="h-24 w-full animate-pulse rounded-md bg-black/5" />
        </div>
      </section>
    );
  }

  if (!id || error || !job) {
    return (
      <section className="relative overflow-hidden bg-white">
        <div className={`${CONTAINER} py-16 text-center`}>
          <p className="font-heading text-2xl font-semibold text-heading-dark">
            {!id
              ? "Job opening identifier is missing."
              : error || "Job opening not found."}
          </p>
          <Link
            href="/careers#careers-vacancies"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            <ChevronLeft size={15} /> View All Open Positions
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pb-10 pt-10 md:pt-14`}>
        {departmentText && (
          <p
            data-eyebrow
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a5c14]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#7a5c14]" />
            {departmentText}
          </p>
        )}

        <h1 className="mt-3 max-w-4xl font-heading text-4xl font-semibold leading-[1.1] text-heading-dark md:text-5xl xl:text-6xl">
          <span className="block overflow-hidden pb-[0.14em]">
            <span data-line className="block will-change-transform">
              {job.jobTitle}
            </span>
          </span>
        </h1>

        {job.responsibilities && (
          <p
            data-fade
            className="mt-4 max-w-2xl text-base leading-[1.75] text-heading-dark/80 md:text-lg"
          >
            {job.responsibilities}
          </p>
        )}

        {/* Meta strip */}
        {metaItems.length > 0 && (
          <div
            data-meta
            className="mt-8 rounded-md border border-secondary/70 bg-white px-5 py-5 will-change-[clip-path] sm:px-6 lg:px-6"
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3 lg:grid-cols-5">
              {metaItems.map((m) => (
                <div
                  key={m.label}
                  data-cell
                  className={
                    m.label === "Closing Date" ? "col-span-2 md:col-span-1" : ""
                  }
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.08em] text-heading-dark/70">
                    {m.label}
                  </dt>
                  <dd
                    className={`mt-1.5 flex items-start gap-2 text-[13px] font-semibold leading-snug sm:text-sm ${
                      m.highlight ? "text-[#7a5c14]" : "text-heading-dark"
                    }`}
                  >
                    {m.highlight && (
                      <span className="relative mt-1.5 flex h-1.5 w-1.5 shrink-0">
                        <span
                          data-pulse
                          className="absolute inset-0 rounded-full bg-[#7a5c14]"
                        />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-[#7a5c14]" />
                      </span>
                    )}
                    <span className="max-w-[170px]">{m.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div data-btn>
              <button
                // ref={applyRef}
                type="button"
                onClick={() => scrollToId("apply")}
                className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[3px] bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_32px_-18px_rgba(10,33,72,0.8)] sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                  Apply for This Position
                </span>
                <ArrowDown
                  size={15}
                  className="relative transition-all duration-500 group-hover:translate-y-1 group-hover:text-heading-dark"
                />
              </button>
            </div>

            <div data-btn>
              <button
                // ref={shareRef}
                type="button"
                onClick={share}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-[3px] bg-[#efeeea] px-5 py-3.5 text-sm font-medium text-heading-dark sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-x-0" />
                {copied ? (
                  <Check size={15} className="relative group-hover:text-white" />
                ) : (
                  <Share2
                    size={15}
                    className="relative transition-colors duration-500 group-hover:text-white"
                  />
                )}
                <span className="relative transition-colors duration-500 group-hover:text-white">
                  {copied ? "Link Copied" : "Share Opportunity"}
                </span>
              </button>
            </div>
          </div>

          <Link
            data-btn
            href="/careers#careers-vacancies"
            className="group inline-flex items-center gap-1 self-start text-sm font-medium text-heading-dark transition-colors hover:text-[#7a5c14] sm:self-auto"
          >
            <ChevronLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span className="relative">
              View All Open Positions
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default JobDetailHero;