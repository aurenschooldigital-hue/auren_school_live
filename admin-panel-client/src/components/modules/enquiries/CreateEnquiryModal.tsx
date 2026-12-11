"use client";

import React, { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";
import UnsavedChangesModal from "@/components/ui/UnsavedChangesModal";
import {
  CreateEnquiryPayload,
  RelationshipToStudent,
} from "@/types/enquiryTypes";

interface CreateEnquiryModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateEnquiryPayload) => Promise<void>;
}

const GRADES = [
  "Nursery", "KG", "Grade 1", "Grade 2", "Grade 3", "Grade 4",
  "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10",
  "Grade 11", "Grade 12",
];
const ACADEMIC_YEARS = ["2026-2027", "2027-2028"];
const FOCUS_OPTIONS = [
  "STEM & Robotics",
  "IB / Cambridge Curriculum",
  "Sports & Aquatics",
  "Performing Arts",
  "Campus Tour Request",
  "Transport & Boarding",
];

export default function CreateEnquiryModal({
  open,
  onClose,
  onSubmit,
}: CreateEnquiryModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [relationshipToStudent, setRelationshipToStudent] =
    useState<RelationshipToStudent>("Parent");
  const [studentFullName, setStudentFullName] = useState("");
  const [existingSchool, setExistingSchool] = useState("");
  const [selectedGrades, setSelectedGrades] = useState<string[]>(["Grade 5"]);
  const [selectedYears, setSelectedYears] = useState<string[]>(["2026-2027"]);
  const [selectedFocus, setSelectedFocus] = useState<string[]>([]);
  const [additionalInquiries, setAdditionalInquiries] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);

  const isDirty = Boolean(
    fullName.trim() ||
      email.trim() ||
      phoneNumber.trim() ||
      studentFullName.trim() ||
      existingSchool.trim() ||
      additionalInquiries.trim() ||
      selectedFocus.length > 0
  );

  const resetForm = useCallback(() => {
    setFullName("");
    setEmail("");
    setCountryCode("+91");
    setPhoneNumber("");
    setRelationshipToStudent("Parent");
    setStudentFullName("");
    setExistingSchool("");
    setSelectedGrades(["Grade 5"]);
    setSelectedYears(["2026-2027"]);
    setSelectedFocus([]);
    setAdditionalInquiries("");
    setConsent(true);
    setError("");
  }, []);

  const attemptClose = useCallback(() => {
    if (submitting) return;
    if (isDirty) {
      setShowUnsavedModal(true);
    } else {
      onClose();
    }
  }, [isDirty, onClose, submitting]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") attemptClose();
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open, attemptClose]);

  if (!open) return null;

  const toggleItem = (
    item: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (selectedGrades.length === 0) {
      setError("Please select at least one grade.");
      return;
    }
    if (!consent) {
      setError("Consent confirmation is required.");
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit({
        fullName: fullName.trim(),
        email: email.trim(),
        countryCode: countryCode.trim() || "+91",
        phoneNumber: phoneNumber.trim(),
        relationshipToStudent,
        studentFullName: studentFullName.trim() || undefined,
        existingSchool: existingSchool.trim() || undefined,
        gradeInterestedIn: selectedGrades,
        academicYearOfInterest: selectedYears,
        focusOfEnquiry: selectedFocus,
        additionalInquiries: additionalInquiries.trim() || undefined,
        consent,
      });
      resetForm();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to log enquiry");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        onClick={attemptClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4 backdrop-blur-xs"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl border border-[#E5DEC9] bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
            <div>
              <h2 className="font-playfair text-lg sm:text-xl font-bold text-[#0F1D36]">
                Log Offline Admissions Enquiry
              </h2>
              <p className="text-xs text-slate-500">
                Record walk-in or telephone enquiries directly into the pipeline.
              </p>
            </div>
            <button
              type="button"
              onClick={attemptClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-4"
          >
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                  Parent / Guardian Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Dr. Raghavendra Reddy"
                  className="w-full rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                  Relationship
                </label>
                <select
                  value={relationshipToStudent}
                  onChange={(e) =>
                    setRelationshipToStudent(e.target.value as RelationshipToStudent)
                  }
                  className="w-full rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
                >
                  {["Father", "Mother", "Parent", "Guardian", "Uncle", "Other"].map(
                    (rel) => (
                      <option key={rel} value={rel}>
                        {rel}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                  Phone Number *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-16 rounded-lg border border-[#E5DEC9] px-2 py-2 text-sm text-center focus:border-[#C4A04B] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="9849000000"
                    className="flex-1 rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                  Student Full Name
                </label>
                <input
                  type="text"
                  value={studentFullName}
                  onChange={(e) => setStudentFullName(e.target.value)}
                  placeholder="Ananya Reddy"
                  className="w-full rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                  Existing School
                </label>
                <input
                  type="text"
                  value={existingSchool}
                  onChange={(e) => setExistingSchool(e.target.value)}
                  placeholder="Oakridge International"
                  className="w-full rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                Grade Interested In *
              </label>
              <div className="flex flex-wrap gap-1.5">
                {GRADES.map((grade) => {
                  const active = selectedGrades.includes(grade);
                  return (
                    <button
                      key={grade}
                      type="button"
                      onClick={() =>
                        toggleItem(grade, selectedGrades, setSelectedGrades)
                      }
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold border transition ${
                        active
                          ? "border-[#0F1D36] bg-[#0F1D36] text-white"
                          : "border-[#E5DEC9] bg-[#FAF8F3] text-slate-700"
                      }`}
                    >
                      {grade}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                  Academic Year
                </label>
                <div className="flex flex-wrap gap-2">
                  {ACADEMIC_YEARS.map((yr) => {
                    const active = selectedYears.includes(yr);
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() =>
                          toggleItem(yr, selectedYears, setSelectedYears)
                        }
                        className={`rounded-md px-3 py-1 text-xs font-semibold border ${
                          active
                            ? "border-[#C4A04B] bg-[#FEF3C7] text-[#855E14]"
                            : "border-[#E5DEC9] bg-[#FAF8F3] text-slate-700"
                        }`}
                      >
                        {yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#0F1D36]">
                  Focus of Enquiry
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {FOCUS_OPTIONS.map((f) => {
                    const active = selectedFocus.includes(f);
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() =>
                          toggleItem(f, selectedFocus, setSelectedFocus)
                        }
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold border ${
                          active
                            ? "border-[#0F1D36] bg-[#0F1D36] text-white"
                            : "border-[#E5DEC9] bg-[#FAF8F3] text-slate-600"
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#0F1D36]">
                Additional Notes
              </label>
              <textarea
                rows={2}
                value={additionalInquiries}
                onChange={(e) => setAdditionalInquiries(e.target.value)}
                placeholder="Parent requested Saturday campus tour..."
                className="w-full rounded-lg border border-[#E5DEC9] px-3 py-2 text-sm focus:border-[#C4A04B] focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="h-4 w-4 rounded accent-[#0F1D36]"
              />
              <span>
                Guardian consent confirmed for AUREN Admissions communication.
              </span>
            </label>

            <div className="flex items-center justify-end gap-3 border-t border-[#EFEAE0] pt-4">
              <button
                type="button"
                onClick={attemptClose}
                className="rounded-lg border border-[#E5DEC9] px-4 py-2 text-xs font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#0F1D36] px-5 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Log Enquiry"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <UnsavedChangesModal
        open={showUnsavedModal}
        onStay={() => setShowUnsavedModal(false)}
        onDiscard={() => {
          setShowUnsavedModal(false);
          resetForm();
          onClose();
        }}
      />
    </>
  );
}