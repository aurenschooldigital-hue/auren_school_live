// "use client";

// import React, { useRef, useState } from "react";
// import { ArrowRight, CheckCircle2, ChevronDown, FileUp, X } from "lucide-react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// // import { useMagnetic } from "@/components/ui/useMagnetic"

// gsap.registerPlugin(ScrollTrigger, useGSAP);

// const CONTAINER =
//   "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

// const AREAS = [
//   "Early & Primary Years",
//   "Mathematics & Science",
//   "Humanities & Languages",
//   "Arts, Design & Technology",
//   "Sport & Outdoor Learning",
//   "Pastoral & Residential Life",
//   "Academic Leadership",
// ];

// const TENURES = [
//   "Early Career (0–2 years)",
//   "Developing (3–5 years)",
//   "Established (6–10 years)",
//   "Senior (11–20 years)",
//   "Distinguished (20+ years)",
// ];

// const MAX_BYTES = 10 * 1024 * 1024;

// type Values = {
//   name: string;
//   email: string;
//   phone: string;
//   area: string;
//   years: string;
//   statement: string;
// };
// type Errors = Partial<Record<keyof Values | "file" | "consent", string>>;

// const INITIAL: Values = {
//   name: "",
//   email: "",
//   phone: "",
//   area: "",
//   years: "",
//   statement: "",
// };

// const INPUT =
//   "w-full rounded-sm bg-[#f6f6f6] px-4 py-3.5 text-sm text-heading-dark outline-none transition-shadow duration-300 placeholder:text-heading-dark/40 focus:bg-[#f2f2f2] focus:shadow-[0_0_0_2px_rgba(198,164,92,0.75)]";

// const Field: React.FC<{
//   label: string;
//   required?: boolean;
//   error?: string;
//   children: React.ReactNode;
// }> = ({ label, required, error, children }) => (
//   <div data-field className="min-w-0">
//     <label className="mb-2 block text-[11px] font-bold tracking-[0.04em] text-heading-dark">
//       {label}
//       {required && <span className="ml-1 text-red-600">*</span>}
//     </label>
//     {children}
//     {error && <p className="mt-1.5 text-[11px] text-red-600">{error}</p>}
//   </div>
// );

// const CareersTalentForm: React.FC = () => {
//   const root = useRef<HTMLElement>(null);
//   const fileInput = useRef<HTMLInputElement>(null);
//   // const submitRef = useMagnetic<HTMLButtonElement>(0.08);

//   const [values, setValues] = useState<Values>(INITIAL);
//   const [file, setFile] = useState<File | null>(null);
//   const [consent, setConsent] = useState(false);
//   const [errors, setErrors] = useState<Errors>({});
//   const [drag, setDrag] = useState(false);
//   const [busy, setBusy] = useState(false);
//   const [done, setDone] = useState(false);

//   useGSAP(
//     () => {
//       const mm = gsap.matchMedia();

//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         const tl = gsap.timeline({
//           defaults: { ease: "power4.out" },
//           scrollTrigger: { trigger: root.current, start: "top 75%" },
//         });

//         tl.from("[data-eyebrow]", { y: 14, opacity: 0, duration: 0.9 })
//           .from(
//             "[data-line]",
//             { yPercent: 120, rotateZ: 2, duration: 1.3, stagger: 0.12 },
//             0.1,
//           )
//           .from(
//             "[data-fade]",
//             { y: 26, opacity: 0, duration: 1, stagger: 0.1 },
//             "-=0.9",
//           )
//           .from(
//             "[data-rule]",
//             {
//               scaleX: 0,
//               transformOrigin: "left center",
//               duration: 1.4,
//               ease: "expo.inOut",
//             },
//             0.5,
//           )
//           .fromTo(
//             "[data-card]",
//             {
//               clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
//               y: 50,
//             },
//             {
//               clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
//               y: 0,
//               duration: 1.6,
//               ease: "expo.inOut",
//             },
//             0.2,
//           )
//           .from(
//             "[data-field]",
//             { y: 22, opacity: 0, duration: 0.9, stagger: 0.06 },
//             0.9,
//           );
//       });

//       return () => mm.revert();
//     },
//     { scope: root },
//   );

//   const set = (k: keyof Values, v: string) => {
//     setValues((s) => ({ ...s, [k]: v }));
//     if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
//   };

