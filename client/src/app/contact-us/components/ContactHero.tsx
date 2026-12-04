"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ArrowUp, Building2, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitChars } from "@/components/ui/SplitText";
// import { useMagnetic } from "@/components/ui/useMagnetic";
const Hero = cloudinary.contactUs.campus;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const FACTS = [
  { label: "Response Window", value: "< 24 hrs" },
  { label: "Visitation Protocol", value: "Guided Only" },
  { label: "Regional Hub", value: "EMC Kopparthy" },
];

const goTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const ContactHero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  // const primaryRef = useMagnetic<HTMLAnchorElement>(0.2);
  // const secondaryRef = useMagnetic<HTMLAnchorElement>(0.2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-eyebrow-line]", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: "expo.inOut",
        })
          .from("[data-eyebrow]", { x: -16, opacity: 0, duration: 1 }, "-=0.9")
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 4,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.02,
            },
            "-=0.8",
          )
          .from(
            "[data-fade]",
            {
              y: 28,
              opacity: 0,
              duration: 1.2,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.9",
          )
          .fromTo(
            "[data-photo]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", y: 30 },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              y: 0,
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.3,
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0.3,
          )
          .from(
            "[data-caption]",
            { y: 14, opacity: 0, duration: 1 },
            "-=1.2",
          )
          .from(
            "[data-chip]",
            { x: -30, opacity: 0, duration: 1.1, ease: "power3.out" },
            "-=0.8",
          )
          .from(
            "[data-fact]",
            { y: 16, opacity: 0, duration: 1, stagger: 0.1 },
            "-=1.4",
          );

        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((e.clientX - r.left) / r.width - 0.5) * 6,
      rotationX: -((e.clientY - r.top) / r.height - 0.5) * 6,
      scale: 1.012,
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
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} pt-8 pb-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-10 xl:gap-16">
          {/* ---------- Left ---------- */}
          <div>
            <div className="flex items-center gap-4">
              {/* <span
                data-eyebrow-line
                className="block h-px w-8 bg-secondary sm:w-12"
              /> */}
              <p
                data-eyebrow
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
              >
                Contact Auren · Campus Coordinates &amp; Visitation
              </p>
            </div>

            <h1
              aria-label="We’d Love to Hear From You."
              className="mt-5 max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.1] text-heading-dark md:text-4xl lg:text-5xl"
            >
              <span className="block">
                <SplitChars text="We’d Love to" />
              </span>
              <span className="block font-normal text-secondary">
                <SplitChars text="Hear From You." />
              </span>
            </h1>

            <p
              data-fade
              className="mt-7 max-w-xl text-[15px] leading-[1.9] text-heading-dark/80"
            >
              Whether you’re exploring our learning community, planning a campus
              visit, or simply seeking further academic perspectives, our
              admissions fellows and secretariat stand prepared to guide your
              family’s inquiry.
            </p>

            <div data-fade className="mt-8 flex flex-wrap gap-3">
              <a
                // ref={primaryRef}
                href="#connect"
                onClick={goTo("connect")}
                className="group relative inline-flex items-center gap-2 overflow-hidden bg-heading-dark px-7 py-4 text-[12px] font-semibold tracking-[0.04em] text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative flex items-center gap-2 transition-colors duration-500 group-hover:text-heading-dark">
                  Get in Touch
                  <ArrowUp size={14} />
                </span>
              </a>
              <a
                // ref={secondaryRef}
                href="#campus-map"
                onClick={goTo("campus-map")}
                className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap bg-section px-7 py-4 text-[12px] font-semibold tracking-[0.04em] text-heading-dark"
              >
                <span className="absolute inset-0 translate-y-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-y-0" />
                <span className="relative flex items-center gap-2 transition-colors duration-500 group-hover:text-white">
                  <MapPin size={14} className="text-secondary" />
                  Find Our Campus
                </span>
              </a>
            </div>

            <ul className="mt-10 grid gap-5 bg-section px-6 py-5 sm:grid-cols-3">
              {FACTS.map((f) => (
                <li key={f.label} data-fact>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-heading-dark/60">
                    {f.label}
                  </p>
                  <p className="mt-1.5 font-heading text-lg font-medium text-heading-dark">
                    {f.value}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Right : photo ---------- */}
          <div
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="relative pb-6 lg:pb-8"
          >
            <div data-photo className="will-change-[clip-path]">
              <div
                ref={tiltRef}
                className="relative aspect-[4/3.3] w-full overflow-hidden shadow-[0_30px_60px_-34px_rgba(10,33,72,0.5)] will-change-transform"
              >
                <div
                  data-photo-img
                  className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
                >
                  <Image
                    src={Hero}
                    alt="Campus lawns, a pond and academic buildings at sunset with students walking along the paths"
                    fill
                    priority
                    sizes="(min-width:1280px) 600px, (min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/65 to-transparent"
                />
                <div
                  data-caption
                  className="absolute bottom-5 left-5 right-5 text-white"
                >
                  <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#eadfc0]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#eadfc0]"
                    />
                    Architectural Sanctuary
                  </p>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-white/90">
                    Auren International School Campus · EMC Kopparthy, Kadapa,
                    Andhra Pradesh
                  </p>
                </div>
              </div>
            </div>

            <div
              data-chip
              className="absolute -bottom-0 left-4 hidden items-center gap-3 bg-white px-4 py-3 shadow-[0_24px_44px_-24px_rgba(10,33,72,0.5)] sm:flex lg:-left-6"
            >
              <span className="flex h-10 w-10 items-center justify-center bg-section">
                <Building2 size={18} className="text-secondary" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-heading-dark">
                  Sanctuary Grounds
                </p>
                <p className="mt-0.5 text-xs text-heading-dark/70">
                  50+ Acres Masterplan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
