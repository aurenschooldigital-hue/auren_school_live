"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Contact,
  ChevronDown,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  Lock,
  ShieldCheck,
} from "lucide-react";
import Banner from "@/assets/HomeImages/Login.webp"

const CONTAINER =
  "w-full mx-auto max-w-[1500px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1360px] 2xl:max-w-[1700px] min-[2200px]:max-w-[2200px] px-3 sm:px-3 lg:px-4 xl:px-10";

const ACADEMIC_TERM = "Academic Year 2026–2027 • Term II";
const HELPDESK = "sreemedhafoundation@gmail.com";

type Role = "student" | "parent" | "faculty" | "staff";

const ROLES: Record<
  Role,
  { name: string; idLabel: string; hint: string; placeholder: string }
> = {
  student: {
    name: "Student",
    idLabel: "Student ID or Academic Email",
    hint: "e.g. aur-2026-8941",
    placeholder: "Enter your student ID",
  },
  parent: {
    name: "Parent / Guardian",
    idLabel: "Registered Email or Mobile",
    hint: "e.g. name@domain.com",
    placeholder: "Enter your registered email",
  },
  faculty: {
    name: "Faculty",
    idLabel: "Faculty ID or Academic Email",
    hint: "e.g. name@auren.edu.in",
    placeholder: "Enter your faculty ID",
  },
  staff: {
    name: "Administrative Staff",
    idLabel: "Staff ID or Official Email",
    hint: "e.g. name@auren.edu.in",
    placeholder: "Enter your staff ID",
  },
};

/* TODO: connect to the real authentication service.
   Return { ok: true } on success, then redirect to the role's dashboard. */
async function authenticate(payload: {
  role: Role;
  identifier: string;
  password: string;
  remember: boolean;
}): Promise<{ ok: boolean; message?: string }> {
  void payload;
  return {
    ok: false,
    message: "Sign-in is not connected to the portal service yet.",
  };
}

const FIELD_WRAP =
  "relative flex items-center bg-section focus-within:ring-1 focus-within:ring-secondary";

const FIELD_INPUT =
  "w-full bg-transparent py-3.5 pl-11 pr-11 text-sm text-heading-dark placeholder:text-heading-dark/40 focus:outline-none";

const LABEL =
  "text-[10px] font-semibold uppercase tracking-[0.08em] text-heading-dark/80";