//   const pickFile = (f?: File | null) => {
//     if (!f) return;
//     const ok = /\.(pdf|docx)$/i.test(f.name);
//     if (!ok) {
//       setErrors((e) => ({ ...e, file: "Please upload a PDF or DOCX file." }));
//       return;
//     }
//     if (f.size > MAX_BYTES) {
//       setErrors((e) => ({ ...e, file: "File must be 10MB or smaller." }));
//       return;
//     }
//     setFile(f);
//     setErrors((e) => ({ ...e, file: undefined }));
//   };

//   const validate = () => {
//     const e: Errors = {};
//     if (!values.name.trim()) e.name = "Please enter your full name.";
//     if (!/^\S+@\S+\.\S+$/.test(values.email))
//       e.email = "Enter a valid email address.";
//     if (values.phone.replace(/\D/g, "").length < 8)
//       e.phone = "Enter a valid contact number.";
//     if (!values.area) e.area = "Select an area of interest.";
//     if (!values.years) e.years = "Select your experience.";
//     if (!file) e.file = e.file ?? "Please attach your CV or resume.";
//     if (!consent) e.consent = "Consent is required to proceed.";
//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };

//   const onSubmit = async (ev: React.FormEvent) => {
//     ev.preventDefault();
//     if (!validate()) return;
//     setBusy(true);

//     /* TODO: replace with real submission, e.g.
//        const fd = new FormData();
//        Object.entries(values).forEach(([k, v]) => fd.append(k, v));
//        fd.append("cv", file!);
//        await fetch("/api/careers/interest", { method: "POST", body: fd });
//     */
//     await new Promise((r) => setTimeout(r, 900));

//     setBusy(false);
//     setDone(true);
//     requestAnimationFrame(() => {
//       gsap.from("[data-success] > *", {
//         y: 24,
//         opacity: 0,
//         duration: 0.9,
//         stagger: 0.1,
//         ease: "power3.out",
//       });
//     });
//   };

//   const reset = () => {
//     setValues(INITIAL);
//     setFile(null);
//     setConsent(false);
//     setErrors({});
//     setDone(false);
//   };

//   return (
//     <section
//       ref={root}
//       id="careers-talent"
//       className="relative scroll-mt-20 bg-section"
//     >
//       <div className={`${CONTAINER} py-20`}>
//         <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] xl:gap-16">
//           {/* ===== Left ===== */}
//           <div className="lg:sticky lg:top-28">
//             <p
//               data-eyebrow
//               className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a5c14]"
//             >
//               Talent Community · Expression of Interest
//             </p>

//             <h2 className="mt-3 max-w-md font-heading text-3xl font-semibold leading-[1.12] text-heading-dark md:text-4xl xl:text-5xl">
//               <span className="block overflow-hidden pb-[0.12em]">
//                 <span data-line className="block will-change-transform">
//                   Let&apos;s Start a
//                 </span>
//               </span>
//               <span className="block overflow-hidden pb-[0.12em]">
//                 <span data-line className="block will-change-transform">
//                   Conversation.
//                 </span>
//               </span>
//             </h2>

//             <p
//               data-fade
//               className="mt-5 max-w-md text-base leading-[1.75] text-heading-dark/80 md:text-lg"
//             >
//               Interested in contributing to the Auren learning community? Share
//               a little about yourself, your educational philosophy, and your
//               professional background.
//             </p>

//             <span
//               data-rule
//               className="mt-6 block h-px w-full max-w-[620px] bg-black/10"
//             />

