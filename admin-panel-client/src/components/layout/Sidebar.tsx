"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  LogOut,
  Mail,
  MessageSquare,
  Newspaper,
  X,
  Bot,
  Megaphone
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import ConfirmModal from "@/components/ui/ConfirmModal";
import logoSvg from "@/assets/Auren.svg";
import logoRoundSvg from "@/assets/Logo.svg";

interface SidebarProps {
  newEnquiriesCount?: number;
  newContactsCount?: number;
  activeJobsCount?: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function Sidebar({
  newEnquiriesCount = 0,
  newContactsCount = 0,
  activeJobsCount = 0,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  const isMini = collapsed && !mobileOpen;

  const navSections = [
    {
      title: "OVERVIEW",
      items: [
        {
          label: "Dashboard",
          href: "/dashboard",
          icon: LayoutGrid,
          ready: true,
        },
      ],
    },
    {
      title: "ADMISSIONS",
      items: [
        {
          label: "Enquiries",
          href: "/enquiries",
          icon: Mail,
          badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} New` : undefined,
          badgeGold: true,
          ready: true,
        },
        {
          label: "Contact Requests",
          href: "/contacts",
          icon: MessageSquare,
          badge: newContactsCount > 0 ? `${newContactsCount} New` : undefined,
          badgeGold: true,
          ready: true,
        },
      ],
    },
    {
      title: "WEBSITE CMS",
      items: [
        {
          label: "News & Events",
          href: "/news-events",
          icon: Newspaper,
          ready: true,
        },
        {
          label: "Gallery & Media",
          href: "/gallery",
          icon: ImageIcon,
          ready: true,
        },
         {
          label: "Promotional Popup",
          href: "/promotional-popup",
          icon: Megaphone,
          ready: true,
        },
      ],
    },
    {
      title: "CAREERS",
      items: [
        {
          label: "Job Openings",
          href: "/careers/jobs",
          icon: Briefcase,
          badge: activeJobsCount > 0 ? `${activeJobsCount} Active` : undefined,
          badgeGold: false,
          ready: true,
        },
        {
          label: "Applications",
          href: "/careers/applications",
          icon: FileText,
          ready: true,
        },
      ],
    },
    {
      title: "AI ASSISTANT",
      items: [
        {
          label: "AI Knowledge Base",
          href: "/knowledge-base",
          icon: Bot,
          ready: true,
        },
      ],
    },

  ];

  const handleConfirmLogout = () => {
    setLogoutConfirmOpen(false);
    logout();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-screen shrink-0 flex-col bg-[#0F1D36] text-white transition-all duration-300 border-r border-white/10 select-none lg:sticky lg:top-0 lg:z-40",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          isMini ? "w-[80px]" : "w-[260px]"
        )}
      >
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden lg:flex absolute -right-3.5 top-[26px] z-40 h-7 w-7 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#0F1D36] shadow-md hover:border-[#C4A04B] hover:bg-[#FAF8F3] transition"
        >
          {collapsed ? (
            <ChevronsRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronsLeft className="h-3.5 w-3.5" />
          )}
        </button>

        {/* Brand Header */}
        <div
          className={cn(
            "flex h-20 shrink-0 items-center border-b border-white/10",
            isMini ? "justify-center px-2" : "justify-between px-4"
          )}
        >
          <Link
            href="/dashboard"
            onClick={onCloseMobile}
            className={cn(
              "flex items-center overflow-hidden",
              isMini ? "justify-center" : "gap-3"
            )}
          >
            <Image
              src={logoSvg}
              alt="Auren Logo"
              width={100}
              height={100}
              className="h-10 w-10 shrink-0 object-contain"
              priority
            />

            {!isMini && (
              <div className="leading-tight">
                <div className="font-playfair text-[20px] font-bold tracking-wide text-white pb-1">
                  AUREN
                </div>
                <div className="text-[10px] font-semibold tracking-[0.22em] text-[#C4A04B]">
                  ADMIN PANEL
                </div>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav
          className={cn(
            "flex-1 overflow-y-auto py-5",
            isMini ? "px-2 space-y-4" : "px-3 space-y-6"
          )}
        >
          {navSections.map((section, idx) => (
            <div key={section.title}>
              {!isMini ? (
                <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.16em] text-[#6B7A99]">
                  {section.title}
                </p>
              ) : (
                idx > 0 && <div className="mx-auto mb-3 h-px w-7 bg-white/10" />
              )}

              <ul className="space-y-1.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onCloseMobile}
                        title={isMini ? item.label : undefined}
                        className={cn(
                          "group flex items-center transition-all",
                          isMini
                            ? "mx-auto h-11 w-11 justify-center rounded-xl"
                            : "justify-between rounded-lg px-3 py-2.5 text-[13.5px] font-medium",
                          isActive
                            ? isMini
                              ? "bg-white/15 text-[#E0BE6B] ring-1 ring-[#C4A04B]/60 shadow-sm"
                              : "bg-white/10 text-white shadow-sm border-l-2 border-[#C4A04B]"
                            : "text-slate-300 hover:bg-white/8 hover:text-white",
                          !item.ready && !isActive && "opacity-65"
                        )}
                      >
                        <span
                          className={cn(
                            "flex items-center min-w-0",
                            isMini ? "justify-center" : "gap-3"
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-[18px] w-[18px] shrink-0",
                              isActive
                                ? "text-[#C4A04B]"
                                : "text-slate-400 group-hover:text-white"
                            )}
                          />
                          {!isMini && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </span>

                        {!isMini && item.badge && (
                          <span
                            className={cn(
                              "ml-2 shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                              item.badgeGold
                                ? "bg-[#C4A04B]/20 text-[#E0BE6B]"
                                : "bg-white/10 text-slate-300"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom Profile & Sign Out (Click navigates to /profile) */}
        <div
          className={cn(
            "border-t border-white/10",
            isMini ? "p-3" : "p-3.5"
          )}
        >
          <div
            className={cn(
              "flex items-center",
              isMini
                ? "flex-col justify-center gap-3"
                : "justify-between gap-2"
            )}
          >
            <Link
              href="/profile"
              onClick={onCloseMobile}
              title={isMini ? "My Profile" : undefined}
              className={cn(
                "group flex items-center min-w-0 rounded-lg p-1 transition hover:bg-white/5",
                isMini ? "justify-center" : "gap-3 flex-1"
              )}
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C4A04B]/60 bg-white shadow-sm group-hover:ring-2 group-hover:ring-[#C4A04B]/50 transition">
                <Image
                  src={logoRoundSvg}
                  alt="Auren Emblem"
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                  priority
                />
              </div>

              {!isMini && (
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-white group-hover:text-[#E0BE6B] transition">
                    {user?.username || "Dr. S. Ramanathan"}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">
                    {user?.role === "owner" ? "Super Administrator" : "Admin"}
                  </p>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setLogoutConfirmOpen(true)}
              title="Logout"
              aria-label="Logout"
              className="rounded-lg p-2 text-slate-400 hover:bg-red-500/15 hover:text-red-300 transition shrink-0"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <ConfirmModal
        open={logoutConfirmOpen}
        title="Confirm Sign Out"
        description="Are you sure you want to sign out of Auren Website CMS? You will need to sign in again to manage admissions and content."
        confirmLabel="Yes, Sign Out"
        variant="primary"
        onCancel={() => setLogoutConfirmOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
}