"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  Shield,
} from "lucide-react";
import { authService } from "@/services/authService";

type Step = 1 | 2 | 3;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);
    try {
      const res = await authService.forgotPassword(email.trim());
      setSuccessMsg(res.message);
      setStep(2);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);
    try {
      const res = await authService.verifyOtp({
        email: email.trim(),
        otp: otp.trim(),
      });
      if (res.data?.resetToken) {
        setResetToken(res.data.resetToken);
      }
      setSuccessMsg("OTP verified. Please create your new password.");
      setStep(3);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    if (password.length < 8) {
      setError("Password must contain at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Password and confirm password do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await authService.resetPassword({
        resetToken,
        password,
        confirmPassword,
      });
      setSuccessMsg(res.message);
      setTimeout(() => {
        router.replace("/login");
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex flex-col lg:flex-row">
      {/* Brand Panel */}
      <div className="lg:w-[42%] bg-[#0F1D36] text-white p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C4A04B] text-[#0F1D36]">
            <Shield className="h-5 w-5 fill-[#0F1D36]" />
          </div>
          <div>
            <h1 className="font-playfair text-xl sm:text-2xl font-bold tracking-wide">
              AUREN
            </h1>
            <p className="text-[10px] font-semibold tracking-[0.24em] text-[#C4A04B]">
              WEBSITE CMS
            </p>
          </div>
        </div>

        <div className="my-8 lg:my-0">
          <h2 className="font-playfair text-2xl sm:text-3xl font-bold leading-snug">
            Account Recovery & Security Verification.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
            A 6-digit one-time verification code will be dispatched to your
            registered administrator email (valid for 5 minutes).
          </p>
        </div>

        <p className="text-[11px] text-slate-400 border-t border-white/10 pt-4">
          AUREN International School · Security Secretariat
        </p>
      </div>

      {/* Form Panel */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-md rounded-2xl border border-[#E5DEC9] bg-white p-6 sm:p-8 shadow-sm">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#855E14] hover:text-[#0F1D36] mb-5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Sign In
          </Link>

          {/* Step Indicator */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {[
              { num: 1, label: "Email" },
              { num: 2, label: "Verify OTP" },
              { num: 3, label: "New Password" },
            ].map((item) => (
              <div key={item.num}>
                <div
                  className={`h-1.5 rounded-full transition-all ${
                    step >= item.num ? "bg-[#0F1D36]" : "bg-[#EDE6D6]"
                  }`}
                />
                <p
                  className={`mt-1.5 text-[10px] font-bold uppercase tracking-wider ${
                    step === item.num
                      ? "text-[#855E14]"
                      : step > item.num
                      ? "text-[#0F1D36]"
                      : "text-slate-400"
                  }`}
                >
                  {item.num}. {item.label}
                </p>
              </div>
            ))}
          </div>

          <h2 className="font-playfair text-2xl font-bold text-[#0F1D36]">
            {step === 1 && "Forgot Password?"}
            {step === 2 && "Enter Verification OTP"}
            {step === 3 && "Set New Password"}
          </h2>
          <p className="mt-1 text-xs text-slate-500 mb-5">
            {step === 1 && "Enter your registered email address to receive an OTP."}
            {step === 2 && `Enter the 6-digit OTP sent to ${email}.`}
            {step === 3 && "Create a strong password (minimum 8 characters)."}
          </p>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}
          {successMsg && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                  Registered Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@auren.edu.in"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3]/60 py-2.5 pl-10 pr-3 text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[#0F1D36] py-2.5 text-sm font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
              >
                {loading ? "Sending OTP..." : "Send 6-Digit OTP"}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                  6-Digit OTP
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    inputMode="numeric"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    placeholder="000000"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3]/60 py-2.5 pl-10 pr-3 text-base tracking-[0.4em] font-bold focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full rounded-lg bg-[#0F1D36] py-2.5 text-sm font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-slate-500 hover:text-[#0F1D36]"
                >
                  Change email
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleSendOtp()}
                  className="font-semibold text-[#A67F2E] hover:underline"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3]/60 py-2.5 pl-10 pr-10 text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                  Confirm Password
                </label>
                <input
                  type={showPass ? "text" : "password"}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-[#0F1D36] py-2.5 text-sm font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
              >
                {loading ? "Updating..." : "Reset Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}