//             <div className="mt-6 max-w-md space-y-5">
//               <div data-fade>
//                 <h3 className="text-sm font-semibold text-heading-dark">
//                   Discretion &amp; Thoughtful Review
//                 </h3>
//                 <p className="mt-1 text-xs leading-[1.7] text-heading-dark/75">
//                   Every portfolio is reviewed directly by our Senior Academic
//                   Senate and Institutional Leadership with absolute
//                   confidentiality.
//                 </p>
//               </div>
//               <div data-fade>
//                 <h3 className="text-sm font-semibold text-heading-dark">
//                   Equal Academic Opportunity
//                 </h3>
//                 <p className="mt-1 text-xs leading-[1.7] text-heading-dark/75">
//                   Auren International School is dedicated to fostering an
//                   intellectually vibrant faculty embracing diverse perspectives
//                   and scholarly traditions.
//                 </p>
//               </div>
//               <div data-fade>
//                 <h3 className="text-sm font-semibold text-heading-dark">
//                   Inquiries
//                 </h3>
//                 <p className="mt-1 text-xs leading-[1.7] text-heading-dark/75">
//                   For direct correspondence regarding senior chair
//                   appointments:
//                 </p>
//                 <a
//                   href="mailto:sreemedhafoundation@gmail.com"
//                   className="mt-0.5 inline-block text-xs font-semibold text-heading-dark transition-colors hover:text-[#7a5c14]"
//                 >
//                   sreemedhafoundation@gmail.com
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* ===== Form card ===== */}
//           <div
//             data-card
//             className="relative overflow-hidden rounded-xl bg-white p-5 shadow-[0_4px_30px_-18px_rgba(10,33,72,0.35)] will-change-[clip-path] sm:p-8 xl:p-12"
//           >
//             {done ? (
//               <div
//                 data-success
//                 className="flex min-h-[420px] flex-col items-center justify-center text-center"
//               >
//                 <CheckCircle2 size={44} className="text-[#7a5c14]" />
//                 <h3 className="mt-5 font-heading text-2xl font-semibold text-heading-dark md:text-3xl">
//                   Thank you, {values.name.split(" ")[0] || "friend"}.
//                 </h3>
//                 <p className="mt-3 max-w-md text-sm leading-[1.8] text-heading-dark/75">
//                   Your expression of interest has been received. Our Senior
//                   Academic Senate will review your portfolio in confidence and
//                   write to you personally.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={reset}
//                   className="mt-6 rounded-[3px] bg-section-alt px-5 py-2.5 text-sm font-medium text-heading-dark transition-colors hover:bg-secondary/30"
//                 >
//                   Submit another response
//                 </button>
//               </div>
//             ) : (
//               <form onSubmit={onSubmit} noValidate className="space-y-5">
//                 <Field
//                   label="Full Name"
//                   required
//                   error={errors.name}
//                 >
//                   <input
//                     type="text"
//                     autoComplete="name"
//                     value={values.name}
//                     onChange={(e) => set("name", e.target.value)}
//                     placeholder="Dr. / Mr. / Ms. Eleanor Vance"
//                     className={INPUT}
//                   />
//                 </Field>

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field label="Email Address" required error={errors.email}>
//                     <input
//                       type="email"
//                       autoComplete="email"
//                       value={values.email}
//                       onChange={(e) => set("email", e.target.value)}
//                       placeholder="eleanor.vance@domain.edu"
//                       className={INPUT}
//                     />
//                   </Field>
//                   <Field label="Contact Number" required error={errors.phone}>
//                     <input
//                       type="tel"
//                       autoComplete="tel"
//                       value={values.phone}
//                       onChange={(e) => set("phone", e.target.value)}
//                       placeholder="+91 98765 43210"
//                       className={INPUT}
//                     />
//                   </Field>
//                 </div>

//                 <div className="grid gap-5 sm:grid-cols-2">
//                   <Field
//                     label="Area of Primary Interest"
//                     required
//                     error={errors.area}
//                   >
//                     <div className="relative">
//                       <select
//                         value={values.area}
//                         onChange={(e) => set("area", e.target.value)}
//                         className={`${INPUT} cursor-pointer appearance-none pr-10 ${
//                           values.area ? "" : "text-heading-dark/60"
//                         }`}
//                       >
//                         <option value="" disabled>
//                           Select disciplinary track
//                         </option>
//                         {AREAS.map((a) => (
//                           <option key={a} value={a}>
//                             {a}
//                           </option>
//                         ))}
//                       </select>
//                       <ChevronDown
//                         size={15}
//                         className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-heading-dark/60"
//                       />
//                     </div>
//                   </Field>
//                   <Field
//                     label="Years of Experience"
//                     required
//                     error={errors.years}
//                   >
//                     <div className="relative">
//                       <select
//                         value={values.years}
//                         onChange={(e) => set("years", e.target.value)}
//                         className={`${INPUT} cursor-pointer appearance-none pr-10 ${
//                           values.years ? "" : "text-heading-dark/60"
//                         }`}
//                       >
//                         <option value="" disabled>
//                           Select tenure band
//                         </option>
//                         {TENURES.map((t) => (
//                           <option key={t} value={t}>
//                             {t}
//                           </option>
//                         ))}
//                       </select>
//                       <ChevronDown
//                         size={15}
//                         className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-heading-dark/60"
//                       />
//                     </div>
//                   </Field>
//                 </div>

