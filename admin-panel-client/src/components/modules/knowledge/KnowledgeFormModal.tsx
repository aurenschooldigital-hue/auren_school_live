"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  FileText,
  FileUp,
  Upload,
  X,
} from "lucide-react";
import {
  CreateKnowledgePayload,
  KnowledgeDocument,
  KnowledgeSourceType,
  KnowledgeStatus,
  UpdateKnowledgePayload,
} from "@/types/knowledgeTypes";
import UnsavedChangesModal from "@/components/ui/UnsavedChangesModal";

interface KnowledgeFormModalProps {
  open: boolean;
  initialData?: KnowledgeDocument | null;
  onClose: () => void;
  onSubmit: (
    payload: CreateKnowledgePayload | UpdateKnowledgePayload,
    isEdit: boolean
  ) => Promise<void>;
}

const MAX_FILE_BYTES = 10 * 1024 * 1024; // Matches backend 10MB limit

export default function KnowledgeFormModal({
  open,
  initialData,
  onClose,
  onSubmit,
}: KnowledgeFormModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEdit = Boolean(initialData);

  const initTitle = initialData?.title || "";
  const initDescription = initialData?.description || "";
  const initSourceType: KnowledgeSourceType = initialData?.sourceType || "PDF";
  const initContent = initialData?.content || "";
  const initStatus: KnowledgeStatus = initialData?.status || "Active";

  const [title, setTitle] = useState(initTitle);
  const [description, setDescription] = useState(initDescription);
  const [sourceType, setSourceType] = useState<KnowledgeSourceType>(initSourceType);
  const [content, setContent] = useState(initContent);
  const [status, setStatus] = useState<KnowledgeStatus>(initStatus);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [unsavedWarning, setUnsavedWarning] = useState(false);

  const isFormDirty = useMemo(() => {
    if (!isEdit) {
      return (
        title.trim().length > 0 ||
        description.trim().length > 0 ||
        content.trim().length > 0 ||
        selectedFile !== null
      );
    }

    return (
      title !== initTitle ||
      description !== initDescription ||
      sourceType !== initSourceType ||
      content !== initContent ||
      status !== initStatus ||
      selectedFile !== null
    );
  }, [
    isEdit,
    title,
    initTitle,
    description,
    initDescription,
    sourceType,
    initSourceType,
    content,
    initContent,
    status,
    initStatus,
    selectedFile,
  ]);

  if (!open) return null;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.toLowerCase().slice(file.name.lastIndexOf("."));
    if (sourceType === "PDF" && ext !== ".pdf") {
      setError("Selected source type is PDF. Please upload a .pdf file.");
      return;
    }
    if (sourceType === "DOCX" && ext !== ".docx") {
      setError("Selected source type is DOCX. Please upload a .docx file.");
      return;
    }
    if (ext !== ".pdf" && ext !== ".docx") {
      setError("Only .pdf and .docx files are allowed.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError("Document size must not exceed 10MB.");
      return;
    }

    setError("");
    setSelectedFile(file);
  };

  const handleSourceTypeChange = (nextType: KnowledgeSourceType) => {
    setSourceType(nextType);
    setSelectedFile(null);
    setError("");
  };

  const handleAttemptClose = () => {
    if (isFormDirty) {
      setUnsavedWarning(true);
    } else {
      onClose();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      return setError("Document title is required.");
    }

    if (sourceType === "TEXT" && !content.trim()) {
      return setError("Text content is required for TEXT knowledge entries.");
    }

    if (!isEdit && sourceType !== "TEXT" && !selectedFile) {
      return setError(`Please upload a ${sourceType} file.`);
    }

    if (
      isEdit &&
      sourceType !== "TEXT" &&
      sourceType !== initSourceType &&
      !selectedFile
    ) {
      return setError(
        `A new ${sourceType} file is required when changing source type.`
      );
    }

    if (isEdit && !isFormDirty) return;

    setSubmitting(true);
    try {
      if (!isEdit) {
        const createPayload: CreateKnowledgePayload = {
          title: title.trim(),
          description: description.trim(),
          sourceType,
          status,
          ...(sourceType === "TEXT"
            ? { content: content.trim() }
            : { file: selectedFile! }),
        };
        await onSubmit(createPayload, false);
      } else {
        // Smart diff payload so backend doesn't falsely require file re-upload on metadata edit
        const updatePayload: UpdateKnowledgePayload = {};

        if (title.trim() !== initTitle) updatePayload.title = title.trim();
        if (description.trim() !== initDescription) {
          updatePayload.description = description.trim();
        }
        if (status !== initStatus) updatePayload.status = status;
        if (sourceType !== initSourceType) {
          updatePayload.sourceType = sourceType;
        }
        if (sourceType === "TEXT" && content !== initContent) {
          updatePayload.content = content.trim();
        }
        if (sourceType !== "TEXT" && selectedFile) {
          updatePayload.file = selectedFile;
        }

        await onSubmit(updatePayload, true);
      }

      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to process knowledge document."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        onClick={handleAttemptClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[92vh] w-full max-w-xl flex-col rounded-2xl border border-[#E5DEC9] bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#EFEAE0] px-6 py-4">
            <div>
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
                {isEdit ? "Update & Re-Index" : "RAG Knowledge Ingestion"}
              </span>
              <h2 className="font-playfair text-xl font-bold text-[#0F1D36]">
                {isEdit ? "Edit Knowledge Document" : "Add Knowledge Source"}
              </h2>
            </div>
            <button
              type="button"
              onClick={handleAttemptClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 overflow-y-auto p-6 space-y-4"
          >
            {error && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Source Type Selector */}
            <div>
              <label className="block text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
                Knowledge Source Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["PDF", "DOCX", "TEXT"] as KnowledgeSourceType[]).map(
                  (type) => {
                    const active = sourceType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleSourceTypeChange(type)}
                        className={`rounded-lg py-2 text-xs font-bold transition ${
                          active
                            ? "bg-[#0F1D36] text-white shadow-sm"
                            : "border border-[#E5DEC9] bg-[#FAF8F3] text-slate-700 hover:bg-white"
                        }`}
                      >
                        {type === "TEXT" ? "Manual Text" : `${type} File`}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Document Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Admissions Policy & Fee Structure 2026-27"
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 px-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Short Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Summary of topics covered in this knowledge source..."
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 px-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* File Upload OR Manual Text */}
            {sourceType === "TEXT" ? (
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#0F1D36]">
                  Knowledge Content (Auto-Chunked for AI){" "}
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Paste school policies, timings, transport routes, curriculum FAQs..."
                  className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] p-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#0F1D36] block">
                  Upload {sourceType} Document{" "}
                  {!isEdit && <span className="text-red-500">*</span>}
                </label>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E5DEC9] bg-[#FAF8F3] p-5 text-center transition hover:border-[#C4A04B] hover:bg-white"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#855E14] mb-2">
                    {selectedFile ? (
                      <FileText className="h-5 w-5" />
                    ) : (
                      <FileUp className="h-5 w-5" />
                    )}
                  </div>

                  {selectedFile ? (
                    <div>
                      <p className="text-xs font-bold text-[#0F1D36]">
                        {selectedFile.name}
                      </p>
                      <p className="text-[11px] text-[#855E14] mt-0.5">
                        {(selectedFile.size / 1024).toFixed(1)} KB · Click to
                        replace
                      </p>
                    </div>
                  ) : isEdit && initialData?.fileName ? (
                    <div>
                      <p className="text-xs font-bold text-[#0F1D36]">
                        Current: {initialData.fileName}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Optional: Click to upload a new {sourceType} to re-index
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-bold text-[#0F1D36]">
                        Click to upload{" "}
                        <span className="text-[#A67F2E] underline">
                          {sourceType} file
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Supports {sourceType} up to 10MB
                      </p>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={sourceType === "PDF" ? ".pdf" : ".docx"}
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              </div>
            )}

            {/* Status */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#0F1D36]">
                Vector Search Availability
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as KnowledgeStatus)}
                className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2.5 px-3 text-xs font-semibold text-[#0F1D36] focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              >
                <option value="Active">Active (Included in AI Answers)</option>
                <option value="Inactive">Inactive (Muted from AI Search)</option>
              </select>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EFEAE0]">
              <button
                type="button"
                onClick={handleAttemptClose}
                className="rounded-lg border border-[#E5DEC9] px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || (isEdit && !isFormDirty)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1D36] px-5 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Upload className="h-3.5 w-3.5 text-[#E0BE6B]" />
                {submitting
                  ? "Generating Embeddings..."
                  : isEdit
                  ? "Update Knowledge"
                  : "Upload & Index"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <UnsavedChangesModal
        open={unsavedWarning}
        onStay={() => setUnsavedWarning(false)}
        onDiscard={() => {
          setUnsavedWarning(false);
          onClose();
        }}
        title="Discard Knowledge Changes?"
        description="You have unsaved knowledge source details. Leaving now will discard your changes."
      />
    </>
  );
}