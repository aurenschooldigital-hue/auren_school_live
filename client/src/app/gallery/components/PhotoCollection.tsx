"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Hand,
  LayoutGrid,
  Maximize2,
  MapPin,
  RotateCcw,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const CardOne = cloudinary.gallery.collectionOne;
const CardTwo = cloudinary.gallery.collectionTwo;
const CardThree = cloudinary.gallery.collectionThree;
const CardFour = cloudinary.gallery.collectionFour;
const CardFive = cloudinary.gallery.collectionFive;
const CardSix = cloudinary.gallery.collectionSix;
// const CardSeven = cloudinary.gallery.collectionSeven;
// const CardEight = cloudinary.gallery.collectionEight;
// const CardNine = cloudinary.gallery.collectionNine;
// const CardTen = cloudinary.gallery.collectionTen;
// const CardEleven = cloudinary.gallery.collectionEleven;
// const CardTwelve = cloudinary.gallery.collectionTwelve;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Category =
  | "Learning"
  | "Campus"
  | "Student Life"
  | "Sports & Outdoors"
  | "Arts & Creativity"
  | "Celebrations & Events";

type Moment = {
  id: string;
  category: Category;
  kicker: string;
  title: string;
  description: string;
  location: string;
  src: string;
};

const FILTERS: ("All Moments" | Category)[] = [
  "All Moments",
  "Learning",
  "Campus",
  "Student Life",
  "Sports & Outdoors",
  "Arts & Creativity",
];

const MOMENTS: Moment[] = [
  {
    id: "AIS-01",
    category: "Campus",
    kicker: "Campus & Architecture",
    title: "A Space to Discover",
    description:
      "An inspiring learning environment designed to encourage exploration, creativity and a sense of belonging.",
    location: "AUREN Campus",
    src: CardOne,
  },
  {
    id: "AIS-02",
    category: "Learning",
    kicker: "Classroom Learning",
    title: "Curiosity in Action",
    description:
      "Every question opens a new possibility. Discover moments of exploration, participation and meaningful classroom learning.",
    location: "Learning Spaces",
    src: CardTwo,
  },
  {
    id: "AIS-03",
    category: "Arts & Creativity",
    kicker: "Creative Expression",
    title: "Where Ideas Take Shape",
    description:
      "From colours and canvas to music and imagination, creative experiences give every child an opportunity to express individuality.",
    location: "Creative Learning Spaces",
    src: CardThree,
  },
  {
    id: "AIS-04",
    category: "Sports & Outdoors",
    kicker: "Sports & Outdoors",
    title: "The Spirit of Participation",
    description:
      "Moments of movement, teamwork and determination that celebrate physical development, confidence and sportsmanship.",
    location: "Sports & Activity Areas",
    src: CardFour,
  },
  {
    id: "AIS-05",
    category: "Student Life",
    kicker: "Student Life",
    title: "Growing Together",
    description:
      "The friendships, interactions and everyday experiences that make school life meaningful and memorable.",
    location: "Student Community",
    src: CardFive,
  },
  {
    id: "AIS-06",
    category: "Celebrations & Events",
    kicker: "Celebrations & Events",
    title: "Moments to Celebrate",
    description:
      "Special occasions, cultural experiences and shared celebrations that bring the school community together.",
    location: "School Community",
    src: CardSix,
  },
];

/* Default stacked positions */
const slotFor = (depth: number) => {
  if (depth === 0)
    return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
  if (depth === 1)
    return { x: 12, y: -10, scale: 0.98, rotate: 1.8, opacity: 1, zIndex: 20 };
  if (depth === 2)
    return { x: 22, y: -18, scale: 0.95, rotate: -1.5, opacity: 1, zIndex: 10 };
  return { x: 25, y: -20, scale: 0.92, rotate: 0, opacity: 0, zIndex: 0 };
};

