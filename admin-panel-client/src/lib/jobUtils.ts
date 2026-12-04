import { JobOpening, JobStatus } from "@/types/jobTypes";

export const JOB_STATUS_META: Record<
  JobStatus,
  { label: string; pillClass: string; dotClass: string }
> = {
  Published: {
    label: "PUBLISHED & ACTIVE",
    pillClass: "bg-[#0F1D36] text-white border-[#0F1D36]",
    dotClass: "bg-[#E0BE6B]",
  },
  Draft: {
    label: "DRAFT REVIEW",
    pillClass: "bg-[#FEF3C7] text-[#855E14] border-[#FDE68A]",
    dotClass: "bg-[#C4A04B]",
  },
  Inactive: {
    label: "INACTIVE / HOLD",
    pillClass: "bg-slate-100 text-slate-700 border-slate-200",
    dotClass: "bg-slate-500",
  },
  Closed: {
    label: "CLOSED",
    pillClass: "bg-red-50 text-red-700 border-red-200",
    dotClass: "bg-red-500",
  },
};

export function formatClosingDate(dateStr?: string | null): {
  label: string;
  daysLeft: number | null;
} {
  if (!dateStr) return { label: "Open Until Filled", daysLeft: null };
  const target = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.ceil(
    (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );
  const formatted = target.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return { label: `Closing ${formatted}`, daysLeft: diffDays };
}

export function generateRequisitionCode(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100 + Math.random() * 900);
  return `#JOB-${year}-${rand}`;
}

export function exportJobsToCsv(jobs: JobOpening[]) {
  const headers = [
    "Requisition",
    "Job Title",
    "Department",
    "Grade Levels",
    "Modality",
    "Status",
    "Public Portal",
    "TES Global",
    "LinkedIn",
    "Closing Date",
  ];
  const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;

  const rows = jobs.map((j) => [
    j.requisitionNumber || j._id.slice(-6).toUpperCase(),
    j.jobTitle,
    j.department.join(" | "),
    j.gradeLevels.join(" | "),
    j.employmentModality.join(" | "),
    j.status,
    j.publishingChannels?.publicPortal ? "Yes" : "No",
    j.publishingChannels?.tesGlobal ? "Yes" : "No",
    j.publishingChannels?.linkedinEducation ? "Yes" : "No",
    j.closingDate ? new Date(j.closingDate).toLocaleDateString("en-IN") : "N/A",
  ]);

  const csv = [
    headers.map(esc).join(","),
    ...rows.map((r) => r.map((c) => esc(String(c))).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `auren-job-openings-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}