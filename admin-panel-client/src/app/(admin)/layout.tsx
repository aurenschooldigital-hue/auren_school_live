"use client";

import React, { useEffect, useState } from "react";
import { Bell, Menu } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import NotificationDrawer from "@/components/layout/NotificationDrawer";
import { useAuth } from "@/context/AuthContext";
import {
  NotificationProvider,
  useNotifications,
} from "@/context/NotificationContext";
import { enquiryService } from "@/services/enquiryService";
import { contactService } from "@/services/contactService";

function AdminShell({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth();
  const { unreadCount, openDrawer } = useNotifications();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newEnquiriesCount, setNewEnquiriesCount] = useState(0);
  const [newContactsCount, setNewContactsCount] = useState(0);

useEffect(() => {
    let mounted = true;
    const loadCounts = async () => {
      try {
        const [enqRes, contactRes] = await Promise.allSettled([
          enquiryService.getAll({ paginate: false }),
          contactService.getAll({ paginate: false }),
        ]);

        if (!mounted) return;

        if (enqRes.status === "fulfilled" && enqRes.value.summary) {
          setNewEnquiriesCount(enqRes.value.summary.newUnreviewed || 0);
        }

        if (contactRes.status === "fulfilled" && contactRes.value.summary) {
          setNewContactsCount(contactRes.value.summary.pending || 0);
        }
      } catch {
        // Silent fallback for badges
      }
    };

    void loadCounts();

    const handleRefreshCounts = (e: Event) => {
      const custom = e as CustomEvent<{ contacts?: number; enquiries?: number }>;
      if (typeof custom.detail?.contacts === "number") {
        setNewContactsCount(custom.detail.contacts);
      }
      if (typeof custom.detail?.enquiries === "number") {
        setNewEnquiriesCount(custom.detail.enquiries);
      }
      if (
        custom.detail?.contacts === undefined &&
        custom.detail?.enquiries === undefined
      ) {
        void loadCounts();
      }
    };

    window.addEventListener("auren:refresh-counts", handleRefreshCounts);

    return () => {
      mounted = false;
      window.removeEventListener("auren:refresh-counts", handleRefreshCounts);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#C4A04B] border-t-transparent" />
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Loading Auren ADMIN PANEL...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FAF8F3]">
      <Sidebar
        newEnquiriesCount={newEnquiriesCount}
        newContactsCount={newContactsCount}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Fixed Mobile Topbar */}
        <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#0F1D36] px-4 py-3 text-white lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg p-1.5 hover:bg-white/10"
          >
            <Menu className="h-5 w-5 text-[#E0BE6B]" />
            <span className="font-playfair text-base font-bold tracking-wide">
              AUREN ADMIN PANEL
            </span>
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open notifications"
            className="relative rounded-lg p-2 text-slate-200 hover:bg-white/10"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex-1">{children}</div>
      </div>

      <NotificationDrawer />
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NotificationProvider>
      <AdminShell>{children}</AdminShell>
    </NotificationProvider>
  );
}