"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Globe, Plus, X } from "lucide-react";
import UnsavedChangesModal from "@/components/ui/UnsavedChangesModal";
import { showToast } from "@/lib/toast";
import { generateRequisitionCode } from "@/lib/jobUtils";
import {
  JobOpening,
  JobOpeningPayload,
  JobStatus,
  PublishingChannels,
} from "@/types/jobTypes";

interface JobFormModalProps {
  open: boolean;
  editJob: JobOpening | null;
  onClose: () => void;
  onCreate: (payload: JobOpeningPayload) => Promise<void>;
  onUpdate: (id: string, payload: Partial<JobOpeningPayload>) => Promise<void>;
}

const DEPARTMENTS = [
  "Dept. of Primary Education",
  "Dept. of STEM & Robotics",
  "Residential Life & Boarding",
  "Creative Arts & Design",
  "Humanities & Academic Resources",
  "Institutional Operations",
  "Academic Leadership",
];

const GRADE_LEVELS = [
  "Early Years & Primary (Grades 1–5)",
  "Middle Years (Grades 6–8)",
  "Senior Academy DP (Grades 9–12)",
  "Whole School / Pastoral",
  "Operations & Administration",
];

const MODALITIES = [
  "Full-Time Residential (Faculty Included)",
  "Full-Time Commuter",
  "Part-Time / Visiting Fellow",
];

const PRESET_QUALIFICATIONS = [
  "Master's Degree or Ph.D. in Subject",
  "IB PYP / DP Category 2/3 Certified",
  "Safeguarding Level 3 Verified",
  "Extended Essay (EE) Supervision Experience",
  "Minimum 5+ Years International Baccalaureate Teaching",
];

