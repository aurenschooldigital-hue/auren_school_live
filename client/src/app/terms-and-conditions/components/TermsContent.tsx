"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Link2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* ------------------------------------------------------------------ */
/*  Small text helpers                                                 */
/* ------------------------------------------------------------------ */
const P: React.FC<{ children: React.ReactNode; small?: boolean }> = ({
  children,
  small,
}) => (
  <p
    data-para
    className={small ? "text-[13px] leading-[1.8] text-heading-dark/65" : ""}
  >
    {children}
  </p>
);

const B: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="font-semibold text-heading-dark">{children}</strong>
);

// const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
//   <code className="rounded-[3px] bg-section-alt px-1.5 py-0.5 text-[13px] text-heading-dark">
//     {children}
//   </code>
// );

/* ------------------------------------------------------------------ */
/*  Clauses  (source: Terms & Conditions PDF)                          */
/* ------------------------------------------------------------------ */
type Clause = { id: string; title: string; body: React.ReactNode };

const CLAUSES: Clause[] = [
  {
    id: "website-use",
    title: "Website Use",
    body: (
      <>
        <P>
          This website is intended to provide information about AUREN
          International School, including its educational approach, programmes,
          admissions, activities, facilities, events, and other school-related
          information.
        </P>
        <P>
          You agree to use this website only for lawful and appropriate purposes
          and not to misuse, disrupt, damage, or attempt to gain unauthorised
          access to any part of the website.
        </P>
      </>
    ),
  },
  {
    id: "school-information",
    title: "School Information",
    body: (
      <>
        <P>
          AUREN International School makes reasonable efforts to ensure that the
          information published on this website is accurate and up to date.
        </P>
        <P>
          School programmes, academic offerings, facilities, events, admission
          requirements, dates, fees, and other details may change from time to
          time. Information displayed on the website should therefore be
          considered subject to confirmation by the school.
        </P>
        <P>
          For the most current information, parents and prospective families are
          encouraged to contact the school directly.
        </P>
      </>
    ),
  },
  {
    id: "admissions",
    title: "Admissions",
    body: (
      <>
        <P>
          Information provided through the website regarding admissions is
          intended for general guidance.
        </P>
        <P>
          Submitting an enquiry or application through the website does not
          automatically guarantee admission to AUREN International School.
          Admission is subject to the school&apos;s eligibility criteria,
          availability of seats, applicable procedures, and final approval by
          the school.
        </P>
        <P>
          The school reserves the right to update admission procedures,
          requirements, dates, and related information when necessary.
        </P>
      </>
    ),
  },
  {
    id: "enquiry-communication",
    title: "Enquiry & Communication",
    body: (
      <>
        <P>
          When you submit an enquiry, application, contact form, or other
          information through the website, you agree to provide accurate and
          complete information.
        </P>
        <P>
          AUREN International School may use the contact details provided to
          respond to your enquiry and communicate relevant information regarding
          admissions, school programmes, events, or other requested services.
        </P>
      </>
    ),
  },
  {
    id: "content-ip",
    title: "Website Content & Intellectual Property",
    body: (
      <>
        <P>
          Unless otherwise stated, the content available on this
          website—including text, photographs, graphics, logos, illustrations,
          videos, designs, and other materials—is owned by or used with
          permission by AUREN International School.
        </P>
        <P>
          Content may not be copied, reproduced, modified, distributed,
          published, or commercially used without prior written permission from
          the school.
        </P>
      </>
    ),
  },
  {
    id: "photographs-media",
    title: "Photographs & Media",
    body: (
      <>
        <P>
          Images, videos, illustrations, and other visual materials published on
          the website are intended to represent the AUREN learning environment,
          activities, programmes, or school vision.
        </P>
        <P>
          Where images are used for illustrative or conceptual purposes, they
          may not represent actual students, completed facilities, or specific
          school activities. Actual school information will be communicated
          through official channels as applicable.
        </P>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    body: (
      <>
        <P>
          The AUREN website may contain links to third-party websites,
          platforms, maps, social media pages, or other external resources.
        </P>
        <P>
          These links are provided for convenience. AUREN International School
          does not control or necessarily endorse the content, availability,
          policies, or practices of external websites.
        </P>
        <P>
          Users should review the terms and privacy policies of third-party
          websites before using them.
        </P>
      </>
    ),
  },
  {
    id: "website-availability",
    title: "Website Availability",
    body: (
      <>
        <P>
          AUREN International School aims to keep the website accessible and
          functional. However, temporary interruptions may occur due to
          maintenance, technical issues, updates, or circumstances beyond the
          school&apos;s control.
        </P>
        <P>
          The school does not guarantee uninterrupted or error-free access to
          the website.
        </P>
      </>
    ),
  },
  {
    id: "user-submissions",
    title: "User Submissions",
    body: (
      <>
        <P>
          Any information, feedback, comments, or material voluntarily submitted
          through the website should not contain unlawful, harmful, defamatory,
          misleading, or unauthorised content.
        </P>
        <P>
          AUREN International School reserves the right to review, restrict, or
          remove submissions that do not comply with these terms.
        </P>
      </>
    ),
  },

  {
    id: "limitation-liability",
    title: "Limitation of Liability",
    body: (
      <>
        <P>
          AUREN International School will make reasonable efforts to maintain
          accurate website information but does not guarantee that the website
          or all information provided through it will always be complete,
          current, or free from errors.
        </P>
        <P>
          The school shall not be responsible for losses or damages arising from
          reliance on information available on the website, website
          interruptions, or third-party websites and services.
        </P>
      </>
    ),
  },
  {
    id: "changes-to-terms",
    title: "Changes to These Terms",
    body: (
      <>
        <P>
          AUREN International School may update or modify these Terms &amp;
          Conditions from time to time.
        </P>
        <P>
          Any changes will be published on this page with the updated date.
          Continued use of the website after changes are published constitutes
          acceptance of the revised terms.
        </P>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: (
      <>
        <P>
          These Terms &amp; Conditions shall be governed by and interpreted in
          accordance with the applicable laws of <B>India</B>.
        </P>
        <P>
          Any matters relating to these terms shall be subject to the applicable
          jurisdiction of the courts concerned with{" "}
          <B>Kadapa, Andhra Pradesh</B>, unless otherwise required by applicable
          law.
        </P>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    body: (
      <>
        <P>
          If you have any questions regarding these Terms &amp; Conditions or
          the use of the AUREN International School website, please contact us
          through the official contact details provided on the website.
        </P>

        <div
          data-para
          className="mt-3 divide-y divide-black/[0.06] rounded-md border border-black/[0.06] bg-section"
        >
          <div className="flex gap-3 p-4 sm:p-5">
            <MapPin size={16} className="mt-0.5 shrink-0 text-secondary" />
            <div>
              <p className="font-heading text-sm font-semibold uppercase tracking-[0.02em] text-heading-dark">
                AUREN INTERNATIONAL SCHOOL
              </p>
              <p className="mt-0.5 text-[13px] text-heading-dark/75">
                Kadapa - Pulivendula Road,
                Beside All India Radio Station, Kopparthy, Kadapa, Ysr Kadapa District, Andhra Pradesh 516003
              </p>
            </div>
          </div>

          <div className="flex gap-3 p-4 sm:p-5">
            <Mail size={16} className="mt-0.5 shrink-0 text-secondary" />
            <div>
              <p className="font-heading text-sm font-semibold text-heading-dark">
                Email
              </p>
              <a
                href="mailto:sreemedhafoundation@gmail.com"
                className="mt-0.5 inline-block text-[13px] text-heading-dark/75 transition-colors hover:text-secondary"
              >
                sreemedhafoundation@gmail.com
              </a>
            </div>
          </div>

          <div className="flex gap-3 p-4 sm:p-5">
            <Phone size={16} className="mt-0.5 shrink-0 text-secondary" />
            <div>
              <p className="font-heading text-sm font-semibold text-heading-dark">
                Phone
              </p>
              <a
                href="tel:+919738779999"
                className="mt-0.5 inline-block text-[13px] text-heading-dark/75 transition-colors hover:text-secondary"
              >
                +91 97387 79999
              </a>
            </div>
          </div>

          <div className="flex gap-3 p-4 sm:p-5">
            <Link2 size={16} className="mt-0.5 shrink-0 text-secondary" />
            <div>
              <p className="font-heading text-sm font-semibold text-heading-dark">
                Website
              </p>
              <a
                href="https://www.aureninternationalschool.com"
                className="mt-0.5 inline-block text-[13px] text-heading-dark/75 transition-colors hover:text-secondary"
              >
                www.aureninternationalschool.com
              </a>
            </div>
          </div>
        </div>

        <p data-para className="mt-4 text-xs text-heading-dark/60">
          © AUREN International School. All Rights Reserved.
        </p>
      </>
    ),
  },
];

const pad2 = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
const TermsContent: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const indicatorReady = useRef(false);

  const [active, setActive] = useState(CLAUSES[0].id);
  const [tocOpen, setTocOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  /* ---------- Animations ---------- */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-side]", {
          x: -40,
          opacity: 0,
          duration: 1.3,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-sidebar]", start: "top 88%" },
        });

        gsap.from("[data-article]", {
          y: 60,
          opacity: 0,
          scale: 0.99,
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: { trigger: "[data-article]", start: "top 92%" },
        });

        /* reading-progress bar inside the sidebar card */
        gsap.fromTo(
          "[data-progress]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-article]",
              start: "top 25%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          },
        );

        /* clause content reveals as it enters */
        const heads = Array.from(
          el.querySelectorAll<HTMLElement>("[data-clause-head]"),
        );
        const paras = Array.from(
          el.querySelectorAll<HTMLElement>("[data-para]"),
        );
        const rules = Array.from(
          el.querySelectorAll<HTMLElement>("[data-rule]"),
        );

        gsap.set([...heads, ...paras], { y: 26, opacity: 0 });
        gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });

        ScrollTrigger.batch([...heads, ...paras], {
          start: "top 93%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.08,
              ease: "power4.out",
              overwrite: true,
            }),
        });

        ScrollTrigger.batch(rules, {
          start: "top 95%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              scaleX: 1,
              duration: 1.4,
              stagger: 0.1,
              ease: "expo.inOut",
              overwrite: true,
            }),
        });
      });

      /* scroll-spy (always on) */
      const spies = Array.from(
        el.querySelectorAll<HTMLElement>("[data-clause]"),
      ).map((node) =>
        ScrollTrigger.create({
          trigger: node,
          start: "top 35%",
          end: "bottom 35%",
          onToggle: (self) => {
            if (self.isActive && node.id) setActive(node.id);
          },
        }),
      );

      return () => {
        mm.revert();
        spies.forEach((s) => s.kill());
      };
    },
    { scope: root },
  );

  /* ---------- Sliding indicator in the TOC ---------- */
  useEffect(() => {
    const place = (animate: boolean) => {
      const li = listRef.current?.querySelector<HTMLElement>(
        `[data-toc="${active}"]`,
      );
      const ind = indicatorRef.current;
      if (!li || !ind) return;
      const vars = { y: li.offsetTop, height: li.offsetHeight };
      if (animate) {
        gsap.to(ind, { ...vars, duration: 0.6, ease: "power4.out" });
      } else {
        gsap.set(ind, vars);
      }

      /* NEW: keep the active item inside the visible part of the scrollable list */
      const box = li.closest<HTMLElement>("[data-toc-scroll]");
      if (box && animate) {
        const top = li.offsetTop + (listRef.current?.offsetTop ?? 0);
        const bottom = top + li.offsetHeight;
        if (top < box.scrollTop || bottom > box.scrollTop + box.clientHeight) {
          box.scrollTo({ top: top - box.clientHeight / 2, behavior: "smooth" });
        }
      }
    };

    place(indicatorReady.current);
    indicatorReady.current = true;

    const onResize = () => place(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active]);

  /* ---------- Actions ---------- */
  const goTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTocOpen(false);
  };

  const copyLink = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(id);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* clipboard unavailable – ignore */
    }
  };

  return (
    <section ref={root} className="relative">
      <div className={`${CONTAINER} py-20`}>
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-10">
          {/* ===== Sidebar ===== */}
          <aside
            data-sidebar
            className="flex flex-col gap-4 lg:sticky lg:top-28"
          >
            <nav
              data-side
              aria-label="On this page"
              className="relative overflow-hidden rounded-md border border-black/[0.06] bg-white p-5 shadow-[0_8px_30px_-24px_rgba(10,33,72,0.35)]"
            >
              {/* reading progress */}
              <span
                data-progress
                className="absolute inset-x-0 top-0 h-[2px] origin-left bg-secondary"
              />

              <button
                type="button"
                onClick={() => setTocOpen((o) => !o)}
                aria-expanded={tocOpen}
                className="flex w-full items-center justify-between text-left lg:pointer-events-none"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  On This Page
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-heading-dark/50">
                    {CLAUSES.length} Clauses
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-heading-dark/60 transition-transform duration-500 lg:hidden ${
                      tocOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-500 ease-out lg:grid-rows-[1fr] ${
                  tocOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div
                  data-toc-scroll
                  data-lenis-prevent
                  className="overflow-hidden lg:max-h-[calc(100vh-22rem)] lg:overflow-y-auto lg:overscroll-contain lg:pr-1 [scrollbar-width:thin]"
                >
                  <ul ref={listRef} className="relative mt-4 space-y-0.5 pl-3">
                    <span className="absolute left-0 top-0 h-full w-px bg-black/10" />
                    <span
                      ref={indicatorRef}
                      aria-hidden="true"
                      className="absolute left-0 top-0 w-[2px] bg-secondary"
                    />
                    {CLAUSES.map((c, i) => {
                      const on = active === c.id;
                      return (
                        <li key={c.id} data-toc={c.id}>
                          <button
                            type="button"
                            onClick={() => goTo(c.id)}
                            className={`block w-full py-1.5 text-left text-xs transition-all duration-500 ${
                              on
                                ? "translate-x-1 font-semibold text-heading-dark"
                                : "text-heading-dark/65 hover:translate-x-1 hover:text-heading-dark"
                            }`}
                          >
                            <span
                              className={`mr-1.5 tabular-nums transition-colors duration-500 ${
                                on ? "text-[#7a5c14]" : "text-heading-dark/40"
                              }`}
                            >
                              {pad2(i + 1)}.
                            </span>
                            {c.title}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-black/[0.06] pt-4">
                <p className="text-xs font-bold text-heading-dark">
                  Need Legal Guidance?
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-heading-dark/65">
                  Reach out to our Secretariat for statutory documentation
                  requests.
                </p>
                <button
                  type="button"
                  onClick={() => goTo("contact")}
                  className="group mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#7a5c14] transition-colors hover:text-primary"
                >
                  Secretariat Coordinates
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </nav>
          </aside>

          {/* ===== Article ===== */}
          <div
            data-article
            className="min-w-0 rounded-md border border-black/[0.06] bg-white px-5 py-4 shadow-[0_8px_30px_-24px_rgba(10,33,72,0.35)] sm:px-8 lg:px-10 xl:px-12"
          >
            {CLAUSES.map((c, i) => (
              <article
                key={c.id}
                id={c.id}
                data-clause
                className="group relative scroll-mt-28 py-8 sm:py-10"
              >
                {/* hairline that draws in above every clause except the first */}
                {i > 0 && (
                  <span
                    data-rule
                    className="absolute left-0 top-0 h-px w-full bg-black/[0.1]"
                  />
                )}

                <div
                  data-clause-head
                  className="flex items-start justify-between gap-4"
                >
                  <h2 className="flex items-baseline gap-3 font-heading text-xl font-semibold leading-snug text-primary md:text-2xl">
                    <span
                      className={`font-sans text-[11px] font-bold tabular-nums transition-colors duration-500 ${
                        active === c.id ? "text-secondary" : "text-[#7a5c14]"
                      }`}
                    >
                      {pad2(i + 1)}
                    </span>
                    {c.title}
                  </h2>

                  <button
                    type="button"
                    onClick={() => copyLink(c.id)}
                    aria-label={`Copy link to clause ${pad2(i + 1)}`}
                    className="relative mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-heading-dark/40 opacity-100 transition-all duration-300 hover:bg-section-alt hover:text-[#7a5c14] lg:opacity-0 lg:group-hover:opacity-100"
                  >
                    <Link2 size={14} />
                    <span
                      className={`pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-[3px] bg-heading-dark px-2 py-1 text-[10px] font-medium text-white transition-all duration-300 ${
                        copied === c.id
                          ? "translate-x-0 opacity-100"
                          : "translate-x-1 opacity-0"
                      }`}
                    >
                      Link copied
                    </span>
                  </button>
                </div>

                <div className="mt-4 space-y-4 text-[15px] leading-[1.85] text-heading-dark/80">
                  {c.body}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TermsContent;
