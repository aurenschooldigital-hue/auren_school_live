"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
import { SplitWords } from "@/components/ui/SplitText";
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
import { showToast } from "@/components/ui/Toast";
// import { useMagnetic } from "@/components/ui/useMagnetic";
const VisitImg = cloudinary.contactUs.form;

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const EXPECT = [
  {
    t: "Personalized Tour with Leadership",
    d: "Accompanied by an Academic Dean or senior faculty member.",
  },
  {
    t: "Overview of Inquiry Studios & Labs",
    d: "Hands-on walkthrough of biology, robotics, and digital visual art spaces.",
  },
  {
    t: "Pastoral Care & Residential Walkthrough",
    d: "Inspection of the boarding houses, infirmary, and pastoral common rooms.",
  },
  {
    t: "Q&A with Admissions Director",
    d: "Dialogue on cohort compatibility, scholarship schemes, and key calendar dates.",
  },
];

/* Pre-KG to Grade VIII are the current offerings */
const GRADES = [
  "Pre-KG",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
];

const WINDOWS = [
  "Morning · 09:00 – 11:30",
  "Midday · 11:30 – 14:00",
  "Afternoon · 14:00 – 16:00",
];

type Values = {
  name: string;
  email: string;
  phone: string;
  grade: string;
  date: string;
  window: string;
  interests: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  name: "",
  email: "",
  phone: "",
  grade: "",
  date: "",
  window: "",
  interests: "",
};

const FIELD =
  "w-full border border-transparent bg-white px-4 py-3.5 pr-12 text-sm text-heading-dark placeholder:text-heading-dark/40 transition-colors focus:border-secondary focus:outline-none aria-[invalid=true]:border-red-500/70 appearance-none";

const LABEL =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.08em] text-heading-dark";

const Req = () => (
  <span aria-hidden="true" className="text-red-600">
    {" "}
    *
  </span>
);

