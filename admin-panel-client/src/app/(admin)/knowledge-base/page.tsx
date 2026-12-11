"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bot,
  Eye,
  Pencil,
  Plus,
  Power,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import AdminFooter from "@/components/layout/AdminFooter";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import KnowledgeStats from "@/components/modules/knowledge/KnowledgeStats";
import KnowledgeInspectorDrawer from "@/components/modules/knowledge/KnowledgeInspectorDrawer";
import KnowledgeFormModal from "@/components/modules/knowledge/KnowledgeFormModal";
import ChatbotPlaygroundModal from "@/components/modules/knowledge/ChatbotPlaygroundModal";
import { knowledgeService } from "@/services/knowledgeService";
import { showToast } from "@/lib/toast";
import {
  CreateKnowledgePayload,
  KnowledgeDocument,
  KnowledgeDocumentDetail,
  KnowledgeSourceType,
  KnowledgeStatus,
  UpdateKnowledgePayload,
} from "@/types/knowledgeTypes";
import {
  formatFileSize,
  formatShortKnowledgeId,
  KNOWLEDGE_STATUS_META,
  PROCESSING_STATUS_META,
  SOURCE_TYPE_META,
} from "@/lib/knowledgeUtils";
import { formatDateTime } from "@/lib/enquiryUtils";

type SourceTab = "ALL" | KnowledgeSourceType;
const PAGE_SIZE = 10;

function KnowledgeBaseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inspectId = searchParams.get("id");
  const createParam = searchParams.get("create");

  const [documents, setDocuments] = useState<KnowledgeDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [sourceTab, setSourceTab] = useState<SourceTab>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const [activeDoc, setActiveDoc] = useState<KnowledgeDocumentDetail | null>(
    null
  );
  const [loadingDetail, setLoadingDetail] = useState(false);

