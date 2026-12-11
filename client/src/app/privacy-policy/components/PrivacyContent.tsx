"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Cookie,
  Database,
  Globe,
  HeartPulse,
  History,
  Info,
  KeyRound,
  Landmark,
  Link2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Scale,
  Share2,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* header height used for pin / scroll offsets (72px mobile, 80px md+) */
const PIN_OFFSET = 112;

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */
const P: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p data-reveal>{children}</p>
);

const B: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="font-semibold text-heading-dark">{children}</strong>
);

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="rounded-[3px] bg-section-alt px-1.5 py-0.5 text-[13px] font-semibold text-heading-dark">
    {children}
  </code>
);

const Note: React.FC<{
  children: React.ReactNode;
  icon?: LucideIcon;
}> = ({ children, icon: Icon = Info }) => (
  <div
    data-reveal
    className="mt-2 flex gap-3 rounded-md border border-secondary/30 bg-[#f8f4e6] p-4 text-[13px] leading-[1.75] text-heading-dark/80"
  >
    <Icon size={16} className="mt-0.5 shrink-0 text-[#7a5c14]" />
    <p>{children}</p>
  </div>
);

const LeadList: React.FC<{
  items: { lead: string; text: string; icon?: LucideIcon }[];
}> = ({ items }) => (
  <ul className="space-y-4">
    {items.map((it) => {
      const Icon = it.icon ?? Check;
      return (
        <li key={it.lead} data-reveal className="group flex gap-3.5">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-secondary/15 text-[#7a5c14] transition-all duration-500 group-hover:bg-secondary group-hover:text-white">
            <Icon size={12} strokeWidth={2.2} />
          </span>
          <p>
            <B>{it.lead}:</B> {it.text}
          </p>
        </li>
      );
    })}
  </ul>
);

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const COLLECTED = [
  {
    title: "Admissions & Candidate Registry",
    items: [
      "Full legal names, nationality, and birth certification",
      "Residential addresses, contact emails, telephone coordinates",
      "Prior scholastic transcripts, standardized evaluations, and portfolios",
      "Diagnostic observations and pedagogical assessment records",
    ],
  },
  {
    title: "Health & Pastoral Wellness",
    items: [
      "Immunization schedules and medical practitioner certifications",
      "Allergenic profiles, dietary restrictions, and emergency treatments",
      "Boarding house accommodation and special pastoral requirements",
      "Sanctioned sports fitness and extracurricular medical clearances",
    ],
  },
  {
    title: "Parent & Guardian Dossiers",
    items: [
      "Custodial identity records and statutory guardianship documents",
      "Occupational credentials, corporate affiliations, and fiscal coordinates",
      "Emergency communication protocols and prioritized contacts",
      "Authorized residential visitation and dismissal authorizations",
    ],
  },
  {
    title: "Digital Footprint & Security",
    items: [
      "IP addresses, browser client identifiers, and platform diagnostics",
      "Campus visitor biometric/RFID entry logs and safe gate registries",
      "CCTV digital surveillance captured within public campus sectors",
      "Digital learning platform login timestamps and resource metrics",
    ],
  },
];

const BASES = [
  {
    label: "Contractual Covenant",
    text: "Execution of admission agreements, boarding charters, and ongoing educational obligations between the School and parents.",
  },
  {
    label: "Statutory Obligation",
    text: "Mandatory reporting to governmental education ministries, tax authorities, and public health bureaus under applicable laws.",
  },
  {
    label: "Explicit Consent",
    text: "Direct affirmative consent furnished by legal guardians for co-curricular excursions, media releases, and elective clinical testing.",
  },
];

const SECURITY = [
  {
    icon: Lock,
    title: "Cryptographic Standard",
    text: "End-to-end transport layer security (TLS 1.3) during all web sessions and AES-256 bit encryption on physical databases at rest.",
  },
  {
    icon: KeyRound,
    title: "Role-Based Entitlements",
    text: "Access to applicant dossiers is restricted strictly to authorized admissions officers, senior housemasters, and the Head of School.",
  },
];

const RETENTION = [
  {
    category: "Unsuccessful Admissions Applications",
    period: "Current academic cycle plus 12 months",
    action: "Permanent cryptographic purge",
  },
  {
    category: "General Digital Enquiries",
    period: "180 calendar days from receipt",
    action: "Anonymized for aggregate analytics",
  },
  {
    category: "Matriculated Student Transcripts",
    period: "Permanent Institutional Archive",
    action: "Secure immutable digital repository",
  },
  {
    category: "Campus Visitor CCTV Footage",
    period: "30 calendar days rolling cycle",
    action: "Automated rolling sector overwrite",
  },
];

type Clause = {
  id: string;
  toc: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  body: React.ReactNode;
};

const CLAUSES: Clause[] = [
  {
    id: "scope",
    toc: "Institutional Scope",
    icon: Building2,
    eyebrow: "Statutory Governance",
    title: "Institutional Commitment & Scope",
    body: (
      <>
        <P>
          AUREN International School (hereinafter referred to as “the School”,
          “we”, “us”, or “our”), registered under the educational charter of
          Andhra Pradesh and situated at Putampalli, Near Yogi Vemana
          University, Kadapa, YSR Kadapa District, Andhra Pradesh - 516004,
          India, exercises uncompromising stewardship over all personal
          information entrusted to our institution.
        </P>
        <P>
          This comprehensive Privacy Policy delineates our protocols regarding
          the collection, handling, safeguarding, and statutory disclosure of
          personal data acquired through our digital admissions portal,
          institutional website (<Code>www.aureninternationalschool.com</Code>), on-campus
          admissions secretariat, visitor management consoles, and affiliated
          communications channels.
        </P>
        <P>
          This governance framework applies universally to prospective scholars,
          candidates for admission, matriculated students, parents, legal
          guardians, residential scholars, prospective faculty applicants,
          visiting dignitaries, and institutional alumni. By accessing our
          digital portals or executing enquiry workflows, you acknowledge the
          terms established herein.
        </P>
      </>
    ),
  },
  {
    id: "collect",
    toc: "Information We Collect",
    icon: Database,
    eyebrow: "Data Typology",
    title: "Information We Collect",
    body: (
      <>
        <P>
          To uphold our standards of pastoral care, scholastic assessment,
          residential governance, and admissions evaluation, the School collects
          distinct classifications of data:
        </P>

        <div className="grid gap-4 sm:grid-cols-2">
          {COLLECTED.map((c) => (
            <div
              key={c.title}
              data-reveal
              className="group rounded-md border border-black/[0.07] bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-[0_20px_36px_-26px_rgba(10,33,72,0.45)]"
            >
              <h3 className="font-heading text-lg font-semibold text-primary">
                {c.title}
              </h3>
              <span className="mt-2 block h-px w-8 bg-secondary transition-all duration-500 group-hover:w-16" />
              <ul className="mt-3 space-y-2 text-[13px] leading-[1.7] text-heading-dark/75">
                {c.items.map((i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-secondary" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Note>
          <B>Voluntary Provision &amp; Repercussions:</B> Provision of
          information through enquiry and admission registers is strictly
          voluntary. However, failure to provide essential candidate or guardian
          identifiers may preclude our admissions committee from scheduling
          assessments, extending admission covenants, or ensuring medical
          emergency care.
        </Note>
      </>
    ),
  },
  {
    id: "minors",
    toc: "Student & Minor Safeguards",
    icon: ShieldCheck,
    eyebrow: "Minor Safeguards",
    title: "Student & Minor Data Protections",
    body: (
      <>
        <P>
          In rigorous compliance with India&apos;s Digital Personal Data
          Protection (DPDP) Act 2023, along with international student data
          privacy charters, AUREN International School implements heightened
          protections regarding the data of minors (individuals below the age of
          18):
        </P>

        <blockquote
          data-wipe
          className="rounded-r-md border-l-4 border-secondary bg-[#fdf8e7] px-5 py-5 sm:px-6"
        >
          <p className="font-heading text-lg font-medium italic leading-snug text-heading-dark md:text-xl">
            “AUREN International School does not engage in behavioural tracking,
            profiling, or targeted advertisement directed at minor scholars
            under any circumstance.”
          </p>
          <footer className="mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7a5c14]">
            Institutional Principle of Child Safety
          </footer>
        </blockquote>

        <LeadList
          items={[
            {
              lead: "Verifiable Parental Consent",
              text: "Processing of any minor applicant's details requires the authenticated written or digital consent of a verified custodial parent or lawful guardian.",
            },
            {
              lead: "Prohibition on Commercial Monetization",
              text: "Under no condition are student rosters, academic directories, or photographic materials licensed, transferred, or monetized for commercial advertising or promotional solicitation.",
            },
            {
              lead: "Restricted Campus Media",
              text: "Photographic or video depictions of students engaged in school activities are published solely in official institutional literature, secure family portal updates, or annual yearbooks, subject to opt-out permissions granted upon matriculation.",
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "purposes",
    toc: "Purposes of Processing",
    icon: ClipboardList,
    eyebrow: "Operational Purpose",
    title: "Purposes of Processing",
    body: (
      <>
        <P>
          The School processes personal information strictly for legitimate
          academic, pastoral, administrative, and legal imperatives, including:
        </P>
        <LeadList
          items={[
            {
              icon: ClipboardCheck,
              lead: "Admissions Evaluation & Placement",
              text: "Assessing candidate transcripts, scheduling diagnostic entrance evaluations, conducting confidential faculty interviews, and coordinating boarding house allotments.",
            },
            {
              icon: HeartPulse,
              lead: "Pastoral Care & Health Administration",
              text: "Facilitating immediate access to the campus medical infirmary, maintaining allergy alerts for residential dining halls, and ensuring appropriate physical education protocols.",
            },
            {
              icon: ShieldCheck,
              lead: "Campus Security & Access Governance",
              text: "Managing biometric turnstiles, issuing digital visitor passes, verifying authorized escorts during weekend leaves, and preserving digital audit trails across the Putampalli campus.",
            },
            {
              icon: MessageSquare,
              lead: "Institutional Communications",
              text: "Relaying progress dashboards, termly examination assessments, curricular calendars, emergency weather alerts, and official notices via secure portals and SMS gateways.",
            },
            {
              icon: Landmark,
              lead: "Statutory Compliance",
              text: "Satisfying official reporting mandates issued by the Central Board of Secondary Education (CBSE), Cambridge Assessment International Education (CAIE), and the Department of School Education, Government of Andhra Pradesh.",
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "lawful-basis",
    toc: "Lawful Basis & Consent",
    icon: Scale,
    eyebrow: "Legal Foundations",
    title: "Lawful Basis & Parental Consent",
    body: (
      <>
        <P>
          Our processing of personal data is anchored upon lawful bases
          recognized under prevailing jurisprudence:
        </P>

        <div className="grid gap-3 md:grid-cols-3">
          {BASES.map((b) => (
            <div
              key={b.label}
              data-reveal
              className="group rounded-md bg-section-alt/70 p-4 transition-all duration-500 hover:-translate-y-1 hover:bg-[#f6f0dc] hover:shadow-[0_18px_32px_-24px_rgba(10,33,72,0.4)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7a5c14]">
                {b.label}
              </p>
              <p className="mt-2 text-[13px] leading-[1.7] text-heading-dark/75">
                {b.text}
              </p>
            </div>
          ))}
        </div>

        <P>
          Consent granted may be revoked at any time by lodging written notice
          with the Data Protection Secretariat. However, withdrawal of consent
          does not affect the legality of processing conducted prior to
          revocation, nor does it override statutory obligations to maintain
          permanent student registers.
        </P>
      </>
    ),
  },
  {
    id: "sharing",
    toc: "Sharing & Third Parties",
    icon: Share2,
    eyebrow: "Data Processors",
    title: "Information Sharing & Third-Party Processors",
    body: (
      <>
        <P>
          AUREN International School never trades, leases, sells, or barters
          candidate or family data to third-party commercial brokers.
          Disclosures are restricted exclusively to accredited service partners
          who execute strict confidentiality undertakings:
        </P>
        <LeadList
          items={[
            {
              lead: "Student Information Systems (SIS)",
              text: "Cloud-hosted school enterprise management platforms maintaining student profiles, timetables, and academic marks under ISO 27001-certified controls.",
            },
            {
              lead: "Examination Boards",
              text: "Direct registration with CBSE (New Delhi) and Cambridge International Examinations (UK) for secondary board candidacies and certifications.",
            },
            {
              lead: "Secure Financial Gateways",
              text: "RBI-authorized payment processors facilitating encrypted tuition remissions and fee settlements. No complete credit card or debit card numbers are stored on school servers.",
            },
            {
              lead: "Emergency Medical Partners",
              text: "Designated local hospitals and campus physicians in Kadapa who may require critical medical backgrounds during medical contingencies.",
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "security",
    toc: "Security Architecture",
    icon: Lock,
    eyebrow: "Technical Infrastructure",
    title: "Data Security & Storage Architecture",
    body: (
      <>
        <P>
          The School deploys defense-in-depth digital infrastructure designed to
          insulate personal records against unapproved access, alteration,
          compromise, or catastrophic destruction:
        </P>

        <div className="grid gap-4 sm:grid-cols-2">
          {SECURITY.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                data-reveal
                className="group flex gap-4 rounded-md border border-black/[0.07] bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-[0_20px_36px_-26px_rgba(10,33,72,0.45)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-primary text-secondary transition-transform duration-500 group-hover:scale-110">
                  <Icon size={17} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-heading-dark">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.7] text-heading-dark/75">
                    {s.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <P>
          Periodic vulnerability audits, penetration assessments, and staff data
          stewardship workshops are administered biannually under the direction
          of our IT Director and external cyber-risk consultants.
        </P>
      </>
    ),
  },
  {
    id: "retention",
    toc: "Retention & Archival",
    icon: Archive,
    eyebrow: "Retention Rules",
    title: "Data Retention & Archival Protocols",
    body: (
      <>
        <P>
          Personal information is retained only for the window required to
          fulfill the purposes for which it was gathered, or as mandated by
          education governance statutes:
        </P>

        <div
          data-reveal
          className="overflow-hidden rounded-md border border-black/[0.08]"
        >
          <div className="hidden bg-section-alt px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-heading-dark md:grid md:grid-cols-[1.25fr_1fr_1fr] md:gap-4">
            <span>Record Category</span>
            <span>Retention Period</span>
            <span>Terminal Action</span>
          </div>

          {RETENTION.map((r) => (
            <div
              key={r.category}
              data-reveal
              className="grid gap-3 border-t border-black/[0.06] px-5 py-4 text-[13px] leading-[1.6] transition-colors duration-300 first:border-t-0 hover:bg-secondary/[0.07] md:grid-cols-[1.25fr_1fr_1fr] md:gap-4 md:first:border-t"
            >
              <p className="font-semibold text-heading-dark">
                <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#7a5c14] md:hidden">
                  Record Category
                </span>
                {r.category}
              </p>
              <p className="text-heading-dark/75">
                <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#7a5c14] md:hidden">
                  Retention Period
                </span>
                {r.period}
              </p>
              <p className="text-heading-dark/75">
                <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#7a5c14] md:hidden">
                  Terminal Action
                </span>
                {r.action}
              </p>
            </div>
          ))}
        </div>

        <Note>
          [LEGAL DRAFTING PLACEHOLDER: SPECIFIC RETENTION SCHEDULES AND
          DEPARTMENTAL ARCHIVAL THRESHOLDS ARE SUBJECT TO FORMAL CONFIRMATION
          WITH THE SCHOOL&apos;S SENIOR LEGAL COUNSEL PRIOR TO GAZETTING.]
        </Note>
      </>
    ),
  },
  {
    id: "cookies",
    toc: "Cookies & Tracking",
    icon: Cookie,
    eyebrow: "Cookies & Analytics",
    title: "Cookies & Analytical Technologies",
    body: (
      <>
        <P>
          Our digital properties utilize lightweight, secure cookies and session
          identifiers to facilitate navigational reliability, remember family
          preference settings, and monitor aggregate portal traffic. We
          categorize our digital identifiers as follows:
        </P>
        <LeadList
          items={[
            {
              lead: "Strictly Essential Cookies",
              text: "Indispensable for load balancing, security authentication, and session persistence within the online admissions application suite.",
            },
            {
              lead: "Functional & Preference Cookies",
              text: "Permit the portal to retain selected language, campus visitation selections, and accessibility contrasts.",
            },
            {
              lead: "Aggregate Performance Metrics",
              text: "De-identified analytical telemetry that measures user journey flows and technical load latencies.",
            },
          ]}
        />
        <P>
          Users retain full autonomy to restrict or disable cookies via personal
          browser configurations. To inspect our detailed cookie registry and
          toggle preference switches, please inspect our dedicated{" "}
          <Link
            href="#"
            className="font-semibold text-heading-dark underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary"
          >
            Institutional Cookie Policy
          </Link>
          .
        </P>
      </>
    ),
  },
  /* ---- Clauses 10–13: the supplied PDF ended after clause 09 ---- */
  {
    id: "guardian-rights",
    toc: "Parental & Guardian Rights",
    icon: Users,
    eyebrow: "Guardian Rights",
    title: "Parental & Guardian Rights",
    body: (
      <>
        <P>
          In accordance with the Digital Personal Data Protection (DPDP) Act
          2023, parents and verified lawful guardians retain defined statutory
          rights regarding their scholar&apos;s records:
        </P>
        <LeadList
          items={[
            {
              lead: "Right to Access & Summary",
              text: "Parents may request a formal summary of the scholar's personal data processed by the School, alongside identities of institutional processors.",
            },
            {
              lead: "Right to Rectification & Updating",
              text: "Guardians may request rectification of inaccurate, incomplete, or out-of-date personal identifiers or academic records.",
            },
            {
              lead: "Right to Grievance Redressal",
              text: "Direct access to our designated Data Protection Secretariat to resolve concerns regarding data handling or privacy practices.",
            },
            {
              lead: "Right to Nominate",
              text: "Guardians may nominate another individual to exercise their rights in the event of unforeseen incapacity.",
            },
          ]}
        />
      </>
    ),
  },
  {
    id: "cross-border",
    toc: "Cross-Border Transfers",
    icon: Globe,
    eyebrow: "International Transfers",
    title: "Cross-Border Data Transfers",
    body: (
      <>
        <P>
          AUREN International School primarily stores and processes all
          scholastic and personal records within secure cloud infrastructure
          located within the sovereign territory of <B>India</B>.
        </P>
        <P>
          In specific academic instances—such as registering scholars for
          international curricula (e.g., Cambridge Assessment International
          Education) or overseas academic symposia—necessary candidate details
          may be shared internationally under strict standard contractual
          clauses ensuring equivalent data protection safeguards.
        </P>
      </>
    ),
  },
  {
    id: "revisions",
    toc: "Policy Revisions",
    icon: History,
    eyebrow: "Policy Governance",
    title: "Policy Revisions & Updates",
    body: (
      <>
        <P>
          The School reserves the periodic prerogative to update or revise this
          Privacy Policy to mirror institutional developments, enhanced
          technical safeguards, or statutory education governance enactments.
        </P>
        <P>
          Material revisions will be notified through the official family
          communication portal and published on this page with an amended
          timestamp. Continued use of school digital services confirms formal
          acceptance of the updated terms.
        </P>
      </>
    ),
  },
  {
    id: "secretariat",
    toc: "Secretariat Coordinates",
    icon: Mail,
    eyebrow: "Contact Governance",
    title: "Secretariat Coordinates",
    body: (
      <>
        <P>
          Our Data Governance Secretariat provides written clarification on
          pupil data handling and consent revocations within 7 business days.
        </P>

        <div
          data-reveal
          className="divide-y divide-black/[0.06] rounded-md border border-black/[0.06] bg-section"
        >
          <div className="flex gap-3 p-4 sm:p-5">
            <MapPin size={16} className="mt-0.5 shrink-0 text-secondary" />
            <div>
              <p className="font-heading text-sm font-semibold uppercase tracking-[0.02em] text-heading-dark">
                Data Governance Secretariat
              </p>
              <p className="mt-0.5 text-[13px] text-heading-dark/75">
                Putampalli, Near Yogi Vemana University, Kadapa, YSR Kadapa
                District, Andhra Pradesh - 516004, India
              </p>
            </div>
          </div>
          <div className="flex gap-3 p-4 sm:p-5">
            <Mail size={16} className="mt-0.5 shrink-0 text-secondary" />
            <div>
              <p className="font-heading text-sm font-semibold text-heading-dark">
                Mail (Data Officer)
              </p>
              <a
                href="mailto:sreemedhafoundation@gmail.com"
                className="mt-0.5 inline-block break-all text-[13px] text-heading-dark/75 transition-colors hover:text-secondary"
              >
                sreemedhafoundation@gmail.com
              </a>
            </div>
          </div>
        </div>
      </>
    ),
  },
];

const pad2 = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
const PrivacyContent: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pillReady = useRef(false);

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

        /* reading-progress bar */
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

        const reveals = Array.from(
          el.querySelectorAll<HTMLElement>("[data-reveal], [data-clause-head]"),
        );
        const rules = Array.from(
          el.querySelectorAll<HTMLElement>("[data-rule]"),
        );
        const wipes = Array.from(
          el.querySelectorAll<HTMLElement>("[data-wipe]"),
        );

        gsap.set(reveals, { y: 26, opacity: 0 });
        gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });

        ScrollTrigger.batch(reveals, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 1,
              stagger: 0.07,
              ease: "power4.out",
              overwrite: "auto",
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

        wipes.forEach((w) =>
          gsap.fromTo(
            w,
            { clipPath: "inset(0 100% 0 0)" },
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.4,
              ease: "expo.inOut",
              scrollTrigger: { trigger: w, start: "top 90%", once: true },
            },
          ),
        );
      });

      /* desktop: pin the sidebar (works even if a parent has overflow-hidden) */
      mm.add("(min-width: 1024px)", () => {
        const side = el.querySelector<HTMLElement>("[data-sidebar]");
        if (!side) return;
        const pin = ScrollTrigger.create({
          trigger: side,
          start: `top ${PIN_OFFSET}px`,
          endTrigger: "[data-article]",
          end: () => `bottom ${PIN_OFFSET + side.offsetHeight}px`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });
        return () => pin.kill();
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

  /* ---------- Sliding highlight in the TOC ---------- */
  useEffect(() => {
    const place = (animate: boolean) => {
      const ul = listRef.current;
      const li = ul?.querySelector<HTMLElement>(`[data-toc="${active}"]`);
      const pill = pillRef.current;
      if (!ul || !li || !pill) return;

      const vars = { y: li.offsetTop, height: li.offsetHeight };
      if (animate) {
        gsap.to(pill, { ...vars, duration: 0.6, ease: "power4.out" });
      } else {
        gsap.set(pill, { ...vars, opacity: 1 });
      }

      /* keep the active item inside the scrollable list */
      const box = li.closest<HTMLElement>("[data-toc-scroll]");
      if (box && animate) {
        const top = li.offsetTop + ul.offsetTop;
        const bottom = top + li.offsetHeight;
        if (top < box.scrollTop || bottom > box.scrollTop + box.clientHeight) {
          box.scrollTo({ top: top - box.clientHeight / 2, behavior: "smooth" });
        }
      }
    };

    place(pillReady.current);
    pillReady.current = true;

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
          {/* ===== Sidebar (pinned by GSAP on desktop) ===== */}
          <aside data-sidebar className="flex flex-col gap-4">
            <nav
              data-side
              aria-label="On this page"
              className="relative overflow-hidden rounded-md border border-secondary/25 bg-[#f8f4e9] p-4 shadow-[0_8px_30px_-24px_rgba(10,33,72,0.35)] sm:p-5"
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
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-heading-dark">
                  On This Page
                </span>
                <span className="flex items-center gap-2">
                  <span className="rounded-full bg-secondary/25 px-2 py-0.5 text-[10px] font-bold text-[#7a5c14]">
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
                  className="overflow-hidden lg:max-h-[calc(100vh-25rem)] lg:overflow-y-auto lg:overscroll-contain [scrollbar-width:thin]"
                >
                  <ul ref={listRef} className="relative mt-4 space-y-0.5">
                    <span
                      ref={pillRef}
                      aria-hidden="true"
                      className="absolute left-0 top-0 w-full rounded-[4px] bg-secondary/25 opacity-0"
                    />
                    {CLAUSES.map((c) => {
                      const on = active === c.id;
                      const Icon = c.icon;
                      return (
                        <li key={c.id} data-toc={c.id} className="relative">
                          <button
                            type="button"
                            onClick={() => goTo(c.id)}
                            className={`flex w-full items-center gap-2.5 px-2.5 py-2 text-left text-xs transition-all duration-500 ${
                              on
                                ? "font-semibold text-heading-dark"
                                : "text-heading-dark/70 hover:translate-x-1 hover:text-heading-dark"
                            }`}
                          >
                            <Icon
                              size={13}
                              className={`shrink-0 transition-colors duration-500 ${
                                on ? "text-[#7a5c14]" : "text-heading-dark/40"
                              }`}
                            />
                            {c.toc}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="mt-4 border-t border-black/[0.07] pt-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-heading-dark">
                  Need Data Clarification?
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-heading-dark/65">
                  Our Data Governance Secretariat provides written clarification
                  on pupil data handling and consent revocations within 7
                  business days.
                </p>
                <button
                  type="button"
                  onClick={() => goTo("secretariat")}
                  className="group mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#7a5c14] transition-colors hover:text-primary"
                >
                  Contact Data Officer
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
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]">
                      Section {pad2(i + 1)} / {c.eyebrow}
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-semibold leading-snug text-primary md:text-2xl xl:text-[28px]">
                      <span
                        className={`transition-colors duration-500 ${
                          active === c.id ? "text-secondary" : ""
                        }`}
                      >
                        {pad2(i + 1)}.
                      </span>{" "}
                      {c.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => copyLink(c.id)}
                    aria-label={`Copy link to section ${pad2(i + 1)}`}
                    className="relative mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-heading-dark/40 transition-all duration-300 hover:bg-section-alt hover:text-[#7a5c14] lg:opacity-0 lg:group-hover:opacity-100"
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

export default PrivacyContent;
