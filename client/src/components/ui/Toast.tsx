import React from "react";
import { toast } from "react-toastify";

export const showToast = (message: string, type: "success" | "error" = "success") => {
  toast(
    <div className="flex items-center gap-3.5 rounded-[4px] border border-secondary/40 bg-primary px-4 py-3.5 text-white shadow-2xl backdrop-blur-md">
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${type === "success" ? "bg-secondary text-primary" : "bg-red-500 text-white"}`}>
        {type === "success" ? "✓" : "!"}
      </span>
      <div>
        <p className="font-heading text-xs font-semibold tracking-wider text-secondary">
          {type === "success" ? "Admissions Secretariat" : "Notice"}
        </p>
        <p className="mt-0.5 text-[12px] leading-snug text-white/90">
          {message}
        </p>
      </div>
    </div>,
    {
      className: "!bg-transparent !shadow-none !p-0",
    }
  );
};