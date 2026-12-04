"use client";

import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  FileUp,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SummaryApi from "@/common/SummaryApi";
import api from "@/common/apiClient";
// import { useMagnetic } from "@/components/ui/useMagnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const TIERS = [
  "Early Career (0–2 years)",
  "Developing (3–5 years)",
  "Established (6–10 years)",
  "Senior (11–20 years)",
  "Distinguished (20+ years)",
];

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_WORDS = 500;

type Values = {
  name: string;
  email: string;
  phone: string;
  school: string;
  years: string;
  statement: string;
};
type Errors = Partial<
  Record<keyof Values | "file" | "consent" | "submit", string>
>;

const INITIAL: Values = {
  name: "",
  email: "",
  phone: "",
  school: "",
  years: "",
  statement: "",
};

const INPUT =
  "w-full rounded-sm border border-black/[0.04] bg-white px-4 py-3.5 text-sm text-heading-dark shadow-[0_1px_2px_rgba(10,33,72,0.05)] outline-none transition-shadow duration-300 placeholder:text-heading-dark/40 focus:shadow-[0_0_0_2px_rgba(198,164,92,0.75)]";

const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

const Field: React.FC<{
  label: string;
  required?: boolean;
  error?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}> = ({ label, required, error, aside, children }) => (
  <div data-field className="min-w-0">
    <div className="mb-2 flex items-end justify-between gap-3">
      <label className="text-[13px] font-semibold text-heading-dark">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {aside}
    </div>
    {children}
    {error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
  </div>
);

const JobApplyForm: React.FC<{
  roleTitle?: string;
  jobOpeningId: string;
}> = ({ roleTitle = "Primary School Teacher", jobOpeningId }) => {
  const root = useRef<HTMLElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  // const submitRef = useMagnetic<HTMLButtonElement>(0.08);

  const [values, setValues] = useState<Values>(INITIAL);
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [drag, setDrag] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const words = countWords(values.statement);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: root.current, start: "top 75%" },
        });

        tl.fromTo(
          "[data-card]",
          {
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
            y: 60,
          },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            y: 0,
            duration: 1.6,
            ease: "expo.inOut",
          },
        )
          .from("[data-eyebrow]", { y: 12, opacity: 0, duration: 0.9 }, 0.6)
          .from(
            "[data-line]",
            { yPercent: 120, rotateZ: 1.5, duration: 1.3 },
            0.7,
          )
          .from(
            "[data-fade]",
            { y: 22, opacity: 0, duration: 1, stagger: 0.08 },
            "-=0.9",
          )
          .from(
            "[data-field]",
            { y: 22, opacity: 0, duration: 0.9, stagger: 0.06 },
            "-=0.8",
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const set = (k: keyof Values, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k] || errors.submit) {
      setErrors((e) => ({ ...e, [k]: undefined, submit: undefined }));
    }
  };

  const pickFile = (f?: File | null) => {
    if (!f) return;
    if (!/\.(pdf|docx)$/i.test(f.name)) {
      setErrors((e) => ({ ...e, file: "Please upload a PDF or DOCX file." }));
      return;
    }
    if (f.size > MAX_BYTES) {
      setErrors((e) => ({ ...e, file: "File must be 10MB or smaller." }));
      return;
    }
    setFile(f);
    setErrors((e) => ({ ...e, file: undefined, submit: undefined }));
  };

  const removeFile = () => {
    setFile(null);
    if (fileInput.current) {
      fileInput.current.value = "";
    }
  };

  const validate = () => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Please enter your full legal name.";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
      e.email = "Enter a valid email address.";
    if (values.phone.replace(/\D/g, "").length < 8)
      e.phone = "Enter a valid telephone number.";
    if (!values.school.trim())
      e.school = "Tell us your current school and role.";
    if (!values.years) e.years = "Select your experience tier.";
    if (!values.statement.trim()) e.statement = "Please add a short statement.";
    else if (words > MAX_WORDS)
      e.statement = `Please keep your statement within ${MAX_WORDS} words.`;
    if (!file) e.file = "Please attach your CV.";
    if (!consent) e.consent = "Consent is required to proceed.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();

    if (busy) return;
    if (!validate()) return;

    if (!jobOpeningId) {
      setErrors((e) => ({
        ...e,
        submit: "Unable to identify the selected job opening.",
      }));
      return;
    }

    try {
      setBusy(true);
      setErrors((e) => ({ ...e, submit: undefined }));

      const formData = new FormData();
      formData.append("jobOpening", jobOpeningId);
      formData.append("jobTitle", roleTitle);
      formData.append("applicantName", values.name.trim());
      formData.append("email", values.email.trim());
      formData.append("phoneNumber", values.phone.trim());
      formData.append("currentInstitutionAndRole", values.school.trim());
      formData.append("teachingExperience", values.years);
      formData.append("coverLetter", values.statement.trim());
      formData.append("consentGiven", "true");
      formData.append("documents", file as File);

      const response = await api.post(
        SummaryApi.createJobApplication.url,
        formData,
      );

      if (response.data?.success === false) {
        throw new Error(
          response.data.message || "Application submission failed.",
        );
      }

      setDone(true);

      requestAnimationFrame(() => {
        gsap.from("[data-success] > *", {
          y: 24,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
        });
      });
    } catch (err: unknown) {
      const axiosError = err as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      setErrors((e) => ({
        ...e,
        submit:
          axiosError.response?.data?.message ||
          (err instanceof Error
            ? err.message
            : "Unable to submit your application. Please try again."),
      }));
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    setValues(INITIAL);
    setFile(null);
    if (fileInput.current) {
      fileInput.current.value = "";
    }
    setConsent(false);
    setErrors({});
    setDone(false);
  };

  return (
    <section
      ref={root}
      id="apply"
      className="relative scroll-mt-20 bg-[#f4f3ee]"
    >
      <div className={`${CONTAINER} py-12 md:py-16`}>
        <div
          data-card
          className="mx-auto max-w-[1264px] rounded-xl bg-white px-5 py-8 shadow-[0_4px_30px_-18px_rgba(10,33,72,0.35)] will-change-[clip-path] sm:px-8 sm:py-10 lg:px-12"
        >
          {done ? (
            <div
              data-success
              className="flex min-h-[420px] flex-col items-center justify-center text-center"
            >
              <CheckCircle2 size={44} className="text-[#7a5c14]" />
              <h3 className="mt-5 font-heading text-2xl font-semibold text-heading-dark md:text-3xl">
                Application received.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-[1.8] text-heading-dark/75">
                Thank you for applying for the {roleTitle} position. Our Senior
                Academic Senate will review your dossier in confidence and write
                to you personally.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 rounded-[3px] bg-section-alt px-5 py-2.5 text-sm font-medium text-heading-dark transition-colors hover:bg-secondary/30"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <>
              <p
                data-eyebrow
                className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7a5c14]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#7a5c14]" />
                Faculty Candidate Dossier
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold leading-[1.1] text-heading-dark md:text-4xl xl:text-5xl">
                <span className="block overflow-hidden pb-[0.14em]">
                  <span data-line className="block will-change-transform">
                    Apply for This Position
                  </span>
                </span>
              </h2>
              <p
                data-fade
                className="mt-3 max-w-2xl text-base leading-[1.75] text-heading-dark/80 md:text-lg"
              >
                Interested in this scholarly opportunity? Share your credentials
                with our Academic Search Committee. Every submission is treated
                with the highest institutional discretion.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2 md:gap-x-4">
                  <Field label="Full Legal Name" required error={errors.name}>
                    <input
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="e.g., Dr. Eleanor Vance, M.Ed."
                      className={INPUT}
                    />
                  </Field>
                  <Field
                    label="Institutional / Personal Email"
                    required
                    error={errors.email}
                  >
                    <input
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="e.g., e.vance@pedagogy.org"
                      className={INPUT}
                    />
                  </Field>
                  <Field
                    label="Contact Telephone Number"
                    required
                    error={errors.phone}
                  >
                    <input
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="+91 98450 00000"
                      className={INPUT}
                    />
                  </Field>
                  <Field
                    label="Current School / Institution & Role"
                    required
                    error={errors.school}
                  >
                    <input
                      type="text"
                      value={values.school}
                      onChange={(e) => set("school", e.target.value)}
                      placeholder="e.g., Grade 3 Homeroom Lead, Bangalore"
                      className={INPUT}
                    />
                  </Field>
                </div>

                <Field
                  label="Years of Teaching in Inquiry / International Curricula"
                  required
                  error={errors.years}
                >
                  <div className="relative">
                    <select
                      value={values.years}
                      onChange={(e) => set("years", e.target.value)}
                      className={`${INPUT} cursor-pointer appearance-none pr-10 ${
                        values.years ? "" : "text-heading-dark"
                      }`}
                    >
                      <option value="" disabled>
                        Select your professional experience tier
                      </option>
                      {TIERS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-heading-dark/60"
                    />
                  </div>
                </Field>

                <Field
                  label="Statement of Educational Intent / Cover Note"
                  required
                  error={errors.statement}
                  aside={
                    <span
                      className={`text-[11px] tabular-nums ${
                        words > MAX_WORDS ? "text-red-600" : "text-heading-dark/70"
                      }`}
                    >
                      {words > 0
                        ? `${words} / ${MAX_WORDS} words`
                        : `Max ${MAX_WORDS} words`}
                    </span>
                  }
                >
                  <textarea
                    rows={6}
                    value={values.statement}
                    onChange={(e) => set("statement", e.target.value)}
                    placeholder="Articulate your pedagogical philosophy, how you kindle student agency, and what draws your scholarship toward Auren’s sanctuary campus..."
                    className={`${INPUT} resize-none leading-relaxed`}
                  />
                </Field>

                <Field
                  label="Curriculum Vitae & Supporting Portfolio"
                  required
                  error={errors.file}
                >
                  <input
                    ref={fileInput}
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    className="sr-only"
                    onChange={(e) => pickFile(e.target.files?.[0])}
                  />
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInput.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        fileInput.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDrag(true);
                    }}
                    onDragLeave={() => setDrag(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDrag(false);
                      pickFile(e.dataTransfer.files?.[0]);
                    }}
                    className={`group cursor-pointer rounded-md px-4 py-10 text-center transition-all duration-300 ${
                      drag
                        ? "bg-[#fdf8e7] ring-2 ring-secondary"
                        : "bg-[#f4f3ee] hover:bg-[#f8f1d9]"
                    }`}
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-white text-[#7a5c14] shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
                      <FileUp size={20} />
                    </span>

                    {file ? (
                      <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-heading-dark shadow-sm">
                        <span className="truncate">{file.name}</span>
                        <button
                          type="button"
                          aria-label="Remove file"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile();
                          }}
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-section-alt transition hover:bg-primary hover:text-white"
                        >
                          <X size={11} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="mt-4 font-heading text-lg font-semibold text-heading-dark md:text-xl">
                          Drag and drop your CV or{" "}
                          <span className="text-[#7a5c14] underline underline-offset-4">
                            browse local files
                          </span>
                        </p>
                        <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-heading-dark/75">
                          Supported formats: PDF or DOCX up to 10MB. Include
                          academic transcripts &amp; professional references if
                          available.
                        </p>
                      </>
                    )}
                  </div>
                </Field>

                <div data-field>
                  <label className="flex cursor-pointer items-start gap-3 rounded-sm bg-[#f4f3ee] px-3 py-3.5 text-xs leading-[1.7] text-heading-dark/85">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent || errors.submit) {
                          setErrors((s) => ({
                            ...s,
                            consent: undefined,
                            submit: undefined,
                          }));
                        }
                      }}
                      className="mt-1 h-3.5 w-3.5 shrink-0 cursor-pointer accent-[#7a5c14]"
                    />
                    <span className="max-w-3xl">
                      I consent to the confidential review and secure processing
                      of my submitted application materials by Auren
                      International School for faculty recruitment purposes,
                      governed by the institutional safeguarding and privacy
                      protocols.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 text-[11px] text-red-600">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {errors.submit && (
                  <p className="text-xs font-medium text-red-600">
                    {errors.submit}
                  </p>
                )}

                <div
                  data-field
                  className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-center sm:justify-between"
                >
                  <button
                    // ref={submitRef}
                    type="submit"
                    disabled={busy}
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-[3px] bg-[#fdd58b] px-8 py-4 text-sm font-semibold text-heading-dark shadow-[0_16px_32px_-18px_rgba(198,164,92,0.9)] disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:min-w-[337px]"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-x-0" />
                    <span className="relative transition-colors duration-500 group-hover:text-white">
                      {busy ? "Submitting…" : "Submit Application Dossier"}
                    </span>
                    {!busy && (
                      <Send
                        size={15}
                        className="relative transition-all duration-500 group-hover:translate-x-1 group-hover:text-white"
                      />
                    )}
                  </button>

                  <p className="flex max-w-[320px] items-start gap-2 text-xs leading-relaxed text-heading-dark/75 sm:text-right">
                    <ShieldCheck
                      size={14}
                      className="mt-0.5 shrink-0 text-[#7a5c14]"
                    />
                    Applications undergo confidential review by our Senior
                    Academic Senate.
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default JobApplyForm;