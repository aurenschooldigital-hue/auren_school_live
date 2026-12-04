"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  BellRing,
  CheckCheck,
  Mail,
  Trash2,
  X,
} from "lucide-react";
import { useNotifications } from "@/context/NotificationContext";
import { formatDateTime } from "@/lib/enquiryUtils";
import { showToast } from "@/lib/toast";
import ConfirmModal from "@/components/ui/ConfirmModal";

export default function NotificationDrawer() {
  const router = useRouter();
  const {
    notifications,
    unreadCount,
    drawerOpen,
    pushEnabled,
    liveAlert,
    closeDrawer,
    dismissAlert,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAllNotifications,
    enablePushNotifications,
  } = useNotifications();

  const [clearConfirmOpen, setClearConfirmOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !clearConfirmOpen) {
        closeDrawer();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen, closeDrawer, clearConfirmOpen]);

  const handleOpenItem = async (
    id: string,
    actionUrl: string,
    isRead: boolean
  ) => {
    if (!isRead) await markAsRead(id);
    closeDrawer();
    router.push(actionUrl || "/enquiries");
  };

  const handleConfirmClearAll = async () => {
    setClearing(true);
    try {
      await clearAllNotifications();
      setClearConfirmOpen(false);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to clear notifications",
        "error"
      );
    } finally {
      setClearing(false);
    }
  };

  return (
    <>
      {liveAlert && (
        <div className="fixed bottom-5 right-5 z-[55] w-80 rounded-xl border border-[#C4A04B] bg-[#0F1D36] p-4 text-white shadow-2xl">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#E0BE6B]">
              <BellRing className="h-4 w-4" />
              <span>{liveAlert.title}</span>
            </div>
            <button
              type="button"
              onClick={dismissAlert}
              className="text-slate-400 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 text-xs text-slate-200">{liveAlert.message}</p>
        </div>
      )}

      {drawerOpen && (
        <div
          onClick={closeDrawer}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full sm:max-w-[420px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
          >
            <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Bell className="h-4 w-4 text-[#855E14]" />
                <h2 className="font-playfair text-lg font-bold text-[#0F1D36]">
                  Notifications
                </h2>
                {unreadCount > 0 && (
                  <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-bold text-[#855E14]">
                    {unreadCount} New
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close notifications"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Push + Mark Read + Clear All Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3">
              {!pushEnabled ? (
                <button
                  type="button"
                  onClick={() => void enablePushNotifications()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1D36] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#192C4F]"
                >
                  <BellRing className="h-3.5 w-3.5 text-[#E0BE6B]" />
                  Enable Push Alerts
                </button>
              ) : (
                <span className="text-[11px] font-semibold text-emerald-700">
                  ● Browser Push Active
                </span>
              )}

              <div className="flex items-center gap-3">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => void markAllAsRead()}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#855E14] hover:underline"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    Mark all read
                  </button>
                )}

                {notifications.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setClearConfirmOpen(true)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear all
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain divide-y divide-[#F3EFE6]">
              {notifications.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-500">
                  No notifications yet. Live updates will appear here instantly.
                </div>
              ) : (
                notifications.map((item) => {
                  const { dateLabel, timeLabel } = formatDateTime(item.createdAt);
                  return (
                    <div
                      key={item._id}
                      className={`p-4 transition hover:bg-[#FAF8F3] ${
                        !item.isRead ? "bg-[#FAF8F3]/80" : "bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            void handleOpenItem(
                              item._id,
                              item.actionUrl,
                              item.isRead
                            )
                          }
                          className="flex items-start gap-3 text-left flex-1 min-w-0"
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F1D36] text-[#E0BE6B]">
                            <Mail className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-bold text-[#0F1D36] truncate">
                                {item.title}
                              </p>
                              {!item.isRead && (
                                <span className="h-2 w-2 shrink-0 rounded-full bg-[#C4A04B]" />
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">
                              {item.message}
                            </p>
                            <p className="mt-1 text-[10.5px] text-slate-400">
                              {dateLabel} · {timeLabel}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => void deleteNotification(item._id)}
                          aria-label="Delete notification"
                          className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={clearConfirmOpen}
        title="Clear All Notifications"
        description="Are you sure you want to permanently clear all notifications? This will remove every notification from the database."
        confirmLabel="Yes, Clear All"
        isLoading={clearing}
        onCancel={() => setClearConfirmOpen(false)}
        onConfirm={() => void handleConfirmClearAll()}
      />
    </>
  );
}