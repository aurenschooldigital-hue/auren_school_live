"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  itemLabel?: string;
  variant?: "card" | "embedded";
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalItems,
  pageSize,
  itemLabel = "items",
  variant = "card",
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / pageSize);

  // Limit reach aagalana (1 page mattum na) pagination hide aagidum
  if (totalItems <= pageSize || totalPages <= 1) {
    return null;
  }

  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, totalItems);

  const wrapperClass =
    variant === "card"
      ? "rounded-xl border border-[#E5DEC9] bg-white px-5 py-3.5"
      : "border-t border-[#EFEAE0] px-4 sm:px-5 py-3.5";

  return (
    <div
      className={`flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 ${wrapperClass}`}
    >
      <span>
        Showing <strong className="text-[#0F1D36]">{start}</strong> to{" "}
        <strong className="text-[#0F1D36]">{end}</strong> of{" "}
        <strong className="text-[#0F1D36]">{totalItems}</strong> {itemLabel}
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={safePage <= 1}
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          aria-label="Previous page"
          className="rounded-lg border border-[#E5DEC9] p-1.5 text-slate-600 hover:bg-[#FAF8F3] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span className="px-3 py-1 rounded-lg bg-[#0F1D36] text-white font-bold">
          {safePage} / {totalPages}
        </span>

        <button
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          aria-label="Next page"
          className="rounded-lg border border-[#E5DEC9] p-1.5 text-slate-600 hover:bg-[#FAF8F3] disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}