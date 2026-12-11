"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/services/authService";
import { showToast } from "@/lib/toast";
import loginBgImage from "@/assets/Images/Login.webp";
import logoRoundSvg from "@/assets/Logo.svg";

type AuthView = "login" | "register-owner";

export default function LoginPage() {
  const { login } = useAuth();
  const [view, setView] = useState<AuthView>("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [ownerUsername, setOwnerUsername] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [showOwnerPassword, setShowOwnerPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email: email.trim(), password }, rememberMe);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid credentials";
      setError(msg);
      showToast(msg, "error", "Authentication Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterOwner = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authService.registerOwner({
        username: ownerUsername.trim(),
        email: ownerEmail.trim(),
        password: ownerPassword,
      });
      showToast(
        `${res.message || "Owner registered successfully"}. You can now sign in.`,
        "success",
        "Owner Registered"
      );
      setEmail(ownerEmail.trim());
      setPassword("");
      setView("login");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Owner registration failed";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F6F3EC] text-[#0F1D36] flex flex-col justify-between overflow-hidden">
      {/* Subtle luxury ambient glows */}
      <div className="pointer-events-none fixed -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#C4A04B]/10 blur-[100px]" />
      <div className="pointer-events-none fixed -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-[#0F1D36]/10 blur-[100px]" />

      {/* Top Bar */}
      <header className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-8 pt-5 pb-3 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 text-[10.5px] font-bold tracking-[0.16em] uppercase">
          <span className="text-slate-500">AUREN PORTAL</span>
          <span className="text-slate-400">/</span>
          <span className="text-[#0F1D36]">ADMINISTRATION CMS</span>
        </div>

        <div className="flex items-center gap-2 text-[10.5px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#C4A04B] animate-pulse" />
          <span>ACADEMIC INTAKE 2026–2027 · SECURE ENTRY</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 mx-auto w-full max-w-[1240px] flex-1 px-4 sm:px-8 py-4 flex items-center justify-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl border border-[#DFD7C5] bg-white shadow-[0_20px_50px_rgba(15,29,54,0.12)]">
          {/* LEFT: Institutional Campus Showcase */}
          <div className="relative lg:col-span-7 min-h-[280px] sm:min-h-[360px] lg:min-h-[620px] bg-[#0F1D36] flex flex-col justify-between p-6 sm:p-8 overflow-hidden">
            <Image
              src={loginBgImage}
              alt="Putampalli Academic Sanctuary"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D36]/90 via-[#0F1D36]/25 to-[#0F1D36]/40" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-lg bg-white/95 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#0F1D36] shadow-sm uppercase backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C4A04B]" />
                Putampalli Sanctuary
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1D36]/85 px-3 py-1.5 text-[10.5px] font-semibold text-white shadow-sm backdrop-blur-xs border border-white/10">
                <Building2 className="h-3.5 w-3.5 text-[#E0BE6B]" />
                AUREN International School
              </span>
            </div>

            <div className="relative z-10 mt-auto rounded-xl border border-white/30 bg-white/95 p-5 sm:p-6 shadow-2xl backdrop-blur-sm">
              <div className="h-[2.5px] w-8 bg-[#C4A04B] mb-2.5 rounded-full" />
              <p className="font-playfair italic text-sm sm:text-lg leading-snug text-[#0F1D36]">
                “The pursuit of knowledge is an unhurried, purposeful voyage.”
              </p>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFEAE0] pt-2.5 text-[10.5px]">
                <span className="font-bold tracking-[0.16em] text-[#855E14] uppercase">
                  AUREN Academic Covenant
                </span>
                <span className="text-slate-500">
                  Admissions & Content Stewardship
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Login / Owner Form Section */}
          <div className="lg:col-span-5 bg-[#FAF8F3] p-6 sm:p-9 lg:p-10 flex flex-col justify-center">
            {/* Header Brand */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C4A04B]/60 bg-white p-0.5 shadow-xs">
                  <Image
                    src={logoRoundSvg}
                    alt="AUREN Logo"
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                    priority
                  />
                </div>
                <div className="leading-tight">
                  <span className="font-playfair text-lg font-bold tracking-wide text-[#0F1D36]">
                    AUREN
                  </span>
                  <span className="block text-[9.5px] font-bold tracking-[0.2em] text-[#855E14]">
                    ADMIN PANEL
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-[#855E14] uppercase border border-[#FDE68A]">
                <ShieldCheck className="h-3 w-3" />
                {view === "login" ? "SECURE LOGIN" : "OWNER SETUP"}
              </span>
            </div>

            {view === "register-owner" && (
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setView("login");
                }}
                className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#855E14] hover:text-[#0F1D36]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Sign In
              </button>
            )}

            <h1 className="font-playfair text-2xl sm:text-[30px] font-bold tracking-tight text-[#0F1D36]">
              {view === "login" ? "Sign In" : "Register Owner"}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {view === "login"
                ? "Enter your verified credentials to access admissions, candidate triage, and CMS."
                : "Create the primary single owner authority account for AUREN CMS."}
            </p>

            <div className="my-5 h-px w-full bg-[#EAE3D2]" />

            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            {view === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[10.5px] font-bold tracking-[0.12em] text-slate-600 uppercase">
                    EMAIL OR USERNAME
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@auren.edu.in"
                      className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2.5 pl-10 pr-3.5 text-xs sm:text-sm text-[#0F1D36] placeholder:text-slate-400 focus:border-[#C4A04B] focus:outline-none transition shadow-2xs"
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-[10.5px] font-bold tracking-[0.12em] text-slate-600 uppercase">
                      PASSWORD
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-[#855E14] hover:underline"
                    >
                      Forgot?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2.5 pl-10 pr-10 text-xs sm:text-sm text-[#0F1D36] placeholder:text-slate-400 focus:border-[#C4A04B] focus:outline-none transition shadow-2xs"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F1D36]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-[#0F1D36]"
                    />
                    <span>Preserve session</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1D36] py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#192C4F] transition shadow-md disabled:opacity-60"
                >
                  <span>
                    {loading ? "Authenticating..." : "Sign In to Admin Portal"}
                  </span>
                  {!loading && <ArrowRight className="h-4 w-4 text-[#E0BE6B]" />}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterOwner} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[10.5px] font-bold tracking-[0.12em] text-slate-600 uppercase">
                    OWNER USERNAME
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerUsername}
                    onChange={(e) => setOwnerUsername(e.target.value)}
                    placeholder="e.g. Dr. S. Ramanathan"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2.5 px-3.5 text-xs sm:text-sm focus:border-[#C4A04B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[10.5px] font-bold tracking-[0.12em] text-slate-600 uppercase">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder="admin@auren.edu.in"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2.5 px-3.5 text-xs sm:text-sm focus:border-[#C4A04B] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[10.5px] font-bold tracking-[0.12em] text-slate-600 uppercase">
                    PASSWORD (MIN 8 CHARACTERS)
                  </label>
                  <div className="relative">
                    <input
                      type={showOwnerPassword ? "text" : "password"}
                      required
                      minLength={8}
                      value={ownerPassword}
                      onChange={(e) => setOwnerPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2.5 pl-3.5 pr-10 text-xs sm:text-sm focus:border-[#C4A04B] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOwnerPassword((s) => !s)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showOwnerPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-[#0F1D36] py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#192C4F] transition disabled:opacity-60 shadow-md"
                >
                  {loading ? "Registering..." : "Create Owner Account"}
                </button>
              </form>
            )}

            {/* Help Note */}
            <div className="mt-6 rounded-xl border border-[#EAE3D2] bg-white p-3.5 flex items-start gap-3 shadow-2xs">
              <HelpCircle className="h-4 w-4 shrink-0 text-[#855E14] mt-0.5" />
              <div className="text-[11.5px] leading-relaxed text-slate-600">
                Facing credential issues? Contact{" "}
                <a
                  href="mailto:sreemedhafoundation@gmail.com"
                  className="font-bold text-[#0F1D36] hover:underline"
                >
                  sreemedhafoundation@gmail.com
                </a>
                {view === "login" && (
                  <>
                    {" "}
                    or{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setView("register-owner");
                      }}
                      className="font-bold text-[#855E14] hover:underline"
                    >
                      Register Owner
                    </button>
                    .
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-8 py-4 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between text-[10.5px] text-slate-500">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#855E14]">
            <Lock className="h-3 w-3" />
            256-Bit SSL Encrypted Access
          </span>
          <span>·</span>
          <span>Role-Based Access Control</span>
        </div>

        <span className="font-semibold tracking-[0.12em] uppercase text-slate-500">
          SESSION REGION: AP-SOUTH (KADAPA SANCTUARY)
        </span>
      </footer>
    </div>
  );
}