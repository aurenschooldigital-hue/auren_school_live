"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { RefreshCw, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SafeImage from "@/components/ui/SafeImage";
import {
  fetchAllActiveGalleries,
  getImageOrientation,
  type Gallery,
} from "@/services/galleryService";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Same container as Header / Footer */
const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Frame = {
  src: string;
  category: string;
  title: string;
  date: string;
  ratio: string;
};

const COLUMN_COUNT = 4;
const MIN_PER_COLUMN = 6;

/* Used only for old images whose orientation is unknown */
const LEGACY_RATIOS = ["3 / 4", "4 / 3", "4 / 5", "3 / 2", "1 / 1", "3 / 5"];

/* Real card sizes: portrait 250x340, landscape 340x250 */
const PORTRAIT_RATIO = "250 / 340";
const LANDSCAPE_RATIO = "340 / 250";

const buildColumns = (frames: Frame[]): Frame[][] => {
  if (!frames.length) return [];

  return Array.from({ length: COLUMN_COUNT }, (_, c) => {
    let col = frames.filter((_, i) => i % COLUMN_COUNT === c);

    if (col.length === 0) col = [frames[c % frames.length]];

    const out = [...col];

    while (out.length < MIN_PER_COLUMN) {
      out.push(...col);
    }

    return out;
  });
};
const COLUMN_CFG: { dir: "up" | "down"; duration: number }[] = [
  { dir: "up", duration: 50 },
  { dir: "down", duration: 60 },
  { dir: "up", duration: 45 },
  { dir: "down", duration: 55 },
];
/* responsive: 2 columns on mobile, 3 on md, 4 on lg */
const COLUMN_VISIBILITY = ["", "", "hidden md:block", "hidden lg:block"];

const MASK =
  "[mask-image:linear-gradient(to_bottom,transparent,black_7%,black_93%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_7%,black_93%,transparent)] motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]";

/* ------------------------------------------------------------------ */
/*  Skeleton shown while the gallery data is being fetched             */
/* ------------------------------------------------------------------ */
const SKELETON_COLUMNS: string[][] = [
  [PORTRAIT_RATIO, LANDSCAPE_RATIO, PORTRAIT_RATIO, LANDSCAPE_RATIO],
  [LANDSCAPE_RATIO, PORTRAIT_RATIO, LANDSCAPE_RATIO, PORTRAIT_RATIO],
  [PORTRAIT_RATIO, LANDSCAPE_RATIO, LANDSCAPE_RATIO, PORTRAIT_RATIO],
  [LANDSCAPE_RATIO, PORTRAIT_RATIO, PORTRAIT_RATIO, LANDSCAPE_RATIO],
];

const SK = "bg-black/[0.07] motion-reduce:animate-none";

