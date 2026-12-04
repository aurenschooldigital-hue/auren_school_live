"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  Printer,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import {
  ApplicationStatus,
  JobApplication,
} from "@/types/applicationTypes";
import {
  APPLICATION_STATUS_META,
  PIPELINE_STEPS,
} from "@/lib/applicationUtils";
import { getInitials } from "@/lib/utils";
import { formatDateTime } from "@/lib/enquiryUtils";

interface ApplicationDrawerProps {
  application: JobApplication;
  onClose: () => void;
  onStatusChange: (id: string, status: ApplicationStatus) => Promise<void>;
  onDeleteRequest: (app: JobApplication) => void;
}

export default function ApplicationDrawer({
  application,
  onClose,
  onStatusChange,
  onDeleteRequest,
}: ApplicationDrawerProps) {
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const meta = APPLICATION_STATUS_META[application.status];
  const { dateLabel, timeLabel } = formatDateTime(application.createdAt);

  const handleAdvanceStep = async (nextStatus: ApplicationStatus) => {
    setUpdating(true);
    try {
      await onStatusChange(application._id, nextStatus);
    } finally {
      setUpdating(false);
    }
  };

  const getNextStageInfo = () => {
    switch (application.status) {
      case "Applied":
        return { label: "Advance to Screening", target: "Under_Review" as const };
      case "Under_Review":
        return { label: "Shortlist for Panel Interview", target: "Shortlisted" as const };
      case "Shortlisted":
        return { label: "Schedule On-Site Demo Lesson", target: "Interview_Scheduled" as const };
      case "Interview_Scheduled":
        return { label: "Complete Deliberation Assessment", target: "Interviewed" as const };
      case "Interviewed":
        return { label: "Advance to Offer & Rectorate Review", target: "Offered" as const };
      case "Offered":
        return { label: "Confirm Rectorate Seal & Hire", target: "Hired" as const };
      default:
        return null;
    }
  };

  const nextAction = getNextStageInfo();

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full sm:max-w-[480px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-wider text-[#0F1D36]">
              DOSSIER {application.applicationNumber}
            </span>
            <span className="text-slate-300">·</span>
            <span className={`rounded px-2 py-0.5 text-[10px] font-bold border ${meta.pillClass}`}>
              {meta.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => window.print()}
              title="Print dossier"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-5">
          {/* Candidate Card */}
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F1D36] font-playfair text-base font-bold text-white shadow-sm">
                {getInitials(application.applicantName)}
              </div>
              <div className="min-w-0">
                <h2 className="font-playfair text-xl font-bold leading-tight text-[#0F1D36]">
                  {application.applicantName}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#855E14]">
                  {application.jobTitle}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {application.currentInstitutionAndRole} · {application.teachingExperience}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-1.5 border-t border-[#EAE3D2] pt-3 text-xs">
              <a
                href={`mailto:${application.email}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#855E14]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C4A04B]" />
                <span className="truncate">{application.email}</span>
              </a>
              <a
                href={`tel:${application.phoneNumber}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#855E14]"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-600" />
                <span>{application.phoneNumber}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>Applied: {dateLabel} ({timeLabel})</span>
              </div>
            </div>
          </div>

          {/* Recruitment Pipeline Lifecycle */}
          <div>
            <div className="flex items-center justify-between text-[10.5px] font-bold tracking-wider uppercase">
              <span className="text-slate-500">Recruitment Pipeline Lifecycle</span>
              <span className="text-[#855E14]">
                {meta.stepIndex > 0 ? `Step ${meta.stepIndex} of 5` : "Archived"}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-1.5">
              {PIPELINE_STEPS.map((s) => {
                const filled = meta.stepIndex >= s.step;
                const isCurrent = meta.stepIndex === s.step;
                return (
                  <div key={s.step} className="text-center">
                    <div
                      className={`h-1.5 rounded-full ${
                        isCurrent
                          ? "bg-[#C4A04B]"
                          : filled
                          ? "bg-[#0F1D36]"
                          : "bg-slate-200"
                      }`}
                    />
                    <p
                      className={`mt-1.5 text-[9px] font-bold truncate ${
                        isCurrent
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

          {/* Statement of Educational Intent / Cover Letter */}
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4">
            <span className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
              Statement of Educational Intent & Pedagogy
            </span>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 whitespace-pre-line">
              {application.coverLetter || "No cover letter provided."}
            </p>
          </div>

          {/* Verified Dossier Documents (PDFs) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Verified Dossier Documents ({application.documents.length})
              </span>
              <span className="text-[10px] font-semibold text-emerald-700">
                Cloudinary Storage
              </span>
            </div>

            <div className="space-y-2">
              {application.documents.length === 0 ? (
                <p className="text-xs text-slate-400">No PDF documents attached.</p>
              ) : (
                application.documents.map((doc) => (
                  <a
                    key={doc._id}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-[#E5DEC9] bg-white p-3 text-xs hover:border-[#C4A04B] transition group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-red-50 text-red-600 font-bold text-[10px]">
                        PDF
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-[#0F1D36] group-hover:text-[#855E14] truncate">
                          {doc.originalFilename}
                        </p>
                        <p className="text-[10.5px] text-slate-400">
                          Uploaded {formatDateTime(doc.uploadedAt).dateLabel}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#0F1D36]" />
                  </a>
                ))
              )}
            </div>
          </div>

          {/* Safeguarding & Compliance Badge */}
          <div className="rounded-xl border border-[#F2E4C4] bg-[#FAF6EB] p-3.5 flex items-start gap-2.5 text-xs text-slate-700">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#855E14] mt-0.5" />
            <div>
              <p className="font-bold text-[#0F1D36]">
                Safeguarding Status: {application.safeguardingStatus}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600">
                Consent verified under GDPR / Digital Personal Data Protection standards.
              </p>
            </div>
          </div>

          {/* Lifecycle Status Dropdown */}
          <div>
            <label className="block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase mb-1.5">
              Change Dossier Lifecycle Status
            </label>
            <select
              value={application.status}
              disabled={updating}
              onChange={(e) =>
                void handleAdvanceStep(e.target.value as ApplicationStatus)
              }
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              {[
                "Applied",
                "Under_Review",
                "Shortlisted",
                "Interview_Scheduled",
                "Interviewed",
                "Offered",
                "Hired",
                "Rejected",
                "Withdrawn",
              ].map((st) => (
                <option key={st} value={st}>
                  {APPLICATION_STATUS_META[st as ApplicationStatus]?.label || st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Action Footer */}
        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          {nextAction && (
            <button
              type="button"
              disabled={updating}
              onClick={() => void handleAdvanceStep(nextAction.target)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60 transition shadow-sm"
            >
              <CheckCircle2 className="h-4 w-4 text-[#E0BE6B]" />
              <span>{updating ? "Updating Pipeline..." : nextAction.label}</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={updating}
              onClick={() => void handleAdvanceStep("Rejected")}
              className="rounded-lg border border-red-200 bg-white py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
            >
              Reject Dossier
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(application)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Permanently
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}