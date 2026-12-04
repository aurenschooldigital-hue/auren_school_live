import { NewsEvent, NewsEventStatus } from "@/types/newsEventTypes";

export function formatChronicleCode(item: NewsEvent): string {
  if (item.chronicleCode) return item.chronicleCode;
  return `#CHRON-${item._id.slice(-6).toUpperCase()}`;
}

export const NEWS_EVENT_STATUS_META: Record<
  NewsEventStatus,
  {
    label: string;
    pillClass: string;
    dotClass: string;
  }
> = {
  Draft: {
    label: "Draft / Unlisted",
    pillClass: "bg-slate-100 text-slate-700 border-slate-200",
    dotClass: "bg-slate-500",
  },
  Published: {
    label: "Published",
    pillClass: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    dotClass: "bg-[#16A34A]",
  },
  Archived: {
    label: "Archived",
    pillClass: "bg-[#FEF3C7] text-[#92620A] border-[#FDE68A]",
    dotClass: "bg-[#C4A04B]",
  },
};

export const DEFAULT_CLASSIFICATIONS = [
  "Campus Event",
  "News Article",
  "Press Release",
  "Academic Symposia",
  "Campus Life & Arts",
];

export function exportNewsEventsToCsv(events: NewsEvent[]) {
  const headers = [
    "Chronicle Code",
    "Headline",
    "Classification",
    "Status",
    "Event Date",
    "Event Time",
    "Campus Location",
    "Slug",
    "Hero Pinned",
    "RSVP Enabled",
    "Created At",
  ];

  const escapeCsv = (val: string) => `"${String(val || "").replace(/"/g, '""')}"`;

  const rows = events.map((item) => [
    formatChronicleCode(item),
    item.headline,
    item.entryClassification?.join(" | ") || "General",
    item.status,
    item.eventDate
      ? new Date(item.eventDate).toLocaleDateString("en-IN")
      : "N/A",
    item.eventTime || "N/A",
    item.campusLocation || "N/A",
    item.slug || "N/A",
    item.syndication?.pinToHomepage ? "Yes" : "No",
    item.syndication?.enablePublicRSVP ? "Yes" : "No",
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
    `auren-news-events-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}