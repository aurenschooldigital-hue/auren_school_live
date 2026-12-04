import { PromotionalPopupStatus } from "@/types/promotionalPopupTypes";

export function toDateTimeLocalValue(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(
    d.getDate()
  )}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatArtworkSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function computeLiveState(params: {
  status: PromotionalPopupStatus;
  isActive: boolean;
  startDate: string;
  endDate: string;
}): {
  label: string;
  pillClass: string;
  dotClass: string;
} {
  const { status, isActive, startDate, endDate } = params;

  if (status === "Draft") {
    return {
      label: "Draft",
      pillClass: "bg-slate-100 text-slate-600 border-slate-200",
      dotClass: "bg-slate-400",
    };
  }

  if (!isActive) {
    return {
      label: "Paused",
      pillClass: "bg-amber-50 text-amber-800 border-amber-200",
      dotClass: "bg-amber-500",
    };
  }

  const now = Date.now();
  const startMs = startDate ? new Date(startDate).getTime() : null;
  const endMs = endDate ? new Date(endDate).getTime() : null;

  if (startMs && !isNaN(startMs) && now < startMs) {
    return {
      label: "Scheduled",
      pillClass: "bg-sky-50 text-sky-700 border-sky-200",
      dotClass: "bg-sky-500",
    };
  }

  if (endMs && !isNaN(endMs) && now > endMs) {
    return {
      label: "Expired",
      pillClass: "bg-red-50 text-red-700 border-red-200",
      dotClass: "bg-red-500",
    };
  }

  return {
    label: "Live",
    pillClass: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    dotClass: "bg-[#16A34A]",
  };
}