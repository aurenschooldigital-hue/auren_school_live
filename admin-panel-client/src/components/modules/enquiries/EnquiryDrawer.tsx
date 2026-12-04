"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Phone,
  Printer,
  School,
  Trash2,
  X,
} from "lucide-react";
import { Enquiry, EnquiryStatus } from "@/types/enquiryTypes";
import {
  ENQUIRY_STATUS_META,
  formatDateTime,
  formatShortEnquiryId,
} from "@/lib/enquiryUtils";
import { getInitials } from "@/lib/utils";

interface EnquiryDrawerProps {
  enquiry: Enquiry | null;
  onClose: () => void;
  onStatusChange: (id: string, status: EnquiryStatus) => Promise<void>;
  onDeleteRequest: (enquiry: Enquiry) => void;
}

const ALL_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "In_Progress",
  "Visit_Scheduled",
  "Enrollment_Ready",
  "Converted",
  "Closed",
];

export default function EnquiryDrawer({
  enquiry,
  onClose,
  onStatusChange,
  onDeleteRequest,
}: EnquiryDrawerProps) {
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Lock background scroll & close on Escape key
  useEffect(() => {
    if (!enquiry) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enquiry, onClose]);

  if (!enquiry) return null;

  const statusMeta = ENQUIRY_STATUS_META[enquiry.status];
  const { dateLabel, timeLabel } = formatDateTime(enquiry.createdAt);
  const fullPhone = `${enquiry.countryCode || "+91"} ${enquiry.phoneNumber}`;
  const whatsappNumber = fullPhone.replace(/\D/g, "");

  const handleStatusSelect = async (newStatus: EnquiryStatus) => {
    if (newStatus === enquiry.status) return;
    setUpdatingStatus(true);
    try {
      await onStatusChange(enquiry._id, newStatus);
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full sm:max-w-[460px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
      >
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-wider text-[#855E14]">
              {formatShortEnquiryId(enquiry._id)}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusMeta.pillClass}`}
            >
              {statusMeta.label}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-6">
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F1D36] font-playfair text-base font-bold text-white">
                {getInitials(enquiry.studentFullName || enquiry.fullName)}
              </div>
              <div className="min-w-0">
                <h2 className="font-playfair text-[20px] font-bold leading-tight text-[#0F1D36]">
                  {enquiry.studentFullName || enquiry.fullName}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#855E14]">
                  {enquiry.gradeInterestedIn.join(", ")}
                  {enquiry.academicYearOfInterest.length > 0 &&
                    ` · ${enquiry.academicYearOfInterest.join(", ")}`}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Consent Verified · {dateLabel} ({timeLabel})
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#EAE3D2] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  {enquiry.relationshipToStudent || "Guardian"}
                </p>
                <p className="mt-1 text-xs font-bold text-[#0F1D36] truncate">
                  {enquiry.fullName}
                </p>
              </div>
              <div className="rounded-lg border border-[#EAE3D2] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Academic Year
                </p>
                <p className="mt-1 text-xs font-bold text-[#0F1D36] truncate">
                  {enquiry.academicYearOfInterest.join(", ") || "Not specified"}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-[#EAE3D2] pt-3.5 text-xs">
              <a
                href={`mailto:${enquiry.email}`}
                className="flex items-center gap-2.5 text-[#0F1D36] hover:text-[#855E14]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C4A04B]" />
                <span className="truncate font-medium">{enquiry.email}</span>
              </a>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${fullPhone}`}
                  className="flex items-center gap-2.5 text-[#0F1D36] hover:text-[#855E14]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="font-medium">{fullPhone}</span>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 hover:bg-emerald-200"
                >
                  WA
                </a>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase">
              <span className="text-slate-500">Admissions Stage</span>
              <span className="text-[#855E14]">
                {statusMeta.stageStep > 0
                  ? `Stage ${statusMeta.stageStep} of 4`
                  : "On Hold"}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {[
                { step: 1, label: "1. LODGED" },
                { step: 2, label: "2. TOUR" },
                { step: 3, label: "3. READY" },
                { step: 4, label: "4. ENROLLED" },
              ].map((s) => {
                const filled = statusMeta.stageStep >= s.step;
                const current = statusMeta.stageStep === s.step;
                return (
                  <div key={s.step}>
                    <div
                      className={`h-1.5 rounded-full ${
                        current
                          ? "bg-[#855E14]"
                          : filled
                          ? "bg-[#0F1D36]"
                          : "bg-slate-200"
                      }`}
                    />
                    <p
                      className={`mt-1.5 text-[9px] font-bold ${
                        current
                          ? "text-[#855E14]"
                          : filled
                          ? "text-[#0F1D36]"
                          : "text-slate-400"
                      }`}
                    >
                      {s.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Curricular Focus & Interests
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {enquiry.focusOfEnquiry.length > 0 ? (
                enquiry.focusOfEnquiry.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-[#0F1D36]"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400">
                  No specific focus areas selected.
                </span>
              )}
            </div>

            {enquiry.existingSchool && (
              <div className="mt-3.5 flex items-start gap-2 text-xs text-slate-600">
                <School className="h-4 w-4 shrink-0 text-[#C4A04B] mt-0.5" />
                <p>
                  <strong className="text-[#0F1D36]">Previous School:</strong>{" "}
                  {enquiry.existingSchool}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-slate-600">
              <MessageSquare className="h-3.5 w-3.5 text-[#855E14]" />
              Parent / Guardian Note
            </span>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 whitespace-pre-line">
              {enquiry.additionalInquiries || "No additional notes provided."}
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
              Change Lifecycle Status
            </label>
            <select
              value={enquiry.status}
              disabled={updatingStatus}
              onChange={(e) =>
                handleStatusSelect(e.target.value as EnquiryStatus)
              }
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              {ALL_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {ENQUIRY_STATUS_META[st].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          {enquiry.status !== "Converted" && (
            <button
              type="button"
              disabled={updatingStatus}
              onClick={() =>
                handleStatusSelect(
                  enquiry.status === "New"
                    ? "In_Progress"
                    : enquiry.status === "In_Progress"
                    ? "Visit_Scheduled"
                    : enquiry.status === "Visit_Scheduled"
                    ? "Enrollment_Ready"
                    : "Converted"
                )
              }
              className="w-full rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
            >
              {updatingStatus
                ? "Updating..."
                : enquiry.status === "New"
                ? "Move to Under Review"
                : enquiry.status === "In_Progress"
                ? "Schedule Campus Tour"
                : enquiry.status === "Visit_Scheduled"
                ? "Mark Enrollment Ready"
                : "Confirm & Convert Admission"}
            </button>
          )}

          <div className="grid grid-cols-3 gap-2">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center rounded-lg border border-[#E5DEC9] bg-white py-2 text-[11px] font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              WhatsApp
            </a>
            <button
              type="button"
              disabled={updatingStatus}
              onClick={() => handleStatusSelect("Closed")}
              className="rounded-lg border border-[#E5DEC9] bg-white py-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(enquiry)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-red-50 py-2 text-[11px] font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}