const JournalSkeleton: React.FC = () => (
  <section
    className="relative bg-white"
    role="status"
    aria-busy="true"
    aria-label="Loading gallery"
  >
    <div className={`${CONTAINER} pt-10 pb-20`}>
      {/* Heading */}
      <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="animate-pulse motion-reduce:animate-none">
          <div className={`h-2.5 w-44 rounded ${SK}`} />
          <div className={`mt-3 h-8 w-60 rounded md:h-10 md:w-80 ${SK}`} />
        </div>
        <div className="hidden w-full max-w-sm animate-pulse space-y-2 motion-reduce:animate-none md:block">
          <div className={`ml-auto h-2.5 w-full rounded ${SK}`} />
          <div className={`ml-auto h-2.5 w-4/5 rounded ${SK}`} />
          <div className={`ml-auto h-2.5 w-3/5 rounded ${SK}`} />
        </div>
      </div>

      {/* Columns */}
      <div
        className={`relative h-[700px] overflow-hidden md:h-[820px] xl:h-[920px] 2xl:h-[980px] ${MASK}`}
      >
        <div className="grid h-full grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {SKELETON_COLUMNS.map((ratios, ci) => (
            <div
              key={ci}
              className={`h-full overflow-hidden ${COLUMN_VISIBILITY[ci]}`}
            >
              {ratios.map((ratio, i) => (
                <div key={i} className="pb-3 md:pb-4">
                  <div className="animate-pulse overflow-hidden rounded-lg bg-section-alt motion-reduce:animate-none">
                    <div
                      className="w-full bg-black/[0.07]"
                      style={{ aspectRatio: ratio }}
                    />
                    <div className="space-y-2 px-3 py-3">
                      <div className={`h-2 w-1/3 rounded ${SK}`} />
                      <div className={`h-3 w-2/3 rounded ${SK}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const VisualJournal: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const tweens = useRef<(gsap.core.Tween | undefined)[]>([]);
  const [open, setOpen] = useState<Frame | null>(null);
  const [frames, setFrames] = useState<Frame[]>([]);
  const [loading, setLoading] = useState(true);
  const columns = React.useMemo(() => buildColumns(frames), [frames]);

  useEffect(() => {
    let alive = true;

    const loadFrames = async () => {
      try {
        const allGalleries = await fetchAllActiveGalleries();

        const mapped: Frame[] = allGalleries
          .flatMap((g: Gallery) =>
            (g.images ?? [])
              .filter((img) => Boolean(img.url))
              .map((img) => ({
                img,
                src: img.url,
                category: Array.isArray(img.tag)
                  ? img.tag.join(", ")
                  : img.tag || "Gallery",
                title: g.title,
                date: new Date(
                  img.uploadedAt || g.createdAt || Date.now(),
                ).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                }),
              })),
          )
          .map(({ img, ...frame }, i) => {
            const orientation = getImageOrientation(img);
            const ratio =
              orientation === "portrait"
                ? PORTRAIT_RATIO
                : orientation === "landscape"
                  ? LANDSCAPE_RATIO
                  : LEGACY_RATIOS[i % LEGACY_RATIOS.length];

            return { ...frame, ratio };
          });

        if (alive) {
          setFrames(mapped);
        }
      } catch (error) {
        console.error("Gallery fetch failed:", error);
        if (alive) {
          setFrames([]);
        }
      } finally {
        if (alive) setLoading(false);
      }
    };

    loadFrames();

    return () => {
      alive = false;
    };
  }, []);

  useGSAP(
    () => {
      tweens.current = [];
      if (!columns.length) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head]", {
          y: 36,
          opacity: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });

        gsap.from("[data-col]", {
          y: 120,
          opacity: 0,
          duration: 1.4,
          stagger: 0.15,
          ease: "expo.out",
          scrollTrigger: { trigger: viewportRef.current, start: "top 85%" },
        });

        /* infinite vertical loops */
        gsap.utils.toArray<HTMLElement>("[data-track]").forEach((track, i) => {
          const cfg = COLUMN_CFG[i];
          const tw = gsap.fromTo(
            track,
            { yPercent: cfg.dir === "up" ? 0 : -50 },
            {
              yPercent: cfg.dir === "up" ? -50 : 0,
              duration: cfg.duration,
              ease: "none",
              repeat: -1,
            },
          );
          tweens.current[i] = tw;

          /* only run while the section is on screen */
          ScrollTrigger.create({
            trigger: viewportRef.current,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? tw.resume() : tw.pause()),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [columns], revertOnUpdate: true },
  );

  /* hover a column → only that column eases to a stop */
  const slow = (i: number) =>
    tweens.current[i] &&
    gsap.to(tweens.current[i], {
      timeScale: 0,
      duration: 0.7,
      ease: "power2.out",
      overwrite: true,
    });
  const resume = (i: number) =>
    tweens.current[i] &&
    gsap.to(tweens.current[i], {
      timeScale: 1,
      duration: 0.9,
      ease: "power2.inOut",
      overwrite: true,
    });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /* while the data is loading: skeleton. After loading with no images: hide */
  if (loading) return <JournalSkeleton />;
  if (frames.length === 0) return null;

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} pt-10 pb-20`}>
        {/* Heading */}
        <div
          data-head-wrap
          className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p
              data-head
              className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
            >
              Comprehensive Monograph
            </p>
            <h2
              data-head
              className="mt-2 font-heading font-semibold text-2xl sm:text-2xl md:text-3xl lg:text-4xl text-heading-dark"
            >
              The Visual Journal
            </h2>
          </div>
          <p
            data-head
            className="max-w-sm text-xs leading-relaxed text-heading-dark/80 md:text-right"
          >
            Click any frame to launch the high-resolution lightbox with complete
            curatorial provenance, technical details, and archival notes.
          </p>
        </div>

        {/* Masonry viewport */}
        <div
          ref={viewportRef}
          className={`relative h-[700px] overflow-hidden md:h-[820px] xl:h-[920px] 2xl:h-[980px] motion-reduce:h-auto ${MASK}`}
        >
          <div className="grid h-full grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 motion-reduce:h-auto">
            {columns.map((col, ci) => (
              <div
                key={ci}
                data-col
                onMouseEnter={() => slow(ci)}
                onMouseLeave={() => resume(ci)}
                className={`h-full overflow-hidden motion-reduce:h-auto ${COLUMN_VISIBILITY[ci]}`}
              >
                <div data-track>
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      aria-hidden={copy === 1}
                      className={copy === 1 ? "motion-reduce:hidden" : ""}
                    >
                      {col.map((f, i) => (
                        <div key={`${copy}-${i}`} className="pb-3 md:pb-4">
                          <button
                            type="button"
                            tabIndex={copy === 1 ? -1 : 0}
                            onClick={() => setOpen(f)}
                            className="group block w-full text-left"
                          >
                            <div className="overflow-hidden rounded-lg bg-section-alt shadow-[0_6px_20px_-14px_rgba(10,33,72,0.5)] transition-shadow duration-500 group-hover:shadow-[0_24px_40px_-22px_rgba(10,33,72,0.55)]">
                              <div
                                className="relative w-full overflow-hidden"
                                style={{ aspectRatio: f.ratio }}
                              >
                                {/* image placeholder: visible until the photo paints over it */}
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-0 animate-pulse bg-black/[0.07] motion-reduce:animate-none"
                                />
                                <SafeImage
                                  src={f.src}
                                  alt={f.title}
                                  fill
                                  sizes="(min-width:1280px) 320px, (min-width:768px) 33vw, 50vw"
                                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                                />
                              </div>
                              <div className="flex items-end justify-between gap-2 px-3 py-3">
                                <div className="min-w-0">
                                  <p className="truncate text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7a5c14]">
                                    {f.category}
                                  </p>
                                  <p className="mt-0.5 truncate text-[13px] font-semibold text-heading-dark">
                                    {f.title}
                                  </p>
                                </div>
                                <span className="shrink-0 text-[10px] text-heading-dark/50">
                                  {f.date}
                                </span>
                              </div>
                            </div>
                          </button>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox (portal to body: always above header / transforms) */}
      {open &&
        createPortal(
          <div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-heading-dark/95 p-4 sm:p-10"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-primary sm:right-8 sm:top-8"
            >
              <X size={20} />
            </button>

            <div
              className="relative flex min-h-[160px] min-w-[160px] max-w-full items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* loading spinner: sits behind the photo, hidden once it paints */}
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-white/60"
              >
                <RefreshCw size={26} className="animate-spin" />
              </span>
              <Image
                src={open.src}
                alt={open.title}
                width={0}
                height={0}
                unoptimized
                sizes="100vw"
                className="relative block h-auto max-h-[60vh] w-auto max-w-[92vw] object-contain lg:max-w-4xl"
              />
            </div>

            <div
              className="text-center text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-secondary">
                {open.category} · {open.date}
              </p>
              <p className="mt-1 font-heading text-2xl">{open.title}</p>
            </div>
          </div>,
          document.body,
        )}

      {/* Discover More Button */}
      <div className="mt-6 flex justify-center px-3 pb-8 sm:mt-10 sm:pb-12">
        <button
          type="button"
          className="group flex w-full max-w-[360px] items-center justify-center gap-2 rounded-md bg-primary/90 px-3 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:shadow-xl sm:w-auto sm:gap-3 sm:px-6 sm:py-4"
        >
          <RefreshCw
            size={18}
            className="shrink-0 text-[#c49a3a] transition-transform duration-500 group-hover:rotate-180"
          />

          <span className="whitespace-nowrap text-xs sm:text-sm">
            Discover More Moments
          </span>

          <span className="shrink-0 rounded-sm bg-secondary px-1.5 py-1 text-[9px] font-semibold tracking-wide text-yellow-800 sm:px-2 sm:text-[10px] sm:tracking-wider">
            60+ in Archive
          </span>
        </button>
      </div>
    </section>
  );
};

export default VisualJournal;