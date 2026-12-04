"use client";

import React from "react";
import {
  Briefcase,
  Building2,
  Clock,
  FileText,
  Radio,
} from "lucide-react";
import { JobOpeningSummary } from "@/types/jobTypes";

export default function JobStats({ summary }: { summary: JobOpeningSummary }) {
  const {
    activeOpenings,
    applications,
    closingSoon,
    recruitingDepartments,
    portalAndFeeds,
  } = summary;

  const portalPercent =
    portalAndFeeds.publicPortal.totalPublished > 0
      ? Math.round(
          (portalAndFeeds.publicPortal.enabled /
            portalAndFeeds.publicPortal.totalPublished) *
            100
        )
      : 0;

  const firstClosing = closingSoon.openings[0];

  const cards = [
    {
      label: "ACTIVE OPENINGS",
      value: activeOpenings.total,
      tag: "Published",
      sub: `${activeOpenings.academic} Academic · ${activeOpenings.leadership} Leadership`,
      foot: "Authorized Requisitions",
      highlight: false,
      icon: Briefcase,
    },
    {
      label: "APPLICATIONS",
      value: applications.total,
      tag: "Dossiers",
      sub: `+${applications.receivedThisWeek} Received This Week`,
      foot: `${applications.screenedPercentage}% Shortlisted / Screened`,
      highlight: false,
      icon: FileText,
    },
    {
      label: "CLOSING SOON",
      value: closingSoon.total,
      tag: "Urgencies",
      sub: firstClosing
        ? `${firstClosing.jobTitle}`
        : "No openings closing within 7 days",
      foot:
        closingSoon.total > 0
          ? "Closes within 7 days"
          : "All deadlines comfortable",
      highlight: closingSoon.total > 0,
      icon: Clock,
    },
    {
      label: "RECRUITING DEPTS",
      value: recruitingDepartments.total,
      tag: "Divisions",
      sub:
        recruitingDepartments.departments.slice(0, 3).join(", ") ||
        "No active divisions",
      foot: "Faculty Search Active",
      highlight: false,
      icon: Building2,
    },
    {
      label: "PORTAL & FEEDS",
      value: `${portalPercent}%`,
      tag: "Active",
      sub: `TES (${portalAndFeeds.tesGlobal.enabled}) · LinkedIn (${portalAndFeeds.linkedinEducation.enabled})`,
      foot: `${portalAndFeeds.publicPortal.enabled}/${portalAndFeeds.publicPortal.totalPublished} Public Portal Live`,
      highlight: false,
      icon: Radio,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`rounded-xl p-4 shadow-2xs transition ${
              card.highlight
                ? "border-2 border-[#C4A04B] bg-[#FAF6EB]"
                : "border border-[#E5DEC9] bg-white"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-[0.12em] text-[#6B7A99]">
                {card.label}
              </span>
              <div className="rounded-lg border border-[#EEE8D8] bg-[#FAF8F3] p-1.5 text-slate-600">
                <Icon className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {card.value}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {card.tag}
              </span>
            </div>

            <p className="mt-1 text-[11.5px] font-medium text-[#855E14] truncate">
              {card.sub}
            </p>
            <p className="mt-2 border-t border-[#F0EAE0] pt-2 text-[10.5px] text-slate-500 truncate">
              {card.foot}
            </p>
          </div>
        );
      })}
    </div>
  );
}