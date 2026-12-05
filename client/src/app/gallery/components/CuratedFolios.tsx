// "use client";

// import React, { useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import cloudinary from "@/assets/cloudinary";
// const ImgOne = cloudinary.gallery.folioOne;
// const ImgTwo = cloudinary.gallery.folioTwo;
// const ImgThree = cloudinary.gallery.folioThree;

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// /* Same container as Header / Footer */
// const CONTAINER =
//   "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

// /* TODO: replace images (public/gallery), copy and links */
// const FOLIOS = [
//   {
//     volume: "Volume I",
//     title: "Inside Our Learning Spaces",
//     description:
//       "A dedicated chronicle of science labs, fabrication ateliers, language seminars, and light-filled studios designed for deep focus.",
//     count: 42,
//     src: ImgOne,
//     href: "#",
//   },
//   {
//     volume: "Volume II",
//     title: "The Spirit of Student Life",
//     description:
//       "The rhythm of daily camaraderie: morning assemblies, lunchtime debates under the trees, house competitions, and quiet garden study.",
//     count: 36,
//     src: ImgTwo,
//     href: "#",
//   },
//   {
//     volume: "Volume III",
//     title: "Moving, Playing, Growing",
//     description:
//       "Athletic rigor, equestrian trails, aquatic prowess, and team sports cultivated with sportsmanlike grace across Kadapa's outdoor grounds.",
//     count: 28,
//     src: ImgThree,
//     href: "#",
//   },
// ];

// const CuratedFolios: React.FC = () => {
//   const root = useRef<HTMLElement>(null);

//   useGSAP(
//     () => {
//       const mm = gsap.matchMedia();

//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         gsap.from("[data-head]", {
//           y: 34,
//           opacity: 0,
//           duration: 1.1,
//           stagger: 0.12,
//           ease: "expo.out",
//           scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
//         });

//         gsap.from("[data-folio]", {
//           y: 90,
//           opacity: 0,
//           duration: 1.3,
//           stagger: 0.16,
//           ease: "expo.out",
//           scrollTrigger: { trigger: "[data-grid]", start: "top 82%" },
//         });

//         gsap.from("[data-folio-img]", {
//           scale: 1.35,
//           duration: 1.8,
//           stagger: 0.16,
//           ease: "expo.out",
//           scrollTrigger: { trigger: "[data-grid]", start: "top 82%" },
//         });

//         gsap.from("[data-badge]", {
//           x: 20,
//           opacity: 0,
//           duration: 0.9,
//           stagger: 0.16,
//           delay: 0.5,
//           ease: "power3.out",
//           scrollTrigger: { trigger: "[data-grid]", start: "top 82%" },
//         });

//         /* gentle parallax on each image as you scroll */
//         gsap.utils.toArray<HTMLElement>("[data-folio-wrap]").forEach((wrap) => {
//           const img = wrap.querySelector("[data-parallax]");
//           if (!img) return;
//           gsap.fromTo(
//             img,
//             { yPercent: -5 },
//             {
//               yPercent: 5,
//               ease: "none",
//               scrollTrigger: {
//                 trigger: wrap,
//                 start: "top bottom",
//                 end: "bottom top",
//                 scrub: true,
//               },
//             },
//           );
//         });
//       });

//       return () => mm.revert();
//     },
//     { scope: root },
//   );

//   return (
//     <section ref={root} className="relative bg-[#f5f5f5]">
//       <div className={`${CONTAINER} py-20`}>
//         <div
//           data-head-wrap
//           className="mb-8 flex items-end justify-between gap-4 md:mb-10"
//         >
//           <div>
//             <p
//               data-head
//               className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
//             >
//               Specialized Archives
//             </p>
//             <h2
//               data-head
//               className="mt-2 font-heading font-semibold text-3xl text-heading-dark sm:text-4xl xl:text-5xl"
//             >
//               Curated Folios
//             </h2>
//           </div>

//           <Link
//             data-head
//             href="#"
//             className="group hidden shrink-0 items-center gap-2 pb-1 text-sm font-semibold text-heading-dark transition-colors hover:text-secondary sm:inline-flex"
//           >
//             View All Archival Volumes
//             <ArrowRight
//               size={15}
//               className="transition-transform duration-300 group-hover:translate-x-1"
//             />
//           </Link>
//         </div>

//         <ul
//           data-grid
//           className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6"
//         >
//           {FOLIOS.map((f) => (
//             <li
//               key={f.title}
//               data-folio
//               className="md:last:col-span-2 md:last:mx-auto md:last:w-1/2 lg:last:col-span-1 lg:last:mx-0 lg:last:w-full"
//             >
//               <Link
//                 href={f.href}
//                 className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[0_6px_24px_-18px_rgba(10,33,72,0.5)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_50px_-28px_rgba(10,33,72,0.55)]"
//               >
//                 <div
//                   data-folio-wrap
//                   className="relative aspect-[16/9] w-full overflow-hidden"
//                 >
//                   <div data-folio-img className="absolute inset-0">
//                     <div
//                       data-parallax
//                       className="absolute inset-x-0 -top-[6%] h-[112%]"
//                     >
//                       <Image
//                         src={f.src}
//                         alt={f.title}
//                         fill
//                         sizes="(min-width:1280px) 440px, (min-width:768px) 50vw, 100vw"
//                         className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
//                       />
//                     </div>
//                   </div>
//                   <span
//                     data-badge
//                     className="absolute right-0 top-3 rounded-l-sm bg-primary px-3 py-1.5 text-[10px] font-semibold tracking-wider text-white"
//                   >
//                     {f.count} Photographs
//                   </span>
//                 </div>

//                 <div className="flex flex-1 flex-col p-6 sm:p-7">
//                   <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7a5c14]">
//                     {f.volume}
//                   </p>
//                   <h3 className="mt-2 font-heading font-semibold text-xl text-heading-dark transition-colors duration-300 group-hover:text-primary">
//                     {f.title}
//                   </h3>
//                   <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-heading-dark/80">
//                     {f.description}
//                   </p>

//                   <div className="mt-auto flex items-center justify-between pt-8 text-sm font-bold text-heading-dark">
//                     <span className="relative">
//                       Browse Folio
//                       <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
//                     </span>
//                     <ArrowRight
//                       size={18}
//                       className="text-[#7a5c14] transition-transform duration-500 group-hover:translate-x-1.5"
//                     />
//                   </div>
//                 </div>
//               </Link>
//             </li>
//           ))}
//         </ul>

//         <Link
//           href="/gallery/archive"
//           className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-heading-dark sm:hidden"
//         >
//           View All Archival Volumes
//           <ArrowRight size={15} />
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default CuratedFolios;
