// "use client";

// import React, { useRef, useState } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import cloudinary from "@/assets/cloudinary";
// import { SplitChars } from "@/components/ui/SplitText";
// const Img = cloudinary.boardings.bannerOne;
// const Pavilion = cloudinary.boardings.bannerTwo;

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// const CONTAINER =
//   "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

// const Hero: React.FC = () => {
//   const root = useRef<HTMLElement>(null);
//   const coverRef = useRef<HTMLButtonElement>(null);
//   const [revealed, setRevealed] = useState(false);

//   useGSAP(
//     () => {
//       const mm = gsap.matchMedia();

//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

//         tl.from("[data-topbar]", { y: -12, opacity: 0, duration: 1, stagger: 0.1 })
//           .from(
//             "[data-rule]",
//             {
//               scaleX: 0,
//               transformOrigin: "left center",
//               duration: 1.6,
//               ease: "expo.inOut",
//             },
//             0.1,
//           )
//           .from(
//             "[data-char]",
//             {
//               yPercent: 118,
//               rotateZ: 4,
//               transformOrigin: "0% 100%",
//               duration: 1.3,
//               stagger: 0.02,
//             },
//             0.2,
//           )
//           .from(
//             "[data-fade]",
//             { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
//             "-=0.9",
//           )
//           .fromTo(
//             "[data-photo]",
//             { clipPath: "inset(0 100% 0 0)" },
//             {
//               clipPath: "inset(0 0% 0 0)",
//               duration: 1.7,
//               ease: "expo.inOut",
//             },
//             0.4,
//           )
//           .fromTo(
//             "[data-photo-img]",
//             { scale: 1.3 },
//             { scale: 1, duration: 2.2 },
//             0.4,
//           )
//           .from(
//             "[data-plate]",
//             { x: -24, opacity: 0, duration: 1, ease: "power3.out" },
//             "-=1.1",
//           )
//           .from("[data-card]", { x: 50, opacity: 0, duration: 1.3 }, 0.9)
//           .from(
//             "[data-foot]",
//             { y: 12, opacity: 0, duration: 0.9, stagger: 0.1 },
//             "-=0.8",
//           );

//         gsap.fromTo(
//           "[data-photo-img]",
//           { yPercent: -5 },
//           {
//             yPercent: 5,
//             ease: "none",
//             scrollTrigger: {
//               trigger: "[data-photo]",
//               start: "top bottom",
//               end: "bottom top",
//               scrub: 1.2,
//             },
//           },
//         );
//       });

//       return () => mm.revert();
//     },
//     { scope: root },
//   );

//   const reveal = () => {
//     if (revealed) return;
//     setRevealed(true);
//     const reduce = window.matchMedia(
//       "(prefers-reduced-motion: reduce)",
//     ).matches;
//     gsap.to(coverRef.current, {
//       clipPath: "inset(0 0 100% 0)",
//       duration: reduce ? 0 : 1.1,
//       ease: "expo.inOut",
//     });
//   };

//   return (
//     <section ref={root} className="relative overflow-hidden bg-white">
//       <div className={`${CONTAINER} py-16`}>
//         {/* Top bar */}
//         <div className="relative flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
//           <p
//             data-topbar
//             className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
//           >
//             <span
//               aria-hidden="true"
//               className="h-1.5 w-1.5 rounded-full bg-secondary"
//             />
//             Auren International School · Residential Life
//           </p>
//           <p
//             data-topbar
//             className="text-[10px] font-semibold uppercase tracking-[0.16em] text-heading-dark/70"
//           >
//             Kadapa Sanctuary · Residential Monograph Vol. I
//           </p>
//           <span
//             data-rule
//             className="absolute inset-x-0 bottom-0 h-px bg-black/10"
//           />
//         </div>

//         {/* Heading */}
//         <div className="mt-8 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-10">
//           <h1
//             aria-label="A Home Within Their Journey."
//             className="max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.1] text-heading-dark md:text-4xl lg:text-5xl xl:text-6xl"
//           >
//             <span className="block">
//               <SplitChars text="A Home Within" />
//             </span>
//             <span className="block italic text-secondary">
//               <SplitChars text="Their Journey." />
//             </span>
//           </h1>

//           <div>
//             <p
//               data-fade
//               className="max-w-sm text-[15px] leading-[1.8] text-heading-dark/80"
//             >
//               A welcoming residential environment where friendships grow,
//               independence develops and every day becomes part of a bigger
//               journey.
//             </p>
//             <p
//               data-fade
//               className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-heading-dark/70"
//             >
//               <span aria-hidden="true" className="h-px w-8 bg-secondary" />
//               Est. Kadapa, Andhra Pradesh
//             </p>
//           </div>
//         </div>

//         {/* Image + reveal card */}
//         <div className="relative mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-0">
//           <figure className="relative">
//             <div
//               data-photo
//               className="relative aspect-[4/3] w-full overflow-hidden will-change-[clip-path] lg:aspect-auto lg:h-[500px] xl:h-[540px]"
//             >
//               <div
//                 data-photo-img
//                 className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
//               >
//                 <Image
//                   src={Img}
//                   alt="Living houses arranged around a green quadrangle lawn under a clear sky"
//                   fill
//                   priority
//                   sizes="(min-width:1280px) 820px, (min-width:1024px) 58vw, 100vw"
//                   className="object-cover"
//                 />
//               </div>

