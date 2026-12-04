"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { Pencil, Power, Trash2 } from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import AdminFooter from "@/components/layout/AdminFooter";
import ConfirmModal from "@/components/ui/ConfirmModal";
import PopupConfigEditor from "@/components/modules/promotional-popup/PopupConfigEditor";
import { promotionalPopupService } from "@/services/promotionalPopupService";
import {
  PromotionalPopup,
  SavePromotionalPopupPayload,
} from "@/types/promotionalPopupTypes";
import { computeLiveState } from "@/lib/promotionalPopupUtils";
import { formatDateTime } from "@/lib/enquiryUtils";
import { showToast } from "@/lib/toast";

function PromotionalPopupContent() {
  const [popups, setPopups] = useState<PromotionalPopup[]>([]);
  const [editingPopup, setEditingPopup] = useState<PromotionalPopup | null>(
    null
  );
  const [formResetKey, setFormResetKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<PromotionalPopup | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  // Initial load — keeps top form empty (Create Mode) by default
  useEffect(() => {
    let mounted = true;
    const initFetch = async () => {
      try {
        const res = await promotionalPopupService.getAll();
        if (!mounted) return;
        setPopups(res.data || []);
      } catch (err) {
        if (mounted) {
          showToast(
            err instanceof Error
              ? err.message
              : "Failed to load promotional popups",
            "error"
          );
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

  const reloadPopups = useCallback(async () => {
    const res = await promotionalPopupService.getAll();
    setPopups(res.data || []);
  }, []);

  const clearToEmptyForm = useCallback(() => {
    setEditingPopup(null);
    setFormResetKey((prev) => prev + 1);
  }, []);

  // Once saved (Create or Update), clear top form back to empty
  const handleSave = async (
    payload: SavePromotionalPopupPayload,
    existingId?: string
  ) => {
    const res = existingId
      ? await promotionalPopupService.update(existingId, payload)
      : await promotionalPopupService.create(payload);

    showToast(
      res.message || "Promotional popup saved successfully",
      "success"
    );

    clearToEmptyForm();
    await reloadPopups();
  };

  const handleEditClick = (popup: PromotionalPopup) => {
    setEditingPopup(popup);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickActivate = async (popup: PromotionalPopup) => {
    try {
      const res = await promotionalPopupService.updateStatus(popup._id, {
        isActive: !popup.isActive,
      });
      showToast(
        !popup.isActive
          ? `"${popup.name}" activated`
          : `"${popup.name}" paused`,
        "success"
      );

      // Keep editingPopup in sync if user is currently editing this exact record
      if (editingPopup?._id === popup._id && res.data) {
        setEditingPopup(res.data);
      }

      await reloadPopups();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to toggle popup",
        "error"
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await promotionalPopupService.remove(deleteTarget._id);
      const deletedId = deleteTarget._id;
      setDeleteTarget(null);
      showToast("Promotional popup deleted permanently", "success");

      if (editingPopup?._id === deletedId) {
        clearToEmptyForm();
      }

      await reloadPopups();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to delete popup",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-full">
      <TopHeader
        onCreateNew={() => {
          clearToEmptyForm();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        createLabel="New Popup"
      />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 space-y-6">
        {loading ? (
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-12 text-center text-xs font-semibold text-slate-500">
            Loading Promotional Popup Management...
          </div>
        ) : (
          <PopupConfigEditor
            key={
              editingPopup
                ? `edit-${editingPopup._id}-${editingPopup.updatedAt}`
                : `create-${formResetKey}`
            }
            initialData={editingPopup}
            onSave={handleSave}
            onCancelEdit={clearToEmptyForm}
            onDeleteRequest={(p: PromotionalPopup) => setDeleteTarget(p)}
          />
        )}

        {/* Saved Popup Campaigns List */}
        {!loading && (
          <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3.5">
              <div>
                <h3 className="font-playfair text-base font-bold text-[#0F1D36]">
                  Saved Popup Campaigns ({popups.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Manage status or click Edit to modify an existing promotional
                  banner above.
                </p>
              </div>
            </div>

            {popups.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No promotional campaigns saved yet. Configure and publish one
                above.
              </p>
            ) : (
              <div className="divide-y divide-[#F3EFE6]">
                {popups.map((item) => {
                  const isEditing = editingPopup?._id === item._id;
                  const state = computeLiveState({
                    status: item.status,
                    isActive: item.isActive,
                    startDate: item.startDate || "",
                    endDate: item.endDate || "",
                  });
                  const { dateLabel } = formatDateTime(item.updatedAt);

                  return (
                    <div
                      key={item._id}
                      className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 transition ${
                        isEditing ? "bg-[#FAF8F3]" : "hover:bg-[#FAF8F3]/60"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.artwork.url}
                          alt={item.name}
                          className="h-11 w-11 shrink-0 rounded-lg border border-[#E5DEC9] object-cover bg-white"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-xs sm:text-sm font-bold text-[#0F1D36] truncate">
                              {item.name}
                            </p>
                            {isEditing && (
                              <span className="rounded bg-[#0F1D36] px-1.5 py-0.5 text-[9px] font-bold text-[#E0BE6B]">
                                EDITING
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 truncate">
                            {item.destinationUrl || "No destination link"} ·
                            Updated {dateLabel}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${state.pillClass}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${state.dotClass}`}
                          />
                          {state.label}
                        </span>

                        {/* Pause / Activate Button */}
                        <button
                          type="button"
                          onClick={() => void handleQuickActivate(item)}
                          title={
                            item.isActive ? "Pause Popup" : "Activate Popup"
                          }
                          aria-label={
                            item.isActive ? "Pause Popup" : "Activate Popup"
                          }
                          className="rounded-lg border border-[#E5DEC9] bg-white p-1.5 text-slate-600 hover:border-[#C4A04B] hover:text-[#0F1D36]"
                        >
                          <Power className="h-3.5 w-3.5" />
                        </button>

                        {/* Edit Button right next to Pause */}
                        <button
                          type="button"
                          onClick={() => handleEditClick(item)}
                          title="Edit Campaign"
                          aria-label="Edit Campaign"
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                            isEditing
                              ? "border-[#0F1D36] bg-[#0F1D36] text-white"
                              : "border-[#E5DEC9] bg-white text-[#0F1D36] hover:border-[#C4A04B]"
                          }`}
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </button>

                        {/* Delete Button */}
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Delete Campaign"
                          aria-label="Delete Campaign"
                          className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      <div className="px-4 sm:px-6 pb-6 mt-6">
        <AdminFooter />
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Promotional Popup"
        description={`Are you sure you want to permanently delete "${
          deleteTarget?.name || ""
        }" and remove its artwork from Cloudinary?`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}

export default function PromotionalPopupPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading Promotional Popup Management...
        </div>
      }
    >
      <PromotionalPopupContent />
    </Suspense>
  );
}