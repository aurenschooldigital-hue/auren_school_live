"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CloudUpload, Trash2, X } from "lucide-react";
import UnsavedChangesModal from "@/components/ui/UnsavedChangesModal";
import ImageCropModal from "@/components/modules/gallery/ImageCropModal";
import { showToast } from "@/lib/toast";
import { getImageOrientation, getImageTag } from "@/lib/galleryUtils";
import {
  ExistingImageUpdate,
  Gallery,
  GalleryStatus,
} from "@/types/galleryTypes";

interface ExistingEntry {
  _id: string;
  url: string;
  originalFilename: string;
  title: string;
  tag: string;
  orientationLabel: string;
}

interface NewFileEntry {
  id: string;
  file: File;
  previewUrl: string;
  title: string;
  tag: string;
}

interface GalleryFormModalProps {
  open: boolean;
  editGallery: Gallery | null;
  onClose: () => void;
  onCreate: (payload: {
    status: GalleryStatus;
    files: File[];
    imageTags: string[];
    imageTitles: string[];
  }) => Promise<void>;
  onUpdate: (
    id: string,
    payload: {
      status: GalleryStatus;
      existingImages: ExistingImageUpdate[];
      newFiles: File[];
      newImageTags: string[];
      newImageTitles: string[];
    }
  ) => Promise<void>;
}

const PRESET_TAGS = [
  "Campus Architecture",
  "Academic Labs",
  "Sports & Athletics",
  "Arts & Performance",
  "Residential Life",
  "Faculty & Community",
];

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 15 * 1024 * 1024;