//               <figcaption
//                 data-plate
//                 className="absolute bottom-4 left-4 bg-white/95 px-4 py-2.5 shadow-[0_18px_36px_-20px_rgba(10,33,72,0.5)]"
//               >
//                 <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
//                   Plate R.01
//                 </span>
//                 <span className="mt-0.5 block font-heading text-base text-heading-dark sm:text-lg">
//                   Living Houses &amp; Quadrangle Lawn
//                 </span>
//               </figcaption>
//             </div>
//           </figure>

//           {/* Click-to-reveal card */}
//           <aside
//             data-card
//             className="relative z-10 border border-black/[0.06] bg-white p-2 shadow-[0_30px_60px_-30px_rgba(10,33,72,0.45)] lg:-ml-10 lg:mt-3"
//           >
//             <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[1.3/1]">
//               <Image
//                 src={Pavilion}
//                 alt="Students talking over tea in a daylight pavilion"
//                 fill
//                 sizes="(min-width:1280px) 420px, (min-width:1024px) 30vw, 100vw"
//                 className="object-cover"
//               />
//               <button
//                 ref={coverRef}
//                 type="button"
//                 onClick={reveal}
//                 aria-label="Reveal the shared hearth photograph"
//                 aria-hidden={revealed}
//                 tabIndex={revealed ? -1 : 0}
//                 className={`absolute inset-0 flex items-center justify-center bg-[#cfcfcf] font-heading text-lg uppercase tracking-[0.08em] text-heading-dark/60 transition-colors hover:bg-[#c4c4c4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary ${
//                   revealed ? "pointer-events-none" : ""
//                 }`}
//               >
//                 Click to reveal
//               </button>
//             </div>

//             <div className="flex items-start justify-between gap-4 px-2 pb-3 pt-3.5">
//               <div>
//                 <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
//                   Shared Hearth
//                 </p>
//                 <p className="mt-1.5 max-w-[260px] text-xs leading-[1.7] text-heading-dark/80">
//                   Casual afternoon dialogue and camaraderie within natural
//                   daylight pavilions.
//                 </p>
//               </div>
//               <p className="shrink-0 font-heading text-[11px] italic text-heading-dark/70">
//                 Pavilion Dialogue
//               </p>
//             </div>
//           </aside>
//         </div>

//         <p
//           data-foot
//           className="mt-4 text-[10px] italic text-heading-dark/55 lg:ml-[calc(100%/2.75*1.75+1.5rem)]"
//         >
//           * Approved photography will reflect verified operational campus
//           facilities upon opening.
//         </p>

//         {/* Bottom strip */}
//         <div className="mt-8 flex items-center justify-between gap-4 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-heading-dark/70">
//           <p data-foot className="flex items-center gap-2">
//             <span aria-hidden="true" className="text-secondary">
//               ↓
//             </span>
//             Scroll to explore residential life
//           </p>
//           <span
//             data-foot
//             aria-hidden="true"
//             className="hidden h-px w-44 bg-black/15 md:block"
//           />
//           <p data-foot>Chapter 01 — Ethos</p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;