const LoginPage = () => {
  const [role, setRole] = useState<Role>("student");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cfg = ROLES[role];

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!identifier.trim() || !password) {
      setError("Enter your credentials to continue.");
      return;
    }
    setLoading(true);
    try {
      const res = await authenticate({
        role,
        identifier: identifier.trim(),
        password,
        remember,
      });
      if (!res.ok) setError(res.message ?? "Sign-in failed. Try again.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-white">
      <div className={`${CONTAINER} flex flex-col py-8`}>
        {/* Top bar */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-heading-dark/70">
            Portal Gateway /{" "}
            <span className="font-semibold text-heading-dark">
              Scholar Verification
            </span>
          </p>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-secondary"
            />
            {ACADEMIC_TERM}
          </p>
        </div>

        {/* Main grid */}
        <div className="my-8 grid flex-1 items-stretch gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] lg:gap-10">
          {/* ---------- Form ---------- */}
          <div className="flex flex-col justify-center lg:px-6 xl:px-10">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 bg-section px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-heading-dark">
                <ShieldCheck size={11} className="text-secondary" />
                Login Access
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-black/10" />
            </div>

            <h1 className="mt-4 font-heading text-3xl font-semibold leading-[1.15] text-heading-dark md:text-4xl">
              Welcome Back
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-[1.7] text-heading-dark/75">
              Sign in to access your student account, syllabus repositories, and
              continuous scholarly inquiry.
            </p>

            <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
              {/* Role */}
              <div>
                <label htmlFor="role" className={LABEL}>
                  Login as
                </label>
                <div className={`${FIELD_WRAP} mt-2`}>
                  <GraduationCap
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 text-heading-dark/70"
                  />
                  <select
                    id="role"
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value as Role);
                      setError("");
                    }}
                    className="w-full cursor-pointer appearance-none bg-transparent py-3.5 pl-11 pr-11 text-sm text-heading-dark focus:outline-none"
                  >
                    {(Object.keys(ROLES) as Role[]).map((r) => (
                      <option key={r} value={r}>
                        {ROLES[r].name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 text-heading-dark"
                  />
                </div>
              </div>

              {/* Identifier */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="identifier" className={LABEL}>
                    {cfg.idLabel}
                  </label>
                  <span className="text-[10px] tracking-[0.04em] text-secondary">
                    {cfg.hint}
                  </span>
                </div>
                <div className={`${FIELD_WRAP} mt-2`}>
                  <Contact
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 text-heading-dark/70"
                  />
                  <input
                    id="identifier"
                    name="identifier"
                    type="text"
                    autoComplete="username"
                    placeholder={cfg.placeholder}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className={FIELD_INPUT}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className={LABEL}>
                  Portal Password
                </label>
                <div className={`${FIELD_WRAP} mt-2`}>
                  <Lock
                    size={16}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 text-heading-dark/70"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPw ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={FIELD_INPUT}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    aria-pressed={showPw}
                    className="absolute right-3 p-1 text-heading-dark/70 hover:text-heading-dark focus-visible:outline focus-visible:outline-secondary"
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Remember / forgot */}
              <div className="flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-[11px] text-heading-dark/80">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-3.5 w-3.5 cursor-pointer accent-[#0B1F3A]"
                  />
                  Preserve terminal session
                </label>
                {/* TODO: point to the real password-reset route */}
                <Link
                  href="/forgot-password"
                  className="text-[11px] font-semibold text-secondary hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              {error && (
                <p
                  role="alert"
                  className="border-l-2 border-red-600 bg-red-50 px-3 py-2 text-xs text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 bg-heading-dark px-6 py-4 text-[13px] font-semibold text-white transition-colors hover:bg-primary focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-70"
              >
                {loading ? "Signing in…" : `Sign In to ${cfg.name} Portal`}
                {!loading && <ArrowRight size={14} />}
              </button>
            </form>

            <div className="mt-5 flex gap-3 bg-[#f1efe9] px-4 py-4 text-xs leading-[1.7] text-heading-dark/80">
              <HelpCircle
                size={15}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-secondary"
              />
              <p className="max-w-xs">
                Experiencing credential difficulty? Consult the Academic
                Secretariat or submit an encrypted ticket via{" "}
                <a
                  href={`mailto:${HELPDESK}`}
                  className="font-semibold text-heading-dark hover:text-secondary"
                >
                  {HELPDESK}
                </a>
              </p>
            </div>
          </div>

          {/* ---------- Image ---------- */}
          <figure className="relative hidden min-h-[500px] rounded-lg overflow-hidden shadow-[0_30px_60px_-36px_rgba(10,33,72,0.5)] lg:block">
            <Image
              src={Banner}
              alt="Students examining leaves with magnifying glasses in a design studio"
              fill
              priority
              sizes="(min-width:1280px) 760px, 55vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-heading-dark/60 via-heading-dark/30 to-heading-dark/10"
            />

            <span className="absolute left-3 top-3 flex items-center gap-2 bg-white px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-heading-dark">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-secondary"
              />
              Putampalli Academic Campus • Kadapa
            </span>
            <span className="absolute right-3 top-3 flex items-center gap-2 bg-heading-dark px-3 py-1.5 text-[10px] font-semibold text-white">
              <GraduationCap size={12} aria-hidden="true" />
              Design Studio IV &amp; Botanical Atrium
            </span>

            <figcaption className="absolute inset-x-8 bottom-8 bg-white px-6 py-5 shadow-[0_24px_44px_-24px_rgba(0,0,0,0.5)]">
              <span
                aria-hidden="true"
                className="block h-[3px] w-10 bg-secondary"
              />
              <blockquote className="mt-3 max-w-md font-heading text-xl italic leading-snug text-heading-dark md:text-2xl">
                “The pursuit of knowledge is an unhurried, purposeful voyage.”
              </blockquote>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                <span className="font-semibold uppercase tracking-[0.1em] text-heading-dark">
                  AUREN Academic Covenant
                </span>
                <span className="text-heading-dark/70">
                  Interdisciplinary Studio Curriculum
                </span>
              </div>
            </figcaption>
          </figure>
        </div>

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-black/10 pt-4 text-[10px] sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-heading-dark/70">
            <li className="flex items-center gap-1.5 font-semibold text-secondary">
              <Lock size={11} aria-hidden="true" />
              256-Bit SSL Encrypted Access
            </li>
            <li className="flex items-center gap-4">
              <span aria-hidden="true">•</span>
              Single Sign-On (SSO) Enabled
            </li>
            <li className="flex items-center gap-4">
              <span aria-hidden="true">•</span>
              Directory Authentication v4.8
            </li>
          </ul>
          {/* <p className="font-semibold uppercase tracking-[0.1em] text-secondary">
            Session Region: AP-South (Hyderabad Primary)
          </p> */}
          <p className="font-semibold uppercase tracking-[0.1em] text-secondary">
            Campus: Putampalli, Kadapa (AP)
          </p>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;