"use client";

import React from "react";
import { AlertCircle, X } from "lucide-react";

interface UnsavedChangesModalProps {
  open: boolean;
  onStay: () => void;
  onDiscard: () => void;
  title?: string;
  description?: string;
}

export default function UnsavedChangesModal({
  open,
  onStay,
  onDiscard,
  title = "Unsaved Changes",
  description = "You have unsaved data in this form. If you leave now, all entered details will be discarded.",
}: UnsavedChangesModalProps) {
  if (!open) return null;

  return (
    <div
      onClick={onStay}
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 px-4 pt-8 sm:pt-14 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl border border-[#C4A04B]/50 bg-white p-5 sm:p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#A67F2E]">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#A67F2E] uppercase">
                Attention Required
              </span>
              <h3 className="font-playfair text-lg font-bold text-[#0F1D36]">
                {title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onStay}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onStay}
            className="rounded-lg border border-[#E5DEC9] bg-white px-4 py-2 text-xs font-semibold text-[#0F1D36] hover:bg-[#FAF8F3] transition"
          >
            Keep Editing
          </button>
          <button
            type="button"
            onClick={onDiscard}
            className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 transition"
          >
            Discard Changes
          </button>
        </div>
      </div>
    </div>
  );
}