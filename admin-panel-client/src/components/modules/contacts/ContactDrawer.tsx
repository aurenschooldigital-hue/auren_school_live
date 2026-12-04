"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Mail,
  MessageSquare,
  Phone,
  Printer,
  Trash2,
  X,
} from "lucide-react";
import { Contact, ContactStatus } from "@/types/contactTypes";
import {
  CONTACT_STATUS_META,
  formatDisplayDate,
  formatShortContactId,
} from "@/lib/contactUtils";
import { formatDateTime } from "@/lib/enquiryUtils";
import { getInitials } from "@/lib/utils";

interface ContactDrawerProps {
  contact: Contact | null;
  onClose: () => void;
  onStatusChange: (id: string, status: ContactStatus) => Promise<void>;
  onDeleteRequest: (contact: Contact) => void;
}

const ALL_STATUSES: ContactStatus[] = [
  "Pending",
  "Contacted",
  "Scheduled",
  "Completed",
  "Cancelled",
];

export default function ContactDrawer({
  contact,
  onClose,
  onStatusChange,
  onDeleteRequest,
}: ContactDrawerProps) {
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    if (!contact) return;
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
  }, [contact, onClose]);

  if (!contact) return null;

  const statusMeta = CONTACT_STATUS_META[contact.status];
  const { dateLabel, timeLabel } = formatDateTime(contact.createdAt);
  const fullPhone = `${contact.countryCode || "+91"} ${contact.phone}`;
  const whatsappNumber = fullPhone.replace(/\D/g, "");

  const handleStatusSelect = async (newStatus: ContactStatus) => {
    if (newStatus === contact.status) return;
    setUpdatingStatus(true);
    try {
      await onStatusChange(contact._id, newStatus);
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
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-wider text-[#855E14]">
              {formatShortContactId(contact._id)}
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
              title="Print record"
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

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-6">
          {/* Candidate Card */}
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F1D36] font-playfair text-base font-bold text-white">
                {getInitials(contact.fullName)}
              </div>
              <div className="min-w-0">
                <h2 className="font-playfair text-[20px] font-bold leading-tight text-[#0F1D36]">
                  {contact.fullName}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#855E14]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Grade: {contact.anticipatedGradeLevel}
                </p>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    Lodged · {dateLabel} ({timeLabel})
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#EAE3D2] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Preferred Date
                </p>
                <p className="mt-1 text-xs font-bold text-[#0F1D36] truncate">
                  {formatDisplayDate(contact.preferredDate)}
                </p>
              </div>
              <div className="rounded-lg border border-[#EAE3D2] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Preferred Window
                </p>
                <p className="mt-1 text-xs font-bold text-[#0F1D36] truncate">
                  {contact.preferredWindow}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-[#EAE3D2] pt-3.5 text-xs">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 text-[#0F1D36] hover:text-[#855E14]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C4A04B]" />
                <span className="truncate font-medium">{contact.email}</span>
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

          {/* Stepper */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase">
              <span className="text-slate-500">Contact Stage</span>
              <span className="text-[#855E14]">
                {statusMeta.step > 0 ? `Stage ${statusMeta.step} of 4` : "Cancelled"}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {[
                { step: 1, label: "1. PENDING" },
                { step: 2, label: "2. CONTACTED" },
                { step: 3, label: "3. SCHEDULED" },
                { step: 4, label: "4. COMPLETED" },
              ].map((s) => {
                const filled = statusMeta.step >= s.step;
                const current = statusMeta.step === s.step;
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

          {/* Discussion Areas / Message */}
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4">
            <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-slate-600">
              <MessageSquare className="h-3.5 w-3.5 text-[#855E14]" />
              Discussion Areas / Candidate Notes
            </span>
            <p className="mt-2 text-xs leading-relaxed text-slate-700 whitespace-pre-line">
              {contact.discussionAreas || "No specific discussion topics were provided."}
            </p>
          </div>

          {/* Change Status */}
          <div>
            <label className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
              Change Request Status
            </label>
            <select
              value={contact.status}
              disabled={updatingStatus}
              onChange={(e) =>
                handleStatusSelect(e.target.value as ContactStatus)
              }
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              {ALL_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {CONTACT_STATUS_META[st].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          {contact.status !== "Completed" && (
            <button
              type="button"
              disabled={updatingStatus}
              onClick={() =>
                handleStatusSelect(
                  contact.status === "Pending"
                    ? "Contacted"
                    : contact.status === "Contacted"
                    ? "Scheduled"
                    : "Completed"
                )
              }
              className="w-full rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
            >
              {updatingStatus
                ? "Updating..."
                : contact.status === "Pending"
                ? "Mark as Contacted"
                : contact.status === "Contacted"
                ? "Confirm & Schedule Meeting"
                : "Mark as Completed"}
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
              onClick={() => handleStatusSelect("Cancelled")}
              className="rounded-lg border border-[#E5DEC9] bg-white py-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(contact)}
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