"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitChars } from "@/components/ui/SplitText";
const Img = cloudinary.boardings.bannerOne;
const Pavilion = cloudinary.boardings.bannerTwo;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const Hero: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const coverRef = useRef<HTMLButtonElement>(null);
  const [revealed, setRevealed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from("[data-topbar]", { y: -12, opacity: 0, duration: 1, stagger: 0.1 })
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-char]",
            {
              yPercent: 118,
              rotateZ: 4,
              transformOrigin: "0% 100%",
              duration: 1.3,
              stagger: 0.02,
            },
            0.2,
          )
          .from(
            "[data-fade]",
            { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.9",
          )
          .fromTo(
            "[data-photo]",
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.7,
              ease: "expo.inOut",
            },
            0.4,
          )
          .fromTo(
            "[data-photo-img]",
            { scale: 1.3 },
            { scale: 1, duration: 2.2 },
            0.4,
          )
          .from(
            "[data-plate]",
            { x: -24, opacity: 0, duration: 1, ease: "power3.out" },
            "-=1.1",
          )
          .from("[data-card]", { x: 50, opacity: 0, duration: 1.3 }, 0.9)
          .from(
            "[data-foot]",
            { y: 12, opacity: 0, duration: 0.9, stagger: 0.1 },
            "-=0.8",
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

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    gsap.to(coverRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: reduce ? 0 : 1.1,
      ease: "expo.inOut",
    });
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-16`}>
        {/* Top bar */}
        <div className="relative flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p
            data-topbar
            className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-secondary"
            />
            Auren International School · Residential Life
          </p>
          <p
            data-topbar
            className="text-[10px] font-semibold uppercase tracking-[0.16em] text-heading-dark/70"
          >
            Kadapa Sanctuary · Residential Monograph Vol. I
          </p>
          <span
            data-rule
            className="absolute inset-x-0 bottom-0 h-px bg-black/10"
          />
        </div>

        {/* Heading */}
        <div className="mt-8 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-10">
          <h1
            aria-label="A Home Within Their Journey."
            className="max-w-3xl font-heading text-3xl sm:text-3xl font-medium leading-[1.1] text-heading-dark md:text-4xl lg:text-5xl xl:text-6xl"
          >
            <span className="block">
              <SplitChars text="A Home Within" />
            </span>
            <span className="block italic text-secondary">
              <SplitChars text="Their Journey." />
            </span>
          </h1>

          <div>
            <p
              data-fade
              className="max-w-sm text-[15px] leading-[1.8] text-heading-dark/80"
            >
              A welcoming residential environment where friendships grow,
              independence develops and every day becomes part of a bigger
              journey.
            </p>
            <p
              data-fade
              className="mt-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-heading-dark/70"
            >
              <span aria-hidden="true" className="h-px w-8 bg-secondary" />
              Est. Kadapa, Andhra Pradesh
            </p>
          </div>
        </div>

        {/* Image + reveal card Structure */}
        <div className="relative mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-0">
          {/* Main Photo (Width லேசாக குறைக்கப்பட்டுள்ளது) */}
          <figure className="relative w-full lg:max-w-[94%] xl:max-w-[92%]">
            <div
              data-photo
              className="relative aspect-[4/3] w-full overflow-hidden rounded-sm will-change-[clip-path] lg:aspect-auto lg:h-[480px] xl:h-[520px]"
            >
              <div
                data-photo-img
                className="absolute inset-x-0 -top-[7%] h-[114%] will-change-transform"
              >
                <Image
                  src={Img}
                  alt="Living houses arranged around a green quadrangle lawn under a clear sky"
                  fill
                  priority
                  sizes="(min-width:1280px) 850px, (min-width:1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>

              <figcaption
                data-plate
                className="absolute bottom-4 left-4 bg-white/95 px-4 py-2.5 shadow-[0_18px_36px_-20px_rgba(10,33,72,0.5)]"
              >
                <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
                  Plate R.01
                </span>
                <span className="mt-0.5 block font-heading text-base text-heading-dark sm:text-lg">
                  Living Houses &amp; Quadrangle Lawn
                </span>
              </figcaption>
            </div>
          </figure>

          {/* Right Floating Card Column (அளவு பெரிதாக்கப்பட்டு கீழே இறக்கப்பட்டுள்ளது) */}
          <div className="z-10 flex w-full flex-col sm:max-w-[420px] lg:-ml-20 lg:w-[390px] xl:-ml-28 xl:w-[440px] 2xl:w-[480px] lg:mt-14 xl:mt-18 2xl:mt-20">
            {/* Click-to-reveal card */}
            <aside
              data-card
              className="border border-black/[0.06] bg-white p-2.5 shadow-[0_30px_60px_-25px_rgba(10,33,72,0.45)]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#cfcfcf]">
                <Image
                  src={Pavilion}
                  alt="Students talking over tea in a daylight pavilion"
                  fill
                  sizes="(min-width:1280px) 460px, (min-width:1024px) 38vw, 100vw"
                  className="object-cover"
                />
                <button
                  ref={coverRef}
                  type="button"
                  onClick={reveal}
                  aria-label="Reveal the shared hearth photograph"
                  aria-hidden={revealed}
                  tabIndex={revealed ? -1 : 0}
                  className={`absolute inset-0 flex items-center justify-center bg-[#cfcfcf] font-heading text-base sm:text-lg uppercase tracking-[0.08em] text-heading-dark/65 transition-colors hover:bg-[#c6c6c6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary ${
                    revealed ? "pointer-events-none" : ""
                  }`}
                >
                  Click to reveal
                </button>
              </div>

              <div className="flex items-start justify-between gap-3 px-1.5 pb-2 pt-3">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-secondary">
                    Shared Hearth
                  </p>
                  <p className="mt-1 text-xs leading-[1.65] text-heading-dark/80">
                    Casual afternoon dialogue and camaraderie within natural
                    daylight pavilions.
                  </p>
                </div>
                <p className="shrink-0 font-heading text-[11px] italic text-heading-dark/70">
                  Pavilion Dialogue
                </p>
              </div>
            </aside>

            {/* Disclaimer text right below card */}
            <p
              data-foot
              className="mt-3 text-right text-[10px] italic leading-tight text-heading-dark/55"
            >
              * Approved photography will reflect verified operational campus
              facilities upon opening.
            </p>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-8 flex items-center justify-between gap-4 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-heading-dark/70">
          <p data-foot className="flex items-center gap-2">
            <span aria-hidden="true" className="text-secondary">
              ↓
            </span>
            Scroll to explore residential life
          </p>
          <span
            data-foot
            aria-hidden="true"
            className="hidden h-px w-44 bg-black/15 md:block"
          />
          <p data-foot>Chapter 01 — Ethos</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;