export default function JobFormModal({
  open,
  editJob,
  onClose,
  onCreate,
  onUpdate,
}: JobFormModalProps) {
  const isEdit = Boolean(editJob);

 const [jobTitle, setJobTitle] = useState(editJob?.jobTitle || "");
  const [requisitionNumber, setRequisitionNumber] = useState(
    editJob?.requisitionNumber || generateRequisitionCode()
  );
  const [location, setLocation] = useState(
    editJob?.location || "Putampalli Campus, Kadapa"
  );
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>(
    editJob?.department?.length ? editJob.department : [DEPARTMENTS[0]]
  );
  const [customDept, setCustomDept] = useState("");

  const [selectedGrades, setSelectedGrades] = useState<string[]>(
    editJob?.gradeLevels?.length ? editJob.gradeLevels : [GRADE_LEVELS[0]]
  );
  const [customGrade, setCustomGrade] = useState("");

  const [selectedModalities, setSelectedModalities] = useState<string[]>(
    editJob?.employmentModality?.length
      ? editJob.employmentModality
      : [MODALITIES[0]]
  );
  const [customModality, setCustomModality] = useState("");

  const [remuneration, setRemuneration] = useState(
    editJob?.remunerationBandAndTenor.join(", ") ||
      "Competitive International Scale, 3-Year Renewable"
  );
  const [closingDate, setClosingDate] = useState(
    editJob?.closingDate ? editJob.closingDate.slice(0, 10) : ""
  );
  const [responsibilities, setResponsibilities] = useState(
    editJob?.responsibilities || ""
  );
  const [qualifications, setQualifications] = useState<string[]>(
    editJob?.requiredQualifications || [PRESET_QUALIFICATIONS[0]]
  );
  const [customQual, setCustomQual] = useState("");
  const [channels, setChannels] = useState<PublishingChannels>({
    publicPortal: editJob?.publishingChannels?.publicPortal ?? true,
    tesGlobal: editJob?.publishingChannels?.tesGlobal ?? false,
    linkedinEducation: editJob?.publishingChannels?.linkedinEducation ?? false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showUnsaved, setShowUnsaved] = useState(false);

  const isDirty = isEdit
    ? jobTitle.trim() !== (editJob?.jobTitle || "").trim() ||
      requisitionNumber.trim() !== (editJob?.requisitionNumber || "").trim() ||
      location.trim() !== (editJob?.location || "").trim() ||
      JSON.stringify(selectedDepartments) !==
        JSON.stringify(editJob?.department || []) ||
      JSON.stringify(selectedGrades) !==
        JSON.stringify(editJob?.gradeLevels || []) ||
      JSON.stringify(selectedModalities) !==
        JSON.stringify(editJob?.employmentModality || []) ||
      remuneration.trim() !==
        (editJob?.remunerationBandAndTenor.join(", ") || "").trim() ||
      closingDate !== (editJob?.closingDate ? editJob.closingDate.slice(0, 10) : "") ||
      responsibilities.trim() !== (editJob?.responsibilities || "").trim() ||
      JSON.stringify(qualifications) !==
        JSON.stringify(editJob?.requiredQualifications || []) ||
      channels.publicPortal !== (editJob?.publishingChannels?.publicPortal ?? true) ||
      channels.tesGlobal !== (editJob?.publishingChannels?.tesGlobal ?? false) ||
      channels.linkedinEducation !==
        (editJob?.publishingChannels?.linkedinEducation ?? false)
    : Boolean(jobTitle.trim() || responsibilities.trim());

  const attemptClose = useCallback(() => {
    if (submitting) return;
    if (isDirty) setShowUnsaved(true);
    else onClose();
  }, [isDirty, onClose, submitting]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") attemptClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, attemptClose]);

  if (!open) return null;

  const toggleQual = (q: string) => {
    setQualifications((prev) =>
      prev.includes(q) ? prev.filter((item) => item !== q) : [...prev, q]
    );
  };

  const addCustomQual = () => {
    const clean = customQual.trim();
    if (!clean) return;
    if (!qualifications.includes(clean)) {
      setQualifications((prev) => [...prev, clean]);
    }
    setCustomQual("");
  };

const toggleArrayItem = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    setter((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const addCustomArrayItem = (
    rawValue: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    clearInput: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const clean = rawValue.trim();
    if (!clean) return;
    if (!list.includes(clean)) {
      setter((prev) => [...prev, clean]);
    }
    clearInput("");
  };

  const handleSave = async (status: JobStatus) => {
    setError("");
    if (!jobTitle.trim()) {
      setError("Job title is required.");
      return;
    }
    if (!location.trim()) {
      setError("Job location is required.");
      return;
    }
    if (selectedDepartments.length === 0) {
      setError("Please select or add at least one department.");
      return;
    }
    if (selectedGrades.length === 0) {
      setError("Please select or add at least one grade level.");
      return;
    }
    if (selectedModalities.length === 0) {
      setError("Please select or add at least one employment modality.");
      return;
    }
    if (!responsibilities.trim()) {
      setError("Key responsibilities & pedagogy brief is required.");
      return;
    }
    if (isEdit && !isDirty && status === editJob?.status) {
      return;
    }

    const payload: JobOpeningPayload = {
      jobTitle: jobTitle.trim(),
      requisitionNumber: requisitionNumber.trim() || undefined,
      location: location.trim(),
      department: selectedDepartments,
      gradeLevels: selectedGrades,
      employmentModality: selectedModalities,
      remunerationBandAndTenor: remuneration
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      responsibilities: responsibilities.trim(),
      requiredQualifications: qualifications,
      publishingChannels: channels,
      status,
      closingDate: closingDate ? new Date(closingDate).toISOString() : null,
    };

    setSubmitting(true);
    try {
      if (isEdit && editJob) {
        await onUpdate(editJob._id, payload);
      } else {
        await onCreate(payload);
      }
      onClose();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to save job opening";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        onClick={attemptClose}
        className="fixed inset-0 z-[55] flex items-center justify-center bg-black/50 p-3 sm:p-4 backdrop-blur-xs"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl border border-[#E5DEC9] bg-white shadow-2xl"
        >
          <div className="flex items-start justify-between border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 rounded-t-2xl">
            <div>
              <div className="flex items-center gap-2 text-[10.5px] font-bold tracking-wider uppercase">
                <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[#855E14]">
                  {requisitionNumber}
                </span>
                <span className="text-emerald-700">
                  ● {isEdit ? editJob?.status : "Public Portal Draft"}
                </span>
              </div>
              <h2 className="mt-1.5 font-playfair text-xl font-bold text-[#0F1D36]">
                {isEdit
                  ? "Edit Job Opening"
                  : "Create New Job Opening & Publish to Portal"}
              </h2>
            </div>
            <button
              type="button"
              onClick={attemptClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-4">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  Job Title & Academic Role *
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Senior IB Chemistry & Laboratory Mentor"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  Requisition Code
                </label>
                <input
                  type="text"
                  value={requisitionNumber}
                  onChange={(e) => setRequisitionNumber(e.target.value)}
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2.5 text-sm font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
{/* Location & Closing Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  Job Location / Campus *
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Putampalli Campus, Kadapa"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  Closing Date
                </label>
                <input
                  type="date"
                  value={closingDate}
                  onChange={(e) => setClosingDate(e.target.value)}
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2.5 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Department (Presets + Custom) */}
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-2.5">
              <p className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Department / Academic Cluster *
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set([...DEPARTMENTS, ...selectedDepartments])).map(
                  (d) => {
                    const active = selectedDepartments.includes(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => toggleArrayItem(setSelectedDepartments, d)}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                          active
                            ? "bg-[#0F1D36] text-white"
                            : "border border-[#E5DEC9] bg-white text-slate-600 hover:border-[#C4A04B]"
                        }`}
                      >
                        {d}
                      </button>
                    );
                  }
                )}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={customDept}
                  onChange={(e) => setCustomDept(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomArrayItem(
                        customDept,
                        selectedDepartments,
                        setSelectedDepartments,
                        setCustomDept
                      );
                    }
                  }}
                  placeholder="Add custom department..."
                  className="flex-1 rounded-md border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs focus:border-[#C4A04B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    addCustomArrayItem(
                      customDept,
                      selectedDepartments,
                      setSelectedDepartments,
                      setCustomDept
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md bg-[#0F1D36] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>

            {/* Grade Levels (Presets + Custom) */}
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-2.5">
              <p className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Grade Levels / Division *
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set([...GRADE_LEVELS, ...selectedGrades])).map(
                  (g) => {
                    const active = selectedGrades.includes(g);
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => toggleArrayItem(setSelectedGrades, g)}
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                          active
                            ? "bg-[#0F1D36] text-white"
                            : "border border-[#E5DEC9] bg-white text-slate-600 hover:border-[#C4A04B]"
                        }`}
                      >
                        {g}
                      </button>
                    );
                  }
                )}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={customGrade}
                  onChange={(e) => setCustomGrade(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomArrayItem(
                        customGrade,
                        selectedGrades,
                        setSelectedGrades,
                        setCustomGrade
                      );
                    }
                  }}
                  placeholder="Add custom grade level..."
                  className="flex-1 rounded-md border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs focus:border-[#C4A04B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    addCustomArrayItem(
                      customGrade,
                      selectedGrades,
                      setSelectedGrades,
                      setCustomGrade
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md bg-[#0F1D36] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>

            {/* Employment Modality (Presets + Custom) */}
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-2.5">
              <p className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Employment Modality *
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(
                  new Set([...MODALITIES, ...selectedModalities])
                ).map((m) => {
                  const active = selectedModalities.includes(m);
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleArrayItem(setSelectedModalities, m)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                        active
                          ? "bg-[#0F1D36] text-white"
                          : "border border-[#E5DEC9] bg-white text-slate-600 hover:border-[#C4A04B]"
                      }`}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={customModality}
                  onChange={(e) => setCustomModality(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomArrayItem(
                        customModality,
                        selectedModalities,
                        setSelectedModalities,
                        setCustomModality
                      );
                    }
                  }}
                  placeholder="Add custom modality (e.g. Hybrid Visiting)..."
                  className="flex-1 rounded-md border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs focus:border-[#C4A04B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    addCustomArrayItem(
                      customModality,
                      selectedModalities,
                      setSelectedModalities,
                      setCustomModality
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md bg-[#0F1D36] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Remuneration Band & Tenor (comma-separated)
              </label>
              <input
                type="text"
                value={remuneration}
                onChange={(e) => setRemuneration(e.target.value)}
                placeholder="Competitive International Scale, 3-Year Initial Appointment"
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-xs text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Key Responsibilities & Pedagogy Brief *
              </label>
              <textarea
                rows={4}
                value={responsibilities}
                onChange={(e) => setResponsibilities(e.target.value)}
                placeholder="Describe academic leadership, inquiry methodology, and pastoral responsibilities..."
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-xs leading-relaxed text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Qualifications */}
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-2.5">
              <p className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Required Qualifications & Licensures
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRESET_QUALIFICATIONS.map((q) => (
                  <label
                    key={q}
                    className="flex items-start gap-2 text-xs text-[#0F1D36] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={qualifications.includes(q)}
                      onChange={() => toggleQual(q)}
                      className="mt-0.5 h-3.5 w-3.5 rounded accent-[#0F1D36]"
                    />
                    <span>{q}</span>
                  </label>
                ))}
              </div>

              {qualifications
                .filter((q) => !PRESET_QUALIFICATIONS.includes(q))
                .map((custom) => (
                  <div
                    key={custom}
                    className="inline-flex items-center gap-1.5 mr-2 rounded bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#855E14]"
                  >
                    <span>{custom}</span>
                    <button type="button" onClick={() => toggleQual(custom)}>
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={customQual}
                  onChange={(e) => setCustomQual(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomQual();
                    }
                  }}
                  placeholder="Add custom requirement..."
                  className="flex-1 rounded-md border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs focus:border-[#C4A04B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addCustomQual}
                  className="inline-flex items-center gap-1 rounded-md bg-[#0F1D36] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </div>

            {/* Publishing Channels */}
            <div className="rounded-xl border border-[#F2E4C4] bg-[#FAF6EB] p-4 space-y-2.5">
              <p className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-[#855E14] uppercase">
                <Globe className="h-3.5 w-3.5" />
                Publishing & Global Syndication Channels
              </p>

              {[
                {
                  key: "publicPortal" as const,
                  title: "Publish on Public /careers Site Immediately",
                  desc: "Activates public application form on www.aureninternationalschool.com/careers.",
                },
                {
                  key: "tesGlobal" as const,
                  title: "Syndicate to TES Global",
                  desc: "Broadcast to international British & IB educator pool.",
                },
                {
                  key: "linkedinEducation" as const,
                  title: "Syndicate to LinkedIn Education",
                  desc: "Automatic cross-posting with direct ATS redirect.",
                },
              ].map((item) => (
                <label
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-lg bg-white/80 px-3.5 py-2.5 border border-[#EFE6D0] cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-bold text-[#0F1D36]">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={channels[item.key]}
                    onChange={(e) =>
                      setChannels((prev) => ({
                        ...prev,
                        [item.key]: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 shrink-0 accent-[#0F1D36]"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 rounded-b-2xl">
            <button
              type="button"
              onClick={attemptClose}
              disabled={submitting}
              className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Cancel
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleSave("Draft")}
                className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#0F1D36] hover:bg-slate-50 disabled:opacity-60"
              >
                Save as Draft
              </button>
<button
                type="button"
                disabled={
                  submitting ||
                  (isEdit && !isDirty && editJob?.status === "Published")
                }
                onClick={() => void handleSave("Published")}
                className="rounded-lg bg-[#0F1D36] px-5 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-40 disabled:cursor-not-allowed"
              >                {submitting
                  ? "Publishing..."
                  : isEdit
                  ? "Update & Publish"
                  : "Publish Opening to Site"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <UnsavedChangesModal
        open={showUnsaved}
        onStay={() => setShowUnsaved(false)}
        onDiscard={() => {
          setShowUnsaved(false);
          onClose();
        }}
      />
    </>
  );
}