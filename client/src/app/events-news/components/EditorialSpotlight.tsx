// "use client";

// import React, { useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import cloudinary from "@/assets/cloudinary";
// const Spotlight = cloudinary.eventsNews.event;

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// const CONTAINER =
//   "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

// const EditorialSpotlight: React.FC = () => {
//   const root = useRef<HTMLElement>(null);

//   useGSAP(
//     () => {
//       const mm = gsap.matchMedia();

//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         gsap.from("[data-head]", {
//           y: 35,
//           opacity: 0,
//           duration: 1.2,
//           stagger: 0.12,
//           ease: "power4.out",
//           scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
//         });

//         const tl = gsap.timeline({
//           defaults: { ease: "power4.out" },
//           scrollTrigger: { trigger: "[data-feature]", start: "top 80%" },
//         });

//         tl.from("[data-feature]", { y: 70, opacity: 0, duration: 1.4 })
//           // Cinematic Curtain Wipe Reveal
//           .fromTo(
//             "[data-image]",
//             { clipPath: "inset(0% 100% 0% 0%)" },
//             {
//               clipPath: "inset(0% 0% 0% 0%)",
//               duration: 1.6,
//               ease: "expo.inOut",
//             },
//             0.1,
//           )
//           .fromTo(
//             "[data-image-inner]",
//             { scale: 1.3 },
//             { scale: 1, duration: 2, ease: "power4.out" },
//             0.1,
//           )
//           .from(
//             "[data-badge]",
//             { x: -30, opacity: 0, duration: 1, ease: "power3.out" },
//             0.8,
//           )
//           .from(
//             "[data-panel]",
//             {
//               x: 60,
//               opacity: 0,
//               duration: 1.3,
//               ease: "power4.out",
//             },
//             0.4,
//           )
//           .from(
//             "[data-pfade]",
//             { y: 20, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" },
//             "-=0.8",
//           );

//         // Smooth Image Parallax Drift
//         gsap.fromTo(
//           "[data-image-inner]",
//           { yPercent: -6 },
//           {
//             yPercent: 6,
//             ease: "none",
//             scrollTrigger: {
//               trigger: "[data-image]",
//               start: "top bottom",
//               end: "bottom top",
//               scrub: 1.2,
//             },
//           },
//         );

//         // Subtle overlapping panel elevation drift
//         gsap.to("[data-panel]", {
//           y: -22,
//           ease: "none",
//           scrollTrigger: {
//             trigger: "[data-feature]",
//             start: "top bottom",
//             end: "bottom top",
//             scrub: 1.5,
//           },
//         });
//       });

//       return () => mm.revert();
//     },
//     { scope: root },
//   );

//   return (
//     <section ref={root} className="relative overflow-hidden bg-white">
//       <div className={`${CONTAINER} py-20`}>
//         {/* Heading */}
//         <div
//           data-head-wrap
//           className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
//         >
//           <div>
//             <p
//               data-head
//               className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
//             >
//               Editorial Spotlight
//             </p>
//             <h2
//               data-head
//               className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-3xl lg:text-4xl"
//             >
//               The Stories That Shape Our Community
//             </h2>
//           </div>
//           <p
//             data-head
//             className="max-w-xs text-xs leading-relaxed text-heading-dark/80 md:text-right"
//           >
//             In-depth investigative accounts of student research, ethical
//             philosophy, and community stewardship.
//           </p>
//         </div>

//         {/* Feature card */}
//         <article
//           data-feature
//           className="group relative overflow-hidden rounded-md border border-secondary/70 bg-white shadow-[0_20px_50px_-35px_rgba(10,33,72,0.45)]"
//         >
//           <div className="flex flex-col lg:flex-row">
//             {/* Image */}
//             <div
//               data-image
//               className="relative aspect-[16/11] w-full overflow-hidden will-change-[clip-path] lg:aspect-auto lg:min-h-[500px] lg:w-[58%]"
//             >
//               <div
//                 data-image-inner
//                 className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
//               >
//                 <Image
//                   src={Spotlight}
//                   alt="Students presenting an eco-architecture model at the Innovation Symposium"
//                   fill
//                   sizes="(min-width:1280px) 800px, (min-width:1024px) 58vw, 100vw"
//                   className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
//                 />
//               </div>

//               <span
//                 data-badge
//                 className="absolute left-3 top-3 z-10 bg-primary px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm sm:left-4 sm:top-4"
//               >
//                 Featured Monograph
//               </span>
//             </div>

//             {/* Overlapping panel */}
//             <div
//               data-panel
//               className="relative z-10 mx-3 -mt-10 mb-5 flex flex-col rounded-md bg-[#fdf8ee] p-6 shadow-[0_20px_50px_-25px_rgba(10,33,72,0.35)] sm:mx-6 sm:p-8 lg:-ml-[4%] lg:mx-0 lg:my-9 lg:mr-9 lg:flex-1 lg:p-9 xl:p-11"
//             >
//               <p
//                 data-pfade
//                 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a5c14]"
//               >
//                 Pedagogical Symposium · Cover Story
//               </p>
//               <p data-pfade className="mt-1.5 text-xs text-heading-dark/75">
//                 October 24, 2025 · 6 min read
//               </p>

