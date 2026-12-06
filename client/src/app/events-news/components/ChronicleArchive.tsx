"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
const StoryOne = cloudinary.eventsNews.event;
const StoryTwo = cloudinary.eventsNews.event;
const StoryThree = cloudinary.eventsNews.event;
const StoryFour = cloudinary.eventsNews.event;
const StoryFive = cloudinary.eventsNews.event;
const StorySix = cloudinary.eventsNews.event;
const StorySeven = cloudinary.eventsNews.event;
const StoryEight = cloudinary.eventsNews.event;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type Filter =
  | "Technology & Craft"
  | "Learning & Inquiry"
  | "Student Life"
  | "Faculty Insights";

type Story = {
  id: string;
  filter: Filter;
  tag: string;
  date: string;
  type: string;
  title: string;
  description: string;
  footer?: string;
  cta: string;
  href: string;
  src: ImageProps["src"];
};

const FILTERS: ("All Stories" | Filter)[] = [
  "All Stories",
  "Technology & Craft",
  "Learning & Inquiry",
  "Student Life",
  "Faculty Insights",
];

const PER_PAGE = 4;

const STORIES: Story[] = [
  {
    id: "st-1",
    filter: "Learning & Inquiry",
    tag: "Inquiry & Pedagogy",
    date: "October 18, 2026",
    type: "Feature Essay",
    title:
      "The Power of Dialogue: Why Socratic Seminars Transform Relational Learning",
    description:
      "Dr. Alistair Vance reflects on the role of conversational friction, unhurried listening, and intellectual humility in everyday classroom life across our middle and senior cohorts.",
    footer: "Faculty Monograph Series",
    cta: "Read Feature",
    href: "/events-news/power-of-dialogue",
    src: StoryOne,
  },
  {
    id: "st-2",
    filter: "Technology & Craft",
    tag: "Technology & Craft",
    date: "October 12, 2026",
    type: "Primary Atelier",
    title:
      "From Micro-Controllers to Kinetic Sculptures: Robotics in the Primary Atelier",
    description:
      "How young scholars unite digital coding with tactile woodwork, creating autonomous kinetic creatures responsive to light and sound.",
    cta: "Explore Workshop",
    href: "/events-news/kinetic-sculptures",
    src: StoryTwo,
  },
  {
    id: "st-3",
    filter: "Student Life",
    tag: "Student Life & Wellbeing",
    date: "October 05, 2026",
    type: "Pastoral Traditions",
    title:
      "Pastoral Walks & Morning Reflections: Building Daily Connection Across Houses",
    description:
      "Every morning begins with shared steps beneath the stone colonnades. Older prefects converse with lower grade cohorts, creating an ecosystem of care.",
    cta: "Read Chronicle",
    href: "/events-news/pastoral-walks",
    src: StoryThree,
  },
  {
    id: "st-4",
    filter: "Faculty Insights",
    tag: "Faculty Insights",
    date: "September 28, 2026",
    type: "Curriculum Dialogue",
    title:
      "Empirical Wonder: Inspiring Mathematical Discovery Through Visual Proofs",
    description:
      "Ms. Radhika Reddy explores geometric symmetry in regional Andhra architecture, bridging abstract proofs with tactile reality.",
    cta: "Read Faculty Profile",
    href: "/events-news/empirical-wonder",
    src: StoryFour,
  },
  {
    id: "st-5",
    filter: "Learning & Inquiry",
    tag: "Inquiry & Pedagogy",
    date: "September 20, 2026",
    type: "Field Notes",
    title: "The Garden as Classroom: Observation, Patience and Quiet Science",
    description:
      "Grade 6 naturalists keep seasonal journals of the campus groves, learning that careful looking is where every inquiry begins.",
    footer: "Naturalist Journal Series",
    cta: "Read Feature",
    href: "/events-news/garden-as-classroom",
    src: StoryFive,
  },
  {
    id: "st-6",
    filter: "Technology & Craft",
    tag: "Technology & Craft",
    date: "September 14, 2026",
    type: "Fabrication Studio",
    title: "Digital Fabrication Meets Hand Tools in the Senior Studio",
    description:
      "Laser-cut joinery, hand-planed timber and the discipline of measuring twice, documented across a term of making.",
    cta: "Explore Workshop",
    href: "/events-news/digital-fabrication",
    src: StorySix,
  },
  {
    id: "st-7",
    filter: "Student Life",
    tag: "Student Life & Wellbeing",
    date: "September 08, 2026",
    type: "House Traditions",
    title: "Lunchtime Debates Beneath the Banyan: A Term in Conversation",
    description:
      "Students from every house gather to argue kindly, listen carefully and discover how disagreement can deepen friendship.",
    cta: "Read Chronicle",
    href: "/events-news/banyan-debates",
    src: StorySeven,
  },
  {
    id: "st-8",
    filter: "Faculty Insights",
    tag: "Faculty Insights",
    date: "August 30, 2026",
    type: "Teaching Practice",
    title: "Teaching Slowly: Why Our Fellows Protect the Long Question",
    description:
      "Senior Fellows share how unhurried questioning builds the resilience and curiosity that examinations alone cannot measure.",
    cta: "Read Faculty Profile",
    href: "/events-news/teaching-slowly",
    src: StoryEight,
  },
];

