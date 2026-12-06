"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Link2,
  Mail,
  MapPin,
} from "lucide-react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";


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

interface OneNewsEventResponse {
  success?: boolean;
  message?: string;
  data?: RawNewsEvent;
}

interface AllNewsEventsResponse {
  success?: boolean;
  data?: RawNewsEvent[];
}

const formatFullDate = (
  rawDate?: string | Date | null,
  timeZone = "Asia/Kolkata"
) => {
  if (!rawDate) return "";
  const d = new Date(rawDate);
  if (Number.isNaN(d.getTime())) return String(rawDate);
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone,
  }).format(d);
};

const estimateReadTime = (text: string) => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.ceil(words / 180));
  return `${mins} min read`;
};

const NewsEventDetailPage = () => {
  const params = useParams();
  const id = String(params?.id || "");

  const [item, setItem] = useState<RawNewsEvent | null>(null);
  const [related, setRelated] = useState<RawNewsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;

    const loadData = async () => {
      setLoading(true);
      setError("");
try {
  const oneCfg = SummaryApi.getNewsEventById(id);

  const [oneRes, allRes] = await Promise.all([
    api.get(oneCfg.url),
    api.get(SummaryApi.getAllNewsEvents.url).catch(() => null),
  ]);

  const oneJson: OneNewsEventResponse = oneRes.data;

  if (oneJson.success === false || !oneJson.data) {
    throw new Error(oneJson.message || "Event / article not found");
  }

  let allList: RawNewsEvent[] = [];

  if (allRes) {
    const allJson: AllNewsEventsResponse = allRes.data;
    allList = Array.isArray(allJson.data) ? allJson.data : [];
  }

  if (active) {
    setItem(oneJson.data);

    setRelated(
      allList
        .filter(
          (entry) =>
            String(entry._id || entry.id) !== id &&
            (!entry.status || entry.status === "Published")
        )
        .slice(0, 3)
    );
  }
} catch (err: unknown) {
  if (active) {
    setError(
      err instanceof Error ? err.message : "Failed to load details"
    );
  }
} finally {
  if (active) setLoading(false);
}
    };

    loadData();
    return () => {
      active = false;
    };
  }, [id]);

  const paragraphs = useMemo(() => {
    if (!item?.synopsis) return [];
    const blocks = item.synopsis
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);
    return blocks.length > 0 ? blocks : [item.synopsis];
  }, [item]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const shareUrl =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.href)
      : "";
  const shareTitle = encodeURIComponent(item?.headline || "AUREN Event");

  if (loading) {
    return (
      <main className="min-h-[70vh] bg-section py-20">
        <div className={`${CONTAINER} max-w-5xl space-y-6`}>
          <div className="h-6 w-48 animate-pulse rounded bg-black/5" />
          <div className="h-12 w-3/4 animate-pulse rounded bg-black/5" />
          <div className="h-[380px] w-full animate-pulse rounded-md bg-black/5" />
        </div>
      </main>
    );
  }

  if (error || !item) {
    return (
      <main className="min-h-[70vh] bg-section py-20">
        <div className={`${CONTAINER} text-center`}>
          <p className="font-heading text-2xl font-semibold text-heading-dark">
            {error || "Story not found"}
          </p>
          <Link
            href="/events-news"
            className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-white"
          >
            <ArrowLeft size={15} /> Back to Events &amp; News
          </Link>
        </div>
      </main>
    );
  }

  const title = item.headline || "Event Details";
  const classifications =
    Array.isArray(item.entryClassification) && item.entryClassification.length > 0
      ? item.entryClassification
      : ["Campus & Events"];
  const primaryCategory = classifications[0];
  const dateStr = formatFullDate(
    item.eventDate || item.publishedAt || item.createdAt,
    item.timezone || "Asia/Kolkata"
  );
  const timeStr = item.eventTime || "";
  const locationStr = item.campusLocation || "";
  const heroImage = item.primaryMedia?.url || "";
  const leadParagraph = paragraphs[0] || "";
  const bodyParagraphs = paragraphs.slice(1);

  return (
    <main className="bg-section text-heading-dark">
      {/* Top Article / Event Intro (Inherits global site header from layout) */}
      <section className="pt-10 pb-10 md:pt-14 md:pb-12">
        <div className={CONTAINER}>
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-heading-dark/60">
            <Link href="/" className="transition-colors hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/events-news"
              className="transition-colors hover:text-primary"
            >
              Events &amp; News
            </Link>
            <span>/</span>
            <span className="max-w-[260px] truncate text-[#7a5c14]">
              {primaryCategory}
            </span>
          </div>

          {/* Headline */}
          <div className="mt-6 max-w-4xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {classifications.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[2px] bg-[#f4efd9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#7a5c14]"
                >
                  {tag}
                </span>
              ))}
              {item.chronicleCode && (
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-heading-dark/60">
                  {item.chronicleCode}
                </span>
              )}
            </div>

            <h1 className="font-heading text-3xl font-semibold leading-tight text-heading-dark md:text-4xl lg:text-5xl">
              {title}
            </h1>

            {leadParagraph && (
              <p className="mt-4 text-base leading-relaxed text-heading-dark/80 md:text-lg">
                {leadParagraph}
              </p>
            )}

            {/* Meta row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-heading-dark/70">
              {dateStr && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#7a5c14]" />
                  {dateStr}
                </span>
              )}
              {timeStr && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} className="text-[#7a5c14]" />
                  {timeStr}
                </span>
              )}
              {locationStr && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[#7a5c14]" />
                  {locationStr}
                </span>
              )}
              <span className="font-semibold text-[#7a5c14]">
                {estimateReadTime(item.synopsis || title)}
              </span>
            </div>
          </div>

          {/* Hero Image */}
          {heroImage && (
            <div className="relative mt-8 flex w-full justify-center overflow-hidden rounded-md border border-black/[0.06] bg-white shadow-sm">
              <Image
                src={heroImage}
                alt={item.primaryMedia?.originalFilename || title}
                width={0}
                height={0}
                sizes="100vw"
                unoptimized
                priority
                className="block h-auto w-auto max-w-full"
              />
            </div>
          )}
        </div>
      </section>

      {/* Main 2-Column Body + Sticky Sidebar */}
      <section className="pb-20">
        <div className={CONTAINER}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            {/* Left Column */}
            <article className="space-y-8">
              <div id="overview" className="scroll-mt-24">
                <div className="mb-3 h-[2px] w-8 bg-secondary" />
                <h2 className="font-heading text-2xl font-semibold text-heading-dark md:text-[26px]">
                  Event &amp; Story Overview
                </h2>

                <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-heading-dark/85">
                  {(bodyParagraphs.length > 0 ? bodyParagraphs : paragraphs).map(
                    (p, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {p}
                      </p>
                    )
                  )}
                </div>
              </div>

              {(dateStr || timeStr || locationStr) && (
                <div
                  id="details"
                  className="scroll-mt-24 rounded-md border border-black/[0.05] bg-[#f4f1e8] p-6 md:p-8"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#7a5c14]">
                    Schedule &amp; Venue
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {dateStr && (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-heading-dark/60">
                          Date
                        </p>
                        <p className="mt-1 font-heading text-lg font-semibold text-heading-dark">
                          {dateStr}
                        </p>
                      </div>
                    )}
                    {timeStr && (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-heading-dark/60">
                          Time
                        </p>
                        <p className="mt-1 font-heading text-lg font-semibold text-heading-dark">
                          {timeStr}
                        </p>
                      </div>
                    )}
                    {locationStr && (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-heading-dark/60">
                          Location
                        </p>
                        <p className="mt-1 font-heading text-lg font-semibold text-heading-dark">
                          {locationStr}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Back link */}
              <div className="border-t border-black/[0.08] pt-4">
                <Link
                  href="/events-news"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary transition-colors hover:text-secondary"
                >
                  <ArrowLeft size={14} /> Back to All Events &amp; Stories
                </Link>
              </div>
            </article>

            {/* Right Sticky Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-md border border-black/[0.06] bg-[#f7f5ee] p-6 shadow-xs">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#7a5c14]">
                  In This Article
                </p>
                <div className="mt-3 h-px w-full bg-black/[0.08]" />
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href="#overview"
                      className="block text-xs font-medium text-heading-dark/80 transition-colors hover:text-primary"
                    >
                      Event &amp; Story Overview
                    </a>
                  </li>
                  {(dateStr || timeStr || locationStr) && (
                    <li>
                      <a
                        href="#details"
                        className="block text-xs font-medium text-heading-dark/80 transition-colors hover:text-primary"
                      >
                        Schedule &amp; Venue
                      </a>
                    </li>
                  )}
                </ul>

                {/* {item.syndication?.enablePublicRSVP && (
                  <div className="mt-6">
                    <Link
                      href="/enquiry"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-secondary px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-primary"
                    >
                      Register Attendance <ArrowRight size={13} />
                    </Link>
                  </div>
                )} */}

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.22em] text-[#7a5c14]">
                  Share This Story
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-black/[0.08] bg-white px-3 py-2 text-[11px] font-medium text-heading-dark transition hover:border-primary hover:text-primary"
                  >
                    {copied ? <Check size={12} /> : <Link2 size={12} />}
                    {copied ? "Copied" : "Copy Link"}
                  </button>

                  <a
                    href={`mailto:?subject=${shareTitle}&body=${shareUrl}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-black/[0.08] bg-white px-3 py-2 text-[11px] font-medium text-heading-dark transition hover:border-primary hover:text-primary"
                  >
                    <Mail size={12} /> Email
                  </a>

                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-black/[0.08] bg-white px-3 py-2 text-[11px] font-medium text-heading-dark transition hover:border-primary hover:text-primary"
                  >
                    Facebook
                  </a>

                  <a
                    href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-black/[0.08] bg-white px-3 py-2 text-[11px] font-medium text-heading-dark transition hover:border-primary hover:text-primary"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom: Continue Exploring */}
      {related.length > 0 && (
        <section className="border-t border-black/[0.06] bg-white py-14">
          <div className={CONTAINER}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]">
                  What&apos;s Next
                </p>
                <h2 className="mt-1.5 font-heading text-2xl font-semibold text-heading-dark md:text-3xl">
                  Continue Exploring
                </h2>
              </div>
              <Link
                href="/events-news"
                className="text-[11px] font-semibold uppercase tracking-[0.14em] text-heading-dark/70 hover:text-primary"
              >
                View all stories &rarr;
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((rel) => {
                const relId = String(rel._id || rel.id);
                const relTitle = rel.headline || "Event";
                const relImg = rel.primaryMedia?.url || "";
                const relCat = rel.entryClassification?.[0] || "Campus";
                const relDesc = rel.synopsis || "";

                return (
                  <Link
                    key={relId}
                    href={`/events-news/${relId}`}
                    className="group flex flex-col overflow-hidden rounded-md border border-black/[0.06] bg-section transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eab308]">
                      {relImg && (
                        <Image
                          src={relImg}
                          alt={relTitle}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a5c14]">
                        {relCat}
                      </p>
                      <h3 className="mt-2 line-clamp-2 font-heading text-lg font-semibold leading-snug text-heading-dark group-hover:text-primary">
                        {relTitle}
                      </h3>
                      {relDesc && (
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-heading-dark/75">
                          {relDesc}
                        </p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                        Read More <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default NewsEventDetailPage;