"use client";

import React from "react";
import {
  CheckCircle2,
  Clock,
  FileCheck,
  FileText,
  UserCheck,
} from "lucide-react";
import { JobApplication } from "@/types/applicationTypes";

export default function ApplicationStats({
  applications,
}: {
  applications: JobApplication[];
}) {
  const totalReceived = applications.length;
  const underReview = applications.filter((a) =>
    ["Applied", "Under_Review"].includes(a.status)
  ).length;
  const scheduled = applications.filter((a) =>
    ["Shortlisted", "Interview_Scheduled", "Interviewed"].includes(a.status)
  ).length;
  const finalStage = applications.filter((a) =>
    ["Offered", "Hired"].includes(a.status)
  ).length;
  const clearedVetting = applications.filter(
    (a) => a.safeguardingStatus === "Verified"
  ).length;

  const vettingPercent =
    totalReceived > 0
      ? Math.round((clearedVetting / totalReceived) * 100)
      : 100;

  const cards = [
    {
      label: "TOTAL DOSSIERS",
      value: totalReceived,
      tag: "Received",
      sub: "Across all active cycles",
      foot: "Candidate Pipeline",
      highlight: false,
      icon: FileText,
    },
    {
      label: "IN ACTIVE REVIEW",
      value: underReview,
      tag: "Under Review",
      sub: "Awaiting search chair triage",
      foot: "Faculty Committees",
      highlight: false,
      icon: UserCheck,
    },
    {
      label: "INTERVIEW & DEMO",
      value: scheduled,
      tag: "Scheduled",
      sub: "Atelier & board observation",
      foot: "Campus Visits Wave",
      highlight: scheduled > 0,
      icon: Clock,
    },
    {
      label: "OFFERS EXTENDED",
      value: finalStage,
      tag: "Final Stage",
      sub: "Pending rectorate seal",
      foot: "Confirmed / In Review",
      highlight: false,
      icon: CheckCircle2,
    },
    {
      label: "COMPLIANCE & VETTING",
      value: `${vettingPercent}%`,
      tag: "Cleared",
      sub: `${clearedVetting} candidates verified`,
      foot: "Safeguarding Level 3",
      highlight: false,
      icon: FileCheck,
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