//               <h3
//                 data-pfade
//                 className="mt-4 font-heading text-xl font-semibold leading-snug text-heading-dark md:text-2xl xl:text-[28px]"
//               >
//                 Eco-Architecture &amp; Botanical Integration: How Middle Years
//                 Scholars Reimagined Vernacular Campus Living
//               </h3>

//               <p
//                 data-pfade
//                 className="mt-4 max-w-md text-sm leading-[1.8] text-heading-dark/80"
//               >
//                 At the 2025 Annual Innovation Showcase, Grade 7 and 8 students
//                 presented tactile balsa-wood frameworks and living flora
//                 models exploring passive cooling and indigenous architecture in
//                 Andhra Pradesh.
//               </p>

//               <div
//                 data-pfade
//                 className="mt-8 flex flex-col gap-4 rounded-md bg-[#f8f0dc]/70 p-3 sm:flex-row sm:items-center sm:justify-between"
//               >
//                 <div className="flex items-center gap-3">
//                   <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/30 text-[11px] font-bold text-[#7a5c14]">
//                     AI
//                   </span>
//                   <div className="text-xs leading-tight">
//                     <p className="font-semibold text-heading-dark">
//                       Atelier Inquiry Team
//                     </p>
//                     <p className="text-heading-dark/75">
//                       Architecture &amp; Botany Lab
//                     </p>
//                   </div>
//                 </div>

//                 <Link
//                   href="/events-news/eco-architecture-botanical-integration"
//                   className="group/link inline-flex items-center gap-2 text-sm font-semibold text-heading-dark transition-colors hover:text-secondary"
//                 >
//                   Read Full Monograph
//                   <ArrowRight
//                     size={14}
//                     className="transition-transform duration-300 group-hover/link:translate-x-1"
//                   />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </article>
//       </div>
//     </section>
//   );
// };

// export default EditorialSpotlight;




"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

interface RawNewsEvent {
  _id?: string;
  id?: string;
  chronicleCode?: string;
  entryClassification?: string[];
  headline?: string;
  slug?: string;
  eventDate?: string | Date;
  eventTime?: string;
  campusLocation?: string;
  primaryMedia?: PrimaryMedia;
  synopsis?: string;
  syndication?: {
    pinToHomepage?: boolean;
    enablePublicRSVP?: boolean;
  };
  status?: string;
  publishedAt?: string | Date;
  createdAt?: string | Date;
}

type SpotlightItem = {
  id: string;
  title: string;
  synopsis: string;
  tag: string;
  dateStr: string;
  imageUrl: string;
  location: string;
  href: string;
};