const SPAN = [
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
];
const IMG_ASPECT = [
  "md:aspect-[16/6]",
  "md:aspect-[16/10]",
  "md:aspect-[16/6.5]",
  "md:aspect-[16/6.5]",
];

const ChronicleArchive: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const firstRender = useRef(true);

  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All Stories");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      filter === "All Stories"
        ? STORIES
        : STORIES.filter((s) => s.filter === filter),
    [filter],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  /* Scroll reveals */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head]", {
          y: 35,
          opacity: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });

        gsap.from("[data-pill]", {
          y: 18,
          opacity: 0,
          duration: 0.9,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });

        // Bento Cards Stagger with scale easing
        gsap.from("[data-card]", {
          y: 70,
          opacity: 0,
          scale: 0.98,
          duration: 1.4,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
        });

        gsap.fromTo(
          "[data-card-img]",
          { scale: 1.2 },
          {
            scale: 1,
            duration: 1.8,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.from("[data-pager]", {
          opacity: 0,
          y: 20,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-pager]", start: "top 95%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* Filter / Page transition animation */
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { y: 35, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
      },
    );
  }, [filter, page]);

  const changeFilter = (f: (typeof FILTERS)[number]) => {
    setFilter(f);
    setPage(1);
  };

  return (
    <section ref={root} className="relative bg-white">
      <div className={`${CONTAINER} pb-20 pt-10`}>
        {/* Heading + filters */}
        <div
          data-head-wrap
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-md">
            <p
              data-head
              className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7a5c14]"
            >
              The Chronicle Archive
            </p>
            <h2
              data-head
              className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-3xl lg:text-4xl"
            >
              The Latest from Auren
            </h2>
            <p
              data-head
              className="mt-2 text-sm leading-relaxed text-heading-dark/80"
            >
              Discover the ideas, experiences, and achievements shaping our
              school community.
            </p>
          </div>

          <div className="-mx-3 overflow-x-auto px-3 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max items-center gap-2 lg:w-auto">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  data-pill
                  type="button"
                  onClick={() => changeFilter(f)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 ${
                    filter === f
                      ? "bg-primary text-white shadow-sm"
                      : "bg-section-alt text-heading-dark/80 hover:bg-secondary/25"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bento grid */}
        <ul
          data-grid
          ref={gridRef}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-6"
        >
          {visible.map((s, i) => {
            const slot = i % 4;
            return (
              <li key={s.id} data-card className={`${SPAN[slot]} will-change-transform`}>
                <Link
                  href={s.href}
                  className="group flex h-full flex-col overflow-hidden rounded-md border border-secondary/70 bg-white transition-all duration-500 ease-out hover:-translate-y-2 hover:border-secondary hover:shadow-[0_28px_45px_-24px_rgba(10,33,72,0.35)]"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden ${IMG_ASPECT[slot]}`}
                  >
                    <div data-card-img className="absolute inset-0 will-change-transform">
                      <Image
                        src={s.src}
                        alt={s.title}
                        fill
                        sizes="(min-width:1280px) 800px, (min-width:768px) 60vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.07]"
                      />
                    </div>
                    <span className="absolute left-3 top-3 bg-[#f6f1e1]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#7a5c14] shadow-sm backdrop-blur-sm">
                      {s.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[11px] text-heading-dark/70">
                      {s.date} · {s.type}
                    </p>
                    <h3 className="mt-2 max-w-lg font-heading text-lg font-semibold leading-snug text-heading-dark transition-colors duration-300 group-hover:text-primary md:text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[13px] leading-relaxed text-heading-dark/75">
                      {s.description}
                    </p>

                    <div
                      className={`mt-auto flex items-center pt-6 ${
                        s.footer ? "justify-between gap-3" : ""
                      }`}
                    >
                      {s.footer && (
                        <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#7a5c14]">
                          {s.footer}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-heading-dark">
                        <span className="relative">
                          {s.cta}
                          <span className="absolute -bottom-1 left-0 h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
                        </span>
                        <ArrowRight
                          size={13}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Pager */}
        <div
          data-pager
          className="mt-8 flex flex-col items-center justify-between gap-4 text-[11px] text-heading-dark/80 sm:flex-row"
        >
          <p>
            Showing{" "}
            <strong className="text-heading-dark">{visible.length}</strong> of{" "}
            <strong className="text-heading-dark">{filtered.length}</strong>{" "}
            curated stories
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="bg-section-alt px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-heading-dark transition-colors hover:bg-secondary/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === page ? "page" : undefined}
                className={`h-7 min-w-7 px-2 text-[11px] font-semibold transition-colors ${
                  n === page
                    ? "text-primary"
                    : "text-heading-dark/50 hover:text-primary"
                }`}
              >
                {n}
              </button>
            ))}

            <button
              type="button"
              disabled={page === pages}
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              className="bg-section-alt px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-heading-dark transition-colors hover:bg-secondary/30 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChronicleArchive;