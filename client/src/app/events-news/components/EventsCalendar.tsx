"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

interface PrimaryMedia {
  url?: string;
  public_id?: string;
  originalFilename?: string;
}

interface Syndication {
  pinToHomepage?: boolean;
  enablePublicRSVP?: boolean;
  syndicateToAdmissions?: boolean;
  dispatchEmailDigest?: boolean;
}

interface RawNewsEvent {
  _id?: string;
  id?: string;
  chronicleCode?: string;
  entryClassification?: string[];
  headline?: string;
  slug?: string;
  eventDate?: string | Date;
  eventTime?: string;
  timezone?: string;
  campusLocation?: string;
  primaryMedia?: PrimaryMedia;
  synopsis?: string;
  syndication?: Syndication;
  status?: "Draft" | "Published" | "Archived";
  publishedAt?: string | Date | null;
  createdAt?: string | Date;
}

interface NewsEventsListResponse {
  success?: boolean;
  message?: string;
  data?: RawNewsEvent[];
}

type EventItem = {
  id: string;
  classifications: string[];
  day: string;
  month: string;
  year: string;
  weekday: string;
  time: string;
  tag: string;
  chronicleCode: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  variant: "soft" | "gold";
  location: string;
};

const formatDateParts = (
  rawDate?: string | Date | null,
  timeZone = "Asia/Kolkata"
) => {
  const d = rawDate ? new Date(rawDate) : new Date();
  if (Number.isNaN(d.getTime())) {
    return { day: "--", month: "---", year: "----", weekday: "" };
  }
  return {
    day: new Intl.DateTimeFormat("en-US", { day: "2-digit", timeZone }).format(d),
    month: new Intl.DateTimeFormat("en-US", { month: "short", timeZone }).format(d),
    year: new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone }).format(d),
    weekday: new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone }).format(d),
  };
};

const normalizeEvent = (raw: RawNewsEvent, index: number): EventItem => {
  const id = String(raw._id || raw.id || `ev-${index}`);
  const classifications =
    Array.isArray(raw.entryClassification) && raw.entryClassification.length > 0
      ? raw.entryClassification
      : ["General"];

  const { day, month, year, weekday } = formatDateParts(
    raw.eventDate || raw.publishedAt || raw.createdAt,
    raw.timezone || "Asia/Kolkata"
  );

  return {
    id,
    classifications,
    day,
    month,
    year,
    weekday,
    time: raw.eventTime || "09:00 AM",
    tag: classifications[0],
    chronicleCode: raw.chronicleCode || "",
    title: raw.headline || "Untitled Event",
    description: raw.synopsis || "",
    cta: "View Details",
    href: `/events-news/${id}`,
    variant: raw.syndication?.pinToHomepage ? "gold" : "soft",
    location: raw.campusLocation || "Campus Grounds",
  };
};

