"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  ChevronDown,
  Info,
  Landmark,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import cloudinary from "@/assets/cloudinary";
// import { useMagnetic } from "@/components/ui/useMagnetic";
const Conversation = cloudinary.enquiry.form;
import api from "@/common/apiClient";
import SummaryApi from "@/common/SummaryApi";
import { showToast } from "@/components/ui/Toast";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

/* TODO: confirm these lists */
const RELATIONSHIPS = ["Parent", "Guardian", "Other Family Member"];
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
const YEARS = ["Academic Year 2026–2027", "Academic Year 2027–2028"];
const FOCUS = [
  "Admissions",
  "Curriculum",
  "Campus Labs",
  "Student Life",
  "Boarding & Care",
  "Campus Visit",
  "Scholarships",
  "General Query",
];

type Values = {
  name: string;
  email: string;
  phone: string;
  relationship: string;
  student: string;
  school: string;
  grade: string;
  year: string;
  message: string;
  consent: boolean;
};
type ErrorKey = "name" | "email" | "phone" | "consent";
type Errors = Partial<Record<ErrorKey, string>>;

const INITIAL: Values = {
  name: "",
  email: "",
  phone: "",
  relationship: "Parent",
  student: "",
  school: "",
  grade: "Grade 1",
  year: "Academic Year 2026–2027",
  message: "",
  consent: false,
};

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";
  if (v.phone.replace(/\D/g, "").length < 10)
    e.phone = "Enter a valid 10-digit phone number.";
  if (!v.consent) e.consent = "Please confirm your consent to continue.";
  return e;
};

/* content stays visible until its trigger fires – see EnquiryHero */
const whenVisible = (
  trigger: Element | null | undefined,
  run: () => void,
  start = "top 90%",
) => {
  if (!trigger) return;
  ScrollTrigger.create({ trigger, start, once: true, onEnter: run });
};

const input =
  "w-full rounded-[3px] border border-[#fbe2a4] bg-[#fbf8ef] px-3.5 py-3 text-[13px] text-heading-dark outline-none transition-colors duration-300 placeholder:text-heading-dark/40 focus:border-secondary focus:bg-white";

const Label: React.FC<{
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  optional?: boolean;
}> = ({ htmlFor, children, required, optional }) => (
  <label
    htmlFor={htmlFor}
    className="mb-1.5 block text-[10px] font-bold text-heading-dark"
  >
    {children}
    {required && <span className="ml-0.5 text-red-600">*</span>}
    {optional && (
      <span className="ml-1 font-normal text-heading-dark/55">(Optional)</span>
    )}
  </label>
);

const GroupTitle: React.FC<{ letter: string; children: React.ReactNode }> = ({
  letter,
  children,
}) => (
  <div className="flex items-center gap-2.5">
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#fdd98b] text-[9px] font-bold text-heading-dark">
      {letter}
    </span>
    <h4 className="text-[11px] font-bold uppercase tracking-[0.06em] text-heading-dark">
      {children}
    </h4>
  </div>
);

const Select: React.FC<
  React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }
> = ({ options, ...props }) => (
  <div className="relative">
    <select {...props} className={`${input} appearance-none pr-10`}>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
    <ChevronDown
      size={15}
      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-heading-dark/60"
    />
  </div>
);

const Err: React.FC<{ k: ErrorKey; errors: Errors }> = ({ k, errors }) =>
  errors[k] ? (
    <p role="alert" className="mt-1 text-[11px] text-red-700">
      {errors[k]}
    </p>
  ) : null;