const [formOpen, setFormOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<KnowledgeDocument | null>(null);
  const isFormOpen = formOpen || createParam === "true";
  const activeEditingDoc =
    createParam === "true" && !formOpen ? null : editingDoc;
  const [playgroundOpen, setPlaygroundOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<KnowledgeDocument | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  // Initial fetch
  useEffect(() => {
    let mounted = true;
    const initFetch = async () => {
      try {
        const res = await knowledgeService.getAll();
        if (!mounted) return;
        setDocuments(res.data || []);
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error
              ? err.message
              : "Failed to load knowledge documents";
          setError(msg);
          showToast(msg, "error");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    void initFetch();
    return () => {
      mounted = false;
    };
  }, []);

  const reloadDocuments = useCallback(async () => {
    setError("");
    try {
      const res = await knowledgeService.getAll();
      setDocuments(res.data || []);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to refresh knowledge base";
      setError(msg);
      showToast(msg, "error");
    }
  }, []);

  const openInspector = useCallback(async (doc: KnowledgeDocument) => {
    setActiveDoc({ ...doc, chunks: [] });
    setLoadingDetail(true);
    try {
      const res = await knowledgeService.getById(doc._id);
      if (res.data) setActiveDoc(res.data);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to load document chunks",
        "error"
      );
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  // Deep-link (?id=...)
  useEffect(() => {
    if (!inspectId) return;
    let mounted = true;
    const fetchDetail = async () => {
      try {
        const res = await knowledgeService.getById(inspectId);
        if (mounted && res.data) setActiveDoc(res.data);
      } catch {
        // Ignore if missing
      }
    };
    void fetchDetail();
    return () => {
      mounted = false;
    };
  }, [inspectId]);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      if (sourceTab !== "ALL" && doc.sourceType !== sourceTab) return false;
      if (statusFilter !== "ALL" && doc.status !== statusFilter) return false;
      if (q) {
        const haystack = [
          doc.title,
          doc.description,
          doc.fileName,
          doc.sourceType,
          formatShortKnowledgeId(doc._id),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [documents, sourceTab, statusFilter, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDocuments.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedDocs = filteredDocuments.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleStatusToggle = async (
    id: string,
    nextStatus: KnowledgeStatus
  ) => {
    try {
      await knowledgeService.updateStatus(id, nextStatus);
      showToast(
        `Knowledge source ${
          nextStatus === "Active" ? "activated" : "deactivated"
        } in AI Chatbot.`,
        "success"
      );
      if (activeDoc?._id === id) {
        const res = await knowledgeService.getById(id);
        if (res.data) setActiveDoc(res.data);
      }
      await reloadDocuments();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to update status",
        "error"
      );
    }
  };

  const handleFormSubmit = async (
    payload: CreateKnowledgePayload | UpdateKnowledgePayload,
    isEdit: boolean
  ) => {
    if (isEdit && editingDoc) {
      await knowledgeService.update(
        editingDoc._id,
        payload as UpdateKnowledgePayload
      );
      showToast("Knowledge document updated & re-indexed.", "success");
    } else {
      await knowledgeService.create(payload as CreateKnowledgePayload);
      showToast(
        "Knowledge document uploaded and vectorized successfully.",
        "success"
      );
    }
    await reloadDocuments();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await knowledgeService.remove(deleteTarget._id);
      if (activeDoc?._id === deleteTarget._id) setActiveDoc(null);
      setDeleteTarget(null);
      showToast(
        "Knowledge document and all vector chunks deleted permanently.",
        "success"
      );
      await reloadDocuments();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    } finally {
      setDeleting(false);
    }
  };

  const tabCounts = useMemo(() => {
    return {
      ALL: documents.length,
      PDF: documents.filter((d) => d.sourceType === "PDF").length,
      DOCX: documents.filter((d) => d.sourceType === "DOCX").length,
      TEXT: documents.filter((d) => d.sourceType === "TEXT").length,
    };
  }, [documents]);

  return (
    <div className="min-h-full">
      <TopHeader
        onCreateNew={() => {
          setEditingDoc(null);
          setFormOpen(true);
        }}
        createLabel="Add Knowledge"
      />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 space-y-5 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              AI Chatbot Knowledge Base
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Upload institutional PDFs, DOCX handbooks, or text briefs to
              generate 384-dimensional vector embeddings for the AUREN AI
              Assistant.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPlaygroundOpen(true)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#C4A04B] bg-[#FAF8F3] px-3.5 py-2.5 text-xs font-semibold text-[#855E14] hover:bg-white transition"
            >
              <Bot className="h-3.5 w-3.5" />
              Test AI Chatbot
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingDoc(null);
                setFormOpen(true);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] shadow-sm"
            >
              <Plus className="h-3.5 w-3.5 text-[#E0BE6B]" />
              Add Knowledge Source
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <KnowledgeStats documents={documents} />

        {/* Filter Toolbar */}
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search document title, filename, description, or #KDB ID..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] py-2.5 pl-10 pr-4 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 text-[11px] font-bold uppercase tracking-wider">
              <span className="text-slate-500">
                {filteredDocuments.length} SOURCES
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSourceTab("ALL");
                  setStatusFilter("ALL");
                  setCurrentPage(1);
                }}
                className="inline-flex items-center gap-1 text-[#A67F2E] hover:text-[#0F1D36]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] p-1.5 border border-[#EFEAE0]">
              {(["ALL", "PDF", "DOCX", "TEXT"] as SourceTab[]).map((tab) => {
                const active = sourceTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setSourceTab(tab);
                      setCurrentPage(1);
                    }}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-[#0F1D36] text-white"
                        : "text-slate-600 hover:bg-white"
                    }`}
                  >
                    <span>{tab === "ALL" ? "All Sources" : tab}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-[#C4A04B]/25 text-[#E0BE6B]"
                          : "bg-slate-200/70 text-slate-600"
                      }`}
                    >
                      {tabCounts[tab]}
                    </span>
                  </button>
                );
              })}
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="ALL">RAG Status: All</option>
              <option value="Active">Active in Chatbot</option>
              <option value="Inactive">Inactive / Muted</option>
            </select>
          </div>
        </div>

        {/* Table / Cards */}
        <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white">
          {/* Mobile View */}
          <div className="divide-y divide-[#EFEAE0] md:hidden">
            {loading ? (
              <p className="p-8 text-center text-xs text-slate-500">
                Loading knowledge base...
              </p>
            ) : paginatedDocs.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No knowledge sources found.
              </p>
            ) : (
              paginatedDocs.map((doc) => {
                const statusMeta = KNOWLEDGE_STATUS_META[doc.status];
                const sourceMeta = SOURCE_TYPE_META[doc.sourceType];
                return (
                  <div key={doc._id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span
                          className={`inline-block rounded border px-1.5 py-0.5 text-[9.5px] font-bold ${sourceMeta.badgeClass}`}
                        >
                          {doc.sourceType}
                        </span>
                        <h3
                          onClick={() => void openInspector(doc)}
                          className="mt-1 font-bold text-sm text-[#0F1D36] truncate cursor-pointer"
                        >
                          {doc.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {doc.totalChunks} chunks · {formatFileSize(doc.fileSize)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusMeta.pillClass}`}
                      >
                        {statusMeta.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#EFEAE0]">
                      <button
                        type="button"
                        onClick={() => void openInspector(doc)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Chunks
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingDoc(doc);
                          setFormOpen(true);
                        }}
                        className="rounded-lg border border-[#E5DEC9] p-1.5 text-slate-600"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(doc)}
                        className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEAE0] bg-[#FAF8F3]/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="px-5 py-3.5">Knowledge Source</th>
                  <th className="px-4 py-3.5">Format & Size</th>
                  <th className="px-4 py-3.5">Embeddings</th>
                  <th className="px-4 py-3.5">RAG Status</th>
                  <th className="px-4 py-3.5">Indexed On</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE6] text-sm">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      Loading AI knowledge sources...
                    </td>
                  </tr>
                ) : paginatedDocs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      No knowledge sources match your filters.
                    </td>
                  </tr>
                ) : (
                  paginatedDocs.map((doc) => {
                    const statusMeta = KNOWLEDGE_STATUS_META[doc.status];
                    const procMeta =
                      PROCESSING_STATUS_META[doc.processingStatus];
                    const sourceMeta = SOURCE_TYPE_META[doc.sourceType];
                    const { dateLabel, timeLabel } = formatDateTime(
                      doc.createdAt
                    );

                    return (
                      <tr key={doc._id} className="hover:bg-[#FAF8F3]/80">
                        <td className="px-5 py-4 max-w-xs">
                          <span className="text-[11px] font-bold text-[#A67F2E]">
                            {formatShortKnowledgeId(doc._id)}
                          </span>
                          <button
                            type="button"
                            onClick={() => void openInspector(doc)}
                            className="font-bold text-[#0F1D36] hover:text-[#855E14] truncate block text-left w-full"
                          >
                            {doc.title}
                          </button>
                          <p className="text-xs text-slate-500 truncate">
                            {doc.description || doc.fileName || "Direct text knowledge"}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-block rounded border px-2 py-0.5 text-[10.5px] font-bold ${sourceMeta.badgeClass}`}
                          >
                            {doc.sourceType}
                          </span>
                          <p className="mt-1 text-[11px] text-slate-500">
                            {formatFileSize(doc.fileSize)}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36]">
                            {doc.totalChunks} Chunks
                          </p>
                          <span
                            className={`mt-1 inline-block rounded border px-2 py-0.5 text-[10px] font-bold ${procMeta.pillClass}`}
                          >
                            {procMeta.label}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${statusMeta.pillClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                            />
                            {statusMeta.label}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36]">
                            {dateLabel}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {timeLabel}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void openInspector(doc)}
                              title="Inspect Chunks"
                              className="rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={doc.processingStatus !== "Completed"}
                              onClick={() =>
                                void handleStatusToggle(
                                  doc._id,
                                  doc.status === "Active"
                                    ? "Inactive"
                                    : "Active"
                                )
                              }
                              title={
                                doc.status === "Active"
                                  ? "Deactivate in RAG"
                                  : "Activate in RAG"
                              }
                              className="rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#855E14] disabled:opacity-30"
                            >
                              <Power className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingDoc(doc);
                                setFormOpen(true);
                              }}
                              title="Edit Document"
                              className="rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(doc)}
                              title="Delete Document"
                              className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={safePage}
            totalItems={filteredDocuments.length}
            pageSize={PAGE_SIZE}
            itemLabel="knowledge sources"
            variant="embedded"
            onPageChange={setCurrentPage}
          />
        </div>
      </main>

      <div className="px-4 sm:px-6 pb-6">
        <AdminFooter />
      </div>

      <KnowledgeInspectorDrawer
        document={activeDoc}
        loadingDetail={loadingDetail}
        onClose={() => setActiveDoc(null)}
        onEdit={(doc) => {
          setActiveDoc(null);
          setEditingDoc(doc);
          setFormOpen(true);
        }}
        onStatusToggle={handleStatusToggle}
        onDeleteRequest={(doc) => setDeleteTarget(doc)}
      />

    {isFormOpen && (
        <KnowledgeFormModal
          key={activeEditingDoc?._id || "create-knowledge"}
          open={isFormOpen}
          initialData={activeEditingDoc}
          onClose={() => {
            setFormOpen(false);
            setEditingDoc(null);
            if (createParam) {
              router.replace("/knowledge-base", { scroll: false });
            }
          }}
          onSubmit={handleFormSubmit}
        />
      )}

      <ChatbotPlaygroundModal
        open={playgroundOpen}
        onClose={() => setPlaygroundOpen(false)}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Knowledge Document"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title}" and wipe all ${deleteTarget?.totalChunks || 0} indexed vector chunks from MongoDB?`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}

export default function KnowledgeBasePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading AI Knowledge Base...
        </div>
      }
    >
      <KnowledgeBaseContent />
    </Suspense>
  );
}