"use client";

import React, { useState } from "react";
import { AlertCircle, Calendar, GraduationCap, Mail, Phone, User, X } from "lucide-react";
import { CreateContactPayload } from "@/types/contactTypes";
import UnsavedChangesModal from "@/components/ui/UnsavedChangesModal";

interface CreateContactModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateContactPayload) => Promise<void>;
}

const DEFAULT_WINDOWS = [
  "Morning (09:00 AM - 12:00 PM)",
  "Afternoon (12:00 PM - 03:00 PM)",
  "Evening (03:00 PM - 06:00 PM)",
];

const INITIAL_FORM: CreateContactPayload = {
  fullName: "",
  email: "",
  countryCode: "+91",
  phone: "",
  anticipatedGradeLevel: "",
  preferredDate: new Date().toISOString().slice(0, 10),
  preferredWindow: DEFAULT_WINDOWS[0],
  discussionAreas: "",
};

export default function CreateContactModal({
  open,
  onClose,
  onSubmit,
}: CreateContactModalProps) {
  const [formData, setFormData] = useState<CreateContactPayload>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [unsavedWarning, setUnsavedWarning] = useState(false);

  if (!open) return null;

  const isFormDirty =
    Boolean(formData.fullName.trim()) ||
    Boolean(formData.email.trim()) ||
    Boolean(formData.phone.trim()) ||
    Boolean(formData.anticipatedGradeLevel.trim()) ||
    Boolean(formData.discussionAreas?.trim());

  const handleAttemptClose = () => {
    if (isFormDirty) {
      setUnsavedWarning(true);
    } else {
      handleForceClose();
    }
  };

  const handleForceClose = () => {
    setFormData(INITIAL_FORM);
    setError("");
    setUnsavedWarning(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.fullName.trim()) return setError("Candidate name is required.");
    if (!formData.email.trim()) return setError("Email is required.");
    if (!formData.phone.trim()) return setError("Phone number is required.");
    if (!formData.anticipatedGradeLevel.trim()) {
      return setError("Anticipated grade level is required.");
    }
    if (!formData.preferredDate) return setError("Preferred date is required.");
    if (!formData.preferredWindow.trim()) {
      return setError("Preferred time window is required.");
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
      handleForceClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to record contact enquiry");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        onClick={handleAttemptClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-2xl border border-[#E5DEC9] bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#EFEAE0] px-6 py-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
                Offline Registration
              </span>
              <h2 className="font-playfair text-xl font-bold text-[#0F1D36]">
                Log Direct Contact Enquiry
              </h2>
            </div>
            <button
              type="button"
              onClick={handleAttemptClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto p-6 space-y-4"
          >
            {error && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  placeholder="e.g. Ananya Raman"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 pl-9 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F1D36]">
                  Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="parent@example.com"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 pl-9 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F1D36]">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formData.countryCode}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        countryCode: e.target.value,
                      }))
                    }
                    className="w-16 rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 text-center text-xs sm:text-sm font-semibold focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          phone: e.target.value,
                        }))
                      }
                      placeholder="9876543210"
                      className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 pl-9 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F1D36]">
                  Anticipated Grade Level <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={formData.anticipatedGradeLevel}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        anticipatedGradeLevel: e.target.value,
                      }))
                    }
                    placeholder="e.g. Grade 6 or EYFS"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 pl-9 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F1D36]">
                  Preferred Date <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        preferredDate: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 pl-9 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Preferred Time Window <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.preferredWindow}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    preferredWindow: e.target.value,
                  }))
                }
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 px-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              >
                {DEFAULT_WINDOWS.map((win) => (
                  <option key={win} value={win}>
                    {win}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Discussion Areas / Notes
              </label>
              <textarea
                rows={3}
                value={formData.discussionAreas}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    discussionAreas: e.target.value,
                  }))
                }
                placeholder="Specific subjects, sports, campus queries, or special requirements..."
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] p-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EFEAE0]">
              <button
                type="button"
                onClick={handleAttemptClose}
                className="rounded-lg border border-[#E5DEC9] px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#0F1D36] px-5 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
              >
                {submitting ? "Saving..." : "Log Contact Enquiry"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <UnsavedChangesModal
        open={unsavedWarning}
        onStay={() => setUnsavedWarning(false)}
        onDiscard={handleForceClose}
        title="Discard Contact Entry?"
        description="You have entered candidate details in this form. Closing will discard all entered contact data."
      />
    </>
  );
}