const EnquiryForm: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  // const submitRef = useMagnetic<HTMLButtonElement>(0.12);

  const [values, setValues] = useState<Values>(INITIAL);
  const [focus, setFocus] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* left column */
        const photo = el.querySelector<HTMLElement>("[data-photo]");
        whenVisible(
          photo,
          () => {
            gsap.fromTo(
              photo,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-zoom]"),
              { scale: 1.15 },
              { scale: 1, duration: 1.8, ease: "power2.out" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-quote]"),
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                delay: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        whenVisible(
          el.querySelector("[data-info]"),
          () => {
            gsap.fromTo(
              el.querySelector("[data-info]"),
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 92%",
        );

        if (photo) {
          gsap.fromTo(
            "[data-parallax]",
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: photo,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        }

        /* the form card */
        const card = el.querySelector<HTMLElement>("[data-form-card]");
        whenVisible(
          card,
          () => {
            gsap.fromTo(
              card,
              { y: 50, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
            gsap.fromTo(
              el.querySelector("[data-topline]"),
              { scaleX: 0 },
              { scaleX: 1, duration: 1.4, ease: "expo.inOut" },
            );
            gsap.fromTo(
              el.querySelectorAll("[data-field]"),
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                stagger: 0.05,
                delay: 0.3,
                ease: "power3.out",
                clearProps: "transform,opacity",
              },
            );
          },
          "top 88%",
        );

        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  /* success panel animates in */
  useEffect(() => {
    if (status !== "success") return;
    gsap.fromTo(
      "[data-success] > *",
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power4.out",
        clearProps: "transform,opacity",
      },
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
      const value =
        e.target instanceof HTMLInputElement && e.target.type === "checkbox"
          ? e.target.checked
          : e.target.value;
      setValues((v) => ({ ...v, [k]: value }));
      if (k in errors) setErrors((er) => ({ ...er, [k]: undefined }));
    };

  const toggleFocus = (f: string) =>
    setFocus((cur) =>
      cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f],
    );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      gsap.fromTo(
        "[data-form-card]",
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
        relationshipToStudent: values.relationship,
        studentFullName: values.student || null,
        existingSchool: values.school || null,
        gradeInterestedIn: [values.grade], // Backend expects an Array
        academicYearOfInterest: [values.year], // Backend expects an Array
        focusOfEnquiry: focus,
        additionalInquiries: values.message || null,
        consent: values.consent,
      };

      const res = await api({
        url: SummaryApi.createEnquiry.url,
        method: SummaryApi.createEnquiry.method,
        data: payload,
      });

      if (res.data?.success) {
        setStatus("success");
        setValues(INITIAL);
        setFocus([]);
        showToast("Your enquiry has been successfully submitted.", "success");
      } else {
        throw new Error(res.data?.message || "Submission failed");
      }
    } catch (err: unknown) {
      setStatus("error");
      const errorMsg =
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof err.response === "object" &&
        err.response !== null &&
        "data" in err.response &&
        typeof err.response.data === "object" &&
        err.response.data !== null &&
        "message" in err.response.data &&
        typeof err.response.data.message === "string"
          ? err.response.data.message
          :
        "Something went wrong. Please try again.";
      showToast(errorMsg, "error");
    }
  };

  return (
    <section
      ref={root}
      id="enquiry-form"
      className="relative scroll-mt-20 bg-white"
    >
      <div className={`${CONTAINER} pt-20 pb-5`}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-10">
          {/* ---------- Left ---------- */}
          <div className="space-y-5">
            <div data-photo>
              <figure className="relative overflow-hidden rounded-xl shadow-[0_26px_50px_-30px_rgba(10,33,72,0.55)]">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                  <div
                    data-parallax
                    className="absolute inset-x-0 -top-[6%] h-[112%]"
                  >
                    <div data-zoom className="absolute inset-0">
                      <Image
                        src={Conversation}
                        alt="A teacher smiling as she plays a learning game with a young student"
                        fill
                        sizes="(min-width:1280px) 520px, (min-width:1024px) 40vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent" />

                  <figcaption className="absolute inset-x-5 bottom-5 text-white">
                    <span data-quote className="block h-px w-8 bg-secondary" />
                    <p
                      data-quote
                      className="mt-3 font-heading text-lg italic leading-snug sm:text-xl"
                    >
                      “Every Great Journey Begins with a Conversation.”
                    </p>
                    <p
                      data-quote
                      className="mt-2 max-w-xs text-[12px] leading-[1.7] text-white/85"
                    >
                      Share your family&apos;s aspirations with us. We are
                      dedicated to providing clear, unhurried, personalized
                      counsel.
                    </p>
                  </figcaption>
                </div>
              </figure>
            </div>

            <div data-info className="rounded-xl bg-[#eeece6] p-5 sm:p-6">
              <div className="flex gap-4">
                <Landmark size={22} className="mt-1 shrink-0 text-[#7a5c14]" />
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#7a5c14]">
                    Kadapa Sanctuary
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-heading-dark">
                    Admissions Secretariat
                  </h3>
                  <p className="mt-2 max-w-xs text-[12px] leading-[1.75] text-heading-dark/65">
                    Individual family consultations and immersive campus
                    walkthroughs are coordinated through our resident registrar
                    office.
                  </p>
                  <div className="mt-5 flex items-center justify-between gap-4 text-[10px]">
                    <span className="flex items-center gap-1.5 font-medium text-heading-dark/80">
                      <ShieldCheck size={13} className="text-[#7a5c14]" />
                      Direct Human Review
                    </span>
                    <span className="font-bold text-[#7a5c14]">AY 2026–27</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Form card ---------- */}
          <div
            data-form-card
            className="relative overflow-hidden rounded-[4px] bg-white shadow-lg ring-1 ring-black/[0.04]"
          >
            <span
              data-topline
              className="absolute inset-x-0 top-0 h-[3px] origin-left bg-[#7a5c14]"
            />

            <div className="p-5 pt-8 sm:p-8 sm:pt-10">
              {status === "success" ? (
                <div
                  data-success
                  className="flex min-h-[520px] flex-col items-center justify-center text-center"
                >
                  <span
                    data-check
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fdd98b] text-heading-dark"
                  >
                    <Check size={26} />
                  </span>
                  <h3 className="mt-6 font-heading text-3xl font-semibold text-heading-dark">
                    Thank you for reaching out.
                  </h3>
                  <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-heading-dark/70">
                    Our Admissions Secretariat has received your enquiry and
                    will be in touch for a personal conversation shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7a5c14] underline decoration-secondary underline-offset-4"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div data-field>
                    <p className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-[#7a5c14]">
                      Candidate Discovery
                      {/* <span className="block h-px w-6 bg-secondary" /> */}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-semibold text-heading-dark md:text-[1.65rem]">
                      Let&apos;s Get to Know You.
                    </h3>
                    <p className="mt-2 max-w-md text-[12.5px] leading-[1.7] text-heading-dark/65">
                      Share a few details so we can understand your
                      family&apos;s interests and tailor our introduction to
                      your child&apos;s educational pathway.
                    </p>
                  </div>

                  {/* A */}
                  <div className="mt-8 space-y-4">
                    <div data-field>
                      <GroupTitle letter="A">
                        Parent &amp; Guardian Details
                      </GroupTitle>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div data-field>
                        <Label htmlFor="enq-name" required>
                          Full Name
                        </Label>
                        <input
                          id="enq-name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={set("name")}
                          placeholder="e.g. Dr. Ananya Sharma"
                          aria-invalid={!!errors.name}
                          className={input}
                        />
                        <Err k="name" errors={errors} />
                      </div>
                      <div data-field>
                        <Label htmlFor="enq-rel">Relationship to Student</Label>
                        <Select
                          id="enq-rel"
                          value={values.relationship}
                          onChange={set("relationship")}
                          options={RELATIONSHIPS}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div data-field>
                        <Label htmlFor="enq-email" required>
                          Email Address
                        </Label>
                        <input
                          id="enq-email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={set("email")}
                          placeholder="name@domain.com"
                          aria-invalid={!!errors.email}
                          className={input}
                        />
                        <Err k="email" errors={errors} />
                      </div>

                      <div data-field>
                        <Label htmlFor="enq-phone" required>
                          Phone Number
                        </Label>
                        <div className="flex">
                          <span className="flex shrink-0 items-center gap-1.5 rounded-l-[3px] border border-r-0 border-[#fbe2a4] bg-[#f0efe9] px-3 text-[12px] font-semibold text-heading-dark">
                            <svg
                              viewBox="0 0 18 12"
                              aria-hidden="true"
                              className="h-3 w-[18px] rounded-[1px]"
                            >
                              <rect width="18" height="4" fill="#ff9933" />
                              <rect y="4" width="18" height="4" fill="#fff" />
                              <rect
                                y="8"
                                width="18"
                                height="4"
                                fill="#138808"
                              />
                              <circle cx="9" cy="6" r="1.3" fill="#000080" />
                            </svg>
                            +91
                          </span>
                          <input
                            id="enq-phone"
                            type="tel"
                            autoComplete="tel-national"
                            value={values.phone}
                            onChange={set("phone")}
                            placeholder="98765 43210"
                            aria-invalid={!!errors.phone}
                            className={`${input} rounded-l-none`}
                          />
                        </div>
                        <Err k="phone" errors={errors} />
                      </div>
                    </div>
                  </div>

                  {/* B */}
                  <div className="mt-8 space-y-4">
                    <div data-field>
                      <GroupTitle letter="B">Student Aspirations</GroupTitle>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div data-field>
                        <Label htmlFor="enq-student" optional>
                          Student&apos;s Full Name
                        </Label>
                        <input
                          id="enq-student"
                          type="text"
                          value={values.student}
                          onChange={set("student")}
                          placeholder="e.g. Siddharth Sharma"
                          className={input}
                        />
                      </div>
                      <div data-field>
                        <Label htmlFor="enq-school">Existing School</Label>
                        <input
                          id="enq-school"
                          type="text"
                          value={values.school}
                          onChange={set("school")}
                          className={input}
                        />
                      </div>
                      <div data-field>
                        <Label htmlFor="enq-grade" required>
                          Grade Interested In
                        </Label>
                        <Select
                          id="enq-grade"
                          value={values.grade}
                          onChange={set("grade")}
                          options={GRADES}
                        />
                      </div>
                      <div data-field>
                        <Label htmlFor="enq-year">
                          Academic Year of Interest
                        </Label>
                        <Select
                          id="enq-year"
                          value={values.year}
                          onChange={set("year")}
                          options={YEARS}
                        />
                      </div>
                    </div>
                  </div>

                  {/* C */}
                  <div className="mt-8 space-y-4">
                    <div data-field>
                      <GroupTitle letter="C">Focus of Your Enquiry</GroupTitle>
                    </div>

                    <div data-field>
                      <p className="mb-2 text-[10px] font-bold text-heading-dark">
                        What would you like to explore? (Select all that apply)
                      </p>
                      <div
                        role="group"
                        aria-label="Areas of interest"
                        className="grid grid-cols-2 gap-1 sm:grid-cols-4"
                      >
                        {FOCUS.map((f) => {
                          const on = focus.includes(f);
                          return (
                            <button
                              key={f}
                              type="button"
                              aria-pressed={on}
                              onClick={() => toggleFocus(f)}
                              className={`flex items-center justify-between gap-2 rounded-[2px] px-3 py-2.5 text-left text-[10px] font-semibold transition-colors duration-300 ${
                                on
                                  ? "bg-[#fdd98b] text-heading-dark"
                                  : "bg-[#f7f5ef] text-heading-dark/80 hover:bg-[#fdeec5]"
                              }`}
                            >
                              {f}
                              {on && <Check size={12} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div data-field>
                      <Label htmlFor="enq-msg" optional>
                        Additional Inquiries or Background
                      </Label>
                      <textarea
                        id="enq-msg"
                        rows={3}
                        value={values.message}
                        onChange={set("message")}
                        placeholder="Tell us about your child's current passions, academic goals, or specific logistical considerations..."
                        className={`${input} resize-none`}
                      />
                    </div>
                  </div>

                  {/* consent + submit */}
                  <div data-field className="mt-8">
                    <label className="flex cursor-pointer items-start gap-2.5 text-[10.5px] leading-[1.7] text-heading-dark/75">
                      <input
                        type="checkbox"
                        checked={values.consent}
                        onChange={set("consent")}
                        aria-invalid={!!errors.consent}
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#7a5c14]"
                      />
                      <span>
                        I agree that AUREN International School may use the
                        information submitted here to respond to my
                        family&apos;s enquiry and provide institutional updates
                        in accordance with academic privacy standards.
                      </span>
                    </label>
                    <Err k="consent" errors={errors} />
                  </div>

                  {status === "error" && (
                    <p role="alert" className="mt-4 text-[12.5px] text-red-700">
                      Something went wrong while sending your enquiry. Please
                      try again or contact the Admissions Secretariat directly.
                    </p>
                  )}

                  <div data-field className="mt-6">
                    <button
                      // ref={submitRef}
                      type="submit"
                      disabled={status === "loading"}
                      className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-[3px] bg-primary px-6 py-3.5 text-[13px] font-semibold text-white disabled:cursor-not-allowed disabled:opacity-80"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-[#fdd98b] transition-transform duration-500 ease-out group-hover:translate-x-0" />
                      {status === "loading" && (
                        <Loader2
                          size={15}
                          className="relative animate-spin group-hover:text-heading-dark"
                        />
                      )}
                      <span className="relative transition-colors duration-500 group-hover:text-heading-dark">
                        {status === "loading" ? "Sending…" : "Submit Enquiry"}
                      </span>
                    </button>

                    <p className="mt-4 flex items-start gap-2 text-[10.5px] leading-[1.7] text-heading-dark/65">
                      <Info
                        size={13}
                        className="mt-0.5 shrink-0 text-[#7a5c14]"
                      />
                      Initial Enquiry · Confidential Institutional Stewardship.
                      Submitting does not guarantee enrolment.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;
