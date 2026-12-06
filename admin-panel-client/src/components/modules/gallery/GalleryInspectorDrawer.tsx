"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Copy, Edit3, Save, Tag, Trash2, X } from "lucide-react";
import {
  ExistingImageUpdate,
  Gallery,
  GalleryStatus,
} from "@/types/galleryTypes";
import {
  formatShortGalleryId,
  getImageOrientation,
  getImageTag,
} from "@/lib/galleryUtils";
import { formatDateTime } from "@/lib/enquiryUtils";
import { showToast } from "@/lib/toast";

interface GalleryInspectorDrawerProps {
  gallery: Gallery;
  onClose: () => void;
  onQuickSave: (
    id: string,
    payload: {
      status: GalleryStatus;
      existingImages: ExistingImageUpdate[];
    }
  ) => Promise<void>;
  onOpenFullEdit: (gallery: Gallery) => void;
  onDeleteRequest: (gallery: Gallery) => void;
}

const PRESET_TAGS = [
  "Campus Architecture",
  "Academic Labs",
  "Sports & Athletics",
  "Arts & Performance",
  "Residential Life",
  "Faculty & Community",
];

export default function GalleryInspectorDrawer({
  gallery,
  onClose,
  onQuickSave,
  onOpenFullEdit,
  onDeleteRequest,
}: GalleryInspectorDrawerProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [status, setStatus] = useState<GalleryStatus>(gallery.status);

  const [imageMetaMap, setImageMetaMap] = useState<
    Record<string, { title: string; tag: string }>
  >(() => {
    const initial: Record<string, { title: string; tag: string }> = {};
    gallery.images.forEach((img) => {
      initial[img._id] = {
        title: img.title || "",
        tag: getImageTag(img),
      };
    });
    return initial;
  });

  const [customTagInput, setCustomTagInput] = useState("");
  const [copied, setCopied] = useState(false);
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

  const currentImage = gallery.images[selectedIdx] || gallery.images[0];
  const currentMeta = currentImage
    ? imageMetaMap[currentImage._id] || { title: "", tag: "" }
    : { title: "", tag: "" };

  const { dateLabel, timeLabel } = formatDateTime(
    currentImage?.uploadedAt || gallery.createdAt
  );

  const currentOrientation = getImageOrientation(currentImage);
  const hasDimensions = Boolean(currentImage?.width && currentImage?.height);

  const handleCopyUrl = async () => {
    if (!currentImage?.url) return;
    await navigator.clipboard.writeText(currentImage.url);
    setCopied(true);
    showToast("Cloudinary CDN URL copied to clipboard.", "success", "Media CMS");
    setTimeout(() => setCopied(false), 2000);
  };

  const setSelectedImageTitle = (val: string) => {
    if (!currentImage) return;
    setImageMetaMap((prev) => ({
      ...prev,
      [currentImage._id]: { ...currentMeta, title: val },
    }));
  };

  const selectSingleTag = (tag: string) => {
    if (!currentImage) return;
    const nextTag = currentMeta.tag === tag ? "" : tag;
    setImageMetaMap((prev) => ({
      ...prev,
      [currentImage._id]: { ...currentMeta, tag: nextTag },
    }));
  };

  const applyCustomTag = () => {
    const clean = customTagInput.trim();
    if (!clean || !currentImage) return;
    setImageMetaMap((prev) => ({
      ...prev,
      [currentImage._id]: { ...currentMeta, tag: clean },
    }));
    setCustomTagInput("");
  };

  const handleSaveMetadata = async () => {
    setSaving(true);
    try {
      const existingImages: ExistingImageUpdate[] = gallery.images.map((img) => ({
        _id: img._id,
        title: (imageMetaMap[img._id]?.title || "").trim(),
        tag: (imageMetaMap[img._id]?.tag || "").trim(),
      }));
      await onQuickSave(gallery._id, {
        status,
        existingImages,
      });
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
        className="flex h-full w-full sm:max-w-[460px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
      >
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wider text-[#855E14]">
                {formatShortGalleryId(gallery._id)}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                  status === "Active"
                    ? "bg-[#FEF3C7] text-[#855E14]"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {status === "Active" ? "Approved & Live" : "Inactive Draft"}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Selected Asset Inspector ({selectedIdx + 1} of {gallery.images.length})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-5">
          {currentImage && (
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#0F1D36]">
                <Image
                  src={currentImage.url}
                  alt={currentMeta.title || currentImage.originalFilename}
                  fill
                  sizes="(max-width: 640px) 100vw, 460px"
                  className="object-contain"
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11.5px]">
                <span className="truncate font-medium text-slate-500 max-w-[240px]">
                  {currentImage.originalFilename}
                </span>
                <span className="font-semibold text-[#855E14]">WebP Cloud</span>
              </div>

              {gallery.images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {gallery.images.map((img, idx) => (
                    <button
                      key={img._id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        idx === selectedIdx
                          ? "border-[#C4A04B]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.title || img.originalFilename}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Per-Image Title & Visibility */}
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Image #{selectedIdx + 1} Title
              </label>
              <input
                type="text"
                value={currentMeta.title}
                onChange={(e) => setSelectedImageTitle(e.target.value)}
                placeholder="Enter title for this photo..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] px-3.5 py-2.5 text-sm font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                Visibility Status
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Active", "Inactive"] as GalleryStatus[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(st)}
                    className={`rounded-lg border py-2 text-xs font-semibold transition ${
                      status === st
                        ? "border-[#0F1D36] bg-[#0F1D36] text-white"
                        : "border-[#E5DEC9] bg-white text-slate-600 hover:bg-[#FAF8F3]"
                    }`}
                  >
                    {st === "Active" ? "Active (Live)" : "Inactive (Draft)"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Single Tag Picker */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                <Tag className="h-3.5 w-3.5 text-[#855E14]" />
                Category Tag for Image #{selectedIdx + 1} (Select 1)
              </label>
              {currentMeta.tag && (
                <button
                  type="button"
                  onClick={() => selectSingleTag(currentMeta.tag)}
                  className="text-[10.5px] font-semibold text-red-600 hover:underline"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PRESET_TAGS.map((tag) => {
                const active = currentMeta.tag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => selectSingleTag(tag)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold border transition ${
                      active
                        ? "border-[#0F1D36] bg-[#0F1D36] text-white"
                        : "border-[#E5DEC9] bg-[#FAF8F3] text-slate-700 hover:border-[#C4A04B]"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}

              {currentMeta.tag && !PRESET_TAGS.includes(currentMeta.tag) && (
                <span className="inline-flex items-center gap-1 rounded-md border border-[#C4A04B] bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#855E14]">
                  {currentMeta.tag}
                  <button
                    type="button"
                    onClick={() => selectSingleTag(currentMeta.tag)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>

            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                value={customTagInput}
                onChange={(e) => setCustomTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyCustomTag();
                  }
                }}
                placeholder="Or set custom tag..."
                className="flex-1 rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] px-3 py-1.5 text-xs focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={applyCustomTag}
                className="rounded-lg bg-[#0F1D36] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Set Tag
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-2 text-xs">
            <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              Technical & Audit Details
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-400 block text-[11px]">Format</span>
                <span className="font-bold text-[#0F1D36]">WebP (Compressed)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Upload Date</span>
                <span className="font-bold text-[#0F1D36]">
                  {dateLabel} · {timeLabel}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Orientation</span>
                <span className="font-bold text-[#0F1D36]">
                  {currentOrientation === "portrait" ? "Portrait" : "Landscape"}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Dimensions</span>
                <span className="font-bold text-[#0F1D36]">
                  {hasDimensions
                    ? `${currentImage?.width} × ${currentImage?.height} px`
                    : "Not detected yet"}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyUrl()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                CDN URL Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#855E14]" />
                Copy Cloudinary CDN URL
              </>
            )}
          </button>
        </div>

        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveMetadata()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
          >
            <Save className="h-4 w-4 text-[#E0BE6B]" />
            {saving ? "Saving Metadata..." : "Save Asset Metadata"}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenFullEdit(gallery)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Add / Remove Photos
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(gallery)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}