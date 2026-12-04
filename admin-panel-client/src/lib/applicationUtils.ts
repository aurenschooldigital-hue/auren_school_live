import {
  ApplicationStatus,
  JobApplication,
} from "@/types/applicationTypes";

export const APPLICATION_STATUS_META: Record<
  ApplicationStatus,
  {
    label: string;
    stepIndex: number;
    pillClass: string;
    dotClass: string;
  }
> = {
  Applied: {
    label: "New Dossier",
    stepIndex: 1,
    pillClass: "bg-[#FEF3C7] text-[#855E14] border-[#FDE68A]",
    dotClass: "bg-[#C4A04B]",
  },
  Under_Review: {
    label: "Committee Review",
    stepIndex: 2,
    pillClass: "bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]",
    dotClass: "bg-[#0284C7]",
  },
  Shortlisted: {
    label: "Shortlisted",
    stepIndex: 2,
    pillClass: "bg-[#F3E8FF] text-[#6B21A8] border-[#E9D5FF]",
    dotClass: "bg-[#9333EA]",
  },
  Interview_Scheduled: {
    label: "Demo / Interview",
    stepIndex: 3,
    pillClass: "bg-[#FEF3C7] text-[#855E14] border-[#F5E0A3]",
    dotClass: "bg-[#B8943E]",
  },
  Interviewed: {
    label: "Deliberation",
    stepIndex: 4,
    pillClass: "bg-[#EEF2FF] text-[#4338CA] border-[#E0E7FF]",
    dotClass: "bg-[#4F46E5]",
  },
  Offered: {
    label: "Offer Stage",
    stepIndex: 5,
    pillClass: "bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]",
    dotClass: "bg-[#16A34A]",
  },
  Hired: {
    label: "Rector Confirmed",
    stepIndex: 5,
    pillClass: "bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]",
    dotClass: "bg-[#059669]",
  },
  Rejected: {
    label: "Dossier Archived",
    stepIndex: 0,
    pillClass: "bg-red-50 text-red-700 border-red-200",
    dotClass: "bg-red-500",
  },
  Withdrawn: {
    label: "Candidate Withdrawn",
    stepIndex: 0,
    pillClass: "bg-slate-100 text-slate-600 border-slate-200",
    dotClass: "bg-slate-400",
  },
};

export const PIPELINE_STEPS = [
  { step: 1, label: "Applied" },
  { step: 2, label: "Screened" },
  { step: 3, label: "Panel Intv" },
  { step: 4, label: "Demo Lesson" },
  { step: 5, label: "Offer Sign" },
];

export function exportApplicationsToCsv(applications: JobApplication[]) {
  const headers = [
    "Application Number",
    "Candidate Name",
    "Applied Position",
    "Email",
    "Phone",
    "Current School & Role",
    "Experience",
    "Status",
    "Safeguarding",
    "Documents Count",
    "Applied Date",
  ];

  const esc = (val: string) => `"${val.replace(/"/g, '""')}"`;

  const rows = applications.map((a) => [
    a.applicationNumber,
    a.applicantName,
    a.jobTitle,
    a.email,
    a.phoneNumber,
    a.currentInstitutionAndRole,
    a.teachingExperience,
    APPLICATION_STATUS_META[a.status]?.label || a.status,
    a.safeguardingStatus,
    String(a.documents.length),
    new Date(a.createdAt).toLocaleString("en-IN"),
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
    `auren-candidate-dossiers-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}