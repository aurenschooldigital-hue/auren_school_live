"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  fetchAllActiveGalleries,
  getImageOrientation,
  type Gallery,
} from "@/services/galleryService";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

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

const HeartShowcase: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const heartWrapRef = useRef<HTMLDivElement>(null);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const polaroids = useMemo(() => createPolaroids(photos), [photos]);
  const hasPhotos = photos.length > 0;
  const isSpread = useRef(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const spreadPhotos = () => {
    const wrap = heartWrapRef.current;
    if (!wrap || isSpread.current) return;
    isSpread.current = true;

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
      rotation: (_i, el) => Number(el.dataset.rot) * 0.45,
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

  const resetPhotos = () => {
    const wrap = heartWrapRef.current;
    if (!wrap) return;
    isSpread.current = false;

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
      rotation: (_i, el) => Number(el.dataset.rot),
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
          scrollTrigger: {
            trigger: heartWrapRef.current,
            start: "top 80%",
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

  const onCardEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    baseRot: number,
  ) => {
    const el = e.currentTarget;
    const selected = Number(el.parentElement?.dataset.index) === activePhoto;

    gsap.to(el, {
      scale: selected ? 1.6 : 1.15,
      rotation: baseRot * 0.3,
      zIndex: selected ? 70 : 60,
      boxShadow: "0 25px 45px -12px rgba(0,0,0,0.45)",
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const onCardLeave = (
    e: React.MouseEvent<HTMLDivElement>,
    baseRot: number,
  ) => {
    const el = e.currentTarget;

    gsap.to(el, {
      scale: Number(el.parentElement?.dataset.index) === activePhoto ? 1.6 : 1,
      rotation: baseRot,
      zIndex: Number(el.dataset.z || 1),
      boxShadow: "0 10px 25px -8px rgba(0,0,0,0.3)",
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  /* no photos (loading / error / empty): hide the whole section, no blank gap */
  if (!hasPhotos) return null;

  return (
    <section ref={root} className="relative overflow-hidden bg-white py-20">
      <div className={CONTAINER}>
        {/* Heart Mosaic Canvas */}
        <div
          ref={heartWrapRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          className="pointer-events-none relative mx-auto aspect-[7/8] w-full max-w-[1200px] select-none sm:aspect-[11/8] sm:w-[min(100%,1200px,calc((100svh_-_9rem)*1.375))]"
        >
          {polaroids.map((p) => {
            const zIndex = Math.round(p.y);

            return (
              <div
                key={p.id}
                data-pol-item
                data-index={p.id}
                data-x={p.x}
                data-y={p.y}
                data-z={zIndex}
                className="pointer-events-auto absolute w-[27%] -translate-x-1/2 -translate-y-1/2 cursor-pointer sm:w-[19%] lg:w-[17%] xl:w-[16%]"
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  zIndex: activePhoto === p.id ? 70 : zIndex,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhoto((current) => (current === p.id ? null : p.id));
                }}
              >
                <div
                  data-pol
                  data-rot={p.rot}
                  data-z={zIndex}
                  onMouseEnter={(e) => onCardEnter(e, p.rot)}
                  onMouseLeave={(e) => onCardLeave(e, p.rot)}
                  className="rounded-sm bg-white p-[5%] pb-[14%] shadow-[0_10px_25px_-8px_rgba(0,0,0,0.3)] ring-1 ring-black/5 will-change-transform"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-[2px] bg-slate-100 ${
                      p.portrait ? "aspect-[250/340]" : "aspect-[340/250]"
                    }`}
                  >
                    <Image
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
    </section>
  );
};

export default HeartShowcase;