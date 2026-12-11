"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  Mail,
  Phone,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* Same event name as <FaqHero /> */
const FAQ_EVENT = "faq:search";

type QA = { q: string; a: string };
type Cat = {
  id: string;
  tab: string;
  chapter: string;
  title: string;
  icon: LucideIcon;
  items: QA[];
};

/* TODO: replace answers with approved school copy */
const CATS: Cat[] = [
  {
    id: "philosophy",
    tab: "Philosophy & Vision",
    chapter: "Philosophy & Vision",
    title: "Philosophy & Vision",
    icon: Lightbulb,
    items: [
      {
        q: "What is the educational philosophy of the school?",
        a: "The educational philosophy is based on “The Art of Learning,” which focuses on transforming learning opportunities into meaningful experiences that encourage curiosity, understanding, skill development, and personal growth.",
      },
      {
        q: "What makes this school different from other schools in Kadapa?",
        a: "The approach focuses on connecting academic knowledge with practical understanding, creativity, collaboration, independent thinking, and essential life skills.",
      },
      {
        q: "What is the main focus of education?",
        a: "The focus is on building strong academic foundations while developing communication, creativity, collaboration, critical thinking, problem-solving, and adaptability.",
      },
    ],
  },
  {
    id: "learning",
    tab: "Learning Approach",
    chapter: "Learning Approach",
    title: "Learning Approach",
    icon: BookOpen,
    items: [
      {
        q: "What is experiential learning, and why is it important?",
        a: "Experiential learning helps children understand concepts through exploration, participation, practical activities, and meaningful experiences. It connects classroom knowledge with real-life situations.",
      },
      {
        q: "What is skill-based learning?",
        a: "Skill-based learning connects academic knowledge with practical application. It helps students develop communication, critical thinking, creativity, collaboration, and problem-solving skills.",
      },
      {
        q: "How does the school encourage creativity and critical thinking?",
        a: "Students are encouraged to ask questions, explore different perspectives, express ideas, solve problems, and develop their own understanding rather than simply memorising information.",
      },
      {
        q: "Why is learning beyond textbooks important?",
        a: "Learning beyond textbooks helps children connect concepts with real-life situations. It develops communication, teamwork, decision-making, creativity, confidence, and practical understanding.",
      },
    ],
  },
  {
    id: "growth",
    tab: "Growth & Future Skills",
    chapter: "Student Growth & Future Skills",
    title: "Student Growth & Future Skills",
    icon: Sparkles,
    items: [
      {
        q: "How does the school support the overall development of children?",
        a: "The learning approach considers intellectual, social, emotional, physical, and personal development, helping children grow into confident, curious, creative, and responsible individuals.",
      },
      {
        q: "What are the essential skills children need for the future?",
        a: "Essential future-ready skills include critical thinking, communication, creativity, collaboration, problem-solving, adaptability, and responsible technology use.",
      },
      {
        q: "What qualities should a child develop through education?",
        a: "Education should nurture curiosity, creativity, confidence, compassion, collaboration, and responsibility, preparing children to contribute positively to society.",
      },
    ],
  },
  {
    id: "teachers-technology",
    tab: "Teachers & Technology",
    chapter: "Teachers & Technology",
    title: "Teachers & Technology",
    icon: GraduationCap,
    items: [
      {
        q: "How is technology integrated into education?",
        a: "Technology and Artificial Intelligence are recognised as important parts of modern education. The aim is to help students use technology thoughtfully while strengthening human intelligence, creativity, and independent thinking.",
      },
      {
        q: "What role do teachers play in the learning process?",
        a: "Teachers act as facilitators, mentors, and learning partners who guide students, encourage questions, support individual learning needs, and create meaningful learning opportunities.",
      },
    ],
  },
  {
    id: "admissions",
    tab: "Admissions & Enquiry",
    chapter: "Admissions & Enquiry",
    title: "Admissions & Enquiry",
    icon: ClipboardList,
    items: [
      {
        q: "Where is the school located?",
        a: "AUREN International School is located in Kadapa, Andhra Pradesh, and is preparing to offer a progressive learning experience for children in the region.",
      },
      {
        q: "When will admissions begin for the 2027–28 academic year?",
        a: "Admissions are being prepared for the 2027–28 academic year. Parents can contact the official enquiry channels for confirmed admission dates, eligibility criteria, and application updates.",
      },
      {
        q: "How can parents get more information about the school?",
        a: "Parents interested in learning more about AUREN International School, Kadapa, can use the official website's enquiry section to connect with the school and receive updates about its educational approach and upcoming admissions.",
      },
    ],
  },
];

