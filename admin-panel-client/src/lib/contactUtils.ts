import { Contact, ContactStatus } from "@/types/contactTypes";

export function formatShortContactId(id: string): string {
  return `#CNT-${id.slice(-6).toUpperCase()}`;
}

export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export const CONTACT_STATUS_META: Record<
  ContactStatus,
  {
    label: string;
    pillClass: string;
    dotClass: string;
    step: number;
  }
> = {
  Pending: {
    label: "Pending Triage",
    pillClass: "bg-[#FEF3C7] text-[#92620A] border-[#FDE68A]",
    dotClass: "bg-[#C4A04B]",
    step: 1,
  },
  Contacted: {
    label: "Contacted",
    pillClass: "bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]",
    dotClass: "bg-[#0284C7]",
    step: 2,
  },
  Scheduled: {
    label: "Call Scheduled",
    pillClass: "bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]",
    dotClass: "bg-[#7C3AED]",
    step: 3,
  },
  Completed: {
    label: "Completed",
    pillClass: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    dotClass: "bg-[#16A34A]",
    step: 4,
  },
  Cancelled: {
    label: "Cancelled",
    pillClass: "bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]",
    dotClass: "bg-[#64748B]",
    step: 0,
  },
};

export function exportContactsToCsv(contacts: Contact[]) {
  const headers = [
    "Contact ID",
    "Candidate Name",
    "Email",
    "Phone",
    "Grade Level",
    "Preferred Date",
    "Preferred Window",
    "Discussion Notes",
    "Status",
    "Created At",
  ];

  const escapeCsv = (val: string) => `"${String(val || "").replace(/"/g, '""')}"`;

  const rows = contacts.map((item) => [
    formatShortContactId(item._id),
    item.fullName,
    item.email,
    `${item.countryCode || "+91"} ${item.phone}`,
    item.anticipatedGradeLevel,
    formatDisplayDate(item.preferredDate),
    item.preferredWindow,
    item.discussionAreas || "N/A",
    CONTACT_STATUS_META[item.status]?.label || item.status,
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
    `auren-contact-enquiries-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}