const EventsCalendar: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const firstRender = useRef(true);

  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<string>("All Events");

  useEffect(() => {
    let active = true;

    const fetchEvents = async () => {
      setLoading(true);
      setError("");

try {
  const res = await api.get(
    SummaryApi.getAllNewsEvents.url
  );

  const json: NewsEventsListResponse = res.data;

  if (json.success === false) {
    throw new Error(json.message || "Failed to load events");
  }

  const rawList = Array.isArray(json.data) ? json.data : [];

  const publishedOnly = rawList.filter(
    (item) => !item.status || item.status === "Published"
  );

  if (active) {
    setEvents(publishedOnly.map(normalizeEvent));
  }
} catch (err: unknown) {
  if (active) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to fetch events right now."
    );
  }
}
 finally {
        if (active) setLoading(false);
      }
    };

    fetchEvents();
    return () => {
      active = false;
    };
  }, []);

  const filters = useMemo(() => {
    const allTags = events.flatMap((e) => e.classifications).filter(Boolean);
    return ["All Events", ...Array.from(new Set(allTags))];
  }, [events]);

  const items = useMemo(
    () =>
      filter === "All Events"
        ? events
        : events.filter((e) => e.classifications.includes(filter)),
    [events, filter]
  );

  /* Scroll reveals */
  useGSAP(
    () => {
      if (loading) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head]", {
          y: 40,
          opacity: 0,
          duration: 1.0,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 88%" },
        });

        gsap.from("[data-tabs]", {
          y: 25,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 88%" },
        });

        if (items.length > 0) {
          gsap.from("[data-row]", {
            y: 40,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: { trigger: "[data-list]", start: "top 88%" },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [loading] }
  );

  /* Smooth re-flow when filtering */
  useEffect(() => {
    if (loading) return;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!listRef.current || !listRef.current.children.length) return;
    gsap.fromTo(
      listRef.current.children,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: "power3.out",
      }
    );
  }, [filter, loading]);

    if (loading || error || events.length === 0) return null;

  return (
    <section
      ref={root}
      id="events-calendar"
      className="relative scroll-mt-20 bg-section"
    >
      <div className={`${CONTAINER} py-20`}>
        {/* Heading + filters */}
        <div
          data-head-wrap
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <p
              data-head
              className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7a5c14]"
            >
              Calendar of Gatherings
            </p>
            <h2
              data-head
              className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-3xl lg:text-4xl"
            >
              Moments to Look Forward To
            </h2>
            <p
              data-head
              className="mt-3 text-base leading-relaxed text-heading-dark/80"
            >
              Explore the experiences, gatherings, and activities that bring our
              school community together.
            </p>
          </div>

          <div
            data-tabs
            className="-mx-3 overflow-x-auto px-3 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max items-center gap-1 rounded-md bg-white p-1 shadow-sm lg:w-auto">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative whitespace-nowrap rounded-sm px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] transition-all duration-300 sm:text-[11px] ${
                    filter === f
                      ? "bg-primary text-white shadow-sm"
                      : "text-heading-dark/80 hover:text-secondary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Loading / Error / Rows */}
        {loading ? (
          <div className="mt-8 space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-md border border-black/[0.04] bg-white/80"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-8 rounded-md border border-red-200 bg-white p-8 text-center text-sm text-red-600">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-8 rounded-md border border-black/[0.05] bg-white p-10 text-center text-sm text-heading-dark/70">
            No upcoming events found in this category.
          </div>
        ) : (
          <ul
            data-list
            ref={listRef}
            className="mt-8 flex flex-col gap-4 md:mt-10"
          >
            {items.map((e) => (
              <li key={e.id} data-row className="will-change-transform">
                <article className="group relative grid gap-5 overflow-hidden rounded-md border border-black/[0.04] bg-white px-5 py-6 shadow-[0_4px_20px_-16px_rgba(10,33,72,0.3)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-20px_rgba(10,33,72,0.22)] sm:px-7 md:grid-cols-[150px_minmax(0,1fr)_auto] md:items-center md:gap-8 lg:grid-cols-[240px_minmax(0,1fr)_auto] xl:px-8">
                  <span className="absolute left-0 top-0 h-full w-[4px] origin-top scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />

                  {/* Date */}
                  <div className="transition-transform duration-500 ease-out group-hover:translate-x-1">
                    <p className="font-heading text-4xl font-semibold leading-none text-heading-dark md:text-5xl">
                      {e.day}
                    </p>
                    <p className="mt-1 font-heading text-lg font-medium uppercase text-[#7a5c14] md:text-xl">
                      {e.month} {e.year}
                    </p>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-heading-dark/80">
                      {e.weekday} &middot; {e.time}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-[2px] bg-[#f4efd9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#7a5c14]">
                        {e.tag}
                      </span>
                      {e.chronicleCode && (
                        <span className="text-xs font-medium text-heading-dark/65">
                          {e.chronicleCode}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 font-heading text-lg font-semibold leading-snug text-heading-dark transition-colors duration-300 group-hover:text-primary md:text-xl lg:text-[22px]">
                      <Link href={e.href}>{e.title}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-heading-dark/75">
                      {e.description}
                    </p>
                  </div>

                  {/* Action */}
                  <div className="flex flex-col gap-3 md:items-end">
                    <Link
                      href={e.href}
                      className={`group/btn inline-flex w-fit items-center gap-2 rounded-sm px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:shadow-sm ${
                        e.variant === "gold"
                          ? "bg-secondary text-white hover:bg-primary"
                          : "bg-[#ebebe8] text-heading-dark hover:bg-primary hover:text-white"
                      }`}
                    >
                      {e.cta}
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover/btn:translate-x-1"
                      />
                    </Link>
                    <p className="flex items-center gap-1.5 text-[13px] text-heading-dark/75">
                      <MapPin size={12} className="shrink-0 text-secondary" />
                      {e.location}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default EventsCalendar;