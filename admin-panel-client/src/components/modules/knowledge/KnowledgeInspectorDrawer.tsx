"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  Pencil,
  Power,
  Trash2,
  X,
} from "lucide-react";
import {
  KnowledgeDocument,
  KnowledgeDocumentDetail,
  KnowledgeStatus,
} from "@/types/knowledgeTypes";
import {
  formatFileSize,
  formatShortKnowledgeId,
  KNOWLEDGE_STATUS_META,
  PROCESSING_STATUS_META,
  SOURCE_TYPE_META,
} from "@/lib/knowledgeUtils";
import { formatDateTime } from "@/lib/enquiryUtils";

interface KnowledgeInspectorDrawerProps {
  document: KnowledgeDocumentDetail | null;
  loadingDetail: boolean;
  onClose: () => void;
  onEdit: (doc: KnowledgeDocument) => void;
  onStatusToggle: (id: string, nextStatus: KnowledgeStatus) => Promise<void>;
  onDeleteRequest: (doc: KnowledgeDocument) => void;
}

export default function KnowledgeInspectorDrawer({
  document: doc,
  loadingDetail,
  onClose,
  onEdit,
  onStatusToggle,
  onDeleteRequest,
}: KnowledgeInspectorDrawerProps) {
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    if (!doc) return;
    const prevOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const statusMeta = KNOWLEDGE_STATUS_META[doc.status];
  const procMeta = PROCESSING_STATUS_META[doc.processingStatus];
  const sourceMeta = SOURCE_TYPE_META[doc.sourceType];
  const { dateLabel, timeLabel } = formatDateTime(doc.createdAt);

  const canToggleStatus = doc.processingStatus === "Completed";
  const nextStatus: KnowledgeStatus =
    doc.status === "Active" ? "Inactive" : "Active";

  const handleToggle = async () => {
    if (!canToggleStatus) return;
    setUpdatingStatus(true);
    try {
      await onStatusToggle(doc._id, nextStatus);
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full sm:max-w-[500px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold tracking-wider text-[#855E14]">
              {formatShortKnowledgeId(doc._id)}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${statusMeta.pillClass}`}
            >
              {statusMeta.label}
            </span>
            <span
              className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase ${procMeta.pillClass}`}
            >
              {procMeta.label}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-6">
          {/* Summary Card */}
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 sm:p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span
                  className={`inline-block rounded border px-2 py-0.5 text-[10px] font-bold uppercase mb-1.5 ${sourceMeta.badgeClass}`}
                >
                  {sourceMeta.label}
                </span>
                <h2 className="font-playfair text-xl font-bold leading-snug text-[#0F1D36]">
                  {doc.title}
                </h2>
              </div>
            </div>

            {doc.description && (
              <p className="text-xs leading-relaxed text-slate-600">
                {doc.description}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <div className="rounded-lg border border-[#EAE3D2] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Indexed Chunks
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F1D36]">
                  {doc.totalChunks} Chunks
                </p>
              </div>
              <div className="rounded-lg border border-[#EAE3D2] bg-white p-3">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Source Size
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F1D36]">
                  {formatFileSize(doc.fileSize)}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#EAE3D2] pt-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Added {dateLabel} ({timeLabel})
              </span>
              {doc.fileUrl && (
                <a
                  href={doc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#855E14] hover:underline"
                >
                  Open Source File
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {/* Processing Error if Failed */}
          {doc.processingStatus === "Failed" && doc.processingError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-start gap-2.5 text-xs text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Embedding Processing Error</p>
                <p className="mt-0.5">{doc.processingError}</p>
              </div>
            </div>
          )}

          {/* Raw Text Content (if TEXT sourceType) */}
          {doc.sourceType === "TEXT" && doc.content && (
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4">
              <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-slate-600">
                <FileText className="h-3.5 w-3.5 text-[#855E14]" />
                Source Text Content
              </span>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 whitespace-pre-line max-h-44 overflow-y-auto">
                {doc.content}
              </p>
            </div>
          )}

          {/* Generated Vector Chunks List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                <Layers className="h-3.5 w-3.5 text-[#855E14]" />
                Vector Knowledge Chunks ({doc.chunks?.length || doc.totalChunks})
              </span>
              {loadingDetail && (
                <span className="text-[11px] text-[#855E14] font-semibold">
                  Loading chunks...
                </span>
              )}
            </div>

            {!loadingDetail && (!doc.chunks || doc.chunks.length === 0) ? (
              <div className="rounded-xl border border-[#EFEAE0] bg-[#FAF8F3] p-6 text-center text-xs text-slate-500">
                No vector chunks available for this document.
              </div>
            ) : (
              <div className="space-y-2.5">
                {doc.chunks?.map((chunk) => (
                  <div
                    key={chunk._id}
                    className="rounded-xl border border-[#EAE3D2] bg-white p-3.5 space-y-1.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span className="font-bold text-[#855E14]">
                        CHUNK #{chunk.chunkIndex + 1}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-bold ${
                          chunk.isActive
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {chunk.isActive ? "Vector Active" : "Muted"}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                      {chunk.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          <button
            type="button"
            disabled={updatingStatus || !canToggleStatus}
            onClick={() => void handleToggle()}
            title={
              !canToggleStatus
                ? "Only successfully processed documents can be toggled"
                : undefined
            }
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-50"
          >
            <Power className="h-4 w-4 text-[#E0BE6B]" />
            {updatingStatus
              ? "Updating Vector Status..."
              : doc.status === "Active"
              ? "Deactivate in AI Chatbot"
              : "Activate in AI Chatbot"}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onEdit(doc)}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit / Re-Index
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(doc)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Permanently
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}