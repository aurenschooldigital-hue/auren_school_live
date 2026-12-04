"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Magnetic hover – the element gently follows the cursor and snaps back.
 * Only runs on real pointer devices and when reduced-motion is NOT requested.
 *
 *   const ref = useMagnetic<HTMLAnchorElement>(0.3);
 *   <Link ref={ref} ... />
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(
  strength = 0.3,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!mq.matches) return;

    const qx = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const qy = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      qx((e.clientX - (r.left + r.width / 2)) * strength);
      qy((e.clientY - (r.top + r.height / 2)) * strength * 1.2);
    };
    const leave = () => {
      qx(0);
      qy(0);
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);

    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  return ref;
}
