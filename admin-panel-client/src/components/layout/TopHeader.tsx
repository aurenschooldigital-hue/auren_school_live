"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  Bot,
  Briefcase,
  ChevronDown,
  ExternalLink,
  Image as ImageIcon,
  Mail,
  Megaphone,
  MessageSquare,
  Newspaper,
  Plus,
} from "lucide-react";
import { useNotifications } from "@/context/NotificationContext";
import GlobalSearchBar from "@/components/layout/GlobalSearchBar";

interface TopHeaderProps {
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  onCreateNew?: () => void;
  createLabel?: string;
}

const GLOBAL_CREATE_ITEMS = [
  {
    label: "Admissions Enquiry",
    sub: "Log an offline student enquiry",
    href: "/enquiries?create=true",
    icon: Mail,
    iconBg: "bg-[#FEF3C7] text-[#855E14]",
  },
  {
    label: "Contact Consultation",
    sub: "Log a parent discovery request",
    href: "/contacts?create=true",
    icon: MessageSquare,
    iconBg: "bg-emerald-50 text-emerald-700",
  },
  {
    label: "News & Event Chronicle",
    sub: "Publish campus event or press story",
    href: "/news-events?create=true",
    icon: Newspaper,
    iconBg: "bg-sky-50 text-sky-700",
  },
  {
    label: "Gallery Collection",
    sub: "Upload campus media album",
    href: "/gallery?create=true",
    icon: ImageIcon,
    iconBg: "bg-amber-50 text-amber-700",
  },
  {
    label: "Promotional Popup",
    sub: "Configure 500×500px website banner",
    href: "/promotional-popup",
    icon: Megaphone,
    iconBg: "bg-rose-50 text-rose-700",
  },
  {
    label: "Job Opening",
    sub: "Publish faculty or staff vacancy",
    href: "/careers/jobs?create=true",
    icon: Briefcase,
    iconBg: "bg-indigo-50 text-indigo-700",
  },
  {
    label: "AI Knowledge Source",
    sub: "Upload PDF, DOCX, or Text for RAG",
    href: "/knowledge-base?create=true",
    icon: Bot,
    iconBg: "bg-slate-100 text-[#0F1D36]",
  },
];

export default function TopHeader(props: TopHeaderProps) {
  void props; // Keeps backward compatibility with existing page calls
  const router = useRouter();
  const { unreadCount, openDrawer } = useNotifications();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "/";

  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setCreateMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCreateMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectCreate = (href: string) => {
    setCreateMenuOpen(false);
    router.push(href);
  };

  return (
    <header className="hidden lg:flex sticky top-0 z-30 h-20 shrink-0 items-center justify-between border-b border-[#EAE4D5] bg-white px-6 shadow-[0_1px_2px_rgba(15,29,54,0.03)]">
      <div className="text-xs font-semibold tracking-[0.14em] text-[#7A8499] uppercase">
        AUREN ADMIN
      </div>

      <div className="flex items-center gap-3">
        {/* Global Search */}
        <GlobalSearchBar />

        {/* Notifications */}
        <button
          type="button"
          onClick={openDrawer}
          title="Notifications"
          aria-label="Open notifications"
          className="relative rounded-lg border border-[#E5DEC9] bg-white p-2 text-slate-600 hover:border-[#C4A04B] hover:text-[#0F1D36] transition"
        >
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9.5px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>

        {/* View Website */}
        <a
          href={siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B] transition"
        >
          View Website
          <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
        </a>

        {/* Global "+ Create New v" Dropdown */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setCreateMenuOpen((prev) => !prev)}
            aria-expanded={createMenuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#192C4F] transition shadow-sm"
          >
            <Plus className="h-3.5 w-3.5 text-[#E0BE6B]" />
            <span>Create New</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-slate-300 transition-transform duration-200 ${
                createMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {createMenuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-[#E5DEC9] bg-white shadow-2xl"
            >
              <div className="border-b border-[#EFEAE0] bg-[#FAF8F3] px-3.5 py-2.5">
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#855E14] uppercase">
                  Quick Create Across CMS
                </p>
              </div>

              <div className="max-h-[380px] overflow-y-auto p-1.5 space-y-0.5">
                {GLOBAL_CREATE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectCreate(item.href)}
                      className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left hover:bg-[#FAF8F3] transition"
                    >
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#0F1D36] truncate">
                          {item.label}
                        </p>
                        <p className="text-[10.5px] text-slate-500 truncate">
                          {item.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}