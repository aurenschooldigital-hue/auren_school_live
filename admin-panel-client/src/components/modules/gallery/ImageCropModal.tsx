"use client";

import React, { useCallback, useEffect, useState } from "react";
import Cropper from "react-easy-crop";
import { X } from "lucide-react";
import { CropArea, getCroppedFile } from "@/lib/cropImage";
import { showToast } from "@/lib/toast";
import { ImageOrientation } from "@/types/galleryTypes";

/* Exact card sizes: landscape 340x250, portrait 250x340. Exported at 2x for retina. */
const PRESETS: Record<
  ImageOrientation,
  { label: string; aspect: number; outW: number; outH: number }
> = {
  portrait: {
    label: "Portrait 250 × 340",
    aspect: 250 / 340,
    outW: 500,
    outH: 680,
  },
  landscape: {
    label: "Landscape 340 × 250",
    aspect: 340 / 250,
    outW: 680,
    outH: 500,
  },
};

interface Props {
  file: File;
  onCancel: () => void;
  onDone: (cropped: File) => void;
}

export default function ImageCropModal({ file, onCancel, onDone }: Props) {
  const [src, setSrc] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [orientation, setOrientation] = useState<ImageOrientation>("landscape");
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<CropArea | null>(null);
  const [saving, setSaving] = useState(false);

  /* Read the file as a data URL. setState runs inside the reader callbacks
     (async), so it is not a synchronous setState-in-effect. A data URL needs
     no revoke, so React Strict Mode cannot blank the image. */
  useEffect(() => {
    let cancelled = false;
    const reader = new FileReader();

    reader.onload = () => {
      if (!cancelled && typeof reader.result === "string") {
        setSrc(reader.result);
      }
    };
    reader.onerror = () => {
      if (!cancelled) setLoadError(true);
    };

    reader.readAsDataURL(file);

    return () => {
      cancelled = true;
      if (reader.readyState === FileReader.LOADING) reader.abort();
    };
  }, [file]);

  const preset = PRESETS[orientation];

  const onCropComplete = useCallback(
    (_: unknown, pixels: CropArea) => setArea(pixels),
    []
  );

  const switchOrientation = (value: ImageOrientation) => {
    setOrientation(value);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setArea(null);
  };

  const handleApply = async () => {
    if (!area || !src) return;
    setSaving(true);
    try {
      const cropped = await getCroppedFile(
        src,
        area,
        preset.outW,
        preset.outH,
        file.name
      );
      onDone(cropped);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Crop failed", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#0F1D36]">Crop image</p>
            <p className="truncate text-[11px] text-slate-500">{file.name}</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-[#FAF8F3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative h-[340px] w-full bg-black">
          {loadError ? (
            <div className="flex h-full items-center justify-center px-6 text-center text-xs font-semibold text-red-300">
              Could not read this image file. Skip it and try another one.
            </div>
          ) : (
            src && (
              <Cropper
                image={src}
                crop={crop}
                zoom={zoom}
                aspect={preset.aspect}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            )
          )}
        </div>

        <div className="space-y-3 px-4 py-4">
          <div className="inline-flex rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] p-0.5">
            {(Object.keys(PRESETS) as ImageOrientation[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => switchOrientation(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  orientation === key
                    ? "bg-white text-[#0F1D36] shadow-2xs"
                    : "text-slate-500"
                }`}
              >
                {PRESETS[key].label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-3 text-xs font-semibold text-slate-600">
            Zoom
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1"
            />
          </label>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-[#E5DEC9] px-4 py-2 text-xs font-semibold text-[#0F1D36]"
            >
              Skip this image
            </button>
            <button
              type="button"
              disabled={!area || !src || saving || loadError}
              onClick={() => void handleApply()}
              className="rounded-lg bg-[#0F1D36] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              {saving ? "Cropping..." : "Apply crop"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}