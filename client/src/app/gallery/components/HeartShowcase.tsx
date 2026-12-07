"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* Same canvas classes for the real heart and its skeleton, so nothing jumps */
const HEART_CANVAS =
  "relative mx-auto aspect-[7/8] w-full max-w-[1200px] select-none sm:aspect-[11/8] sm:w-[min(100%,1200px,calc((100svh_-_9rem)*1.375))]";

const CARD_WIDTH = "w-[27%] sm:w-[19%] lg:w-[17%] xl:w-[16%]";

/* Bottom V-shape card (y ~ 85) flip aagaama irukka Z-Index matum increase pannirukom */
const ACTIVE_Z = 1000;
const HOVER_Z = 900;
const SHADOW_REST = "0 10px 25px -8px rgba(0,0,0,0.3)";
const SHADOW_RAISED = "0 25px 45px -12px rgba(0,0,0,0.45)";

/* hover is ignored while cards are travelling (spread / reset) */
const LOCK_MS = 900;

/* module-level, so the purity lint rule does not see an impure call in render */
const nowMs = () => performance.now();

type Photo = {
  src: string;
  portrait: boolean;
};

/* Classic parametric heart curve */
const heartPoint = (t: number) => ({
  x: 16 * Math.pow(Math.sin(t), 3),
  y:
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t),
});

/*
  Fewer but BIGGER cards:
  - outer ring traces the heart outline (this is what makes the shape read clearly)
  - middle ring fills the body
  - tiny inner ring plugs the centre/bottom so there are no holes
*/
const RINGS = [
  { count: 18, scale: 1.0, offset: 0.17 },
  { count: 10, scale: 0.56, offset: 0.3 },
  { count: 4, scale: 0.2, offset: 0.6 },
];

type Polaroid = {
  id: number;
  x: number;
  y: number;
  rot: number;
  src: string;
  portrait: boolean;
};

/*
  Every third slot prefers a portrait photo, the rest prefer landscape.
  The frame always follows the photo's REAL orientation, so a cropped
  250x340 / 340x250 image is never stretched or re-cropped.
  If one orientation is missing, the other fills the slot.
*/
const createPolaroids = (photos: Photo[]): Polaroid[] => {
  if (!photos.length) return [];

  const portraits = photos.filter((p) => p.portrait);
  const landscapes = photos.filter((p) => !p.portrait);
  let pi = 0;
  let li = 0;

  const pick = (wantPortrait: boolean): Photo => {
    const usePortrait = wantPortrait
      ? portraits.length > 0
      : landscapes.length === 0;

    if (usePortrait) return portraits[pi++ % portraits.length];
    return landscapes[li++ % landscapes.length];
  };

  return RINGS.flatMap((ring, ringIndex) =>
    Array.from({ length: ring.count }, (_, i) => {
      const n = RINGS.slice(0, ringIndex).reduce(
        (total, previousRing) => total + previousRing.count,
        i,
      );

      const t = (i / ring.count) * Math.PI * 2 + ring.offset;
      const p = heartPoint(t);
      const photo = pick(n % 3 === 0);

      return {
        id: n,
        x: Math.round((50 + (p.x / 16) * ring.scale * 38) * 100) / 100,
        y:
          Math.round((50 - ((p.y + 2.5) / 14.5) * ring.scale * 31) * 100) / 100,
        rot: (((n * 37) % 15) - 7) * 1.5,
        src: photo.src,
        portrait: photo.portrait,
      };
    }),
  ).filter((p) => !(Math.abs(p.x - 50) < 4 && p.y < 38));
};

/* Same heart layout, built from placeholder photos (deterministic, SSR safe) */
const SKELETON_POLAROIDS = createPolaroids([
  { src: "", portrait: true },
  { src: "", portrait: false },
]);

