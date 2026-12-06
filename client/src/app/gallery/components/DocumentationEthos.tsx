"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const Document = cloudinary.gallery.document;

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Same container as Header / Footer */
const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const DocumentationEthos: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.from("[data-eyebrow]", { y: 18, opacity: 0, duration: 1 })
          .from("[data-line]", { yPercent: 115, duration: 1.2 }, "-=0.7")
          .from(
            "[data-fade]",
            { y: 30, opacity: 0, duration: 1, stagger: 0.12 },
            "-=0.8",
          )
          .from(
            "[data-photo]",
            {
              clipPath: "inset(0 100% 0 0)",
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.1,
          )
          .from(
            "[data-photo-img]",
            { scale: 1.35, duration: 2, ease: "expo.out" },
            0.1,
          )
          .from(
            "[data-record]",
            { y: 40, x: 30, opacity: 0, duration: 1.1 },
            "-=1",
          );

        /* parallax inside the photo */
        gsap.fromTo(
          "[data-photo-img]",
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-photo]",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );

        /* record card drifts slightly faster than the photo */
        gsap.to("[data-record]", {
          y: -22,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-white">
      <div className={`${CONTAINER} py-20`}>
        <div className="grid items-center gap-14 lg:grid-cols-2 xl:gap-20">
          {/* Text */}
          <div className="max-w-xl">
            <p
              data-eyebrow
              className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7a5c14] sm:text-[11px]"
            >
              Documenting Every Learning Journey
            </p>

            <h2 className="mt-3 font-heading font-medium text-3xl sm:text-3xl md:text-3xl lg:text-4xl leading-[1.1] text-heading-dark">
              <span className="block overflow-hidden pb-[0.12em]">
                <span data-line className="block">
                  Every Picture Holds a Story.
                </span>
              </span>
            </h2>

            <p
              data-fade
              className="mt-6 text-lg leading-[1.75] text-heading-dark/80"
            >
              At AUREN, we believe that the most meaningful school experiences
              deserve to be remembered. Our gallery celebrates the genuine
              moments that make learning memorable – curiosity in action, the
              joy of discovery, creative expression, friendships and the
              everyday achievements of growing minds.
            </p>
            <p
              data-fade
              className="mt-3 text-lg leading-[1.75] text-heading-dark/80"
            >
              We believe photographs should capture more than appearances. They
              should reflect the spirit of learning, the warmth of human
              relationships and the experiences that shape confident,
              compassionate individuals.
            </p>
            <p
              data-fade
              className="mt-4 text-sm leading-[1.8] text-heading-dark/65"
            >
              We welcome families to discover the AUREN experience through our
              photographs and, where available, arrange a campus visit to
              explore our learning environment in person.
            </p>

            <div data-fade className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/students-life"
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-heading-dark"
              >
                Explore Student Life
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              {/* <a
                href="/downloads/auren-digital-monograph.pdf"
                download
                className="group inline-flex items-center gap-2 rounded-md bg-section-alt px-6 py-3 text-sm font-medium text-heading-dark transition-colors duration-300 hover:bg-secondary/30"
              >
                Download Digital Monograph
                <Download
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a> */}
            </div>
          </div>

          {/* Photo */}
          <div className="relative mb-10 lg:mb-0">
            <div
              data-photo
              className="group relative aspect-[16/11] w-full overflow-hidden shadow-[0_30px_70px_-35px_rgba(10,33,72,0.55)] sm:aspect-[16/10]"
            >
              <div
                data-photo-img
                className="absolute inset-x-0 -top-[6%] h-[112%]"
              >
                <Image
                  src={Document}
                  alt="Students collaborating on a classroom project"
                  fill
                  sizes="(min-width:1280px) 720px, (min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
            </div>

            <div
              data-record
              className="absolute -bottom-8 right-2 w-[78%] max-w-[330px] rounded-md bg-white p-4 shadow-[0_20px_50px_-20px_rgba(10,33,72,0.45)] sm:right-0 lg:-right-6 xl:-right-8"
            >
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7a5c14]">
                <BadgeCheck size={14} />
                AUTHENTIC MOMENT
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-heading-dark/70">
                A glimpse into the experiences, interactions and discoveries
                that make every learning journey unique.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocumentationEthos;