const ContactVisit: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const submitRef = useMagnetic<HTMLButtonElement>(0.15);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const minDate = new Date().toISOString().split("T")[0];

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
            stagger: 0.14,
            ease: "expo.out",
            clearProps: "clipPath,transform",
            scrollTrigger: { trigger: "[data-grid]", start: "top 85%" },
          },
        );

        gsap.fromTo(
          "[data-img]",
          { scale: 1.25 },
          {
            scale: 1,
            duration: 2,
            ease: "power4.out",
            scrollTrigger: { trigger: "[data-grid]", start: "top 80%" },
          },
        );

        gsap.from("[data-expect]", {
          x: -20,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-expect-list]", start: "top 88%" },
        });

        gsap.from("[data-field]", {
          y: 18,
          opacity: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-form]", start: "top 82%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const set =
    (k: keyof Values) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setValues((v) => ({ ...v, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
      if (status === "sent") setStatus("idle");
    };

  const validate = (v: Values): Errors => {
    const er: Errors = {};
    if (!v.name.trim()) er.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email))
      er.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(v.phone.replace(/\s/g, "")))
      er.phone = "Enter a 10-digit phone number.";
    if (!v.grade) er.grade = "Select a grade level.";
    if (!v.date) er.date = "Choose a visit date.";
    if (!v.window) er.window = "Select a time window.";
    return er;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate(values);
    setErrors(er);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      root.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const payload = {
        fullName: values.name,
        email: values.email,
        countryCode: "+91",
        phone: values.phone,
        anticipatedGradeLevel: values.grade,
        preferredDate: values.date,
        preferredWindow: values.window,
        discussionAreas: values.interests || "",
      };

      const res = await api({
        url: SummaryApi.createContact.url,
        method: SummaryApi.createContact.method,
        data: payload,
      });

      if (res.data?.success) {
        setStatus("sent");
        setValues(EMPTY);
        showToast(
          "Your campus visit enquiry has been successfully scheduled.",
          "success",
        );
      } else {
        throw new Error(res.data?.message || "Submission failed");
      }
    } catch (err: unknown) {
      setStatus("idle");
      const response =
        typeof err === "object" && err !== null && "response" in err
          ? err.response
          : undefined;
      const data =
        typeof response === "object" && response !== null && "data" in response
          ? response.data
          : undefined;
      const errorMsg =
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
          ? data.message
          : "Something went wrong. Please try again.";
      showToast(errorMsg, "error");
    }
  };

  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`err-${k}`} className="mt-1.5 text-[11px] text-red-600">
        {errors[k]}
      </p>
    ) : null;

  const aria = (k: keyof Values) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `err-${k}` : undefined,
  });

  return (
    <section ref={root} id="visit" className="relative scroll-mt-20 bg-white">
      <div className={`${CONTAINER} pt-10 pb-20`}>
        <div data-head-wrap>
          <p
            data-eyebrow
            className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-secondary sm:text-[11px]"
          >
            {/* <span aria-hidden="true" className="h-px w-6 bg-secondary sm:w-8" /> */}
            Individual Visitation
          </p>
          <h2
            aria-label="Experience Auren in Person."
            className="mt-3 font-heading text-3xl font-medium leading-[1.15] text-heading-dark md:text-4xl lg:text-5xl"
          >
            <SplitWords text="Experience Auren in Person." />
          </h2>
          <p
            data-fade
            className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-heading-dark/75"
          >
            We would be delighted to hear from families interested in
            discovering more about the Auren learning community. Send us a visit
            enquiry and our team can help you with the next steps.
          </p>
        </div>

        <div
          data-grid
          className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.2fr)] lg:gap-8"
        >
          {/* Left column */}
          <div className="space-y-6">
            <article
              data-card
              className="overflow-hidden border border-secondary/30 bg-[#faf8f3] shadow-[0_18px_40px_-34px_rgba(10,33,72,0.4)]"
            >
              <div className="relative aspect-[16/8] w-full overflow-hidden">
                <div
                  data-img
                  className="absolute inset-0 will-change-transform"
                >
                  <Image
                    src={VisitImg}
                    alt="Five children walking together across a sunlit campus path"
                    fill
                    sizes="(min-width:1280px) 600px, (min-width:1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold text-heading-dark">
                  The Sanctuary Walkthrough
                </h3>
                <p className="mt-3 max-w-md text-[13px] leading-[1.8] text-heading-dark/75">
                  Campus visits are hosted individually to ensure prospective
                  parents and scholars can examine our scholarly ateliers, STEM
                  makerspaces, residential quads, and dining refectory
                  unhurriedly.
                </p>
              </div>
            </article>

            <article
              data-card
              className="border border-secondary/30 bg-white p-6 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.4)]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-secondary">
                What to expect during your visit
              </p>
              <ul data-expect-list className="mt-5 space-y-5">
                {EXPECT.map((x) => (
                  <li key={x.t} data-expect className="flex gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 fill-secondary text-white"
                    />
                    <div>
                      <p className="text-[13px] font-semibold text-heading-dark">
                        {x.t}
                      </p>
                      <p className="mt-1 max-w-sm text-xs leading-[1.7] text-heading-dark/70">
                        {x.d}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Form */}
          <form
            data-card
            data-form
            noValidate
            onSubmit={onSubmit}
            className="border border-secondary/30 bg-[#faf8f3] p-6 shadow-[0_18px_40px_-34px_rgba(10,33,72,0.4)] sm:p-8"
          >
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <div data-field>
                <label htmlFor="v-name" className={LABEL}>
                  Parent / Visitor Full Name
                  <Req />
                </label>
                <input
                  id="v-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Dr. Anandhi Raman"
                  value={values.name}
                  onChange={set("name")}
                  className={FIELD}
                  {...aria("name")}
                />
                {err("name")}
              </div>

              <div data-field>
                <label htmlFor="v-email" className={LABEL}>
                  Email Address
                  <Req />
                </label>
                <input
                  id="v-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="e.g. a.raman@domain.com"
                  value={values.email}
                  onChange={set("email")}
                  className={FIELD}
                  {...aria("email")}
                />
                {err("email")}
              </div>

              <div data-field>
                <label htmlFor="v-phone" className={LABEL}>
                  Phone Number
                  <Req />
                </label>
                <div className="flex">
                  <span className="flex items-center bg-[#ebe9e4] px-3.5 text-sm font-medium text-heading-dark">
                    +91
                  </span>
                  <input
                    id="v-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    value={values.phone}
                    onChange={set("phone")}
                    className={`${FIELD} ml-0.5`}
                    {...aria("phone")}
                  />
                </div>
                {err("phone")}
              </div>

            <div data-field>
                <label htmlFor="v-grade" className={LABEL}>
                  Student’s Current Grade
                  <Req />
                </label>
                <div className="relative">
                  <select
                    id="v-grade"
                    name="grade"
                    value={values.grade}
                    onChange={set("grade")}
                    className={`${FIELD} ${values.grade ? "" : "text-heading-dark/60"}`}
                    {...aria("grade")}
                  >
                    <option value="">Select anticipated grade level</option>
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                {err("grade")}
              </div>

              <div data-field>
                <label htmlFor="v-date" className={LABEL}>
                  Preferred Visit Date
                  <Req />
                </label>
                <input
                  id="v-date"
                  name="date"
                  type="date"
                  min={minDate}
                  value={values.date}
                  onChange={set("date")}
                  className={FIELD}
                  {...aria("date")}
                />
                {err("date")}
              </div>

              <div data-field>
                <label htmlFor="v-window" className={LABEL}>
                  Preferred Time Window
                  <Req />
                </label>
                <select
                  id="v-window"
                  name="window"
                  value={values.window}
                  onChange={set("window")}
                  className={`${FIELD} ${values.window ? "" : "text-heading-dark/60"}`}
                  {...aria("window")}
                >
                  <option value="">Select preferred window</option>
                  {WINDOWS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
                {err("window")}
              </div>

              <div data-field className="sm:col-span-2">
                <label htmlFor="v-interests" className={LABEL}>
                  Specific Academic or Co-Curricular Areas of Interest
                </label>
                <textarea
                  id="v-interests"
                  name="interests"
                  rows={4}
                  placeholder="Please share any particular areas you wish to discuss (e.g. CBSE pathway, residential life, STEM laboratories, athletic training facilities)…"
                  value={values.interests}
                  onChange={set("interests")}
                  className={`${FIELD} resize-y`}
                />
              </div>
            </div>

            <div
              data-field
              className="mt-6 flex gap-3 bg-[#ebe9e4] px-4 py-4 text-xs leading-[1.7] text-heading-dark/80"
            >
              <Info
                size={15}
                className="mt-0.5 shrink-0 text-heading-dark/60"
              />
              <p className="max-w-md">
                Enquiries are reviewed promptly by the Admissions &amp;
                Secretariat Office. Submitting this form expresses interest and
                does not constitute a confirmed calendar appointment.
              </p>
            </div>

            <div
              data-field
              className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <button
                // ref={submitRef}
                type="submit"
                disabled={status === "sending"}
                className="group relative inline-flex w-fit items-center gap-2 overflow-hidden bg-heading-dark px-7 py-4 text-[13px] font-semibold text-white disabled:opacity-70"
              >
                <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative flex items-center gap-2 transition-colors duration-500 group-hover:text-heading-dark">
                  {status === "sending" ? "Sending…" : "Submit Visit Enquiry"}
                  <ArrowRight size={14} />
                </span>
              </button>
              <p className="text-xs text-heading-dark/65">
                Encrypted institutional transmission
              </p>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={
                status === "sent"
                  ? "mt-5 border-l-2 border-secondary bg-white px-4 py-3 text-xs leading-[1.7] text-heading-dark"
                  : "sr-only"
              }
            >
              {status === "sent"
                ? "Thank you. Your visit enquiry has been received and our admissions team will be in touch shortly."
                : ""}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactVisit;