export default function GalleryFormModal({
  open,
  editGallery,
  onClose,
  onCreate,
  onUpdate,
}: GalleryFormModalProps) {
  const isEdit = Boolean(editGallery);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [existingImages, setExistingImages] = useState<ExistingEntry[]>(() =>
    editGallery?.images
      ? editGallery.images.map((img) => ({
          _id: img._id,
          url: img.url,
          originalFilename: img.originalFilename,
          title: img.title || "",
          tag: getImageTag(img),
          orientationLabel:
            getImageOrientation(img) === "portrait" ? "Portrait" : "Landscape",
        }))
      : []
  );
  const [newFiles, setNewFiles] = useState<NewFileEntry[]>([]);
  const [cropQueue, setCropQueue] = useState<File[]>([]);
  const [customTagDrafts, setCustomTagDrafts] = useState<Record<string, string>>(
    {}
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showUnsaved, setShowUnsaved] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const isCropping = cropQueue.length > 0;

  const isDirty = isEdit
    ? newFiles.length > 0 ||
      existingImages.length !== (editGallery?.images.length || 0) ||
      existingImages.some((img, idx) => {
        const orig = editGallery?.images[idx];
        return (
          !orig ||
          img.tag !== getImageTag(orig) ||
          img.title !== (orig.title || "")
        );
      })
    : newFiles.length > 0;

  const cleanupPreviews = useCallback((entries: NewFileEntry[]) => {
    entries.forEach((item) => URL.revokeObjectURL(item.previewUrl));
  }, []);

  const attemptClose = useCallback(() => {
    // Crop modal has its own cancel button; don't close the form behind it
    if (submitting || isCropping) return;
    if (isDirty) {
      setShowUnsaved(true);
    } else {
      cleanupPreviews(newFiles);
      onClose();
    }
  }, [cleanupPreviews, isCropping, isDirty, newFiles, onClose, submitting]);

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

  /* Validate, then send every valid file to the crop queue (not straight to the list) */
  const handleFilesAdded = (fileList: FileList | null) => {
    if (!fileList) return;
    const validFiles: File[] = [];

    Array.from(fileList).forEach((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        showToast(`${file.name}: Only JPG, JPEG, PNG, WEBP allowed.`, "error");
        return;
      }
      if (file.size > MAX_SIZE_BYTES) {
        showToast(`${file.name}: Exceeds 15MB limit.`, "error");
        return;
      }
      validFiles.push(file);
    });

    if (validFiles.length > 0) {
      setCropQueue((prev) => [...prev, ...validFiles]);
      setError("");
    }

    // allow picking the same file again
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  /* Cropped file arrives here -> becomes a normal "new file" entry */
  const handleCropDone = (cropped: File) => {
    const entry: NewFileEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      file: cropped,
      previewUrl: URL.createObjectURL(cropped),
      title: "",
      tag: "",
    };
    setNewFiles((prev) => [...prev, entry]);
    setCropQueue((prev) => prev.slice(1));
  };

  const handleCropSkip = () => {
    setCropQueue((prev) => prev.slice(1));
  };

  const setSingleTag = (id: string, tag: string, isExisting: boolean) => {
    if (isExisting) {
      setExistingImages((prev) =>
        prev.map((img) =>
          img._id === id ? { ...img, tag: img.tag === tag ? "" : tag } : img
        )
      );
    } else {
      setNewFiles((prev) =>
        prev.map((entry) =>
          entry.id === id
            ? { ...entry, tag: entry.tag === tag ? "" : tag }
            : entry
        )
      );
    }
  };

  const applyCustomTag = (id: string, isExisting: boolean) => {
    const val = (customTagDrafts[id] || "").trim();
    if (!val) return;
    if (isExisting) {
      setExistingImages((prev) =>
        prev.map((img) => (img._id === id ? { ...img, tag: val } : img))
      );
    } else {
      setNewFiles((prev) =>
        prev.map((entry) => (entry.id === id ? { ...entry, tag: val } : entry))
      );
    }
    setCustomTagDrafts((prev) => ({ ...prev, [id]: "" }));
  };

  const removeNewFile = (id: string) => {
    setNewFiles((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleSave = async (targetStatus: GalleryStatus) => {
    setError("");
    if (isCropping) {
      setError("Finish or skip the image crop before saving.");
      return;
    }
    if (existingImages.length + newFiles.length === 0) {
      setError("At least one gallery image is required.");
      return;
    }

    setSubmitting(true);
    try {
      if (isEdit && editGallery) {
        await onUpdate(editGallery._id, {
          status: targetStatus,
          existingImages: existingImages.map((img) => ({
            _id: img._id,
            title: img.title.trim(),
            tag: img.tag.trim(),
          })),
          newFiles: newFiles.map((n) => n.file),
          newImageTags: newFiles.map((n) => n.tag.trim()),
          newImageTitles: newFiles.map((n) => n.title.trim()),
        });
      } else {
        await onCreate({
          status: targetStatus,
          files: newFiles.map((n) => n.file),
          imageTags: newFiles.map((n) => n.tag.trim()),
          imageTitles: newFiles.map((n) => n.title.trim()),
        });
      }
      cleanupPreviews(newFiles);
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to save gallery";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const renderImageCard = (
    item: {
      id: string;
      previewUrl: string;
      filename: string;
      title: string;
      tag: string;
      subtitle: string;
    },
    isExisting: boolean,
    onTitleChange: (val: string) => void,
    onRemove: () => void
  ) => (
    <div
      key={item.id}
      className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-3.5 space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E5DEC9]">
            <Image
              src={item.previewUrl}
              alt={item.filename}
              fill
              unoptimized={!isExisting}
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#0F1D36]">
              {item.filename}
            </p>
            <p className="text-[11px] text-slate-500">{item.subtitle}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div>
        <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          Image Title
        </label>
        <input
          type="text"
          value={item.title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="e.g. Kepler Science Colonnade Morning Light"
          className="w-full rounded-md border border-[#E5DEC9] bg-white px-3 py-2 text-xs text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
        />
      </div>

      <div>
        <p className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          Select 1 Tag
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_TAGS.map((tag) => {
            const active = item.tag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSingleTag(item.id, tag, isExisting)}
                className={`rounded px-2 py-0.5 text-[10.5px] font-semibold border transition ${
                  active
                    ? "border-[#0F1D36] bg-[#0F1D36] text-white"
                    : "border-[#E5DEC9] bg-white text-slate-600 hover:border-[#C4A04B]"
                }`}
              >
                {tag}
              </button>
            );
          })}
          {item.tag && !PRESET_TAGS.includes(item.tag) && (
            <span className="inline-flex items-center gap-1 rounded border border-[#C4A04B] bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-semibold text-[#855E14]">
              {item.tag}
              <button
                type="button"
                onClick={() => setSingleTag(item.id, item.tag, isExisting)}
              >
                <X className="h-2.5 w-2.5" />
              </button>
            </span>
          )}
        </div>
      </div>

      <div className="flex gap-1.5">
        <input
          type="text"
          value={customTagDrafts[item.id] || ""}
          onChange={(e) =>
            setCustomTagDrafts((p) => ({ ...p, [item.id]: e.target.value }))
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              applyCustomTag(item.id, isExisting);
            }
          }}
          placeholder="Or enter custom tag..."
          className="flex-1 rounded-md border border-[#E5DEC9] bg-white px-2.5 py-1 text-xs focus:border-[#C4A04B] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => applyCustomTag(item.id, isExisting)}
          className="rounded-md bg-[#0F1D36] px-2.5 py-1 text-xs font-semibold text-white"
        >
          Set
        </button>
      </div>
    </div>
  );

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
          <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
            <div>
              <h2 className="font-playfair text-xl font-bold text-[#0F1D36]">
                {isEdit ? "Edit Media Assets" : "Add Media & Archival Assets"}
              </h2>
              <p className="text-xs text-slate-500">
                Each new photo is cropped to Portrait (250×340) or Landscape
                (340×250) before upload.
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

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-5">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                handleFilesAdded(e.dataTransfer.files);
              }}
              className={`rounded-xl border-2 border-dashed p-6 text-center transition ${
                dragActive
                  ? "border-[#C4A04B] bg-[#FEF3C7]/30"
                  : "border-[#D8D0BE] bg-[#FAF8F3]"
              }`}
            >
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-[#E5DEC9] text-[#A67F2E] shadow-2xs">
                <CloudUpload className="h-5 w-5" />
              </div>
              <p className="mt-3 font-playfair text-base font-bold text-[#0F1D36]">
                Drop campus photography or visual assets here
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Up to 15MB per file · JPG, JPEG, PNG, WEBP (Auto-converted to WebP)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.webp"
                onChange={(e) => handleFilesAdded(e.target.files)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
              >
                Browse Local Files
              </button>
            </div>

            {existingImages.length > 0 && (
              <div className="space-y-3">
                <p className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  Existing Uploaded Assets ({existingImages.length})
                </p>
                {existingImages.map((img) =>
                  renderImageCard(
                    {
                      id: img._id,
                      previewUrl: img.url,
                      filename: img.originalFilename,
                      title: img.title,
                      tag: img.tag,
                      subtitle: `Hosted on Cloudinary · ${img.orientationLabel}`,
                    },
                    true,
                    (val) =>
                      setExistingImages((prev) =>
                        prev.map((i) =>
                          i._id === img._id ? { ...i, title: val } : i
                        )
                      ),
                    () =>
                      setExistingImages((prev) =>
                        prev.filter((i) => i._id !== img._id)
                      )
                  )
                )}
              </div>
            )}

            {newFiles.length > 0 && (
              <div className="space-y-3">
                <p className="text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  New Files Ready for Upload ({newFiles.length})
                </p>
                {newFiles.map((entry) =>
                  renderImageCard(
                    {
                      id: entry.id,
                      previewUrl: entry.previewUrl,
                      filename: entry.file.name,
                      title: entry.title,
                      tag: entry.tag,
                      subtitle: `Cropped · ${(entry.file.size / (1024 * 1024)).toFixed(2)} MB`,
                    },
                    false,
                    (val) =>
                      setNewFiles((prev) =>
                        prev.map((n) =>
                          n.id === entry.id ? { ...n, title: val } : n
                        )
                      ),
                    () => removeNewFile(entry.id)
                  )
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4">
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
                disabled={submitting || isCropping}
                onClick={() => void handleSave("Inactive")}
                className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#0F1D36] hover:bg-slate-50 disabled:opacity-60"
              >
                Save as Unlisted Draft
              </button>
              <button
                type="button"
                disabled={submitting || isCropping}
                onClick={() => void handleSave("Active")}
                className="rounded-lg bg-[#0F1D36] px-5 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60"
              >
                {submitting
                  ? "Uploading to Cloudinary..."
                  : isEdit
                  ? "Update & Publish"
                  : "Upload & Publish to Gallery"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Crop modal: sibling of the backdrop, so clicks never bubble to attemptClose */}
      {cropQueue[0] && (
        <ImageCropModal
          key={`${cropQueue[0].name}-${cropQueue[0].size}-${cropQueue[0].lastModified}-${cropQueue.length}`}
          file={cropQueue[0]}
          onCancel={handleCropSkip}
          onDone={handleCropDone}
        />
      )}

      <UnsavedChangesModal
        open={showUnsaved}
        onStay={() => setShowUnsaved(false)}
        onDiscard={() => {
          setShowUnsaved(false);
          cleanupPreviews(newFiles);
          onClose();
        }}
      />
    </>
  );
}