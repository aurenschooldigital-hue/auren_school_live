"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  Calendar,
  Clock,
  Image as ImageIcon,
  MapPin,
  X,
} from "lucide-react";
import {
  CreateNewsEventPayload,
  NewsEvent,
  NewsEventStatus,
  UpdateNewsEventPayload,
} from "@/types/newsEventTypes";
import { DEFAULT_CLASSIFICATIONS } from "@/lib/newsEventUtils";
import UnsavedChangesModal from "@/components/ui/UnsavedChangesModal";

interface NewsEventFormModalProps {
  open: boolean;
  initialData?: NewsEvent | null;
  onClose: () => void;
  onSubmit: (
    payload: CreateNewsEventPayload | UpdateNewsEventPayload,
    isEdit: boolean
  ) => Promise<void>;
}

export default function NewsEventFormModal({
  open,
  initialData,
  onClose,
  onSubmit,
}: NewsEventFormModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEdit = Boolean(initialData);

  // Initial values setup
  const initHeadline = initialData?.headline || "";
  const initSlug = initialData?.slug || "";
  const initClassification =
    initialData?.entryClassification?.[0] || "Campus Event";
  const initEventDate = initialData?.eventDate
    ? new Date(initialData.eventDate).toISOString().slice(0, 10)
    : "";
  const initEventTime = initialData?.eventTime || "";
  const initCampusLocation = initialData?.campusLocation || "";
  const initSynopsis = initialData?.synopsis || "";
  const initStatus = initialData?.status || "Draft";
  const initPinToHomepage = Boolean(initialData?.syndication?.pinToHomepage);
  const initEnablePublicRSVP = Boolean(
    initialData?.syndication?.enablePublicRSVP
  );
  const initSyndicateToAdmissions = Boolean(
    initialData?.syndication?.syndicateToAdmissions
  );
  const initDispatchEmailDigest = Boolean(
    initialData?.syndication?.dispatchEmailDigest
  );
  const initPreviewUrl = initialData?.primaryMedia?.url || "";

  // State
  const [headline, setHeadline] = useState(initHeadline);
  const [slug, setSlug] = useState(initSlug);
  const [classification, setClassification] = useState(initClassification);
  const [eventDate, setEventDate] = useState(initEventDate);
  const [eventTime, setEventTime] = useState(initEventTime);
  const [campusLocation, setCampusLocation] = useState(initCampusLocation);
  const [synopsis, setSynopsis] = useState(initSynopsis);
  const [status, setStatus] = useState<NewsEventStatus>(initStatus);

  const [pinToHomepage, setPinToHomepage] = useState(initPinToHomepage);
  const [enablePublicRSVP, setEnablePublicRSVP] = useState(initEnablePublicRSVP);
  const [syndicateToAdmissions, setSyndicateToAdmissions] = useState(
    initSyndicateToAdmissions
  );
  const [dispatchEmailDigest, setDispatchEmailDigest] = useState(
    initDispatchEmailDigest
  );

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState(initPreviewUrl);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [unsavedWarning, setUnsavedWarning] = useState(false);

  // Check if anything was edited (Dirty detection)
  const isFormDirty = useMemo(() => {
    if (!isEdit) {
      return (
        headline.trim().length > 0 ||
        synopsis.trim().length > 0 ||
        campusLocation.trim().length > 0 ||
        eventDate.length > 0 ||
        eventTime.trim().length > 0 ||
        selectedFile !== null
      );
    }

    return (
      headline !== initHeadline ||
      slug !== initSlug ||
      classification !== initClassification ||
      eventDate !== initEventDate ||
      eventTime !== initEventTime ||
      campusLocation !== initCampusLocation ||
      synopsis !== initSynopsis ||
      status !== initStatus ||
      pinToHomepage !== initPinToHomepage ||
      enablePublicRSVP !== initEnablePublicRSVP ||
      syndicateToAdmissions !== initSyndicateToAdmissions ||
      dispatchEmailDigest !== initDispatchEmailDigest ||
      selectedFile !== null
    );
  }, [
    isEdit,
    headline,
    initHeadline,
    slug,
    initSlug,
    classification,
    initClassification,
    eventDate,
    initEventDate,
    eventTime,
    initEventTime,
    campusLocation,
    initCampusLocation,
    synopsis,
    initSynopsis,
    status,
    initStatus,
    pinToHomepage,
    initPinToHomepage,
    enablePublicRSVP,
    initEnablePublicRSVP,
    syndicateToAdmissions,
    initSyndicateToAdmissions,
    dispatchEmailDigest,
    initDispatchEmailDigest,
    selectedFile,
  ]);

  const resetForm = useCallback(() => {
    setHeadline(initHeadline);
    setSlug(initSlug);
    setClassification(initClassification);
    setEventDate(initEventDate);
    setEventTime(initEventTime);
    setCampusLocation(initCampusLocation);
    setSynopsis(initSynopsis);
    setStatus(initStatus);
    setPinToHomepage(initPinToHomepage);
    setEnablePublicRSVP(initEnablePublicRSVP);
    setSyndicateToAdmissions(initSyndicateToAdmissions);
    setDispatchEmailDigest(initDispatchEmailDigest);
    setSelectedFile(null);
    setPreviewUrl(initPreviewUrl);
    setError("");
  }, [
    initHeadline,
    initSlug,
    initClassification,
    initEventDate,
    initEventTime,
    initCampusLocation,
    initSynopsis,
    initStatus,
    initPinToHomepage,
    initEnablePublicRSVP,
    initSyndicateToAdmissions,
    initDispatchEmailDigest,
    initPreviewUrl,
  ]);

  if (!open) return null;

  const handleHeadlineChange = (val: string) => {
    setHeadline(val);
    if (!isEdit && !slug) {
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setSlug(generated);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPG, WebP).");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image file size should not exceed 10MB.");
      return;
    }

    setError("");
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleAttemptClose = () => {
    if (isFormDirty) {
      setUnsavedWarning(true);
    } else {
      handleForceClose();
    }
  };

  const handleForceClose = () => {
    resetForm();
    setUnsavedWarning(false);
    onClose();
  };

  const handleSubmit = async (submitStatus?: NewsEventStatus) => {
    setError("");
    if (!headline.trim()) {
      return setError("Headline / Title is required.");
    }
    if (!isEdit && !selectedFile) {
      return setError("Primary media asset is required.");
    }

    // Block submission if in edit mode and nothing was modified
    if (isEdit && !isFormDirty) {
      return;
    }

    setSubmitting(true);
    try {
      const payload: CreateNewsEventPayload | UpdateNewsEventPayload = {
        headline: headline.trim(),
        slug: slug.trim() || undefined,
        entryClassification: [classification],
        eventDate: eventDate || undefined,
        eventTime: eventTime.trim() || undefined,
        campusLocation: campusLocation.trim() || undefined,
        synopsis: synopsis.trim() || undefined,
        status: submitStatus || status,
        syndication: {
          pinToHomepage,
          enablePublicRSVP,
          syndicateToAdmissions,
          dispatchEmailDigest,
        },
        ...(selectedFile ? { primaryMedia: selectedFile } : {}),
      };

      await onSubmit(payload, isEdit);
      handleForceClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save chronicle entry."
      );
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
          className="flex max-h-[92vh] w-full max-w-2xl flex-col rounded-2xl border border-[#E5DEC9] bg-white shadow-2xl"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-[#EFEAE0] px-6 py-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
                {isEdit ? "Update Story" : "Draft Chronicle"}
              </span>
              <h2 className="font-playfair text-xl font-bold text-[#0F1D36]">
                {isEdit ? "Edit Chronicle Entry" : "Create New Entry & Publish"}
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

          {/* Modal Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {error && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Entry Classification */}
            <div>
              <label className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Entry Classification
              </label>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_CLASSIFICATIONS.map((cat) => {
                  const active = classification === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setClassification(cat)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#0F1D36] text-white shadow-sm"
                          : "border border-[#E5DEC9] bg-[#FAF8F3] text-slate-700 hover:bg-white"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Headline / Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={headline}
                onChange={(e) => handleHeadlineChange(e.target.value)}
                placeholder="e.g. Annual Founder's Colloquium on Architectural Heritage"
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 px-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
              {slug && (
                <p className="text-[11px] text-slate-500 font-mono">
                  Slug: /news-events/{slug}
                </p>
              )}
            </div>

            {/* Event Coordinates & Schedule */}
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-3">
              <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                Event Coordinates & Schedule (Optional for Articles)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0F1D36] flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" /> Event Date
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2 px-3 text-xs focus:border-[#C4A04B] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#0F1D36] flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-400" /> Time (IST)
                  </label>
                  <input
                    type="text"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                    placeholder="e.g. 10:00 AM - 01:00 PM IST"
                    className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2 px-3 text-xs focus:border-[#C4A04B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0F1D36] flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" /> Campus Location / Venue
                </label>
                <input
                  type="text"
                  value={campusLocation}
                  onChange={(e) => setCampusLocation(e.target.value)}
                  placeholder="e.g. Kepler Science Atrium & Central Colonnade"
                  className="w-full rounded-lg border border-[#E5DEC9] bg-white py-2 px-3 text-xs focus:border-[#C4A04B] focus:outline-none"
                />
              </div>
            </div>

            {/* Primary Media Asset */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#0F1D36]">
                <span>
                  Primary Media Asset {!isEdit && <span className="text-red-500">*</span>}
                </span>
                <span className="text-[11px] font-normal text-slate-500">
                  16:9 Landscape Recommended
                </span>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E5DEC9] bg-[#FAF8F3] p-5 text-center transition hover:border-[#C4A04B] hover:bg-white"
              >
                {previewUrl ? (
                  <div className="space-y-2">
                    <div className="relative mx-auto aspect-video w-56 overflow-hidden rounded-lg border border-[#E5DEC9]">
                      <Image
                        src={previewUrl}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-xs font-semibold text-[#855E14]">
                      Click or drop to replace image
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F3] border border-[#E5DEC9] text-[#855E14]">
                      <ImageIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0F1D36]">
                        Drop image here, or{" "}
                        <span className="text-[#A67F2E] underline">browse files</span>
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Supports PNG, JPG, or WebP up to 10MB
                      </p>
                    </div>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

            {/* Synopsis */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Synopsis & Editorial Brief
              </label>
              <textarea
                rows={3}
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
                placeholder="A concise summary of the chronicle, symposium aims, or institutional milestone..."
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] p-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Syndication & Distribution Checks */}
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-2.5">
              <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase block mb-1">
                Syndication & Distribution
              </span>

              {[
                {
                  label: "Pin to Homepage Hero Carousel",
                  checked: pinToHomepage,
                  onChange: setPinToHomepage,
                },
                {
                  label: "Enable Public RSVP / Registrations",
                  checked: enablePublicRSVP,
                  onChange: setEnablePublicRSVP,
                },
                {
                  label: "Syndicate to Admissions Portal",
                  checked: syndicateToAdmissions,
                  onChange: setSyndicateToAdmissions,
                },
                {
                  label: "Dispatch Email Digest to Parents",
                  checked: dispatchEmailDigest,
                  onChange: setDispatchEmailDigest,
                },
              ].map((item) => (
                <label
                  key={item.label}
                  className="flex items-center justify-between cursor-pointer py-1 text-xs text-slate-700"
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.onChange(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0F1D36]"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#EFEAE0] bg-[#FAF8F3] px-6 py-4">
            <button
              type="button"
              onClick={handleAttemptClose}
              className="w-full sm:w-auto rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>

            <div className="flex w-full sm:w-auto items-center gap-2">
              <button
                type="button"
                disabled={submitting || (isEdit && !isFormDirty)}
                onClick={() => void handleSubmit("Draft")}
                className="flex-1 sm:flex-none rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#0F1D36] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Save as Draft
              </button>

              <button
                type="button"
                disabled={submitting || (isEdit && !isFormDirty)}
                onClick={() => void handleSubmit("Published")}
                className="flex-1 sm:flex-none rounded-lg bg-[#0F1D36] px-5 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
              >
                {submitting
                  ? "Publishing..."
                  : isEdit
                  ? "Update Chronicle"
                  : "Publish to Website Immediately"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <UnsavedChangesModal
        open={unsavedWarning}
        onStay={() => setUnsavedWarning(false)}
        onDiscard={handleForceClose}
        title="Discard Chronicle Changes?"
        description="You have unsaved chronicle content and media. If you close now, changes will be lost."
      />
    </>
  );
}