/* Fan-out positions on Hover (as seen in Video 1) */
const fanSlotFor = (depth: number) => {
  if (depth === 0)
    return { x: 0, y: 0, scale: 1.01, rotate: 0, opacity: 1, zIndex: 30 };
  if (depth === 1)
    return { x: 38, y: -18, scale: 0.98, rotate: 6.5, opacity: 1, zIndex: 20 };
  if (depth === 2)
    return {
      x: -28,
      y: -22,
      scale: 0.96,
      rotate: -5.5,
      opacity: 1,
      zIndex: 10,
    };
  return { x: 0, y: -30, scale: 0.92, rotate: 0, opacity: 0, zIndex: 0 };
};

const pad2 = (n: number) => String(n).padStart(2, "0");

const PhotoCollection: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stackWrapRef = useRef<HTMLDivElement>(null);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const busyRef = useRef(false);
  const isHoveredRef = useRef(false);
  const mountedRef = useRef(false);
  const detailMountedRef = useRef(false);
  const dragStart = useRef<number | null>(null);

  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Moments");
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const items = useMemo(
    () =>
      filter === "All Moments"
        ? MOMENTS
        : MOMENTS.filter((m) => m.category === filter),
    [filter],
  );
  const current = items[active] ?? items[0];

  /* ---------- Scroll reveals ---------- */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-bar]", {
          y: -30,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-bar]", start: "top 90%" },
        });
        gsap.from("[data-head]", {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 80%" },
        });
        gsap.from("[data-stack]", {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-stack]", start: "top 85%" },
        });
        gsap.from("[data-panel]", {
          x: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-panel]", start: "top 85%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  /* ---------- Position stack ---------- */
  useIsoLayoutEffect(() => {
    const cards = cardEls.current.slice(0, items.length);
    activeRef.current = 0;
    busyRef.current = false;
    isHoveredRef.current = false;
    setActive(0);

    cards.forEach((c, i) => {
      if (!c) return;
      const { zIndex, ...rest } = slotFor(i);
      gsap.killTweensOf(c);
      gsap.set(c, { zIndex, transformOrigin: "50% 100%", ...rest });
    });

    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    gsap.from(
      cards.filter((c, i) => c && i < 3),
      {
        opacity: 0,
        y: 35,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
      },
    );
  }, [items]);

  /* ---------- Detail panel text animates on change ---------- */
  useEffect(() => {
    if (!detailMountedRef.current) {
      detailMountedRef.current = true;
      return;
    }
    if (!panelRef.current) return;
    gsap.fromTo(
      panelRef.current.querySelectorAll("[data-detail]"),
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: "power3.out" },
    );
  }, [active, filter]);

  /* ---------- Lightbox ESC ---------- */
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setLightbox(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox]);

  /* ---------- Hover Fan-out Animation (Video 1) ---------- */
  const onMouseEnter = () => {
    if (busyRef.current) return;
    isHoveredRef.current = true;
    const n = items.length;
    cardEls.current.slice(0, n).forEach((c, i) => {
      if (!c) return;
      const depth = (i - activeRef.current + n) % n;
      if (depth > 2) return;
      const target = fanSlotFor(depth);
      gsap.to(c, {
        ...target,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  };

  const onMouseLeave = () => {
    isHoveredRef.current = false;
    const n = items.length;
    cardEls.current.slice(0, n).forEach((c, i) => {
      if (!c) return;
      const depth = (i - activeRef.current + n) % n;
      const target = slotFor(depth);
      gsap.to(c, {
        ...target,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
    if (stackWrapRef.current) {
      gsap.to(stackWrapRef.current, { rotateX: 0, rotateY: 0, duration: 0.4 });
    }
  };

  /* Subtle 3D tilt tracking */
  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (busyRef.current || !stackWrapRef.current) return;
    const rect = stackWrapRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(stackWrapRef.current, {
      rotateY: x * 6,
      rotateX: -y * 6,
      transformPerspective: 1000,
      duration: 0.25,
      ease: "power1.out",
    });
  };

  /* ---------- Card Navigation ---------- */
  const goTo = (next: number, dir: 1 | -1) => {
    const n = items.length;
    if (n < 2 || busyRef.current || next === activeRef.current) return;
    busyRef.current = true;

    const cur = activeRef.current;
    const cards = cardEls.current;
    const tl = gsap.timeline({
      onComplete: () => {
        busyRef.current = false;
        if (isHoveredRef.current) onMouseEnter();
      },
    });

    if (dir === 1) {
      tl.to(cards[cur], {
        x: 280,
        y: -40,
        rotate: 18,
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      });
    } else {
      tl.set(cards[next], {
        x: -280,
        y: -40,
        rotate: -18,
        opacity: 0,
        zIndex: 40,
      });
    }

    tl.add(
      () => {
        activeRef.current = next;
        setActive(next);
      },
      dir === 1 ? "-=0.2" : 0,
    );

    tl.add(
      () => {
        cards.slice(0, n).forEach((c, i) => {
          if (!c) return;
          const depth = (i - next + n) % n;
          const { zIndex, ...rest } = slotFor(depth);
          gsap.set(c, { zIndex });
          if (dir === 1 && i === cur) {
            gsap.set(c, { ...rest, opacity: 0 });
            gsap.to(c, { opacity: rest.opacity, duration: 0.4, delay: 0.2 });
            return;
          }
          gsap.to(c, {
            ...rest,
            duration: 0.6,
            delay: depth * 0.08,
            ease: "power2.out",
          });
        });
      },
      dir === 1 ? "-=0.1" : 0,
    );
  };

  const next = () => goTo((activeRef.current + 1) % items.length, 1);
  const prev = () =>
    goTo((activeRef.current - 1 + items.length) % items.length, -1);
  const reset = () => goTo(0, -1);

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    if (dx < -50) next();
    else if (dx > 50) prev();
  };

  return (
    <section ref={root} className="relative bg-white">
      {/* Taxonomy Bar */}
      <div data-bar className="border-b border-section-alt bg-section">
        <div
          className={`${CONTAINER} flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between`}
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a5c14]">
              Curated Taxonomy
            </p>
            <p className="font-heading text-xl font-semibold text-heading-dark">
              Explore Our Experiences
            </p>
          </div>

          <div className="-mx-3 overflow-x-auto px-3 [scrollbar-width:none] lg:mx-0 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max items-center gap-1 lg:w-auto">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`whitespace-nowrap rounded-md px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    filter === f
                      ? "bg-primary text-white"
                      : "text-heading-dark/70 hover:text-primary"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <p className="hidden items-center gap-2 text-xs font-medium text-heading-dark/60 xl:flex">
            <LayoutGrid size={13} className="text-secondary" />
            Showing {items.length} Curated Moments
          </p>
        </div>
      </div>

      {/* Heading */}
      <div className={`${CONTAINER} pt-12 md:pt-14 xl:pt-16`}>
        <div
          data-head-wrap
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p
              data-head
              className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              Auren / The Photo Collection
            </p>
            <h2
              data-head
              className="mt-3 font-heading font-semibold leading-[1.08] text-heading-dark text-3xl sm:text-3xl md:text-4xl lg:text-5xl"
            >
              A Collection of Moments<span className="text-secondary">.</span>
            </h2>
            <p
              data-head
              className="mt-4 text-base leading-relaxed text-heading-dark/70"
            >
              Every photograph captures a moment worth remembering. Explore the
              experiences, discoveries, and shared stories that make up life at
              Auren.
            </p>
          </div>

          <p
            data-head
            className="hidden w-fit items-center gap-2 rounded-full border border-section-alt bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-heading-dark/70 shadow-sm md:inline-flex"
          >
            <Hand size={13} className="text-secondary" />
            Hover to fan out · Drag left or right
          </p>
        </div>
      </div>

      {/* Stack & Detail Panel */}
      <div className={`${CONTAINER} pb-16 pt-10`}>
        <div className="grid items-center gap-12 lg:grid-cols-2 xl:gap-20">
          {/* Card Stack Container */}
          <div
            data-stack
            ref={stackWrapRef}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onMouseMove={onMouseMove}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="relative mx-auto w-full max-w-[420px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:max-w-[480px] lg:max-w-[520px]"
            style={{ aspectRatio: "1 / 1.05" }}
          >
            <div className="absolute inset-0">
              {items.map((m, i) => (
                <div
                  key={m.id}
                  ref={(el) => {
                    cardEls.current[i] = el;
                  }}
                  className="absolute inset-0 will-change-transform"
                >
                  <div className="h-full w-full rounded-xl bg-[#faf6ed] p-2.5 shadow-[0_25px_50px_-15px_rgba(10,33,72,0.35)] ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-[0_35px_65px_-15px_rgba(10,33,72,0.45)] sm:p-3">
                    <div className="relative h-full w-full overflow-hidden rounded-lg bg-section-alt">
                      <Image
                        src={m.src}
                        alt={m.title}
                        fill
                        sizes="(min-width:1024px) 520px, 90vw"
                        className="object-cover"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />

                      <span className="absolute right-3.5 top-3.5 rounded bg-primary/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm">
                        Plate {m.id}
                      </span>

                      <div className="absolute bottom-4 left-4 right-12 text-white">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
                          {m.kicker}
                        </p>
                        <p className="mt-1 font-heading text-lg leading-snug sm:text-2xl">
                          {m.title}
                        </p>
                      </div>
                      <Hand
                        size={16}
                        className="absolute bottom-4 right-4 text-white/75"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detail Panel */}
          <div
            data-panel
            ref={panelRef}
            className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_20px_60px_-35px_rgba(10,33,72,0.4)] sm:p-8 xl:p-10"
          >
            <div data-detail className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary">
                {current?.kicker}
              </p>
              <p className="text-sm font-semibold text-primary">
                {pad2(active + 1)} / {pad2(items.length)}
              </p>
            </div>

            <div className="relative mt-3 h-px w-full bg-black/10">
              <span
                className="absolute left-0 top-0 h-px bg-secondary transition-all duration-500"
                style={{ width: `${((active + 1) / items.length) * 100}%` }}
              />
            </div>

            <h3
              data-detail
              className="mt-7 font-heading text-3xl leading-[1.1] text-heading-dark sm:text-4xl xl:text-5xl max-w-lg"
            >
              {current?.title}
            </h3>
            <p
              data-detail
              className="mt-4 max-w-md text-sm leading-relaxed text-heading-dark/70"
            >
              {current?.description}
            </p>

            <div
              data-detail
              className="mt-7 flex items-center gap-3 border-t border-black/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.08em]"
            >
              <span className="flex items-center gap-1.5 text-heading-dark/60">
                <MapPin size={12} />
                {current?.location}
              </span>
              <span className="h-1 w-1 rounded-full bg-black/20" />
              <span className="text-secondary">Plate {current?.id}</span>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photograph"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-white text-primary transition hover:border-primary active:scale-95"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photograph"
                  className="flex h-10 w-12 items-center justify-center rounded-lg bg-primary text-white transition hover:bg-heading-dark active:scale-95"
                >
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.12em]">
                <button
                  type="button"
                  onClick={reset}
                  className="flex items-center gap-1.5 text-heading-dark/60 transition hover:text-primary"
                >
                  <RotateCcw size={12} />
                  Reset stack
                </button>
                <button
                  type="button"
                  onClick={() => setLightbox(true)}
                  className="flex items-center gap-1.5 text-secondary transition hover:text-primary"
                >
                  <Maximize2 size={12} />
                  View large
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && current && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-heading-dark/95 p-4 sm:p-10"
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightbox(false)}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-primary sm:right-8 sm:top-8"
          >
            <X size={20} />
          </button>
          <div
            className="relative h-full max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={current.src}
              alt={current.title}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoCollection;
