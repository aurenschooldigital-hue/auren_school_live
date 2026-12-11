"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, UserRound, X } from "lucide-react";
import Logo from "@/assets/Logo.svg";

/* Same container as Header / Footer */
const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

type NavItem = { label: string; path: string };

const navLinks: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about-us" },
  // { label: "Discover", path: "/discover" },
  { label: "Academics", path: "/academics" },
  { label: "Beyond Academics", path: "/beyond-academics" },
  { label: "Students Life", path: "/students-life" },
  { label: "Admissions", path: "/admissions" },
  { label: "Boarding", path: "/boarding" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact-us" },
];

const Header: React.FC = () => {
  const pathname = usePathname();
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;

  const enquiryActive = pathname === "/enquiry";

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  // Close on Escape + lock body scroll while drawer is open
  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-section-alt bg-white/95 shadow-sm backdrop-blur-md">
      <div
        className={`${CONTAINER} relative flex h-[72px] items-center justify-between md:h-20`}
      >
        {/* ---------- Logo ---------- */}
        <Link href="/" className="flex shrink-0 items-center gap-3 md:gap-4">
          <Image
            src={Logo}
            alt="AUREN International School logo"
            width={70}
            height={76}
            priority
            className="h-16 w-auto md:h-16"
          />
        </Link>

        {/* ---------- Desktop nav ---------- */}
        <nav
          aria-label="Main navigation"
          className="mx-auto hidden items-center gap-4 lg:flex 2xl:gap-8"
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);

            return (
              <Link
                key={link.label}
                href={link.path}
                className={`group relative whitespace-nowrap py-1 text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 2xl:text-[13px] 2xl:tracking-[0.14em] ${
                  active
                    ? "font-semibold text-secondary"
                    : "font-semibold text-primary hover:text-secondary"
                } ${
                  ["Boarding", "Students Life"].includes(link.label)
                    ? "hidden xl:block"
                    : ""
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-1/2 h-[1.5px] -translate-x-1/2 bg-secondary transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* ---------- Right actions ---------- */}

        <div className="flex shrink-0 items-center gap-2 pr-[76px] sm:gap-3 md:pr-[84px] xl:pr-[88px]">
          {/* Desktop Account Icon */}
          <Link
            href="/login"
            aria-label="Parent / student login"
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-section-alt text-primary ring-1 ring-section-alt transition hover:ring-secondary md:h-10 md:w-10 lg:flex"
          >
            <UserRound size={20} />
          </Link>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpenPath(menuOpen ? null : pathname)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-md p-2 text-primary transition-colors hover:bg-primary/5 lg:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* ---------- Enquire ribbon (hangs from top-right, overflows header) ---------- */}
        <Link
          href="/enquiry"
          aria-label="Enquire"
          className={`absolute right-3 top-0 flex h-[84px] w-[62px] flex-col items-center justify-start gap-1.5 pt-2.5 text-white transition-colors md:h-[96px] md:w-[72px] md:pt-3 lg:right-4 xl:right-10 ${
            enquiryActive ? "bg-secondary" : "bg-red-800 hover:bg-red-900"
          }`}
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 86%, 0 100%)",
          }}
        >
          <BookOpen
            size={15}
            className={enquiryActive ? "text-white" : "text-secondary"}
          />
          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] md:text-[10px]">
            Enquire
          </span>
          <span
            className={`mt-0.5 h-1 w-1 rounded-full ${
              enquiryActive ? "bg-white" : "bg-secondary"
            }`}
          />
        </Link>
      </div>

      {/* ---------- Mobile / tablet drawer ---------- */}
      {/* ---------- Mobile / tablet drawer ---------- */}
      <div
        className={`absolute left-0 top-full w-full border-t border-section-alt bg-white shadow-xl transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "visible max-h-[calc(100dvh-72px)] overflow-y-auto opacity-100"
            : "invisible max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 px-6 py-4 sm:px-10"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.path}
              onClick={() => setMenuOpenPath(null)}
              className={`rounded-lg px-3 py-3 text-sm uppercase tracking-[0.12em] transition-colors ${
                isActive(link.path)
                  ? "bg-secondary/10 font-semibold text-secondary"
                  : "text-primary font-semibold hover:bg-section-alt/50"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/login"
            onClick={() => setMenuOpenPath(null)}
            className="mt-2 flex items-center gap-3 rounded-lg border border-section-alt px-3 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:border-secondary hover:bg-section-alt/50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-section-alt text-primary">
              <UserRound size={19} />
            </span>

            <span>Login</span>
          </Link>

          <Link
            href="/enquiry"
            onClick={() => setMenuOpenPath(null)}
            className="mt-3 rounded-lg bg-red-900 px-5 py-3 text-center text-sm font-medium uppercase tracking-[0.14em] text-white"
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
