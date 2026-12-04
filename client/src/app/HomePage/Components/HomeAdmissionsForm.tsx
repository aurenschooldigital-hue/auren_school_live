"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SplitWords } from "../../../components/ui/SplitText";
import { showToast } from "@/components/ui/Toast";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const HEADING = "Every Great Journey Begins With a Question.";
const HELPLINE = "+91 90100 00000";

/* TODO: confirm the grade list */
const GRADES = [
  "Pre-KG",
  "LKG",
  "UKG",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
];

const POINTS = [
  "Transparent, conversation-based child and family dialogue",
  "Individualized diagnostic assessments focused on aptitude, not stress",
  "Day boarding and weekly residential boarding options",
];

type Values = {
  name: string;
  phone: string;
  email: string;
  grade: string;
  message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  name: "",
  phone: "",
  email: "",
  grade: "",
  message: "",
};

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter the parent's full name.";
  if (!/^[+()\d\s-]{8,16}$/.test(v.phone.trim()))
    e.phone = "Enter a valid phone number.";
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";
  if (!v.grade) e.grade = "Please select a grade.";
  return e;
};

const inputBase =
  "peer w-full border border-secondary/30 bg-white px-3.5 py-3 text-sm text-heading-dark outline-none transition-colors duration-300 placeholder:text-heading-dark/45 focus:border-secondary";

const labelBase =
  "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-heading-dark";

const Underline: React.FC = () => (
  <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-secondary transition-all duration-500 ease-out peer-focus:w-full" />
);

const ErrorText: React.FC<{ error?: string }> = ({ error }) =>
  error ? (
    <p role="alert" className="mt-1 text-[11px] text-red-700">
      {error}
    </p>
  ) : null;

