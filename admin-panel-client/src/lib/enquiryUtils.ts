import { Enquiry, EnquiryStatus } from "@/types/enquiryTypes";

export function formatShortEnquiryId(id: string): string {
  return `#ENQ-${id.slice(-6).toUpperCase()}`;
}

export function formatDateTime(dateStr: string): {
  dateLabel: string;
  timeLabel: string;
} {
  const date = new Date(dateStr);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  const dateLabel = isToday
    ? "Today"
    : isYesterday
    ? "Yesterday"
    : date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

  const timeLabel = date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return { dateLabel, timeLabel };
}

export const ENQUIRY_STATUS_META: Record<
  EnquiryStatus,
  {
    label: string;
    pillClass: string;
    dotClass: string;
    stageStep: number;
  }
> = {
  New: {
    label: "New Submission",
    pillClass: "bg-[#FEF3C7] text-[#92620A] border-[#FDE68A]",
    dotClass: "bg-[#C4A04B]",
    stageStep: 1,
  },
  Contacted: {
    label: "Contacted",
    pillClass: "bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]",
    dotClass: "bg-[#0284C7]",
    stageStep: 1,
  },
  In_Progress: {
    label: "Under Review",
    pillClass: "bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]",
    dotClass: "bg-[#7C3AED]",
    stageStep: 2,
  },
  Visit_Scheduled: {
    label: "Tour Scheduled",
    pillClass: "bg-[#FEF3C7] text-[#855E14] border-[#F5E0A3]",
    dotClass: "bg-[#B8943E]",
    stageStep: 2,
  },
  Enrollment_Ready: {
    label: "Enrollment Ready",
    pillClass: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    dotClass: "bg-[#16A34A]",
    stageStep: 3,
  },
  Converted: {
    label: "Converted",
    pillClass: "bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]",
    dotClass: "bg-[#059669]",
    stageStep: 4,
  },
  Closed: {
    label: "Closed / Waitlist",
    pillClass: "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]",
    dotClass: "bg-[#64748B]",
    stageStep: 0,
  },
};

export function exportEnquiriesToCsv(enquiries: Enquiry[]) {
  const headers = [
    "Enquiry ID",
    "Student Name",
    "Parent / Guardian",
    "Relationship",
    "Email",
    "Phone",
    "Existing School",
    "Grades Interested",
    "Academic Year",
    "Focus Areas",
    "Status",
    "Lodged At",
  ];

  const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;

  const rows = enquiries.map((item) => [
    formatShortEnquiryId(item._id),
    item.studentFullName || "N/A",
    item.fullName,
    item.relationshipToStudent,
    item.email,
    `${item.countryCode || "+91"} ${item.phoneNumber}`,
    item.existingSchool || "N/A",
    item.gradeInterestedIn.join(" | "),
    item.academicYearOfInterest.join(" | "),
    item.focusOfEnquiry.join(" | "),
    ENQUIRY_STATUS_META[item.status]?.label || item.status,
    new Date(item.createdAt).toLocaleString("en-IN"),
  ]);

  const csvContent = [
    headers.map(escapeCsv).join(","),
    ...rows.map((r) => r.map((cell) => escapeCsv(String(cell))).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `auren-enquiries-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}