/* ------------------------------------------------------------------ */
/*  Skeleton: the exact heart shape, shown while the data is loading   */
/* ------------------------------------------------------------------ */
const HeartSkeleton: React.FC = () => (
  <section
    className="relative overflow-hidden bg-white py-20"
    role="status"
    aria-busy="true"
    aria-label="Loading gallery"
  >
    <div className={CONTAINER}>
      <div className={`pointer-events-none ${HEART_CANVAS}`}>
        {SKELETON_POLAROIDS.map((p) => (
          <div
            key={p.id}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${CARD_WIDTH}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              zIndex: Math.round(p.y),
            }}
          >
            <div
              className="rounded-sm bg-white p-[5%] pb-[14%] shadow-[0_10px_25px_-8px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
              style={{ transform: `rotate(${p.rot}deg)` }}
            >
              <div
                className={`w-full animate-pulse rounded-[2px] bg-slate-200 motion-reduce:animate-none ${
                  p.portrait ? "aspect-[250/340]" : "aspect-[340/250]"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HeartShowcase: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const heartWrapRef = useRef<HTMLDivElement>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [openSrc, setOpenSrc] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  const prevActiveRef = useRef<number | null>(null);
  const polaroids = useMemo(() => createPolaroids(photos), [photos]);
  const hasPhotos = photos.length > 0;
  const isSpread = useRef(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTap = useRef<{ id: number; t: number } | null>(null);
  const hoverLockUntil = useRef(0);

  const selectCard = (id: number | null) => {
    activeRef.current = id;
    setActiveId(id);
  };

  const spreadPhotos = () => {
    const wrap = heartWrapRef.current;
    if (!wrap || isSpread.current) return;
    isSpread.current = true;
    hoverLockUntil.current = nowMs() + LOCK_MS;

    const items = gsap.utils.toArray<HTMLElement>("[data-pol-item]", wrap);
    const pols = gsap.utils.toArray<HTMLElement>("[data-pol]", wrap);
    const isMobile = window.innerWidth < 640;

    const grow = isMobile ? 1.04 : 1.06;
    const pushX = isMobile ? 0 : 7;
    const pushY = 4;

    const target = (el: HTMLElement) => {
      const dx = Number(el.dataset.x) - 50;
      const dy = Number(el.dataset.y) - 50;
      const dist = Math.hypot(dx, dy) || 1;
      // stronger push for centre cards, softer for side cards
      const inner = 1 - Math.min(dist / 40, 1);
      const boost = 1 + inner * 1.2;
      return {
        x: 50 + dx * grow + (dx / dist) * pushX * boost,
        y: 50 + dy * grow + (dy / dist) * pushY * boost,
      };
    };

    gsap.to(items, {
      left: (_i, el) => `${target(el).x}%`,
      top: (_i, el) => `${target(el).y}%`,
      duration: 0.8,
      ease: "power3.out",
      stagger: { each: 0.01, from: "center" },
      overwrite: "auto",
    });

    gsap.to(pols, {
      rotation: (_i, el) => {
        const isActive = Number(el.dataset.id) === activeRef.current;
        return Number(el.dataset.rot) * (isActive ? 0.3 : 0.45);
      },
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  useEffect(() => {
    let alive = true;

    const loadPhotos = async () => {
      try {
        const allGalleries = await fetchAllActiveGalleries();

        const mappedPhotos: Photo[] = allGalleries.flatMap((gallery: Gallery) =>
          (gallery.images ?? [])
            .filter((img) => typeof img.url === "string" && img.url.trim() !== "")
            .map((img) => ({
              src: img.url,
              // unknown (old data) falls back to landscape
              portrait: getImageOrientation(img) === "portrait",
            })),
        );

        if (alive) {
          setPhotos(mappedPhotos);
        }
      } catch (error) {
        console.error("Heart gallery fetch failed:", error);
        if (alive) {
          setPhotos([]);
        }
      } finally {
        if (alive) setLoading(false);
      }
    };

    loadPhotos();

    return () => {
      alive = false;
    };
  }, []);

  /* clear the pending reset timer on unmount */
  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  /* Escape: closes the lightbox first, otherwise clears the selected card */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (openSrc) setOpenSrc(null);
      else if (activeRef.current !== null) selectCard(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openSrc]);

  /* selected card stays raised; the previous one settles back */
  useEffect(() => {
    /* nothing selected before and now: skip, so the first render never
       fights the bloom / rotation set-up animations */
    if (prevActiveRef.current === null && activeId === null) return;
    prevActiveRef.current = activeId;

    const wrap = heartWrapRef.current;
    if (!wrap) return;

    gsap.utils.toArray<HTMLElement>("[data-pol]", wrap).forEach((el) => {
      const isActive = Number(el.dataset.id) === activeId;
      const baseRot = Number(el.dataset.rot);
      const spread = isSpread.current;

      gsap.to(el, {
        scale: isActive ? 1.15 : 1,
        rotation: isActive ? baseRot * 0.3 : spread ? baseRot * 0.45 : baseRot,
        boxShadow: isActive ? SHADOW_RAISED : SHADOW_REST,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }, [activeId]);

  /* click / tap outside the cards clears the selection */
  useEffect(() => {
    if (activeId === null) return;

    const onDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("[data-pol-item]")) selectCard(null);
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown, { passive: true });
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [activeId]);

  const resetPhotos = () => {
    const wrap = heartWrapRef.current;
    if (!wrap) return;
    isSpread.current = false;
    hoverLockUntil.current = nowMs() + LOCK_MS;

    const items = gsap.utils.toArray<HTMLElement>("[data-pol-item]", wrap);
    const pols = gsap.utils.toArray<HTMLElement>("[data-pol]", wrap);

    gsap.to(items, {
      left: (_i, el) => `${el.dataset.x}%`,
      top: (_i, el) => `${el.dataset.y}%`,
      duration: 0.75,
      ease: "power3.inOut",
      stagger: { each: 0.008, from: "edges" },
      overwrite: "auto",
    });

    gsap.to(pols, {
      rotation: (_i, el) => {
        const isActive = Number(el.dataset.id) === activeRef.current;
        return Number(el.dataset.rot) * (isActive ? 0.3 : 1);
      },
      duration: 0.75,
      ease: "power3.inOut",
      overwrite: "auto",
    });
  };

  const handleEnter = () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    spreadPhotos();
  };

  const handleLeave = () => {
    // small delay so moving the cursor through gaps between cards does not flicker
    resetTimer.current = setTimeout(resetPhotos, 200);
  };

  useGSAP(
    () => {
      if (!hasPhotos) return;
      const mm = gsap.matchMedia();

      gsap.utils.toArray<HTMLElement>("[data-pol]").forEach((el) => {
        gsap.set(el, { rotation: Number(el.dataset.rot) });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* Bloom outward from the centre on scroll */
        gsap.from("[data-pol-item]", {
          scale: 0.2,
          opacity: 0,
          y: 40,
          duration: 1.1,
          ease: "back.out(1.4)",
          stagger: { each: 0.03, from: "center" },
          /* run once; ScrollTrigger.refresh() must never replay the bloom */
          clearProps: "opacity,scale,y",
          scrollTrigger: {
            trigger: heartWrapRef.current,
            start: "top 80%",
            once: true,
          },
        });

        /* Gentle float */
        gsap.to(heartWrapRef.current, {
          y: -8,
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [hasPhotos], revertOnUpdate: true },
  );

  /* raise one card above its neighbours */
  const raiseCard = (el: HTMLElement, baseRot: number) => {
    const item = el.parentElement;
    const isActive = Number(el.dataset.id) === activeRef.current;
    if (item) {
      item.style.zIndex = String(isActive ? ACTIVE_Z : HOVER_Z);
      /* hovered card must always be fully opaque */
      gsap.set(item, { opacity: 1 });
    }
    el.dataset.raised = "1";

    gsap.to(el, {
      scale: 1.15,
      rotation: baseRot * 0.3,
      boxShadow: SHADOW_RAISED,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  /* hover: ignored while cards are moving (spread / reset) */
  const onCardEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    baseRot: number,
  ) => {
    if (nowMs() < hoverLockUntil.current) return;
    raiseCard(e.currentTarget, baseRot);
  };

  /* after the cards settle, the card under the cursor raises on the first move */
  const onCardMove = (
    e: React.MouseEvent<HTMLDivElement>,
    baseRot: number,
  ) => {
    const el = e.currentTarget;
    if (nowMs() < hoverLockUntil.current) return;
    if (el.dataset.raised === "1") return;
    raiseCard(el, baseRot);
  };

  /* leave: selected card keeps its raised look and its place in front */
  const onCardLeave = (
    e: React.MouseEvent<HTMLDivElement>,
    baseRot: number,
  ) => {
    const el = e.currentTarget;
    const item = el.parentElement;
    const isActive = Number(el.dataset.id) === activeRef.current;
    el.dataset.raised = "0";

    if (item) {
      item.style.zIndex = String(
        isActive ? ACTIVE_Z : Number(el.dataset.z || 1),
      );
    }

    gsap.to(el, {
      scale: isActive ? 1.15 : 1,
      rotation: isActive ? baseRot * 0.3 : baseRot,
      boxShadow: isActive ? SHADOW_RAISED : SHADOW_REST,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  /* single click / tap: bring the card to the front.
     quick second click / tap: open the photo */
  const handleItemClick = (p: Polaroid, timeStamp: number) => {
    selectCard(p.id);

    const last = lastTap.current;

    if (last && last.id === p.id && timeStamp - last.t < 400) {
      lastTap.current = null;
      setOpenSrc(p.src);
    } else {
      lastTap.current = { id: p.id, t: timeStamp };
    }
  };

  /* data loading: skeleton in the same heart shape. Loaded but empty: hide */
  if (loading) return <HeartSkeleton />;
  if (!hasPhotos) return null;

  return (
    <section ref={root} className="relative overflow-hidden bg-white py-20">
      <div className={CONTAINER}>
        {/* Heart Mosaic Canvas */}
        <div
          ref={heartWrapRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className={`pointer-events-none ${HEART_CANVAS}`}
        >
          {polaroids.map((p) => {
            const zIndex = Math.round(p.y);

            return (
              <div
                key={p.id}
                data-pol-item
                data-id={p.id}
                data-x={p.x}
                data-y={p.y}
                data-z={zIndex}
                role="button"
                tabIndex={0}
                aria-label="Click to bring forward, double-click to view photo"
                title="Double-click to view"
                className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-manipulation ${CARD_WIDTH}`}
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  zIndex: activeId === p.id ? ACTIVE_Z : zIndex,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleItemClick(p, e.timeStamp);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectCard(p.id);
                    setOpenSrc(p.src);
                  }
                }}
              >
                <div
                  data-pol
                  data-id={p.id}
                  data-rot={p.rot}
                  data-z={zIndex}
                  onMouseEnter={(e) => onCardEnter(e, p.rot)}
                  onMouseMove={(e) => onCardMove(e, p.rot)}
                  onMouseLeave={(e) => onCardLeave(e, p.rot)}
                  className="rounded-sm bg-white p-[5%] pb-[14%] shadow-[0_10px_25px_-8px_rgba(0,0,0,0.3)] ring-1 ring-black/5 will-change-transform"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-[2px] bg-slate-100 ${
                      p.portrait ? "aspect-[250/340]" : "aspect-[340/250]"
                    }`}
                  >
                    {/* placeholder: visible until the photo paints over it */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-pulse bg-slate-200 motion-reduce:animate-none"
                    />
                    <SafeImage
                      src={p.src}
                      alt="Auren Moment"
                      fill
                      sizes="(min-width:1024px) 280px, 30vw"
                      className="object-cover"
                      draggable={false}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox (portal to body: always above header / transforms) */}
      {openSrc &&
        createPortal(
          <div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            onClick={() => setOpenSrc(null)}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-heading-dark/95 p-4 sm:p-10"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpenSrc(null)}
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
                src={openSrc}
                alt="Auren Moment"
                width={0}
                height={0}
                unoptimized
                sizes="100vw"
                className="relative block h-auto max-h-[60vh] w-auto max-w-[92vw] object-contain lg:max-w-4xl"
              />
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
};

export default HeartShowcase;