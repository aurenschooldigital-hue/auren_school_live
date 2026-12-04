import {
  KnowledgeProcessingStatus,
  KnowledgeSourceType,
  KnowledgeStatus,
} from "@/types/knowledgeTypes";

export function formatShortKnowledgeId(id: string): string {
  return `#KDB-${id.slice(-6).toUpperCase()}`;
}

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "Text Entry";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const KNOWLEDGE_STATUS_META: Record<
  KnowledgeStatus,
  { label: string; pillClass: string; dotClass: string }
> = {
  Active: {
    label: "Active in RAG",
    pillClass: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
    dotClass: "bg-[#16A34A]",
  },
  Inactive: {
    label: "Inactive",
    pillClass: "bg-slate-100 text-slate-600 border-slate-200",
    dotClass: "bg-slate-400",
  },
};

export const PROCESSING_STATUS_META: Record<
  KnowledgeProcessingStatus,
  { label: string; pillClass: string }
> = {
  Completed: {
    label: "Indexed",
    pillClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  Processing: {
    label: "Embedding...",
    pillClass: "bg-sky-50 text-sky-700 border-sky-200",
  },
  Pending: {
    label: "Pending",
    pillClass: "bg-[#FEF3C7] text-[#92620A] border-[#FDE68A]",
  },
  Failed: {
    label: "Failed",
    pillClass: "bg-red-50 text-red-700 border-red-200",
  },
};

export const SOURCE_TYPE_META: Record<
  KnowledgeSourceType,
  { label: string; badgeClass: string }
> = {
  PDF: {
    label: "PDF Document",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
  },
  DOCX: {
    label: "Word (DOCX)",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  TEXT: {
    label: "Manual Text",
    badgeClass: "bg-[#FAF8F3] text-[#855E14] border-[#E5DEC9]",
  },
};