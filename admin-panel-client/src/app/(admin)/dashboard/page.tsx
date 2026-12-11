"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  ChevronRight,
  Eye,
  FileText,
  Image as ImageIcon,
  Mail,
  MessageSquare,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import AdminFooter from "@/components/layout/AdminFooter";
import { dashboardService } from "@/services/dashboardService";
import { DashboardOverallData } from "@/types/dashboardTypes";
import { useAuth } from "@/context/AuthContext";
import {
  ENQUIRY_STATUS_META,
  formatDateTime,
  formatShortEnquiryId,
} from "@/lib/enquiryUtils";
import {
  CONTACT_STATUS_META,
  formatDisplayDate,
} from "@/lib/contactUtils";
import { getInitials } from "@/lib/utils";
import { showToast } from "@/lib/toast";

function DashboardContent() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardOverallData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    const fetchDashboard = async () => {
      try {
        const res = await dashboardService.getOverallData();
        if (mounted && res.data) {
          setData(res.data);
        }
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error
              ? err.message
              : "Failed to load dashboard metrics";
          setError(msg);
          showToast(msg, "error");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void fetchDashboard();
    return () => {
      mounted = false;
    };
  }, []);

  const summary = data?.summary;
  const recentEnquiries = data?.recentAdmissionEnquiries || [];
  const recentContacts = data?.recentContacts || [];
  const recentGalleries = data?.recentGalleries || [];

  const adminName = user?.username || "Administrator";
  const currentDateStr = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-full">
      <TopHeader />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 space-y-6">
        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E5DEC9] bg-gradient-to-r from-white via-[#FAF8F3] to-[#F5EFE1] p-6 sm:p-7 shadow-2xs">
          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10.5px] font-bold tracking-[0.16em] text-[#855E14] uppercase">
                  Academic Intake 2027/28 · AUREN Master Portal
                </span>
                <span className="flex h-1.5 w-1.5 rounded-full bg-[#C4A04B]" />
                <span className="text-[10px] font-semibold text-emerald-700">
                  Live Operations
                </span>
              </div>
              <h1 className="mt-1 font-playfair text-2xl sm:text-[30px] font-bold text-[#0F1D36]">
                Welcome Back, {adminName}
              </h1>
              <p className="mt-1 max-w-xl text-xs sm:text-sm text-slate-600">
                Central command dashboard for prospective admissions, family consultations,
                faculty careers, and institutional media assets.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-500">
                {currentDateStr}
              </span>
              <Link
                href="/enquiries"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] transition shadow-sm"
              >
                <span>Review Enquiries</span>
                {summary && summary.pendingEnquiries > 0 && (
                  <span className="rounded-full bg-[#C4A04B] px-1.5 py-0.5 text-[10px] font-bold text-[#0F1D36]">
                    {summary.pendingEnquiries} New
                  </span>
                )}
                <ChevronRight className="h-3.5 w-3.5 text-[#E0BE6B]" />
              </Link>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        {/* 6 Top Metric KPI Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#6B7A99]">
                Total Enquiries
              </span>
              <div className="rounded-lg bg-[#FAF8F3] p-1.5 text-slate-600 border border-[#EFEAE0]">
                <Mail className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {loading ? "—" : summary?.totalEnquiries || 0}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">
                Lodged
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#855E14] font-medium truncate">
              {summary?.convertedEnquiries || 0} converted to admissions
            </p>
          </div>

          <div className="rounded-xl border-2 border-[#C4A04B] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#855E14]">
                New Enquiries
              </span>
              <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold text-[#855E14]">
                ACTION REQ
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {loading ? "—" : summary?.pendingEnquiries || 0}
              </span>
              <span className="rounded bg-amber-100 px-1.5 py-0.2 text-[10px] font-bold text-amber-800">
                Pending
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 truncate">
              Requires immediate triage
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#6B7A99]">
                Contact Requests
              </span>
              <div className="rounded-lg bg-[#FAF8F3] p-1.5 text-slate-600 border border-[#EFEAE0]">
                <MessageSquare className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {loading ? "—" : summary?.totalContacts || 0}
              </span>
              <span className="text-[11px] font-semibold text-[#855E14]">
                Consults
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 truncate">
              {summary?.scheduledContacts || 0} meetings scheduled
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#6B7A99]">
                Active Careers
              </span>
              <div className="rounded-lg bg-[#FAF8F3] p-1.5 text-slate-600 border border-[#EFEAE0]">
                <Briefcase className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {loading ? "—" : summary?.publishedJobOpenings || 0}
              </span>
              <span className="text-[11px] font-semibold text-emerald-700">
                Published
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 truncate">
              {summary?.totalJobOpenings || 0} total listings
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#6B7A99]">
                Job Applicants
              </span>
              <div className="rounded-lg bg-[#FAF8F3] p-1.5 text-slate-600 border border-[#EFEAE0]">
                <FileText className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {loading ? "—" : summary?.totalApplications || 0}
              </span>
              <span className="text-[11px] font-semibold text-violet-700">
                Dossiers
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 truncate">
              {summary?.receivedThisWeek || 0} received this week
            </p>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#6B7A99]">
                Media Galleries
              </span>
              <div className="rounded-lg bg-[#FAF8F3] p-1.5 text-slate-600 border border-[#EFEAE0]">
                <ImageIcon className="h-3.5 w-3.5" />
              </div>
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {loading ? "—" : summary?.activeGalleries || 0}
              </span>
              <span className="text-[11px] font-semibold text-emerald-700">
                Active
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 truncate">
              {summary?.totalGalleries || 0} total galleries
            </p>
          </div>
        </div>

        {/* Mid Row: Admissions Pipeline & Status Breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-3">
              <div>
                <h3 className="font-playfair text-lg font-bold text-[#0F1D36]">
                  Admissions Enquiry Lifecycle
                </h3>
                <p className="text-xs text-slate-500">
                  Progression across candidate intake stages
                </p>
              </div>
              <Link
                href="/enquiries"
                className="text-xs font-semibold text-[#855E14] hover:underline"
              >
                View Full Triage →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
              {[
                {
                  label: "New",
                  value: summary?.pendingEnquiries || 0,
                  color: "bg-amber-500",
                },
                {
                  label: "Contacted",
                  value: summary?.contactedEnquiries || 0,
                  color: "bg-sky-500",
                },
                {
                  label: "In Progress",
                  value: summary?.inProgressEnquiries || 0,
                  color: "bg-violet-500",
                },
                {
                  label: "Converted",
                  value: summary?.convertedEnquiries || 0,
                  color: "bg-emerald-600",
                },
                {
                  label: "Closed",
                  value: summary?.closedEnquiries || 0,
                  color: "bg-slate-400",
                },
              ].map((stage) => {
                const total = summary?.totalEnquiries || 1;
                const percent = Math.round((stage.value / total) * 100);
                return (
                  <div
                    key={stage.label}
                    className="rounded-lg border border-[#EFEAE0] bg-[#FAF8F3] p-3 text-center"
                  >
                    <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                      {stage.label}
                    </p>
                    <p className="mt-1 font-playfair text-xl font-bold text-[#0F1D36]">
                      {stage.value}
                    </p>
                    <p className="text-[10.5px] text-slate-400">{percent}%</p>
                    <div className="mt-2 h-1 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full ${stage.color}`}
                        style={{ width: `${Math.min(100, Math.max(8, percent))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-3">
              <div>
                <h3 className="font-playfair text-lg font-bold text-[#0F1D36]">
                  Consultation Breakdown
                </h3>
                <p className="text-xs text-slate-500">Parent discovery requests</p>
              </div>
              <Link
                href="/contacts"
                className="text-xs font-semibold text-[#855E14] hover:underline"
              >
                Manage →
              </Link>
            </div>

            <div className="space-y-3 pt-1">
              {[
                {
                  label: "Pending Response",
                  count: summary?.pendingContacts || 0,
                  total: summary?.totalContacts || 1,
                  color: "bg-[#C4A04B]",
                },
                {
                  label: "Sessions Scheduled",
                  count: summary?.scheduledContacts || 0,
                  total: summary?.totalContacts || 1,
                  color: "bg-violet-600",
                },
                {
                  label: "Consultations Completed",
                  count: summary?.completedContacts || 0,
                  total: summary?.totalContacts || 1,
                  color: "bg-emerald-600",
                },
              ].map((item) => {
                const percent = Math.round((item.count / item.total) * 100);
                return (
                  <div key={item.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-[#0F1D36]">{item.label}</span>
                      <span className="font-bold text-slate-700">
                        {item.count}{" "}
                        <span className="text-[10.5px] text-slate-400">
                          ({percent}%)
                        </span>
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#FAF8F3] border border-[#EFEAE0] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${Math.min(100, Math.max(4, percent))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section 1: Recent Admissions Enquiries */}
        <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white shadow-2xs">
          <div className="flex items-center justify-between border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3.5">
            <div>
              <h2 className="font-playfair text-base font-bold text-[#0F1D36]">
                Recent Admissions Enquiries
              </h2>
              <p className="text-xs text-slate-500">
                Latest candidate submissions awaiting review
              </p>
            </div>
            <Link
              href="/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#855E14] hover:underline"
            >
              <span>Open Full Enquiry Manager</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEAE0] bg-[#FAF8F3]/60 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="px-5 py-3">ID</th>
                  <th className="px-4 py-3">Parent / Guardian</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Grade Interested</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Lodged</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE6] text-xs">
                {recentEnquiries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-8 text-center text-slate-400"
                    >
                      {loading
                        ? "Loading recent enquiries..."
                        : "No enquiries lodged yet."}
                    </td>
                  </tr>
                ) : (
                  recentEnquiries.map((enq) => {
                    const meta = ENQUIRY_STATUS_META[enq.status];
                    const { dateLabel } = formatDateTime(enq.createdAt);
                    return (
                      <tr key={enq._id} className="hover:bg-[#FAF8F3]/70">
                        <td className="px-5 py-3.5 font-bold text-[#855E14]">
                          {formatShortEnquiryId(enq._id)}
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-bold text-[#0F1D36] truncate">
                            {enq.fullName}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">
                            {enq.email}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-[#0F1D36]">
                          {enq.studentFullName || "—"}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded bg-[#FAF8F3] border border-[#E5DEC9] px-2 py-0.5 text-[11px] font-semibold text-[#0F1D36]">
                            {enq.gradeInterestedIn?.join(", ") || "General"}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta?.pillClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${meta?.dotClass}`}
                            />
                            {meta?.label || enq.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-500">
                          {dateLabel}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            href={`/enquiries?id=${enq._id}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1D36] hover:text-[#855E14]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View</span>
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Section 2: Recent Contacts & Recent Galleries */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#E5DEC9] bg-white overflow-hidden shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3.5">
              <div>
                <h3 className="font-playfair text-base font-bold text-[#0F1D36]">
                  Recent Discovery Consultations
                </h3>
                <p className="text-xs text-slate-500">
                  Direct website consultation enquiries
                </p>
              </div>
              <Link
                href="/contacts"
                className="text-xs font-semibold text-[#855E14] hover:underline"
              >
                All Contacts →
              </Link>
            </div>

            <div className="divide-y divide-[#F3EFE6]">
              {recentContacts.length === 0 ? (
                <p className="p-8 text-center text-xs text-slate-400">
                  {loading
                    ? "Loading contact requests..."
                    : "No contact requests recorded yet."}
                </p>
              ) : (
                recentContacts.map((contact) => {
                  const meta = CONTACT_STATUS_META[contact.status];
                  return (
                    <div
                      key={contact._id}
                      className="p-4 flex items-center justify-between gap-3 hover:bg-[#FAF8F3]/60 transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-xs font-bold text-white">
                          {getInitials(contact.fullName)}
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/contacts?id=${contact._id}`}
                            className="font-bold text-xs text-[#0F1D36] hover:text-[#855E14] truncate block"
                          >
                            {contact.fullName}
                          </Link>
                          <p className="text-[11px] text-slate-500 truncate">
                            Grade: {contact.anticipatedGradeLevel} · Slot:{" "}
                            {formatDisplayDate(contact.preferredDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta?.pillClass}`}
                        >
                          {meta?.label || contact.status}
                        </span>
                        <Link
                          href={`/contacts?id=${contact._id}`}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                          title="Inspect"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white overflow-hidden shadow-2xs">
            <div className="flex items-center justify-between border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3.5">
              <div>
                <h3 className="font-playfair text-base font-bold text-[#0F1D36]">
                  Recent Media Galleries
                </h3>
                <p className="text-xs text-slate-500">
                  Institutional photo & event albums
                </p>
              </div>
              <Link
                href="/gallery"
                className="text-xs font-semibold text-[#855E14] hover:underline"
              >
                All Galleries →
              </Link>
            </div>

            <div className="divide-y divide-[#F3EFE6]">
              {recentGalleries.length === 0 ? (
                <p className="p-8 text-center text-xs text-slate-400">
                  {loading
                    ? "Loading gallery records..."
                    : "No gallery collections created yet."}
                </p>
              ) : (
                recentGalleries.map((item) => (
                  <div
                    key={item._id}
                    className="p-4 flex items-center justify-between gap-3 hover:bg-[#FAF8F3]/60 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F3] border border-[#E5DEC9] text-[#855E14]">
                        <ImageIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-xs text-[#0F1D36] truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {item.category || "Institutional Asset"}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                        item.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <div className="px-4 sm:px-6 pb-6 mt-6">
        <AdminFooter />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading Dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}