const HomeAdmissionsForm: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const submitRef = useMagnetic<HTMLButtonElement>(0.15);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 72%" },
        });

        tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 1 })
          .from(
            "[data-word]",
            { yPercent: 120, rotateZ: 3, duration: 1.2, stagger: 0.06 },
            0.1,
          )
          .from(
            "[data-fade]",
            { y: 26, opacity: 0, duration: 1.1, stagger: 0.1 },
            "-=0.8",
          )
          .from(
            "[data-point]",
            { x: -24, opacity: 0, duration: 1, stagger: 0.1 },
            "-=0.9",
          )
          .from(
            "[data-rule]",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 1.4,
              ease: "expo.inOut",
            },
            "-=0.8",
          )
          .fromTo(
            "[data-form]",
            { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)", y: 30 },
            {
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              y: 0,
              duration: 1.6,
              ease: "expo.inOut",
            },
            0.3,
          )
          .from(
            "[data-field]",
            { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 },
            "-=0.8",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* success message animates in */
  useEffect(() => {
    if (status !== "success") return;
    gsap.fromTo(
      "[data-success] > *",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power4.out" },
    );
    gsap.fromTo(
      "[data-check]",
      { scale: 0, rotate: -40 },
      { scale: 1, rotate: 0, duration: 1, ease: "back.out(2.4)" },
    );
  }, [status]);

  const set =
    (k: keyof Values) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setValues((v) => ({ ...v, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      gsap.fromTo(
        "[data-form]",
        { x: -8 },
        { x: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" },
      );
      return;
    }

    setStatus("loading");
    try {
      const payload = {
        fullName: values.name,
        email: values.email,
        countryCode: "+91",
        phoneNumber: values.phone,
        relationshipToStudent: "Parent",
        gradeInterestedIn: [values.grade],
        academicYearOfInterest: ["Academic Year 2026–2027"],
        focusOfEnquiry: ["Admissions"],
        additionalInquiries: values.message || null,
        consent: true,
      };

      const res = await api({
        url: SummaryApi.createEnquiry.url,
        method: SummaryApi.createEnquiry.method,
        data: payload,
      });

      if (res.data?.success) {
        setStatus("success");
        setValues(EMPTY);
        showToast(
          "Your admissions enquiry has been successfully submitted.",
          "success",
        );
      } else {
        throw new Error(res.data?.message || "Submission failed");
      }
    } catch (err: unknown) {
      setStatus("error");
      const responseMessage =
        typeof err === "object" && err !== null && "response" in err
          ? (err as {
              response?: { data?: { message?: unknown } };
            }).response?.data?.message
          : undefined;
      const errorMsg =
        typeof responseMessage === "string" && responseMessage
          ? responseMessage
          : "Something went wrong. Please try again.";
      showToast(errorMsg, "error");
    }
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-heading-dark">
      <div className="pointer-events-none absolute -left-32 top-10 h-[380px] w-[380px] rounded-full bg-secondary/[0.07] blur-[120px]" />

      <div className={`${CONTAINER} py-16`}>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-20">
          {/* ---------- Left ---------- */}
          <div>
            <p
              data-eyebrow
              className="text-[11px] font-semibold uppercase tracking-[0.3em] text-secondary"
            >
              Admissions AY 2027–28
            </p>

            <h2
              aria-label={HEADING}
              className="mt-4 max-w-xl font-heading text-3xl sm:text-3xl font-normal leading-[1.15] text-white md:text-4xl lg:text-5xl"
            >
              <SplitWords text={HEADING} />
            </h2>

            <p
              data-fade
              className="mt-6 max-w-xl text-base leading-[1.75] text-white/70"
            >
              Discover a learning environment where your child is encouraged to
              think, explore, create, and grow. Cohort admissions are now open
              for Pre-KG through Grade 8.
            </p>

            <ul className="mt-6 space-y-3">
              {POINTS.map((p) => (
                <li
                  key={p}
                  data-point
                  className="flex items-start gap-3 text-sm text-secondary/80"
                >
                  <Check size={14} className="mt-1 shrink-0 text-secondary" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="relative mt-8 max-w-xl pt-6">
              <span
                data-rule
                className="absolute left-0 top-0 h-px w-full bg-white/15"
              />
              <p
                data-fade
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55"
              >
                Admissions Helpline
              </p>
              <a
                data-fade
                href={`tel:${HELPLINE.replace(/\s/g, "")}`}
                className="mt-1 inline-block font-heading text-2xl text-secondary transition-colors hover:text-white"
              >
                {HELPLINE}
              </a>
            </div>
          </div>

          {/* ---------- Form ---------- */}
          <div
            data-form
            className="relative border border-secondary/60 bg-section p-6 will-change-[clip-path] sm:p-8 xl:p-10"
          >
            {status === "success" ? (
              <div
                data-success
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <span
                  data-check
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white"
                >
                  <Check size={26} />
                </span>
                <h3 className="mt-6 font-heading text-3xl font-medium text-heading-dark">
                  Thank you for reaching out.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-heading-dark/75">
                  Our Admissions Secretariat has received your enquiry and will
                  contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#7a5c14] underline decoration-secondary underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <p
                  data-field
                  className="text-[11px] font-semibold uppercase tracking-[0.26em] text-secondary"
                >
                  Request Information
                </p>
                <h3
                  data-field
                  className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-3xl"
                >
                  Admissions Inquiry Form
                </h3>

                <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
                  <div data-field>
                    <label htmlFor="adm-name" className={labelBase}>
                      Parent&apos;s Full Name *
                    </label>
                    <div className="relative">
                      <input
                        id="adm-name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={set("name")}
                        placeholder="e.g. Radhika Sharma"
                        aria-invalid={!!errors.name}
                        className={inputBase}
                      />
                      <Underline />
                    </div>
                    <ErrorText error={errors.name} />
                  </div>

                  <div data-field>
                    <label htmlFor="adm-phone" className={labelBase}>
                      Phone Number *
                    </label>
                    <div className="relative">
                      <input
                        id="adm-phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={set("phone")}
                        placeholder="+91 98765 43210"
                        aria-invalid={!!errors.phone}
                        className={inputBase}
                      />
                      <Underline />
                    </div>
                    <ErrorText error={errors.phone} />
                  </div>

                  <div data-field>
                    <label htmlFor="adm-email" className={labelBase}>
                      Email Address *
                    </label>
                    <div className="relative">
                      <input
                        id="adm-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={set("email")}
                        placeholder="name@domain.com"
                        aria-invalid={!!errors.email}
                        className={inputBase}
                      />
                      <Underline />
                    </div>
                    <ErrorText error={errors.email} />
                  </div>

                  <div data-field>
                    <label htmlFor="adm-grade" className={labelBase}>
                      Grade of Entry *
                    </label>
                    <div className="relative">
                      <select
                        id="adm-grade"
                        value={values.grade}
                        onChange={set("grade")}
                        aria-invalid={!!errors.grade}
                        className={`${inputBase} appearance-none pr-10 ${
                          values.grade ? "" : "text-heading-dark/55"
                        }`}
                      >
                        <option value="">Select Grade</option>
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-heading-dark/60"
                      />
                      <Underline />
                    </div>
                    <ErrorText error={errors.grade} />
                  </div>

                  <div data-field className="sm:col-span-2">
                    <label htmlFor="adm-msg" className={labelBase}>
                      Your Message or Questions
                    </label>
                    <div className="relative">
                      <textarea
                        id="adm-msg"
                        rows={3}
                        value={values.message}
                        onChange={set("message")}
                        placeholder="Tell us about your child's interests and questions you have for our team..."
                        className={`${inputBase} resize-none`}
                      />
                      <Underline />
                    </div>
                  </div>
                </div>

                {status === "error" && (
                  <p role="alert" className="mt-4 text-[13px] text-red-700">
                    Something went wrong while sending your enquiry. Please try
                    again or call the admissions helpline.
                  </p>
                )}

                <div data-field className="mt-6">
                  <button
                    // ref={submitRef}
                    type="submit"
                    disabled={status === "loading"}
                    className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden bg-heading-dark px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-secondary disabled:cursor-not-allowed disabled:opacity-80"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-secondary transition-transform duration-500 ease-out group-hover:translate-x-0" />
                    {status === "loading" ? (
                      <Loader2
                        size={16}
                        className="relative animate-spin group-hover:text-heading-dark"
                      />
                    ) : null}
                    <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                      {status === "loading"
                        ? "Sending…"
                        : "Submit Admissions Enquiry"}
                    </span>
                    {status !== "loading" && (
                      <ArrowRight
                        size={14}
                        className="relative transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-heading-dark"
                      />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeAdmissionsForm;
