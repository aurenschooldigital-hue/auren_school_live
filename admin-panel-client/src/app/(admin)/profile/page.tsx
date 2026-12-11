"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Shield,
  User,
  UserPlus,
  X,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import AdminFooter from "@/components/layout/AdminFooter";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/services/authService";
import { RegisterUserPayload } from "@/types/authTypes";
import { formatDateTime } from "@/lib/enquiryUtils";
import { showToast } from "@/lib/toast";
import logoRoundSvg from "@/assets/Logo.svg";

export default function ProfilePage() {
  const { user, refreshProfile } = useAuth();

  // 1. Register User Modal State (for Owner)
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState<"faculty" | "student" | "parent">("faculty");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [registerSubmitting, setRegisterSubmitting] = useState(false);
  const [registerError, setRegisterError] = useState("");

  // 2. Change Password Modal State
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [pwdStep, setPwdStep] = useState<"send-otp" | "verify-otp" | "new-password">("send-otp");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwdFields, setShowPwdFields] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState("");

  const lastLoginFormatted = user?.lastLogin
    ? formatDateTime(user.lastLogin)
    : null;

  const roleLabelMap: Record<string, string> = {
    owner: "Super Administrator / Owner",
    faculty: "Academic Faculty",
    student: "Candidate Scholar",
    parent: "Parent / Guardian",
  };

  const handleRegisterUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError("");

    if (!newUsername.trim() || !newEmail.trim() || !newPassword) {
      setRegisterError("All fields are required.");
      return;
    }
    if (newPassword.length < 8) {
      setRegisterError("Password must contain at least 8 characters.");
      return;
    }

    setRegisterSubmitting(true);
    try {
      const payload: RegisterUserPayload = {
        username: newUsername.trim(),
        email: newEmail.trim(),
        password: newPassword,
        role: newRole,
      };

      const res = await authService.registerUser(payload);
      showToast(
        `${res.message || "User registered successfully"} (${newRole})`,
        "success"
      );
      setNewUsername("");
      setNewEmail("");
      setNewPassword("");
      setRegisterModalOpen(false);
      await refreshProfile();
    } catch (err) {
      setRegisterError(
        err instanceof Error ? err.message : "Failed to register user."
      );
    } finally {
      setRegisterSubmitting(false);
    }
  };

  // Password Reset Flow
  const handleSendOtp = async () => {
    if (!user?.email) return;
    setPwdError("");
    setPwdLoading(true);
    try {
      await authService.forgotPassword(user.email);
      showToast(`Verification OTP sent to ${user.email}`, "success");
      setPwdStep("verify-otp");
    } catch (err) {
      setPwdError(err instanceof Error ? err.message : "Failed to send OTP.");
    } finally {
      setPwdLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.email || !otp.trim()) return;
    setPwdError("");
    setPwdLoading(true);
    try {
      const res = await authService.verifyOtp({
        email: user.email,
        otp: otp.trim(),
      });
      if (res.data?.resetToken) {
        setResetToken(res.data.resetToken);
        setPwdStep("new-password");
        showToast("OTP verified successfully.", "success");
      }
    } catch (err) {
      setPwdError(err instanceof Error ? err.message : "Invalid or expired OTP.");
    } finally {
      setPwdLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError("");
    if (newPwd.length < 8) {
      return setPwdError("Password must be at least 8 characters.");
    }
    if (newPwd !== confirmPwd) {
      return setPwdError("Passwords do not match.");
    }

    setPwdLoading(true);
    try {
      await authService.resetPassword({
        resetToken,
        password: newPwd,
        confirmPassword: confirmPwd,
      });
      showToast("Password updated successfully!", "success");
      handleClosePasswordModal();
    } catch (err) {
      setPwdError(err instanceof Error ? err.message : "Password reset failed.");
    } finally {
      setPwdLoading(false);
    }
  };

  const handleClosePasswordModal = () => {
    setPasswordModalOpen(false);
    setPwdStep("send-otp");
    setOtp("");
    setResetToken("");
    setNewPwd("");
    setConfirmPwd("");
    setPwdError("");
  };

  return (
    <div className="min-h-full">
      <TopHeader />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 space-y-6">
        {/* Breadcrumb Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-slate-500 uppercase">
              <Link href="/dashboard" className="hover:text-[#0F1D36]">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-[#855E14]">Admin Profile</span>
            </div>
            <h1 className="mt-1 font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              Administrator Account
            </h1>
            <p className="mt-0.5 text-xs text-slate-600">
              Verified credentials and system authorizations for the AUREN Master Portal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPasswordModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B] hover:bg-[#FAF8F3] transition shadow-2xs"
            >
              <KeyRound className="h-3.5 w-3.5 text-[#855E14]" />
              Change Password
            </button>

            {user?.role === "owner" && (
              <button
                type="button"
                onClick={() => setRegisterModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] transition shadow-sm"
              >
                <UserPlus className="h-3.5 w-3.5 text-[#E0BE6B]" />
                Register New User
              </button>
            )}
          </div>
        </div>

        {/* Hero Identity Card */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5 sm:p-7 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#C4A04B] bg-[#FAF8F3] p-1 shadow-md">
                <Image
                  src={logoRoundSvg}
                  alt="AUREN Logo"
                  width={68}
                  height={68}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#0F1D36] truncate">
                    {user?.username || "Administrator"}
                  </h2>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      user?.isActive
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        user?.isActive ? "bg-emerald-600" : "bg-red-600"
                      }`}
                    />
                    {user?.isActive ? "Active Account" : "Suspended"}
                  </span>
                </div>

                <p className="mt-1 text-xs font-semibold text-[#855E14]">
                  {roleLabelMap[user?.role || "owner"] || user?.role}
                </p>

                <p className="mt-1 text-xs text-slate-500 font-mono">
                  {user?.email}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-3 sm:px-4 sm:py-3 shrink-0">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase block">
                ADMIN SYSTEM IDENTIFIER
              </span>
              <p className="font-mono text-xs font-bold text-[#0F1D36] mt-0.5">
                {user?._id ? `#UID-${user._id.slice(-8).toUpperCase()}` : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* 2 Grid Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Identity & Credentials */}
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2.5 border-b border-[#EFEAE0] pb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF8F3] border border-[#EAE3D2] text-[#855E14]">
                <User className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-playfair text-base font-bold text-[#0F1D36]">
                  Identity & Credentials
                </h3>
                <p className="text-[11px] text-slate-500">
                  Registered system account details
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-[#F5EFE6]">
                <span className="font-semibold text-slate-500">Username</span>
                <span className="font-bold text-[#0F1D36]">
                  {user?.username}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-[#F5EFE6]">
                <span className="font-semibold text-slate-500">Email Address</span>
                <span className="font-bold text-[#0F1D36] font-mono">
                  {user?.email}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-[#F5EFE6]">
                <span className="font-semibold text-slate-500">Account Role</span>
                <span className="rounded bg-[#FAF8F3] border border-[#E5DEC9] px-2 py-0.5 text-[10.5px] font-bold text-[#855E14] uppercase">
                  {user?.role}
                </span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="font-semibold text-slate-500">Verification</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Primary Authenticated
                </span>
              </div>
            </div>
          </div>

          {/* Security & Session Log */}
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2.5 border-b border-[#EFEAE0] pb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF8F3] border border-[#EAE3D2] text-[#855E14]">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-playfair text-base font-bold text-[#0F1D36]">
                  Security & Session Logs
                </h3>
                <p className="text-[11px] text-slate-500">
                  Access timestamps & encryption level
                </p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-[#F5EFE6]">
                <span className="font-semibold text-slate-500">Status</span>
                <span className="font-bold text-[#0F1D36]">
                  {user?.isActive ? "Active / In Good Standing" : "Suspended"}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-[#F5EFE6]">
                <span className="font-semibold text-slate-500">Last Signed In</span>
                <span className="font-bold text-[#0F1D36]">
                  {lastLoginFormatted
                    ? `${lastLoginFormatted.dateLabel} at ${lastLoginFormatted.timeLabel}`
                    : "Active in current session"}
                </span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-[#F5EFE6]">
                <span className="font-semibold text-slate-500">Session Security</span>
                <span className="text-[#855E14] font-semibold">
                  256-Bit SSL JWT Authorized
                </span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="font-semibold text-slate-500">Two-Factor OTP</span>
                <span className="text-slate-600">Email Verification Guard</span>
              </div>
            </div>
          </div>
        </div>

        {/* Covenant Banner */}
        <div className="rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F1D36] text-[#E0BE6B]">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <p className="font-bold text-[#0F1D36]">
                AUREN Admissions & Content Stewardship
              </p>
              <p className="text-[11px] text-slate-500">
                You possess full administrative command over admissions records, discovery calls, and media syndications.
              </p>
            </div>
          </div>
          <span className="rounded bg-white border border-[#E5DEC9] px-3 py-1 font-mono text-[10.5px] font-bold text-[#855E14] shrink-0">
            OWNER PRIVILEGES
          </span>
        </div>
      </main>

      {/* Modal 1: In-Page Change Password Modal */}
      {passwordModalOpen && (
        <div
          onClick={handleClosePasswordModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
                  Account Security
                </span>
                <h3 className="font-playfair text-lg font-bold text-[#0F1D36]">
                  Change Portal Password
                </h3>
              </div>
              <button
                type="button"
                onClick={handleClosePasswordModal}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {pwdError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {pwdError}
              </div>
            )}

            {pwdStep === "send-otp" && (
              <div className="space-y-4 text-xs text-slate-600">
                <p>
                  To change your password, we will dispatch a secure 6-digit verification code to your registered email:
                </p>
                <div className="rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] p-3 font-mono font-bold text-[#0F1D36]">
                  {user?.email}
                </div>
                <button
                  type="button"
                  disabled={pwdLoading}
                  onClick={handleSendOtp}
                  className="w-full rounded-xl bg-[#0F1D36] py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] transition disabled:opacity-50"
                >
                  {pwdLoading ? "Dispatching Code..." : "Send Verification OTP"}
                </button>
              </div>
            )}

            {pwdStep === "verify-otp" && (
              <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
                <p className="text-slate-600">
                  Enter the 6-digit OTP dispatched to <strong className="text-[#0F1D36]">{user?.email}</strong>:
                </p>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 text-center text-lg font-mono tracking-widest font-bold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={pwdLoading || otp.length < 6}
                  className="w-full rounded-xl bg-[#0F1D36] py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] transition disabled:opacity-50"
                >
                  {pwdLoading ? "Verifying..." : "Verify Code"}
                </button>
              </form>
            )}

            {pwdStep === "new-password" && (
              <form onSubmit={handleResetPassword} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-[#0F1D36] mb-1">
                    New Password (Min 8 Characters)
                  </label>
                  <div className="relative">
                    <input
                      type={showPwdFields ? "text" : "password"}
                      required
                      minLength={8}
                      value={newPwd}
                      onChange={(e) => setNewPwd(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 pl-3 pr-9 text-xs focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwdFields((s) => !s)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPwdFields ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#0F1D36] mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type={showPwdFields ? "text" : "password"}
                    required
                    minLength={8}
                    value={confirmPwd}
                    onChange={(e) => setConfirmPwd(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 px-3 text-xs focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={pwdLoading}
                  className="w-full mt-2 rounded-xl bg-[#0F1D36] py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] transition disabled:opacity-50 shadow-sm"
                >
                  {pwdLoading ? "Updating..." : "Confirm & Save New Password"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Modal 2: Register Student / Parent / Faculty */}
      {registerModalOpen && (
        <div
          onClick={() => setRegisterModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
                  Privileged Provisioning
                </span>
                <h3 className="font-playfair text-lg font-bold text-[#0F1D36]">
                  Register Portal User
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRegisterModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {registerError && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                {registerError}
              </div>
            )}

            <form onSubmit={handleRegisterUser} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-[#0F1D36] mb-1">
                  Assign Portal Role <span className="text-red-500">*</span>
                </label>
                <select
                  value={newRole}
                  onChange={(e) =>
                    setNewRole(e.target.value as "faculty" | "student" | "parent")
                  }
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 px-3 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                >
                  <option value="faculty">Academic Faculty</option>
                  <option value="student">Student Scholar</option>
                  <option value="parent">Parent / Guardian</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#0F1D36] mb-1">
                  Full Name / Username <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="e.g. Prof. K. Iyer"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 px-3 text-xs focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0F1D36] mb-1">
                  Institutional Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="faculty@auren.edu.in"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 px-3 text-xs focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#0F1D36] mb-1">
                  Password (Min 8 Characters) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 pl-3 pr-9 text-xs focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((s) => !s)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                  >
                    {showNewPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#EFEAE0]">
                <button
                  type="button"
                  onClick={() => setRegisterModalOpen(false)}
                  className="rounded-lg border border-[#E5DEC9] px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={registerSubmitting}
                  className="rounded-lg bg-[#0F1D36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-50 shadow-sm"
                >
                  {registerSubmitting ? "Registering..." : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="px-4 sm:px-6 pb-6 mt-6">
        <AdminFooter />
      </div>
    </div>
  );
}