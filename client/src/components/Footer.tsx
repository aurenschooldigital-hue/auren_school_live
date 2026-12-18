"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/assets/FooterLogo.svg";
import BgImg from "@/assets/FooterBg.webp";

/* Same container as Header / Footer */
const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const columns: FooterColumn[] = [
  {
    title: "Discover AUREN",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Academics", href: "/academics" },
      { label: "Beyond Academics", href: "/beyond-academics" },
      { label: "Our Educators", href: "/educators" },
    ],
  },
  {
    title: "Life at AUREN",
    links: [
      { label: "Students Life", href: "/students-life" },
      // { label: "A Day at AUREN", href: "/a-day-at-auren" },
      { label: "Events & News", href: "/events-news" },
      { label: "Campus Gallery", href: "/gallery" },
      { label: "Boarding & Residential", href: "/boarding" },
    ],
  },
  {
    title: "Admissions",
    links: [
      { label: "Admissions Overview", href: "/admissions" },
      { label: "Admission Process", href: "/admissions/admission-process" },
      { label: "Enquire Now", href: "/enquiry" },
      { label: "Common Inquiries (FAQ)", href: "/faq" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Faculty & Careers", href: "/careers" },
      { label: "Enquiry", href: "/enquiry" },
      { label: "Contact us", href: "/contact-us" },
    ],
  },
];

type Social = { label: string; href: string; path: string };

const socials: Social[] = [
  {
    label: "Instagram",
    // href: "https://www.instagram.com/somethingbigkadapa/",
    href: "https://www.instagram.com/auren_international_school/",
    path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.5-3.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595864168722",
    path: "M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@AurenInternationalschool",
    path: "M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z",
  },
  {
    label: "X",
    href: "https://x.com/aurenschool",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  // {
  //   label: "LinkedIn",
  //   href: "#",
  //   path: "M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.84c0-1.15-.02-2.64-1.6-2.64-1.6 0-1.85 1.25-1.85 2.55v4.93h-4v-11z",
  // },
];

const legalLinks: FooterLink[] = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  // { label: "Accessibility", href: "/accessibility" },
];

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full text-white">
      {/* ---------- Main content ---------- */}
      <div className="relative isolate overflow-hidden">
        <Image
          src={BgImg}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-black/20" />

        <div className={`${CONTAINER} pb-10 pt-20`}>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr_1fr]">
            {/* Brand */}
            <div className="max-w-md space-y-5 sm:col-span-2 lg:col-span-1">
              <Link href="/" className="flex items-center gap-4">
                <Image
                  src={Logo}
                  alt="AUREN International School logo"
                  width={64}
                  height={72}
                  className="h-14 w-auto md:h-16"
                />
              </Link>

              <div className="font-heading text-lg italic leading-snug text-white/90 md:text-xl">
                <p>Curious minds. Confident learners.</p>
                <p>Compassionate futures.</p>
              </div>

              <p className="text-sm leading-relaxed text-white/70">
                An environment where academic rigour, holistic inquiry, and
                human virtue coalesce on a world-class educational environment.
              </p>

              <div className="flex items-center gap-3 pt-1">
                <p className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.25em] text-heading-gold">
                  Institutional Media
                </p>
                <span className="hidden h-px flex-1 bg-secondary/40 sm:block" />
              </div>

              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-secondary/70 text-white transition-colors duration-200 hover:bg-secondary hover:text-primary"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d={s.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div
                key={col.title}
                className="space-y-5 lg:self-start lg:border-l lg:border-secondary/30 lg:pl-6 xl:pl-8"
              >
                <p className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-heading-gold">
                  {col.title}
                </p>
                <ul className="space-y-3.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="group inline-flex items-center gap-2 text-sm text-white/85 transition-colors duration-200 hover:text-secondary"
                      >
                        {l.label}
                        <ChevronRight
                          size={12}
                          className="shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="bg-[#051124E5] border-t border-white/20">
        <div
          className={`${CONTAINER} flex flex-col items-start justify-between gap-4 py-4 text-xs text-white/80 lg:flex-row lg:items-center`}
        >
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li className="border-l-2 border-secondary pl-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-heading-gold">
              Direct Communication
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="shrink-0 text-secondary" />
              <a
                href="mailto:sreemedhafoundation@gmail.com"
                className="hover:text-white"
              >
                sreemedhafoundation@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} className="shrink-0 text-secondary" />
              {/* Responsive address: short on mobile, clear on larger screens */}
              <span>
                <span className="sm:hidden">Kopparthy, Kadapa - 516003</span>

                <span className="hidden sm:inline">
                  Kadapa - Pulivendula Road, Beside All India Radio Station,
                  Kopparthy, Kadapa, Ysr Kadapa District, Andhra Pradesh 516003
                </span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="shrink-0 text-secondary" />
              <a href="tel:919738779999" className="hover:text-white">
                +91 97387 79999
              </a>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs">
            <span>© {year} AUREN International School.</span>

            <ul className="flex flex-wrap items-center gap-x-3">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <span className="text-white/60">
              Developed by{" "}
              <a
                href="https://digida.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-secondary transition-colors hover:text-white"
              >
                Digida
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
