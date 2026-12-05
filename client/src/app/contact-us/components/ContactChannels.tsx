"use client";

import React, { useRef, useState } from "react";
import {
  Building2,
  ChevronDown,
  Clock,
  Copy,
  Check,
  Mail,
  Phone,
  PhoneCall,
  Send,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "@/components/ui/SplitText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const ADDRESS =
  "Putampalli, Near Yogi Vemana University, Kadapa, YSR Kadapa District, Andhra Pradesh - 516004, India";

const CARD =
  "group relative flex flex-col overflow-hidden border border-secondary/40 bg-white p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-secondary hover:shadow-[0_30px_50px_-30px_rgba(10,33,72,0.4)]";

const ACTION =
  "mt-auto flex w-full items-center justify-center gap-2 bg-section px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-heading-dark transition-colors duration-300 hover:bg-heading-dark hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary";

const LABEL =
  "text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary";

const SUB = "text-[11px] tracking-[0.04em] text-heading-dark/70";

const ContactChannels: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const head = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: "[data-head-wrap]", start: "top 85%" },
        });
        head
          .from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from("[data-fade]", { y: 24, opacity: 0, duration: 1.1 }, "-=0.9");

        gsap.fromTo(
          "[data-card]",
          { clipPath: "inset(100% 0 0 0)", y: 40 },
          {
            clipPath: "inset(0% 0 0 0)",
            y: 0,
            duration: 1.3,
            stagger: 0.12,
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.from("[data-inner]", {
          y: 16,
          opacity: 0,
          duration: 0.9,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-grid]", start: "top 78%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — fail silently */
    }
  };

  const goVisit = (e: React.MouseEvent) => {
    e.preventDefault();
    document
      .getElementById("visit")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={root} id="connect" className="relative scroll-mt-20 bg-white">
      <div className={`${CONTAINER} py-20`}>
        <div data-head-wrap className="relative">
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
            Direct Channels
          </p>
          <h2
            aria-label="Let’s Connect."
            className="mt-3 font-heading text-3xl font-medium leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Let’s Connect." />
          </h2>
          <p
            data-fade
            className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/75"
          >
            We welcome your questions and enquiries. Reach out to our dedicated
            campus and admissions secretariats through any of the channels
            below.
          </p>
          <a
            data-fade
            href="#visit"
            onClick={goVisit}
            aria-label="Jump to the visit enquiry form"
            className="absolute right-4 top-2 hidden text-secondary transition-transform duration-300 hover:translate-y-1 lg:block"
          >
            <ChevronDown size={20} />
          </a>
        </div>

        <div
          data-grid
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {/* Address */}
          <article data-card className={CARD}>
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />
            <span
              data-inner
              className="flex items-center justify-center bg-section"
              style={{ height: 52, width: 52 }}
            >
              <Building2 size={20} className="text-heading-dark" />
            </span>
            <p data-inner className={`mt-8 ${LABEL}`}>
              Campus Address
            </p>
            <address
              data-inner
              className="mt-3 mb-6 max-w-[220px] text-[15px] not-italic leading-[1.7] text-heading-dark"
            >
              {ADDRESS}
            </address>
            <button
              data-inner
              type="button"
              onClick={copyAddress}
              className={ACTION}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span aria-live="polite">
                {copied ? "Address copied" : "Copy address"}
              </span>
            </button>
          </article>

          {/* Telephone */}
          <article data-card className={CARD}>
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />
            <span
              data-inner
              className="flex items-center justify-center bg-section"
              style={{ height: 52, width: 52 }}
            >
              <Phone size={20} className="text-heading-dark" />
            </span>
            <p data-inner className={`mt-8 ${LABEL}`}>
              Telephone Lines
            </p>
            <div data-inner className="mt-3">
              <p className={SUB}>General Campus Desk</p>
              <a
                href="tel:+919738779999"
                className="mt-1 block text-[15px] font-semibold text-heading-dark hover:text-secondary"
              >
                +91 97387 79999
              </a>
            </div>
            <div data-inner className="mt-4 mb-6">
              <p className={SUB}>Admissions Office</p>
              <a
                href="tel:+919738779999"
                className="mt-1 block text-[15px] font-semibold text-heading-dark hover:text-secondary"
              >
                +91 97387 79999
              </a>
            </div>
            <a data-inner href="tel:+919738779999" className={ACTION}>
              <PhoneCall size={13} />
              Dial campus
            </a>
          </article>

          {/* Email */}
          <article data-card className={CARD}>
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />
            <span
              data-inner
              className="flex items-center justify-center bg-section"
              style={{ height: 52, width: 52 }}
            >
              <Mail size={20} className="text-heading-dark" />
            </span>
            <p data-inner className={`mt-8 ${LABEL}`}>
              Electronic Despatches
            </p>
            <div data-inner className="mt-3">
              <p className={SUB}>Admissions Inquiries</p>
              <a
                href="mailto:sreemedhafoundation@gmail.com"
                className="mt-1 block break-all text-[14px] font-semibold text-heading-dark hover:text-secondary"
              >
                sreemedhafoundation@gmail.com
              </a>
            </div>
            <div data-inner className="mt-4 mb-6">
              <p className={SUB}>Campus Secretariat</p>
              <a
                href="mailto:sreemedhafoundation@gmail.com"
                className="mt-1 block break-all text-[14px] font-semibold text-heading-dark hover:text-secondary"
              >
                sreemedhafoundation@gmail.com
              </a>
            </div>
            <a
              data-inner
              href="mailto:sreemedhafoundation@gmail.com"
              className={ACTION}
            >
              <Send size={13} />
              Write email
            </a>
          </article>

          {/* Hours */}
          <article data-card className={CARD}>
            <span className="absolute left-0 top-0 h-[2px] w-0 bg-secondary transition-all duration-700 ease-out group-hover:w-full" />
            <span
              data-inner
              className="flex items-center justify-center bg-section"
              style={{ height: 52, width: 52 }}
            >
              <Clock size={20} className="text-heading-dark" />
            </span>
            <p data-inner className={`mt-8 ${LABEL}`}>
              Campus Hours
            </p>
            <div data-inner className="mt-3">
              <p className={SUB}>Monday – Saturday</p>
              <p className="mt-1 text-[15px] font-semibold text-heading-dark">
                08:30 – 16:30 IST
              </p>
            </div>
            <div data-inner className="mt-4 mb-6">
              <p className={SUB}>Sunday &amp; Holidays</p>
              <p className="mt-1 text-[14px] text-heading-dark/75">
                Prior Appointment Only
              </p>
            </div>
            <p
              data-inner
              className="mt-auto flex w-full items-center justify-center gap-2 bg-[#fdf3d8] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-heading-dark"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-heading-dark"
              />
              Academic term active
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ContactChannels;