const EditorialSpotlight: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [spotlightEvent, setSpotlightEvent] = useState<SpotlightItem | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch dynamic news event for spotlight
  useEffect(() => {
    let active = true;

    const fetchSpotlight = async () => {
      try {
        const res = await api.get(SummaryApi.getAllNewsEvents.url, {
          params: { status: "Published", limit: 10 },
        });

        const rawList: RawNewsEvent[] = res.data?.data || [];

        // Pick pinned event first, or fallback to the first item in list
        const pinned =
          rawList.find((item) => item.syndication?.pinToHomepage) || rawList[0];

        if (active && pinned) {
          const rawDate = pinned.eventDate || pinned.publishedAt || pinned.createdAt;
          const d = rawDate ? new Date(rawDate) : new Date();
          const formattedDate = Number.isNaN(d.getTime())
            ? ""
            : d.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });

          const id = pinned._id || pinned.id || "";
          const classifications =
            Array.isArray(pinned.entryClassification) &&
            pinned.entryClassification.length > 0
              ? pinned.entryClassification
              : ["Editorial Spotlight"];

          setSpotlightEvent({
            id,
            title: pinned.headline || "Untitled Monograph",
            synopsis: pinned.synopsis || "",
            tag: classifications[0],
            dateStr: formattedDate ? `${formattedDate} · 6 min read` : "Recent Monograph",
            imageUrl: pinned.primaryMedia?.url || "",
            location: pinned.campusLocation || "Campus Grounds",
            href: `/events-news/${id}`,
          });
        }
      } catch (err) {
        console.error("Editorial Spotlight fetch failed:", err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSpotlight();

    return () => {
      active = false;
    };
  }, []);

  // GSAP Animations
  useGSAP(
    () => {
      if (loading || !spotlightEvent) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head]", {
          y: 35,
          opacity: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });

        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-feature]", start: "top 80%" },
        });

        tl.from("[data-feature]", { y: 70, opacity: 0, duration: 1.4 })
          // Cinematic Curtain Wipe Reveal
          .fromTo(
            "[data-image]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .fromTo(
            "[data-image-inner]",
            { scale: 1.3 },
            { scale: 1, duration: 2, ease: "power4.out" },
            0.1,
          )
          .from(
            "[data-badge]",
            { x: -30, opacity: 0, duration: 1, ease: "power3.out" },
            0.8,
          )
          .from(
            "[data-panel]",
            {
              x: 60,
              opacity: 0,
              duration: 1.3,
              ease: "power4.out",
            },
            0.4,
          )
          .from(
            "[data-pfade]",
            { y: 20, opacity: 0, duration: 1, stagger: 0.08, ease: "power3.out" },
            "-=0.8",
          );

        // Smooth Image Parallax Drift
        gsap.fromTo(
          "[data-image-inner]",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-image]",
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );

        // Subtle overlapping panel elevation drift
        gsap.to("[data-panel]", {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-feature]",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [loading, spotlightEvent] },
  );

  // if (loading) {
  //   return (
  //     <section className="relative overflow-hidden bg-white py-20">
  //       <div className={`${CONTAINER}`}>
  //         <div className="h-[450px] w-full animate-pulse rounded-md bg-section-alt" />
  //       </div>
  //     </section>
  //   );
  // }

  // // If no published news items exist, render nothing safely
  // if (!spotlightEvent) return null;

    /* loading / error / no news: hide the whole section, no blank gap */
  if (loading || !spotlightEvent) return null;

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-20`}>
        {/* Heading */}
        <div
          data-head-wrap
          className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p
              data-head
              className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
            >
              Editorial Spotlight
            </p>
            <h2
              data-head
              className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-3xl lg:text-4xl"
            >
              The Stories That Shape Our Community
            </h2>
          </div>
          <p
            data-head
            className="max-w-xs text-xs leading-relaxed text-heading-dark/80 md:text-right"
          >
            In-depth investigative accounts of student research, ethical
            philosophy, and community stewardship.
          </p>
        </div>

        {/* Feature card */}
        <article
          data-feature
          className="group relative overflow-hidden rounded-md border border-secondary/70 bg-white shadow-[0_20px_50px_-35px_rgba(10,33,72,0.45)]"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Image */}
            <div
              data-image
              className="relative aspect-[16/11] w-full overflow-hidden will-change-[clip-path] lg:aspect-auto lg:min-h-[500px] lg:w-[58%]"
            >
              <div
                data-image-inner
                className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
              >
                {spotlightEvent.imageUrl && (
                  <Image
                    src={spotlightEvent.imageUrl}
                    alt={spotlightEvent.title}
                    fill
                    sizes="(min-width:1280px) 800px, (min-width:1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>

              <span
                data-badge
                className="absolute left-3 top-3 z-10 bg-primary px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm sm:left-4 sm:top-4"
              >
                {spotlightEvent.tag}
              </span>
            </div>

            {/* Overlapping panel */}
            <div
              data-panel
              className="relative z-10 mx-3 -mt-10 mb-5 flex flex-col rounded-md bg-[#fdf8ee] p-6 shadow-[0_20px_50px_-25px_rgba(10,33,72,0.35)] sm:mx-6 sm:p-8 lg:-ml-[4%] lg:mx-0 lg:my-9 lg:mr-9 lg:flex-1 lg:p-9 xl:p-11"
            >
              <p
                data-pfade
                className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7a5c14]"
              >
                {spotlightEvent.tag} · Cover Story
              </p>
              <p data-pfade className="mt-1.5 text-xs text-heading-dark/75">
                {spotlightEvent.dateStr}
              </p>

              <h3
                data-pfade
                className="mt-4 font-heading text-xl font-semibold leading-snug text-heading-dark md:text-2xl xl:text-[28px]"
              >
                {spotlightEvent.title}
              </h3>

              <p
                data-pfade
                className="mt-4 max-w-md text-sm leading-[1.8] text-heading-dark/80 line-clamp-4"
              >
                {spotlightEvent.synopsis}
              </p>

              <div
                data-pfade
                className="mt-8 flex flex-col gap-4 rounded-md bg-[#f8f0dc]/70 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary/30 text-[11px] font-bold text-[#7a5c14]">
                    AI
                  </span>
                  <div className="text-xs leading-tight">
                    <p className="font-semibold text-heading-dark">
                      Atelier Inquiry Team
                    </p>
                    <p className="text-heading-dark/75">
                      {spotlightEvent.location}
                    </p>
                  </div>
                </div>

                <Link
                  href={spotlightEvent.href}
                  className="group/link inline-flex items-center gap-2 text-sm font-semibold text-heading-dark transition-colors hover:text-secondary"
                >
                  Read Full Monograph
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover/link:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default EditorialSpotlight;