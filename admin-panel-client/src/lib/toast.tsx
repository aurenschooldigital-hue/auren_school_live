import React from "react";
import { toast } from "react-toastify";

export const showToast = (
  message: string,
  type: "success" | "error" = "success",
  title?: string
) => {
  const heading =
    title || (type === "success" ? "Admissions Secretariat" : "Notice");

  toast(
    <div className="flex items-center gap-3.5 rounded-md border border-[#C4A04B]/40 bg-[#0F1D36] px-4 py-3.5 text-white shadow-2xl backdrop-blur-md min-w-[290px] max-w-[380px]">
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
          type === "success"
            ? "bg-[#C4A04B] text-[#0F1D36]"
            : "bg-red-500 text-white"
        }`}
      >
        {type === "success" ? "✓" : "!"}
      </span>
      <div className="min-w-0">
        <p className="font-playfair text-xs font-semibold tracking-wider text-[#C4A04B]">
          {heading}
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-white/90">
          {message}
        </p>
      </div>
    </div>,
    {
      className: "!bg-transparent !shadow-none !p-0 !mb-2",
      closeButton: false,
      icon: false,
    }
  );
};