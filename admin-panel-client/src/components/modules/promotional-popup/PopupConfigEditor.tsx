"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ExternalLink,
  Image as ImageIcon,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  PromotionalPopup,
  PromotionalPopupStatus,
  SavePromotionalPopupPayload,
} from "@/types/promotionalPopupTypes";
import {
  computeLiveState,
  formatArtworkSize,
  toDateTimeLocalValue,
} from "@/lib/promotionalPopupUtils";

interface PopupConfigEditorProps {
  initialData: PromotionalPopup | null;
  onSave: (
    payload: SavePromotionalPopupPayload,
    existingId?: string
  ) => Promise<void>;
  onCancelEdit?: () => void;
  onDeleteRequest?: (popup: PromotionalPopup) => void;
}

const MAX_IMAGE_BYTES = 15 * 1024 * 1024; // Matches backend 15MB limit

export default function PopupConfigEditor({
  initialData,
  onSave,
  onCancelEdit,
  onDeleteRequest,
}: PopupConfigEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEdit = Boolean(initialData);

  const initName = initialData?.name || "";
  const initUrl = initialData?.destinationUrl || "";
  const initStart = toDateTimeLocalValue(initialData?.startDate);
  const initEnd = toDateTimeLocalValue(initialData?.endDate);
  const initIsActive = initialData ? initialData.isActive : true;
  const initStatus: PromotionalPopupStatus = initialData?.status || "Draft";
  const initPreviewUrl = initialData?.artwork?.url || "";

  const [name, setName] = useState(initName);
  const [destinationUrl, setDestinationUrl] = useState(initUrl);
  const [startDate, setStartDate] = useState(initStart);
  const [endDate, setEndDate] = useState(initEnd);
  const [isActive, setIsActive] = useState(initIsActive);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState(initPreviewUrl);

  const [submittingAction, setSubmittingAction] =
    useState<PromotionalPopupStatus | null>(null);
  const [error, setError] = useState("");

  const isDirty = useMemo(() => {
    if (!isEdit) {
      return (
        Boolean(name.trim()) ||
        Boolean(destinationUrl.trim()) ||
        Boolean(startDate) ||
        Boolean(endDate) ||
        selectedFile !== null
      );
    }

    return (
      name !== initName ||
      destinationUrl !== initUrl ||
      startDate !== initStart ||
      endDate !== initEnd ||
      isActive !== initIsActive ||
      selectedFile !== null
    );
  }, [
    isEdit,
    name,
    initName,
    destinationUrl,
    initUrl,
    startDate,
    initStart,
    endDate,
    initEnd,
    isActive,
    initIsActive,
    selectedFile,
  ]);

  const liveBadge = computeLiveState({
    status: isEdit ? initStatus : "Draft",
    isActive,
    startDate,
    endDate,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.toLowerCase().slice(file.name.lastIndexOf("."));
    if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
      setError("Only PNG, JPG, JPEG, and WebP images are allowed.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setError("Image size must not exceed 15MB.");
      return;
    }

    setError("");
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSaveAction = async (targetStatus: PromotionalPopupStatus) => {
    setError("");

    if (!name.trim()) {
      return setError("Promotional name is required.");
    }

    if (!isEdit && !selectedFile) {
      return setError("Please upload a 500 × 500px promotional artwork image.");
    }

    if (destinationUrl.trim()) {
      const trimmedUrl = destinationUrl.trim();
      const validUrl =
        trimmedUrl.startsWith("https://") ||
        trimmedUrl.startsWith("http://") ||
        trimmedUrl.startsWith("/");
      if (!validUrl) {
        return setError(
          "Destination URL must start with https://, http://, or /"
        );
      }
    }

    if (startDate && endDate) {
      if (new Date(endDate).getTime() <= new Date(startDate).getTime()) {
        return setError(
          "Display End Date & Time must be after Display Start Date & Time."
        );
      }
    }

    setSubmittingAction(targetStatus);
    try {
      await onSave(
        {
          name: name.trim(),
          destinationUrl: destinationUrl.trim(),
          startDate: startDate ? new Date(startDate).toISOString() : null,
          endDate: endDate ? new Date(endDate).toISOString() : null,
          isActive,
          status: targetStatus,
          artwork: selectedFile,
        },
        initialData?._id
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save promotional popup."
      );
    } finally {
      setSubmittingAction(null);
    }
  };

  const displayFileName =
    selectedFile?.name ||
    initialData?.artwork?.originalFilename ||
    "No file selected";
  const displayFileSize =
    selectedFile?.size || initialData?.artwork?.size || 0;

  return (
    <div className="space-y-5">
      {/* Top Action Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              Promotional Popup Management
            </h1>
            {isEdit && (
              <span className="rounded-full border border-[#C4A04B]/60 bg-[#FEF3C7] px-2.5 py-0.5 text-[10.5px] font-bold text-[#855E14]">
                EDITING MODE
              </span>
            )}
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
            {isEdit
              ? `Updating "${initialData?.name}". Save changes or cancel to return to create mode.`
              : "Configure a new 500 × 500px promotional artwork, optional link, and display schedule for the website."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isEdit && onCancelEdit && (
            <button
              type="button"
              disabled={Boolean(submittingAction)}
              onClick={onCancelEdit}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              <X className="h-3.5 w-3.5" />
              Cancel Edit
            </button>
          )}

          {initialData && onDeleteRequest && (
            <button
              type="button"
              disabled={Boolean(submittingAction)}
              onClick={() => onDeleteRequest(initialData)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}

          <button
            type="button"
            disabled={
              Boolean(submittingAction) ||
              (isEdit && !isDirty && initStatus === "Draft")
            }
            onClick={() => void handleSaveAction("Draft")}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B] disabled:opacity-45 disabled:cursor-not-allowed transition"
          >
            <Save className="h-3.5 w-3.5 text-slate-500" />
            {submittingAction === "Draft" ? "Saving Draft..." : "Save Draft"}
          </button>

          <button
            type="button"
            disabled={
              Boolean(submittingAction) ||
              (isEdit && !isDirty && initStatus === "Published")
            }
            onClick={() => void handleSaveAction("Published")}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-45 disabled:cursor-not-allowed transition shadow-sm"
          >
            <Upload className="h-3.5 w-3.5 text-[#E0BE6B]" />
            {submittingAction === "Published"
              ? "Publishing..."
              : isEdit
              ? "Update & Publish"
              : "Save & Publish"}
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* LEFT: Popup Configuration */}
        <div className="lg:col-span-7 rounded-2xl border border-[#E5DEC9] bg-white p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-[#EFEAE0] pb-4">
            <div>
              <h2 className="font-playfair text-lg font-bold text-[#0F1D36]">
                Popup Configuration
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Only one active promotional popup is displayed on the website at
                a time.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-semibold text-[#0F1D36]">
                Active
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isActive}
                aria-label="Toggle popup active state"
                onClick={() => setIsActive((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  isActive ? "bg-[#0F1D36]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                    isActive ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Promotional Name */}
          <div className="space-y-1.5">
            <label className="block text-[10.5px] font-bold tracking-[0.12em] text-slate-500 uppercase">
              PROMOTIONAL NAME (INTERNAL){" "}
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. AY 2027–28 Admissions Open — Square Artwork"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-xs sm:text-sm text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none transition"
            />
          </div>

          {/* Promotional Artwork */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-[10.5px] font-bold tracking-[0.12em] text-slate-500 uppercase">
                PROMOTIONAL ARTWORK <span className="text-red-500">*</span>
              </label>
              <span className="text-[11px] font-semibold text-[#855E14]">
                Recommended: 500 × 500px (1:1 Square)
              </span>
            </div>

            <div className="rounded-xl border border-dashed border-[#D8CEB6] bg-[#FAF8F3] p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E5DEC9] bg-white">
                  {previewUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={previewUrl}
                      alt="Promotional Artwork Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="h-7 w-7 text-slate-300" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div>
                    <p className="text-xs font-bold text-[#0F1D36] truncate">
                      {displayFileName}
                      {displayFileSize > 0 && (
                        <span className="ml-1.5 font-normal text-slate-500">
                          ({formatArtworkSize(displayFileSize)})
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                      PNG, JPG, or WebP. The image renders at its natural 1:1
                      aspect ratio without distortion.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B] transition shadow-2xs"
                  >
                    <Upload className="h-3.5 w-3.5 text-[#855E14]" />
                    {previewUrl ? "Upload Replacement Image" : "Upload Artwork"}
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Destination URL */}
          <div className="space-y-1.5">
            <label className="block text-[10.5px] font-bold tracking-[0.12em] text-slate-500 uppercase">
              DESTINATION URL{" "}
              <span className="font-normal normal-case tracking-normal text-slate-400">
                (Optional — clicking the image navigates here)
              </span>
            </label>
            <input
              type="text"
              value={destinationUrl}
              onChange={(e) => setDestinationUrl(e.target.value)}
              placeholder="https://www.aureninternationalschool.com/admissions or /enquiry"
              className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-xs sm:text-sm text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none transition"
            />
          </div>

          {/* Schedule Date & Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10.5px] font-bold tracking-[0.12em] text-slate-500 uppercase">
                  DISPLAY START DATE & TIME
                </label>
                {startDate && (
                  <button
                    type="button"
                    onClick={() => setStartDate("")}
                    className="text-[10px] font-semibold text-[#855E14] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                type="datetime-local"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2.5 text-xs sm:text-sm text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[10.5px] font-bold tracking-[0.12em] text-slate-500 uppercase">
                  DISPLAY END DATE & TIME
                </label>
                {endDate && (
                  <button
                    type="button"
                    onClick={() => setEndDate("")}
                    className="text-[10px] font-semibold text-[#855E14] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                type="datetime-local"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2.5 text-xs sm:text-sm text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none transition"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Website Preview */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E5DEC9] bg-white p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-playfair text-lg font-bold text-[#0F1D36]">
                Website Preview
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                500 × 500px centred square modal
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${liveBadge.pillClass}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${liveBadge.dotClass}`}
              />
              {liveBadge.label}
            </span>
          </div>

          {/* Dark Simulated Website Overlay */}
          <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-xl bg-[#2F3F58] p-5">
            <div className="h-3 w-20 rounded bg-white/10" />

            <div className="relative mx-auto my-6 w-full max-w-[270px] aspect-square bg-[#0F1D36] shadow-2xl border border-white/15 overflow-hidden group">
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt={name || "Promotional Popup Preview"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white/60">
                  <ImageIcon className="h-8 w-8 mb-2 text-[#C4A04B]" />
                  <p className="text-xs font-semibold">500 × 500px Artwork</p>
                  <p className="mt-1 text-[10px] text-white/40">
                    Upload an image to preview
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-[#0F1D36]/85 text-white border border-white/20"
              >
                <X className="h-3.5 w-3.5" />
              </div>

              {destinationUrl.trim() && (
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-1 rounded bg-[#0F1D36]/85 px-2 py-1 text-[10px] font-medium text-[#E0BE6B] opacity-0 transition group-hover:opacity-100">
                  <ExternalLink className="h-3 w-3 shrink-0" />
                  <span className="truncate">{destinationUrl}</span>
                </div>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="h-2.5 w-36 rounded bg-white/10" />
              <div className="h-2 w-24 rounded bg-white/10" />
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-500">
            Visitors see this artwork on fresh page load during the active
            window. Closing or clicking outside dismisses it until the next
            reload.
          </p>
        </div>
      </div>
    </div>
  );
}