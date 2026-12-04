"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Edit3,
  Globe,
  MapPin,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { JobOpening, JobStatus, PublishingChannels } from "@/types/jobTypes";
import { JOB_STATUS_META } from "@/lib/jobUtils";
import { showToast } from "@/lib/toast";

interface JobInspectorDrawerProps {
  job: JobOpening;
  onClose: () => void;
  onQuickUpdate: (
    id: string,
    payload: {
      requiredQualifications: string[];
      publishingChannels: PublishingChannels;
      status: JobStatus;
    }
  ) => Promise<void>;
  onOpenFullEdit: (job: JobOpening) => void;
  onDeleteRequest: (job: JobOpening) => void;
}

export default function JobInspectorDrawer({
  job,
  onClose,
  onQuickUpdate,
  onOpenFullEdit,
  onDeleteRequest,
}: JobInspectorDrawerProps) {
  const [qualifications, setQualifications] = useState<string[]>(
    job.requiredQualifications || []
  );
  const [newSkill, setNewSkill] = useState("");
  const [addingSkill, setAddingSkill] = useState(false);
  const [channels, setChannels] = useState<PublishingChannels>({
    publicPortal: job.publishingChannels?.publicPortal ?? false,
    tesGlobal: job.publishingChannels?.tesGlobal ?? false,
    linkedinEducation: job.publishingChannels?.linkedinEducation ?? false,
  });
  const [status, setStatus] = useState<JobStatus>(job.status);
  const [saving, setSaving] = useState(false);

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

  const statusMeta = JOB_STATUS_META[status];

  const handleAddSkill = () => {
    const clean = newSkill.trim();
    if (!clean) return;
    if (!qualifications.includes(clean)) {
      setQualifications((prev) => [...prev, clean]);
    }
    setNewSkill("");
    setAddingSkill(false);
  };

  const handleSaveRequisition = async () => {
    setSaving(true);
    try {
      await onQuickUpdate(job._id, {
        requiredQualifications: qualifications,
        publishingChannels: channels,
        status,
      });
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to save requisition",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full sm:max-w-[470px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0F1D36]">
            <span className="h-2 w-2 rounded-full bg-[#C4A04B]" />
            <span>{job.requisitionNumber || `#JOB-${job._id.slice(-6).toUpperCase()}`}</span>
            <span className="text-slate-300">·</span>
            <span className="text-[#855E14]">{statusMeta.label}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-5">
          <div>
            <span className="text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
              Job Title (Public Portal)
            </span>
            <h2 className="mt-1 font-playfair text-xl font-bold text-[#0F1D36]">
              {job.jobTitle}
            </h2>
      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C4A04B]" />
              <span>{job.location || "Campus Location Not Specified"}</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {job.department.join(", ")} · {job.employmentModality.join(", ")}
            </p>
          </div>

          {/* Remuneration & Grade Band */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 text-xs">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Remuneration & Tenor
              </p>
              <p className="mt-1 font-semibold text-[#0F1D36]">
                {job.remunerationBandAndTenor.join(" · ") || "Institutional Scale"}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Grade Levels / Division
              </p>
              <p className="mt-1 font-semibold text-[#0F1D36]">
                {job.gradeLevels.join(", ")}
              </p>
            </div>
          </div>

          {/* Role Overview */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Role Overview & Pedagogy Brief
              </span>
            </div>
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 text-xs leading-relaxed text-slate-700 whitespace-pre-line">
              {job.responsibilities}
            </div>
          </div>

          {/* Qualifications */}
          <div>
            <span className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
              Candidate Requirements & Credentials
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {qualifications.map((q) => (
                <span
                  key={q}
                  className="inline-flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-[#0F1D36]"
                >
                  {q}
                  <button
                    type="button"
                    onClick={() =>
                      setQualifications((prev) => prev.filter((i) => i !== q))
                    }
                    className="text-slate-400 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              {!addingSkill ? (
                <button
                  type="button"
                  onClick={() => setAddingSkill(true)}
                  className="inline-flex items-center gap-1 rounded-md border border-dashed border-[#C4A04B] bg-[#FEF3C7]/40 px-2.5 py-1 text-xs font-bold text-[#855E14]"
                >
                  <Plus className="h-3 w-3" />
                  Add Skill
                </button>
              ) : (
                <div className="flex items-center gap-1.5 w-full mt-1">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                    placeholder="Type qualification & Enter"
                    className="flex-1 rounded-md border border-[#C4A04B] px-2.5 py-1 text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="rounded-md bg-[#0F1D36] px-2.5 py-1 text-xs font-semibold text-white"
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Applications Link */}
          <Link
            href={`/careers/applications?jobOpening=${job._id}`}
            onClick={onClose}
            className="flex items-center justify-between rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] px-4 py-3 text-xs font-bold text-[#855E14] hover:border-[#C4A04B] transition"
          >
            <span>View Dossiers in Applications CMS</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          {/* Publishing Channels */}
          <div className="space-y-2">
            <span className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
              Syndication & Publishing Channels
            </span>

            {[
              { key: "publicPortal" as const, label: "Publish on Public /careers Portal" },
              { key: "tesGlobal" as const, label: "Syndicate to TES Global" },
              { key: "linkedinEducation" as const, label: "Syndicate to LinkedIn Education" },
            ].map((ch) => (
              <label
                key={ch.key}
                className="flex items-center justify-between rounded-lg border border-[#EAE3D2] bg-white px-3.5 py-2.5 cursor-pointer"
              >
                <span className="flex items-center gap-2 text-xs font-semibold text-[#0F1D36]">
                  <Globe className="h-3.5 w-3.5 text-[#855E14]" />
                  {ch.label}
                </span>
                <input
                  type="checkbox"
                  checked={channels[ch.key]}
                  onChange={(e) =>
                    setChannels((prev) => ({
                      ...prev,
                      [ch.key]: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#0F1D36]"
                />
              </label>
            ))}
          </div>

          {/* Publication Status */}
          <div>
            <label className="block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase mb-1.5">
              Publication Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as JobStatus)}
              className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              {(["Draft", "Published", "Inactive", "Closed"] as JobStatus[]).map(
                (st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                )
              )}
            </select>
          </div>

          {/* Seal */}
          <div className="rounded-xl border border-[#F2E4C4] bg-[#FAF6EB] p-3.5 flex items-start gap-2.5 text-[11.5px] text-slate-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#855E14] mt-0.5" />
            <span>
              Created by{" "}
              <strong className="text-[#0F1D36]">
                {typeof job.createdBy === "object"
                  ? job.createdBy.username
                  : "Administrator"}
              </strong>
              . Token: {job.requisitionNumber || job._id.slice(-8).toUpperCase()}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveRequisition()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
          >
            <Save className="h-4 w-4 text-[#E0BE6B]" />
            {saving ? "Saving Requisition..." : "Save Job Requisition"}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenFullEdit(job)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit Full Details
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(job)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Opening
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}