//                 <Field label="Professional Statement & Pedagogical Philosophy">
//                   <textarea
//                     rows={5}
//                     value={values.statement}
//                     onChange={(e) => set("statement", e.target.value)}
//                     placeholder="Share a brief overview of your teaching or leadership philosophy, curricular specializations, and what draws you to Auren..."
//                     className={`${INPUT} resize-none`}
//                   />
//                 </Field>

//                 <Field
//                   label="Curriculum Vitae / Resume"
//                   required
//                   error={errors.file}
//                 >
//                   <input
//                     ref={fileInput}
//                     type="file"
//                     accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
//                     className="sr-only"
//                     onChange={(e) => pickFile(e.target.files?.[0])}
//                   />
//                   <div
//                     role="button"
//                     tabIndex={0}
//                     onClick={() => fileInput.current?.click()}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" || e.key === " ") {
//                         e.preventDefault();
//                         fileInput.current?.click();
//                       }
//                     }}
//                     onDragOver={(e) => {
//                       e.preventDefault();
//                       setDrag(true);
//                     }}
//                     onDragLeave={() => setDrag(false)}
//                     onDrop={(e) => {
//                       e.preventDefault();
//                       setDrag(false);
//                       pickFile(e.dataTransfer.files?.[0]);
//                     }}
//                     className={`group cursor-pointer rounded-md border-2 border-dashed px-4 py-8 text-center transition-all duration-300 ${
//                       drag
//                         ? "border-secondary bg-[#fdf8e7]"
//                         : "border-black/15 bg-section hover:border-secondary hover:bg-[#fdf8e7]"
//                     }`}
//                   >
//                     <FileUp
//                       size={24}
//                       className="mx-auto text-[#7a5c14] transition-transform duration-500 group-hover:-translate-y-1"
//                     />
//                     {file ? (
//                       <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-heading-dark shadow-sm">
//                         <span className="truncate">{file.name}</span>
//                         <button
//                           type="button"
//                           aria-label="Remove file"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             setFile(null);
//                           }}
//                           className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-section-alt transition hover:bg-primary hover:text-white"
//                         >
//                           <X size={11} />
//                         </button>
//                       </div>
//                     ) : (
//                       <>
//                         <p className="mt-3 text-xs font-semibold text-heading-dark sm:text-[13px]">
//                           Click to select or drag and drop your dossier (PDF,
//                           DOCX up to 10MB)
//                         </p>
//                         <p className="mt-1 text-xs text-heading-dark/70">
//                           Include teaching credentials, research papers, or
//                           pastoral portfolios.
//                         </p>
//                       </>
//                     )}
//                   </div>
//                 </Field>

//                 <div data-field>
//                   <label className="flex cursor-pointer items-start gap-3 text-xs leading-[1.7] text-heading-dark/80">
//                     <input
//                       type="checkbox"
//                       checked={consent}
//                       onChange={(e) => {
//                         setConsent(e.target.checked);
//                         if (errors.consent)
//                           setErrors((s) => ({ ...s, consent: undefined }));
//                       }}
//                       className="mt-1 h-3.5 w-3.5 shrink-0 cursor-pointer accent-[#7a5c14]"
//                     />
//                     <span className="max-w-xl">
//                       I consent to the confidential review and secure storage of
//                       my submitted application materials by Auren International
//                       School for prospective appointments in accordance with
//                       statutory privacy codes.
//                     </span>
//                   </label>
//                   {errors.consent && (
//                     <p className="mt-1.5 text-[11px] text-red-600">
//                       {errors.consent}
//                     </p>
//                   )}
//                 </div>

//                 <div data-field>
//                   <button
//                     // ref={submitRef}
//                     type="submit"
//                     disabled={busy}
//                     className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[3px] bg-secondary px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_36px_-18px_rgba(198,164,92,0.9)] disabled:cursor-wait disabled:opacity-80"
//                   >
//                     <span className="absolute inset-0 -translate-x-full bg-heading-dark transition-transform duration-500 ease-out group-hover:translate-x-0" />
//                     <span className="relative">
//                       {busy ? "Submitting…" : "Submit Expression of Interest"}
//                     </span>
//                     {!busy && (
//                       <ArrowRight
//                         size={16}
//                         className="relative transition-transform duration-500 group-hover:translate-x-1.5"
//                       />
//                     )}
//                   </button>
//                 </div>
//               </form>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CareersTalentForm;