const TOTAL = CATS.reduce((n, c) => n + c.items.length, 0);

const TABS = [
  { id: "all", label: "All Questions", count: TOTAL },
  ...CATS.map((c) => ({ id: c.id, label: c.tab, count: c.items.length })),
];

const pad2 = (n: number) => String(n).padStart(2, "0");
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const highlight = (text: string, q: string) => {
  const t = q.trim();
  if (!t) return text;
  return text.split(new RegExp(`(${escapeRe(t)})`, "ig")).map((part, i) =>
    part.toLowerCase() === t.toLowerCase() ? (
      <mark
        key={i}
        className="rounded-[2px] bg-secondary/35 px-0.5 text-inherit"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
};

const scrollToId = (id: string) =>
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ------------------------------------------------------------------ */
/*  Accordion item                                                     */
/* ------------------------------------------------------------------ */
const FaqItem: React.FC<{
  id: string;
  q: string;
  a: string;
  query: string;
  open: boolean;
  onToggle: () => void;
}> = ({ id, q, a, query, open, onToggle }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    gsap.killTweensOf(el);

    if (open) {
      gsap.fromTo(
        el,
        { height: 0 },
        {
          height: "auto",
          duration: 0.75,
          ease: "power3.out",
          onComplete: () => ScrollTrigger.refresh(),
        },
      );
      const inner = el.firstElementChild;
      if (inner) {
        gsap.fromTo(
          inner.children,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: 0.12,
            stagger: 0.06,
            ease: "power3.out",
          },
        );
      }
    } else {
      gsap.to(el, {
        height: 0,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
  }, [open]);

  return (
    <li data-faq-item>
      <div
        className={`group relative overflow-hidden rounded-sm border bg-white transition-all duration-500 ${
          open
            ? "border-secondary shadow-[0_18px_40px_-26px_rgba(10,33,72,0.4)]"
            : "border-[#f1e6c4] hover:border-secondary/70 hover:shadow-[0_14px_30px_-24px_rgba(10,33,72,0.35)]"
        }`}
      >
        <span
          className={`absolute left-0 top-0 h-full w-[3px] origin-top bg-secondary transition-transform duration-500 ease-out ${
            open ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
          }`}
        />

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
        >
          <span
            className={`font-heading text-[15px] font-medium leading-snug transition-all duration-500 sm:text-base md:text-lg ${
              open
                ? "translate-x-1 text-primary"
                : "text-heading-dark group-hover:translate-x-1"
            }`}
          >
            {highlight(q, query)}
          </span>
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
              open
                ? "rotate-180 bg-primary text-white"
                : "bg-[#ecebe6] text-heading-dark group-hover:bg-secondary/30"
            }`}
          >
            <ChevronDown size={16} />
          </span>
        </button>

        <div
          id={`${id}-panel`}
          ref={panelRef}
          role="region"
          aria-hidden={!open}
          className="h-0 overflow-hidden"
        >
          <div className="px-4 pb-5 sm:px-5">
            <div className="mb-3 h-px w-full bg-secondary/30" />
            <p className="max-w-3xl text-sm leading-[1.85] text-heading-dark/80">
              {a}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
const FaqExplorer: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillReady = useRef(false);
  // const callbackRef = useMagnetic<HTMLAnchorElement>(0.25);

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCat, setActiveCat] = useState(CATS[0].id);

  const q = query.trim().toLowerCase();

  const visible = CATS.filter((c) => filter === "all" || c.id === filter)
    .map((c) => ({
      ...c,
      number: pad2(CATS.findIndex((x) => x.id === c.id) + 1),
      items: c.items
        .map((it, i) => ({ ...it, key: `${c.id}-${i}` }))
        .filter(
          (it) =>
            !q ||
            it.q.toLowerCase().includes(q) ||
            it.a.toLowerCase().includes(q),
        ),
    }))
    .filter((c) => c.items.length > 0);

  const resultCount = visible.reduce((n, c) => n + c.items.length, 0);

  /* ---------- Listen to the hero search ---------- */
  useEffect(() => {
    const onSearch = (e: Event) => {
      const d = (e as CustomEvent<{ query?: string; category?: string }>)
        .detail;
      setQuery(d?.query ?? "");
      if (d?.category !== undefined) setFilter(d.category);
      else if (d?.query) setFilter("all");
      setOpenId(null);
    };
    window.addEventListener(FAQ_EVENT, onSearch);
    return () => window.removeEventListener(FAQ_EVENT, onSearch);
  }, []);

  /* ---------- Sliding pill behind the active tab ---------- */
  const movePill = useCallback(
    (animate: boolean) => {
      const wrap = tabsRef.current;
      const pill = pillRef.current;
      if (!wrap || !pill) return;
      const btn = wrap.querySelector<HTMLElement>(`[data-tab="${filter}"]`);
      if (!btn) return;
      const vars = { x: btn.offsetLeft, width: btn.offsetWidth };
      if (animate) {
        gsap.to(pill, { ...vars, duration: 0.7, ease: "power4.out" });
        wrap.parentElement?.scrollTo({
          left: btn.offsetLeft - 24,
          behavior: "smooth",
        });
      } else {
        gsap.set(pill, { ...vars, opacity: 1 });
      }
    },
    [filter],
  );

  useEffect(() => {
    movePill(pillReady.current);
    pillReady.current = true;
  }, [movePill]);

  useEffect(() => {
    const onResize = () => movePill(false);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => movePill(false));
    return () => window.removeEventListener("resize", onResize);
  }, [movePill]);

  /* ---------- One-time reveals ---------- */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-topbar]", {
          y: -24,
          opacity: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-topbar]", start: "top 95%" },
        });
        gsap.from("[data-side]", {
          x: -50,
          opacity: 0,
          scale: 0.98,
          duration: 1.3,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-sidebar]", start: "top 85%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  /* ---------- Re-built whenever the visible list changes ---------- */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heads = Array.from(
          el.querySelectorAll<HTMLElement>("[data-cat-head]"),
        );
        const items = Array.from(
          el.querySelectorAll<HTMLElement>("[data-faq-item]"),
        );

        gsap.set([...heads, ...items], { y: 34, opacity: 0 });

        ScrollTrigger.batch([...heads, ...items], {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.07,
              ease: "power4.out",
              overwrite: true,
              clearProps: "transform,opacity",
            }),
        });
      });

      /* scroll-spy for the sidebar chapters */
      const spies = Array.from(
        el.querySelectorAll<HTMLElement>("[data-cat]"),
      ).map((node) =>
        ScrollTrigger.create({
          trigger: node,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive && node.dataset.cat)
              setActiveCat(node.dataset.cat);
          },
        }),
      );

      return () => {
        mm.revert();
        spies.forEach((s) => s.kill());
      };
    },
    { scope: root, dependencies: [filter, query], revertOnUpdate: true },
  );

  /* ---------- Chapters ---------- */
  const goToCat = (id: string) => {
    const run = () => scrollToId(`faq-cat-${id}`);
    if (filter !== "all" || q) {
      setFilter("all");
      setQuery("");
      window.dispatchEvent(
        new CustomEvent(FAQ_EVENT, { detail: { query: "", category: "all" } }),
      );
      setTimeout(run, 120);
    } else {
      run();
    }
  };

  const clearSearch = () => {
    setQuery("");
    setFilter("all");
  };

  return (
    <section
      ref={root}
      id="faq-explorer"
      className="relative scroll-mt-20 bg-white"
    >
      {/* ---------- Sticky topic bar ---------- */}
      <div
        data-topbar
        className="sticky top-[72px] z-40 border-y border-black/[0.04] bg-section-alt/95 backdrop-blur-md md:top-20"
      >
        <div className={`${CONTAINER} flex items-center gap-4 py-2.5 lg:gap-6`}>
          <p className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14] sm:block">
            Explore Topics:
          </p>

          <div className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex lg:justify-end">
            <div
              ref={tabsRef}
              className="relative flex w-max items-center gap-1"
            >
              <span
                ref={pillRef}
                aria-hidden="true"
                className="absolute left-0 top-0 h-full rounded-[3px] bg-primary opacity-0 shadow-[0_8px_20px_-10px_rgba(10,33,72,0.7)]"
              />
              {TABS.map((t) => {
                const active = filter === t.id;
                return (
                  <button
                    key={t.id}
                    data-tab={t.id}
                    type="button"
                    onClick={() => {
                      setFilter(t.id);
                      setQuery("");
                      setOpenId(null);
                    }}
                    className={`relative z-10 flex items-center gap-2 whitespace-nowrap rounded-[3px] px-4 py-2.5 text-xs font-medium transition-colors duration-500 ${
                      active
                        ? "text-white"
                        : "text-heading-dark hover:text-primary"
                    }`}
                  >
                    {t.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none transition-colors duration-500 ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-section-alt text-heading-dark/80"
                      }`}
                    >
                      {t.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Body ---------- */}
      <div className={`${CONTAINER} py-12 md:py-14`}>
        <div className="grid items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[385px_minmax(0,1fr)] xl:gap-12">
          {/* ===== Sidebar ===== */}
          <aside
            data-sidebar
            className="flex flex-col gap-5 lg:sticky lg:top-36"
          >
            {/* Directory */}
            <div data-side className="rounded-md bg-section-alt p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]">
                Directory Index
              </p>
              <h3 className="mt-2 font-heading text-xl font-semibold text-heading-dark">
                Topic Chapters
              </h3>
              <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-heading-dark/70">
                Navigate curated institutional documentation by specialized
                cohort sectors.
              </p>

              <ul className="mt-5 space-y-1">
                {CATS.map((c) => {
                  const active = activeCat === c.id && filter === "all" && !q;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => goToCat(c.id)}
                        className="group flex w-full items-center justify-between gap-3 rounded-sm px-2 py-2 text-left transition-colors duration-300 hover:bg-white/70"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`h-1.5 w-1.5 rounded-full bg-[#7a5c14] transition-all duration-500 ${
                              active
                                ? "scale-150 ring-4 ring-secondary/30"
                                : "group-hover:scale-125"
                            }`}
                          />
                          <span
                            className={`text-xs transition-all duration-500 ${
                              active
                                ? "translate-x-0.5 font-bold text-heading-dark"
                                : "text-heading-dark/80 group-hover:translate-x-0.5"
                            }`}
                          >
                            {c.chapter}
                          </span>
                        </span>
                        <span
                          className={`text-xs tabular-nums transition-colors duration-500 ${
                            active
                              ? "font-bold text-[#7a5c14]"
                              : "text-heading-dark/50"
                          }`}
                        >
                          {pad2(c.items.length)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Direct dialogue */}
            <div
              data-side
              className="relative overflow-hidden rounded-md bg-heading-dark p-6 text-white shadow-[0_24px_50px_-28px_rgba(8,20,38,0.8)]"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-secondary/15 blur-3xl" />
              <p className="relative text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary/70">
                Personalized Advisory
              </p>
              <h3 className="relative mt-2 font-heading text-xl font-semibold">
                Prefer a Direct Dialogue?
              </h3>
              <p className="relative mt-2 max-w-[260px] text-xs leading-relaxed text-white/55">
                Our Admissions Secretariat welcomes phone calls and private
                consultation appointments during academic weekdays.
              </p>

              <div className="relative mt-4 space-y-2 text-xs text-white/90">
                <a
                  href="tel:+919738779999"
                  className="flex items-center gap-2.5 transition-colors hover:text-secondary"
                >
                  <Phone size={13} className="text-secondary" />
                  +91 97387 79999
                </a>
                <a
                  href="mailto:sreemedhafoundation@gmail.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-secondary"
                >
                  <Mail size={13} className="text-secondary" />
                  sreemedhafoundation@gmail.com
                </a>
              </div>

              <Link
                // ref={callbackRef}
                href="/enquiry"
                className="group/btn relative mt-5 flex w-full items-center justify-center overflow-hidden rounded-[3px] bg-secondary px-4 py-3 text-sm font-medium text-heading-dark"
              >
                <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
                <span className="relative">Request Callback</span>
              </Link>
            </div>

            {/* Note */}
            <div
              data-side
              className="rounded-md bg-section-alt p-5 text-xs leading-relaxed text-heading-dark/75"
            >
              Institutional Note: All responses reflect current policy
              frameworks. Planned academic provisions and accreditations are
              subject to ongoing statutory milestones.
            </div>
          </aside>

          {/* ===== Questions ===== */}
          <div className="min-w-0">
            {q && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-sm bg-[#fdf8e7] px-4 py-3 text-sm text-heading-dark">
                <p>
                  <strong>{resultCount}</strong>{" "}
                  {resultCount === 1 ? "answer" : "answers"} for{" "}
                  <span className="font-semibold text-[#7a5c14]">
                    “{query}”
                  </span>
                </p>
                <button
                  type="button"
                  onClick={clearSearch}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-heading-dark transition-colors hover:text-secondary"
                >
                  <X size={13} /> Clear search
                </button>
              </div>
            )}

            {visible.length === 0 ? (
              <div className="rounded-md border border-dashed border-secondary/60 bg-section px-6 py-14 text-center">
                <p className="font-heading text-xl font-semibold text-heading-dark">
                  No answers matched “{query}”
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-heading-dark/75">
                  Try a broader word, or write to our Admissions Secretariat and
                  we will answer personally.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="rounded-[3px] bg-section-alt px-5 py-2.5 text-sm font-medium text-heading-dark transition-colors hover:bg-secondary/30"
                  >
                    Show all questions
                  </button>
                  <Link
                    href="/enquiry"
                    className="rounded-[3px] bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-heading-dark"
                  >
                    Make an Enquiry
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                {visible.map((c) => {
                  const Icon = c.icon;
                  return (
                    <div
                      key={c.id}
                      id={`faq-cat-${c.id}`}
                      data-cat={c.id}
                      className="scroll-mt-40"
                    >
                      <div
                        data-cat-head
                        className="mb-4 flex items-center gap-4"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#ecebe6] text-[#7a5c14]">
                          <Icon size={18} />
                        </span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]">
                            Category {c.number}
                          </p>
                          <h2 className="font-heading text-xl font-semibold text-heading-dark md:text-2xl">
                            {c.title}
                          </h2>
                        </div>
                      </div>

                      <ul className="space-y-3">
                        {c.items.map((it) => (
                          <FaqItem
                            key={it.key}
                            id={it.key}
                            q={it.q}
                            a={it.a}
                            query={query}
                            open={openId === it.key}
                            onToggle={() =>
                              setOpenId((cur) =>
                                cur === it.key ? null : it.key,
                              )
                            }
                          />
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqExplorer;
