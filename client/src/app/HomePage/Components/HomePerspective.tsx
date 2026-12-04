"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "../../../components/ui/SplitText";
import Perspective from "@/assets/HomeImages/Schooling.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HomePerspective: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  // Wand, canvas and popup refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wandRef = useRef<SVGSVGElement>(null);
  const phraseRef = useRef<HTMLSpanElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const ratioRef = useRef<HTMLDivElement>(null);
  const ambRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const castRef = useRef<() => void>(() => {});
  const resetRef = useRef<() => void>(() => {});
  const introOpenRef = useRef(false);
  /* ---------------- EXISTING GSAP ENTRANCE ANIMATIONS ---------------- */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 72%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.05 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 26, opacity: 0, duration: 1.1, stagger: 0.12 },
            "-=0.8",
          )
          .fromTo(
            "[data-quote]",
            { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.5,
              ease: "expo.inOut",
            },
            "-=0.8",
          )
          .fromTo(
            "[data-photo]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              duration: 1.7,
              ease: "expo.inOut",
            },
            0.2,
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0.2,
          )
          .from(
            "[data-ratio]",
            { x: -50, y: 30, opacity: 0, duration: 1.3 },
            "-=1",
          );

        /* count-up for the 1:12 ratio */
        const el = root.current?.querySelector<HTMLElement>("[data-count]");
        if (el) {
          const o = { v: 0 };
          el.textContent = "1:0";
          gsap.to(o, {
            v: 12,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = `1:${Math.round(o.v)}`;
            },
          });
        }

        /* photo parallax */
        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        /* slow-turning sparkle */
        gsap.to("[data-spark]", {
          rotation: 360,
          duration: 14,
          ease: "none",
          repeat: -1,
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* ---------------- MAGIC WAND + SPELL ENGINE ---------------- */
  useEffect(() => {
    const sec = root.current;
    const cv = canvasRef.current;
    const wand = wandRef.current;
    const ph = phraseRef.current;
    if (!sec || !cv || !wand || !ph) return;

    const cx = cv.getContext("2d");
    if (!cx) return;

    const R = Math.random;
    const TAU = Math.PI * 2;
    const IDLE = "IDLE_WANDERING";
    const MOVE = "MOVING_TO_PHRASE";
    const DRAW = "DRAWING_CIRCLE";
    const CAST = "CASTING_SPELL";
    const OPEN = "POPUP_OPEN";
    const RESET = "RESETTING";
    const INTRO_MOVE = "INTRO_MOVING";
    const INTRO_DRAW = "INTRO_DRAWING";
    // const INTRO_FADE = "INTRO_FADING";

    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mob = () => window.innerWidth < 820;

    let W = 0,
      H = 0,
      st = IDLE,
      vis = false,
      last = 0,
      now = 0,
      near = false,
      ang = 180,
      t0 = 0,
      tB = 0,
      tG = 0,
      ra = 1,
      S = R() * 1e3,
      ox = 0,
      oy = 0,
      ovx = 0,
      ovy = 0,
      hx = -1,
      hy = 0,
      fl: { x: number; y: number; t: number; R: number }[] = [],
      path: { x: number; y: number }[] = [],
      cl: number[] = [],
      len = 1,
      introDone = false,
      introFrom = { x: 0, y: 0 },
      booted = false;

    const P = { x: 0, y: 0, vx: 0, vy: 0 };
    const T = { x: 0, y: 0 };
    const trail: { x: number; y: number; t: number }[] = [];
    const parts: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      l: number;
      a: number;
      s: number;
      tw: number;
      st: boolean;
    }[] = [];
    const ring: { x: number; y: number; w: number }[] = [];
    let C = { x: 0, y: 0 };
    let E = { rx: 0, ry: 0 };
    const th0 = -2.4;
    let o0 = { x: 0, y: 0 };

    const rel = (e: HTMLElement) => {
      const r = e.getBoundingClientRect();
      const s = sec.getBoundingClientRect();
      return {
        x: r.left - s.left,
        y: r.top - s.top,
        w: r.width,
        h: r.height,
        r: r.right - s.left,
        b: r.bottom - s.top,
      };
    };

    function size() {
      if (!sec || !cv || !cx) return;
      const r = sec.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      cv.width = W * d;
      cv.height = H * d;
      cx.setTransform(d, 0, 0, d, 0, 0);
    }

    function build() {
      if (!sec || !ph) return;
      const eyebrow = sec.querySelector<HTMLElement>("[data-eyebrow]");
      const h2 = sec.querySelector<HTMLElement>("h2");
      const leftEl = leftRef.current;
      const photoEl = photoWrapRef.current;
      const boxEl = quoteRef.current;
      const statEl = ratioRef.current;

      const e = eyebrow
        ? rel(eyebrow)
        : { x: 40, y: 30, w: 200, h: 20, r: 240, b: 50 };
      const h = h2 ? rel(h2) : { x: 40, y: 60, w: 400, h: 100, r: 440, b: 160 };
      const p = rel(ph);
      const L = leftEl
        ? rel(leftEl)
        : { x: 40, y: 20, w: W * 0.45, h: H - 40, r: W * 0.45 + 40, b: H - 20 };
      const f = photoEl
        ? rel(photoEl)
        : {
            x: W * 0.5,
            y: 40,
            w: W * 0.45,
            h: H * 0.6,
            r: W * 0.95,
            b: H * 0.7,
          };
      const b = boxEl
        ? rel(boxEl)
        : { x: 40, y: H * 0.6, w: 300, h: 80, r: 340, b: H * 0.7 };
      const s = statEl
        ? rel(statEl)
        : { x: W * 0.45, y: H * 0.7, w: 280, h: 100, r: W * 0.7, b: H * 0.85 };

      const F = S / len;
      let K: [number, number][];

      if (W > 900) {
        const tY = Math.max(20, e.y * 0.5);
        const bB = Math.max(b.b, s.b);
        const bY = bB + (H - bB) * 0.5;
        const lm = Math.max(22, L.x * 0.5);
        const rm = Math.min(W - 22, (f.r + W) / 2);
        const gx = (L.r + f.x) / 2;
        const cp = (p.r + L.r) / 2;
        K = [
          [gx, tY + 4],
          [f.x + f.w * 0.3, tY + 10],
          [f.r - 110, tY],
          [rm, f.y + f.h * 0.3],
          [rm, f.y + f.h * 0.88],
          [f.r - 190, bY + 4],
          [f.x + f.w * 0.42, bY - 8],
          [L.r + 10, b.b + 30],
          [L.x + L.w * 0.72, bY + 6],
          [L.x + L.w * 0.3, bY - 6],
          [lm, b.y + b.h * 0.5],
          [lm + 8, h.y + h.h * 0.55],
          [lm + 4, tY + 34],
          [L.x + L.w * 0.4, tY + 2],
          [L.x + L.w * 0.85, tY + 8],
          [cp + 10, h.y + h.h * 0.22],
          [cp, p.y + p.h * 0.55],
          [gx, f.y + f.h * 0.62],
          [gx, f.y + f.h * 0.2],
        ];
      } else {
        const m = 14;
        const x1 = W - m;
        const y1 = H - m;
        K = [
          [W * 0.18, 26],
          [W * 0.55, m + 6],
          [x1 - 30, 36],
          [x1, H * 0.2],
          [x1 - 4, H * 0.5],
          [x1, H * 0.8],
          [W * 0.78, y1 - 10],
          [W * 0.45, y1],
          [W * 0.14, y1 - 14],
          [m, H * 0.72],
          [m + 4, H * 0.42],
          [m, H * 0.16],
        ];
      }

      path = [];
      cl = [];
      let a = 0;
      const n = K.length;
      for (let i = 0; i < n; i++) {
        const A = K[(i + n - 1) % n];
        const B_pt = K[i];
        const Cc = K[(i + 1) % n];
        const D = K[(i + 2) % n];
        for (let j = 0; j < 20; j++) {
          const t = j / 20;
          const t2 = t * t;
          const t3 = t2 * t;
          const c = (q0: number, q1: number, q2: number, q3: number) =>
            0.5 *
            (2 * q1 +
              (-q0 + q2) * t +
              (2 * q0 - 5 * q1 + 4 * q2 - q3) * t2 +
              (-q0 + 3 * q1 - 3 * q2 + q3) * t3);
          path.push({
            x: c(A[0], B_pt[0], Cc[0], D[0]),
            y: c(A[1], B_pt[1], Cc[1], D[1]),
          });
        }
      }
      for (let i = 0; i < path.length; i++) {
        if (i)
          a += Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y);
        cl.push(a);
      }
      a += Math.hypot(
        path[0].x - path[path.length - 1].x,
        path[0].y - path[path.length - 1].y,
      );
      len = a;
      S = (F - Math.floor(F)) * len;
    }

    function at(s: number) {
      s = ((s % len) + len) % len;
      let lo = 0;
      let hi = cl.length - 1;
      while (lo < hi) {
        const m = (lo + hi + 1) >> 1;
        if (cl[m] <= s) lo = m;
        else hi = m - 1;
      }
      const A = path[lo];
      const B_pt = path[(lo + 1) % path.length];
      const d = (lo + 1 < cl.length ? cl[lo + 1] : len) - cl[lo];
      const t = d ? (s - cl[lo]) / d : 0;
      return { x: A.x + (B_pt.x - A.x) * t, y: A.y + (B_pt.y - A.y) * t };
    }

    // function nearest() {
    //   let bi = 0;
    //   let bd = 1e12;
    //   path.forEach((q, i) => {
    //     const d = (q.x - P.x) ** 2 + (q.y - P.y) ** 2;
    //     if (d < bd) {
    //       bd = d;
    //       bi = i;
    //     }
    //   });
    //   return cl[bi];
    // }

    function spawn(x: number, y: number, n: number, sp: number) {
      for (let i = 0; i < n && parts.length < (mob() ? 110 : 260); i++) {
        const a = R() * TAU;
        const v = sp * (0.3 + R() * 0.7);
        parts.push({
          x,
          y,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 6,
          l: 0.9 + R() * 1.1,
          a: 0,
          s: 0.6 + R() * 1.4,
          tw: R() * TAU,
          st: R() < 0.13,
        });
      }
    }

    function openPopup() {
      st = OPEN;
      ra = 0.6;
      wand?.classList.remove("wand-on");
      ph?.classList.remove("phrase-near");
      setIsPopupOpen(true);
      if (!introOpenRef.current) {
        setTimeout(
          () => closeBtnRef.current?.focus({ preventScroll: true }),
          700,
        );
      }
    }

    function setupCircle() {
      if (!ph || !sec) return;
      const rs = [...ph.getClientRects()];
      const s = sec.getBoundingClientRect();
      const x0 = Math.min(...rs.map((r) => r.left));
      const x1 = Math.max(...rs.map((r) => r.right));
      const y0 = Math.min(...rs.map((r) => r.top));
      const y1 = Math.max(...rs.map((r) => r.bottom));
      C = { x: (x0 + x1) / 2 - s.left, y: (y0 + y1) / 2 - s.top };
      E = { rx: ((x1 - x0) / 2) * 1.08 + 16, ry: ((y1 - y0) / 2) * 1.35 + 12 };
      ring.length = 0;
      ra = 1;
      T.x = C.x + E.rx * Math.cos(th0);
      T.y = C.y + E.ry * Math.sin(th0);
    }

    function castSpell() {
      if (st !== IDLE) return;
      if (RM) {
        openPopup();
        return;
      }
      setupCircle();
      st = MOVE;
      ph?.classList.remove("phrase-near");
      near = false;
    }

    /* fast intro: wand flies in from left of the section, circles the phrase (no popup) */
    function startIntro() {
      if (RM || introDone || !wand) return;
      introDone = true;
      introOpenRef.current = true;
      setupCircle();
      introFrom = { x: -140, y: Math.max(40, C.y - 60) };
      P.x = introFrom.x;
      P.y = introFrom.y;
      P.vx = P.vy = 0;
      wand.classList.add("wand-on");
      st = INTRO_MOVE;
    }

    castRef.current = castSpell;

    /* called when popup closes: wand resumes wandering from where it stopped */
    function resetWand() {
      if (st !== OPEN) return;
      if (RM) {
        st = IDLE;
        wand?.classList.add("wand-on");
        return;
      }
      const q = at(S);
      ox = P.x - q.x; // spring back smoothly to the path
      oy = P.y - q.y;
      ovx = 0;
      ovy = 0;
      fl.length = 0;
      tG = 0;
      st = RESET; // RESET fades ring, then goes to IDLE automatically
      wand?.classList.add("wand-on");
    }
    resetRef.current = resetWand;

    const ease = (u: number) =>
      u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;

    function moveWand(
      dt: number,
      sm: number,
      mx: number,
      tx: number,
      ty: number,
    ) {
      const om = 2 / sm;
      const x = om * dt;
      const e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
      const lim = mx * sm;
      for (const k of ["x", "y"] as const) {
        const v = ("v" + k) as "vx" | "vy";
        let c = P[k] - (k === "x" ? tx : ty);
        c = Math.max(-lim, Math.min(lim, c));
        const g = P[k] - c;
        const t = (P[v] + om * c) * dt;
        P[v] = (P[v] - om * t) * e;
        P[k] = g + (c + t) * e;
      }
    }

    function update(dt: number) {
      if (!wand) return;
      if (st === INTRO_MOVE) {
        moveWand(dt, 0.22, 2600, T.x, T.y); // fast fly-in
        if (Math.hypot(P.x - T.x, P.y - T.y) < 9) {
          st = INTRO_DRAW;
          t0 = now;
          o0 = { x: P.x - T.x, y: P.y - T.y };
        }
      } else if (st === INTRO_DRAW) {
        const u = Math.min(1, (now - t0) / 1.1); // fast circle
        const a = th0 + ease(u) * TAU * 1.03;
        const k = 1 + 0.025 * Math.sin(3 * a);
        const d = Math.max(0, 1 - u / 0.12);
        const x = C.x + E.rx * Math.cos(a) * k + o0.x * d;
        const y = C.y + E.ry * Math.sin(a) * k + o0.y * d;
        P.vx = (x - P.x) / dt;
        P.vy = (y - P.y) / dt;
        P.x = x;
        P.y = y;
        ring.push({
          x,
          y,
          w: 0.9 + 2.3 * Math.pow(Math.sin(Math.PI * u), 0.5),
        });
        if (u >= 1) {
          st = CAST;
          tB = now;
          tG = 0;
          P.vx = P.vy = 0;
          fl.push({ x: P.x, y: P.y, t: now, R: 70 });
          spawn(P.x, P.y, mob() ? 14 : 30, 110);
          ph?.classList.add("phrase-lit");
        }
      } else if (st === IDLE || st === RESET) {
        S +=
          (mob() ? 85 : 120) *
          (1 + 0.28 * Math.sin(now * 0.55) + 0.14 * Math.sin(now * 1.3 + 1)) *
          dt;
        const q = at(S);
        const k = 2.4;
        ovx += (-k * k * ox - 2 * k * ovx) * dt;
        ovy += (-k * k * oy - 2 * k * ovy) * dt;
        ox += ovx * dt;
        oy += ovy * dt;
        const x = q.x + Math.sin(now * 1.1) * 6 + ox;
        const y = q.y + Math.cos(now * 0.9) * 5 + oy;
        P.vx = (x - P.x) / dt;
        P.vy = (y - P.y) / dt;
        P.x = x;
        P.y = y;
        if (st === RESET) {
          ra = Math.max(0, ra - dt / 0.8);
          if (!ra) ring.length = 0;
          if (Math.hypot(ox, oy) < 1.5 && Math.hypot(ovx, ovy) < 8 && !ra) {
            ox = oy = 0;
            st = IDLE;
          }
        }
      } else if (st === MOVE) {
        moveWand(dt, 0.55, 800, T.x, T.y);
        if (Math.hypot(P.x - T.x, P.y - T.y) < 7) {
          st = DRAW;
          t0 = now;
          o0 = { x: P.x - T.x, y: P.y - T.y };
        }
      } else if (st === DRAW) {
        const u = Math.min(1, (now - t0) / 2.1);
        const a = th0 + ease(u) * TAU * 1.03;
        const k = 1 + 0.025 * Math.sin(3 * a);
        const d = Math.max(0, 1 - u / 0.12);
        const x = C.x + E.rx * Math.cos(a) * k + o0.x * d;
        const y = C.y + E.ry * Math.sin(a) * k + o0.y * d;
        P.vx = (x - P.x) / dt;
        P.vy = (y - P.y) / dt;
        P.x = x;
        P.y = y;
        ring.push({
          x,
          y,
          w: 0.9 + 2.3 * Math.pow(Math.sin(Math.PI * u), 0.5),
        });
        if (u >= 1) {
          st = CAST;
          tB = now;
          tG = 0;
          P.vx = P.vy = 0;
          fl.push({ x: P.x, y: P.y, t: now, R: 70 });
          spawn(P.x, P.y, mob() ? 14 : 30, 110);
          ph?.classList.add("phrase-lit");
        }
      } else if (st === CAST) {
        P.vx *= 0.9;
        P.vy *= 0.9;
        if (!tG && now - tB > 1.05) {
          tG = now;
          fl.push({ x: C.x, y: C.y, t: now, R: 80 });
        }
        if (tG && now - tG > 0.8) {
          fl.push({ x: C.x, y: C.y, t: now, R: 120 });
          spawn(C.x, C.y, mob() ? 10 : 22, 90);
          openPopup();
        }
      }

      hx += (P.vx - hx) * Math.min(1, dt * 4);
      hy += (P.vy - hy) * Math.min(1, dt * 4);
      if (Math.hypot(hx, hy) > 10) {
        const a = Math.atan2(hy, hx) * 57.3 + 180 + 12 * Math.sin(now * 0.8);
        const d = ((a - ang + 540) % 360) - 180;
        ang += d * Math.min(1, dt * 3);
      }
      wand.style.transform = `translate(${P.x - 3}px,${P.y - 7}px) rotate(${ang}deg) scale(${mob() ? 0.72 : 1})`;
    }

    function emit(dt: number) {
      if (st === OPEN || !wand?.classList.contains("wand-on")) return;
      const sp = Math.hypot(P.vx, P.vy);
      const r =
        (st === DRAW ? 95 : (mob() ? 20 : 42) * Math.min(1.6, 0.3 + sp / 160)) +
        (near ? 18 : 0);
      let n = r * dt;
      n = Math.floor(n) + (R() < n % 1 ? 1 : 0);
      for (let i = 0; i < n && parts.length < (mob() ? 110 : 260); i++) {
        const a = R() * TAU;
        const v = 6 + R() * 16;
        parts.push({
          x: P.x + (R() - 0.5) * 3,
          y: P.y + (R() - 0.5) * 3,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 8,
          l: 0.7 + R() * 1.2,
          a: 0,
          s: 0.5 + R() * 1.5,
          tw: R() * TAU,
          st: R() < 0.1,
        });
      }
      if (sp > 3) {
        const lastTr = trail[trail.length - 1];
        if (!lastTr || Math.hypot(lastTr.x - P.x, lastTr.y - P.y) > 1.2) {
          trail.push({ x: P.x, y: P.y, t: now });
        }
      }
    }

    function seg(
      a: { x: number; y: number },
      b: { x: number; y: number },
      w: number,
      col: string,
      al: number,
    ) {
      if (!cx) return;
      cx.strokeStyle = `rgba(${col},${al})`;
      cx.lineWidth = w;
      cx.beginPath();
      cx.moveTo(a.x, a.y);
      cx.lineTo(b.x, b.y);
      cx.stroke();
    }

    function draw(dt: number) {
      if (!cx) return;
      cx.globalCompositeOperation = "lighter";
      cx.lineCap = "round";

      while (trail.length && now - trail[0].t > 1.15) trail.shift();
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i];
        const k = Math.pow(1 - (now - a.t) / 1.15, 1.6);
        const w = 0.4 + 2.6 * k;
        seg(trail[i - 1], a, w * 5, "212,175,55", 0.09 * k);
        seg(trail[i - 1], a, w, "255,228,150", 0.85 * k);
      }

      if (ring.length > 1 && ra > 0.01) {
        const n = ring.length;
        const pu = st === CAST && now - tB < 1.05 ? 1 - (now - tB) / 1.05 : 0;
        const hi = st === CAST ? ((now - tB) / 0.8) * n : -99;
        for (let i = 1; i < n; i++) {
          const a = ring[i - 1];
          const b = ring[i];
          const w = b.w * (1 + 0.5 * pu);
          const h = Math.max(0, 1 - Math.abs(i - hi) / (n * 0.13));
          const k = ra * (0.85 + 0.15 * Math.sin(now * 3));
          seg(a, b, w * 5.5, "212,175,55", (0.1 + 0.1 * pu) * ra);
          seg(a, b, w, "250,222,140", (0.85 + 0.15 * pu) * k);
          if (h) seg(a, b, w * 1.6, "255,248,225", h * 0.9 * ra);
        }
        if (st === CAST && now - tB < 0.9) {
          const k = (now - tB) / 0.9;
          cx.strokeStyle = `rgba(242,217,143,${0.45 * (1 - k)})`;
          cx.lineWidth = 1.2;
          cx.beginPath();
          cx.ellipse(
            C.x,
            C.y,
            E.rx * (1 + 0.3 * k),
            E.ry * (1 + 0.7 * k),
            0,
            0,
            TAU,
          );
          cx.stroke();
        }
      }

      fl = fl.filter((f) => now - f.t < 0.7);
      for (const f of fl) {
        const k = 1 - (now - f.t) / 0.7;
        const r = f.R * (1 - k * 0.5);
        const gr = cx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        gr.addColorStop(0, `rgba(255,244,200,${0.9 * k})`);
        gr.addColorStop(0.3, `rgba(232,196,100,${0.35 * k})`);
        gr.addColorStop(1, "rgba(212,175,55,0)");
        cx.fillStyle = gr;
        cx.beginPath();
        cx.arc(f.x, f.y, r, 0, TAU);
        cx.fill();
      }

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.a += dt;
        if (p.a >= p.l) {
          parts.splice(i, 1);
          continue;
        }
        p.vx *= 1 - 1.2 * dt;
        p.vy = p.vy * (1 - 1.2 * dt) - 5 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = 1 - p.a / p.l;
        const al = k * (0.5 + 0.5 * Math.sin(p.tw + now * 14));
        if (p.st) {
          const L = p.s * 3.6 * k + 1;
          cx.strokeStyle = `rgba(255,240,190,${al})`;
          cx.lineWidth = 0.7;
          cx.beginPath();
          cx.moveTo(p.x - L, p.y);
          cx.lineTo(p.x + L, p.y);
          cx.moveTo(p.x, p.y - L);
          cx.lineTo(p.x, p.y + L);
          cx.stroke();
        }
        cx.fillStyle = `rgba(242,217,143,${al * 0.18})`;
        cx.beginPath();
        cx.arc(p.x, p.y, p.s * 3, 0, TAU);
        cx.fill();
        cx.fillStyle = `rgba(255,238,185,${al * 0.95})`;
        cx.beginPath();
        cx.arc(p.x, p.y, p.s * k + 0.2, 0, TAU);
        cx.fill();
      }
      cx.globalCompositeOperation = "source-over";
    }

    let animId = 0;
    function loop(ts: number) {
      animId = requestAnimationFrame(loop);
      if (!vis || document.hidden) {
        last = 0;
        return;
      }
      const dt = Math.max(0.001, Math.min(0.05, (ts - (last || ts)) / 1000));
      last = ts;
      now = ts / 1000;
      cx?.clearRect(0, 0, W, H);
      update(dt);
      emit(dt);
      draw(dt);
    }

    function still() {
      if (!ph || !wand) return;
      const p = rel(ph);
      wand.style.transform = `translate(${Math.min(W - 110, p.r + 26) - 3}px,${p.y + p.h * 0.5 - 7}px) rotate(40deg) scale(${mob() ? 0.72 : 1})`;
      wand.classList.add("wand-on");
    }

    function layout() {
      size();
      build();
      if (RM) still();
      else if (booted) {
        const q = at(S);
        if (st === IDLE) {
          P.x = q.x;
          P.y = q.y;
        }
      }
    }

    layout();
    document.fonts?.ready.then(layout);
    const ro = new ResizeObserver(layout);
    if (sec) ro.observe(sec);

    let io: IntersectionObserver | null = null;
    if (!RM) {
      io = new IntersectionObserver(
        ([e]) => {
          vis = e.isIntersecting;
          if (vis && !booted) {
            booted = true;
            build();
            const q = at(S);
            P.x = q.x;
            P.y = q.y;
            // wand stays hidden; intro flies it in from the left
            startIntro();
          }
        },
        { threshold: 0.3 },
      );
      if (sec) io.observe(sec);
      animId = requestAnimationFrame(loop);
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!ph || !sec) return;
      const r = rel(ph);
      const s = sec.getBoundingClientRect();
      const x = e.clientX - s.left;
      const y = e.clientY - s.top;
      const d = Math.hypot(
        Math.max(r.x - x, 0, x - r.r),
        Math.max(r.y - y, 0, y - r.b),
      );
      near = d < 70 && st === IDLE;
      ph.classList.toggle("phrase-near", near);
    };

    const onPointerLeave = () => {
      near = false;
      ph?.classList.remove("phrase-near");
    };

    sec?.addEventListener("pointermove", onPointerMove);
    sec?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io?.disconnect();
      sec?.removeEventListener("pointermove", onPointerMove);
      sec?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  /* Close Popup Handler with smooth wand recovery */
  const handleClosePopup = () => {
    setIsPopupOpen(false);
    phraseRef.current?.classList.remove("phrase-lit");
    if (introOpenRef.current) {
  introOpenRef.current = false;
  (document.activeElement as HTMLElement | null)?.blur();
} else {
  phraseRef.current?.focus({ preventScroll: true });
}

    // wand starts wandering again automatically
    resetRef.current();
  };

  /* Ambient modal spark particles */
  useEffect(() => {
    const am = ambRef.current;
    if (!am) return;
    am.innerHTML = "";
    for (let i = 0; i < 16; i++) {
      const s = document.createElement("s");
      s.className = "popup-spark";
      s.style.cssText = `left:${Math.random() * 100}%;top:${30 + Math.random() * 70}%;animation-delay:${-Math.random() * 7}s;animation-duration:${5 + Math.random() * 5}s;`;
      am.appendChild(s);
    }
  }, [isPopupOpen]);

  /* Keyboard ESC close listener */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isPopupOpen) {
        handleClosePopup();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPopupOpen]);

  /* Tilt handlers */
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 8,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 8,
      scale: 1.015,
      duration: 0.6,
      ease: "power2.out",
      transformPerspective: 1200,
      transformOrigin: "center center",
    });
  };

  const onLeave = () =>
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      scale: 1,
      duration: 1,
      ease: "elastic.out(1, 0.75)",
    });

  return (
    <>
      <style jsx global>{`
        /* Phrase Interactive Sparkle Style */
        /* Phrase Interactive Sparkle Style */
        .interactive-phrase {
          position: relative;
          z-index: 8;
          cursor: pointer;
          outline: 0;
          background: linear-gradient(90deg, #c5a46d, #f3de95, #c5a46d) 0 94% /
            0% 1.5px no-repeat;
          animation: phraseShimmerGlow 2.2s ease-in-out infinite alternate;
          transition:
            background-size 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
            text-shadow 0.4s;
        }

        .interactive-phrase:hover,
        .interactive-phrase.phrase-near {
          background-size: 100% 1.5px;
        }
        @keyframes phraseShimmerGlow {
          0% {
            text-shadow:
              0 0 14px rgba(255, 226, 150, 0.6),
              0 0 30px rgba(212, 175, 55, 0.4);
            filter: drop-shadow(0 0 8px rgba(212, 175, 55, 0.3));
          }
          50% {
            text-shadow:
              0 0 24px rgba(255, 240, 180, 0.9),
              0 0 55px rgba(212, 175, 55, 0.7);
            filter: drop-shadow(0 0 16px rgba(255, 226, 150, 0.55));
          }
          100% {
            text-shadow:
              0 0 32px rgba(255, 248, 210, 1),
              0 0 75px rgba(212, 175, 55, 0.9);
            filter: drop-shadow(0 0 24px rgba(212, 175, 55, 0.75));
          }
        }

        .interactive-phrase.phrase-lit {
          background-size: 100% 1.5px;
          text-shadow:
            0 0 35px rgba(255, 255, 230, 1),
            0 0 85px rgba(212, 175, 55, 1);
          filter: drop-shadow(0 0 28px rgba(255, 230, 140, 0.9));
        }
        .interactive-phrase:focus-visible {
          outline: 1px dashed var(--secondary, #c5a46d);
          outline-offset: 6px;
        }

        /* Magic Wand Styles */
        .wand-svg {
          position: absolute;
          left: 0;
          top: 0;
          pointer-events: none;
          z-index: 25;
          transform-origin: 3px 7px;
          opacity: 0;
          transition:
            opacity 1.2s,
            filter 0.3s;
          will-change: transform;
          overflow: visible;
          cursor: pointer;
          filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.35));
        }
        .wand-svg.wand-on {
          opacity: 1;
          pointer-events: auto;
        }
        .wand-svg.wand-on:hover {
          filter: drop-shadow(0 0 8px rgba(212, 175, 55, 0.8));
        }
        .wand-svg:focus-visible {
          outline: 1px dashed #c5a46d;
          outline-offset: 14px;
        }
        .wand-tip-glow {
          animation: wandGlowAnim 2.4s ease-in-out infinite;
        }
        @keyframes wandGlowAnim {
          50% {
            opacity: 0.55;
          }
        }

        /* Popup Ambient Sparkles */
        .popup-spark {
          position: absolute;
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: #f2d98f;
          opacity: 0;
          animation: sparkFloat 7s linear infinite;
        }
        @keyframes sparkFloat {
          0% {
            opacity: 0;
            transform: translateY(0);
          }
          20% {
            opacity: 0.7;
          }
          100% {
            opacity: 0;
            transform: translateY(-90px);
          }
        }
        @keyframes panelIlluminate {
          0% {
            box-shadow:
              0 0 0 1px #f0d98c,
              0 0 90px rgba(212, 175, 55, 0.6),
              inset 0 0 70px rgba(212, 175, 55, 0.22);
          }
          100% {
            box-shadow:
              0 0 0 1px rgba(212, 175, 55, 0.25),
              0 30px 90px rgba(0, 0, 0, 0.5),
              inset 0 0 0 rgba(212, 175, 55, 0);
          }
        }
        .panel-glow-anim {
          animation: panelIlluminate 2.2s ease-out forwards;
        }
      `}</style>

      <section ref={root} className="relative overflow-hidden bg-primary">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-secondary/[0.07] blur-[120px]" />

        {/* Dynamic Canvas Particles for Magic Wand */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />

        {/* Floating Interactive Magic Wand */}
        <svg
          ref={wandRef}
          width="130"
          height="14"
          viewBox="0 0 130 14"
          role="button"
          tabIndex={0}
          aria-label="Cast a spell: reveal a deeper perspective on learning"
          className="wand-svg"
          onPointerDown={(e) => {
            e.preventDefault();
            castRef.current();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              castRef.current();
            }
          }}
        >
          <defs>
            <linearGradient id="wand_gb" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F3DE95" />
              <stop offset="0.45" stopColor="#B8912F" />
              <stop offset="1" stopColor="#5E4614" />
            </linearGradient>
            <linearGradient id="wand_nv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#34528c" />
              <stop offset="1" stopColor="#07122B" />
            </linearGradient>
            <radialGradient id="wand_gl">
              <stop offset="0" stopColor="#FFF3C4" />
              <stop offset="0.3" stopColor="#F2D98F" stopOpacity="0.8" />
              <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect
            x="-6"
            y="-15"
            width="140"
            height="44"
            fill="transparent"
            pointerEvents="all"
          />
          <circle
            className="wand-tip-glow"
            cx="3"
            cy="7"
            r="10"
            fill="url(#wand_gl)"
          />
          <path
            d="M4 6.4 L116 4.6 Q124 4.4 126.5 7 Q124 9.6 116 9.4 L4 7.6Z"
            fill="url(#wand_gb)"
          />
          <path d="M66 5.4 L98 4.9 L98 9.1 L66 8.6Z" fill="url(#wand_nv)" />
          <g fill="#E8CC7A">
            <rect x="63" y="5.3" width="3" height="3.4" rx="0.6" />
            <rect x="98" y="4.7" width="2.6" height="4.6" rx="0.6" />
            <rect x="110" y="4.5" width="1.8" height="5" rx="0.6" />
          </g>
          <path
            d="M6 6.6 L118 4.9"
            stroke="#FFF3C4"
            strokeOpacity="0.55"
            strokeWidth="0.5"
          />
          <circle cx="3" cy="7" r="1.7" fill="#FFF8DD" />
        </svg>

        <div className={`${CONTAINER} relative z-10 py-16`}>
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12 xl:gap-16">
            {/* ---------- Left ---------- */}
            <div ref={leftRef}>
              <p
                data-eyebrow
                className="text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
              >
                A Deeper Perspective on Schooling
              </p>

              <h2
                aria-label="What Can a Child Become When Schooling Is Thought of Differently?"
                className="mt-4 max-w-lg font-heading text-3xl font-normal leading-[1.15] text-white sm:text-3xl md:text-4xl lg:text-5xl"
              >
                <SplitWords text="What Can a Child Become When Schooling Is" />{" "}
                <span
                  ref={phraseRef}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  onClick={() => castRef.current()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      castRef.current();
                    }
                  }}
                  className="interactive-phrase inline-block"
                >
                  <SplitWords text="Thought of" />{" "}
                  <span className=" text-secondary">
                    <SplitWords text="Differently?" />
                  </span>
                </span>
              </h2>

              <p
                data-fade
                className="mt-6 max-w-xl text-base leading-[1.75] text-white/80"
              >
                Education is more than what a child learns today. It is about
                the questions they learn to ask, the ideas they discover, the
                possibilities they create, and the person they grow into.
              </p>
              <p
                data-fade
                className="mt-5 max-w-xl text-base leading-[1.75] text-white/80"
              >
                At AUREN, we see the child as an active participant in the
                journey of learning, living, creating, and becoming.
              </p>

              <div
                ref={quoteRef}
                data-quote
                className="mt-8 max-w-xl border-l-4 border-secondary bg-[#f5f0e6] px-6 py-5 will-change-[clip-path]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-heading-dark">
                  AUREN — The Alchemy of Learning
                </p>
                <p className="mt-2 font-heading text-lg italic leading-snug text-heading-dark/80">
                  “Transforming every learning opportunity into meaningful
                  engagement, and every engagement into a lasting experience.”
                </p>
              </div>
            </div>

            {/* ---------- Right ---------- */}
            <div
              ref={photoWrapRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              className="relative mb-10 lg:mb-0"
            >
              <div ref={tiltRef} className="will-change-transform">
                <div
                  data-photo
                  className="relative aspect-[16/10] w-full overflow-hidden shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] will-change-[clip-path]"
                >
                  <div
                    data-photo-img
                    className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                  >
                    <Image
                      src={Perspective}
                      alt="A teacher and children exploring a terrarium together in a bright classroom"
                      fill
                      sizes="(min-width:1280px) 760px, (min-width:1024px) 52vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div
                ref={ratioRef}
                data-ratio
                className="absolute -bottom-8 left-3 max-w-[330px] border border-white/10 bg-heading-dark px-5 py-4 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] sm:-left-6 lg:-left-8"
              >
                <p
                  data-count
                  className="font-heading text-2xl font-medium text-secondary"
                >
                  1:12
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                  Low Mentor Ratio
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/70">
                  Small-group learning and attentive mentoring designed to give
                  every child meaningful space for curiosity, participation, and
                  growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PERSPECTIVE POPUP MODAL ---------------- */}
      <div
        role="dialog"
        aria-modal="true"
        aria-hidden={!isPopupOpen}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) handleClosePopup();
        }}
        className={`fixed inset-0 z-[100] grid place-items-center p-4 transition-all duration-700 ${
          isPopupOpen
            ? "visible bg-[#050e21]/80 opacity-100 backdrop-blur-md"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div
          className={`relative max-h-[calc(100dvh-32px)] w-full max-w-[580px] overflow-auto rounded-sm border border-secondary/50 bg-[#0a2342] p-7 transition-all duration-700 sm:p-10 ${
            isPopupOpen
              ? "scale-100 opacity-100 panel-glow-anim"
              : "scale-90 opacity-0"
          }`}
        >
          {/* Top Golden Light Accent */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-80" />

          {/* Ambient particles container */}
          <div
            ref={ambRef}
            className="pointer-events-none absolute inset-0 overflow-hidden"
          />

          {/* Close button */}
          <button
            ref={closeBtnRef}
            onClick={handleClosePopup}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-secondary/60 bg-[#08142d]/80 text-secondary transition-all duration-300 hover:rotate-90 hover:bg-secondary/20 hover:shadow-[0_0_18px_rgba(212,175,55,0.4)]"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>

          {/* Modal Content */}
          <div className="relative text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-secondary">
              The Auren Perspective
            </p>
            <h2 className="mx-auto mt-3 max-w-[17em] font-heading text-2xl font-normal leading-tight text-[#f4efe6] sm:text-3xl lg:text-[34px]">
              Every child has the potential to become{" "}
              <em className="italic text-[#d4af37]">
                something extraordinary.
              </em>
            </h2>
            <p className="mx-auto mt-3.5 max-w-[47ch] text-sm font-light leading-relaxed text-[#e8ecf6]/90">
              We believe education should do more than teach. It should help
              children discover who they are, what they can do, and who they can
              become.
            </p>

            <ul className="my-6 grid grid-cols-1 divide-y divide-secondary/30 border-y border-secondary/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <li className="px-2 py-4 text-center">
                <h3 className="font-heading text-xl font-medium tracking-[0.2em] text-[#d4af37]">
                  THINK
                </h3>
                <span className="mt-1 block text-xs font-light text-[#f4efe6]/90">
                  Question freely.
                </span>
              </li>
              <li className="px-2 py-4 text-center">
                <h3 className="font-heading text-xl font-medium tracking-[0.2em] text-[#d4af37]">
                  EXPLORE
                </h3>
                <span className="mt-1 block text-xs font-light text-[#f4efe6]/90">
                  Discover deeply.
                </span>
              </li>
              <li className="px-2 py-4 text-center">
                <h3 className="font-heading text-xl font-medium tracking-[0.2em] text-[#d4af37]">
                  CREATE
                </h3>
                <span className="mt-1 block text-xs font-light text-[#f4efe6]/90">
                  Imagine boldly.
                </span>
              </li>
            </ul>

            <p className="font-heading text-lg italic text-[#f4efe6] sm:text-xl">
              Not just prepared for the future. Ready to shape it.
            </p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">
              AUREN – The Alchemy of Learning.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePerspective;
