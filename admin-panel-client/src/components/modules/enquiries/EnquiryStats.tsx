"use client";

import React from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Inbox,
} from "lucide-react";
import { EnquirySummary } from "@/types/enquiryTypes";

export default function EnquiryStats({ summary }: { summary: EnquirySummary }) {
  const conversionRate =
    summary.totalIntake > 0
      ? Math.round((summary.enrollmentReady / summary.totalIntake) * 100)
      : 0;

  const cards = [
    {
      label: "TOTAL ENQUIRIES",
      value: summary.totalIntake,
      tag: "Lodged",
      sub: `${summary.newUnreviewed} new unreviewed`,
      progress: 100,
      barColor: "bg-[#0F1D36]",
      tagColor: "text-slate-600",
      highlight: false,
      icon: Inbox,
    },
    {
      label: "UNDER REVIEW",
      value: summary.underReview,
      tag: "In Progress",
      sub: `${summary.underReviewPercentage}% of total intake`,
      progress: summary.underReviewPercentage,
      barColor: "bg-[#C4A04B]",
      tagColor: "text-slate-600",
      highlight: false,
      icon: Clock,
    },
    {
      label: "TOUR REQUESTS",
      value: summary.visitScheduled,
      tag: "Scheduled",
      sub: `${summary.visitScheduledPercentage}% guided campus walk`,
      progress: summary.visitScheduledPercentage,
      barColor: "bg-[#C4A04B]",
      tagColor: "text-[#A67F2E]",
      highlight: true,
      actionBadge: summary.visitScheduled > 0 ? "ACTION REQ" : undefined,
      icon: Flag,
    },
    {
      label: "NEW SUBMISSIONS",
      value: summary.newUnreviewed,
      tag: "Unreviewed",
      sub: "Awaiting initial triage",
      progress:
        summary.totalIntake > 0
          ? Math.round((summary.newUnreviewed / summary.totalIntake) * 100)
          : 0,
      barColor: "bg-[#0F1D36]",
      tagColor: "text-slate-600",
      highlight: false,
      icon: ClipboardCheck,
    },
    {
      label: "CONVERTED",
      value: summary.enrollmentReady,
      tag: `${conversionRate}% Rate`,
      sub: "Verified & enrolled dossiers",
      progress: conversionRate,
      barColor: "bg-emerald-600",
      tagColor: "text-emerald-700",
      highlight: false,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`rounded-xl bg-white p-4 shadow-2xs ${
              card.highlight
                ? "border-2 border-[#C4A04B]"
                : "border border-[#E5DEC9]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold tracking-[0.12em] text-[#6B7A99]">
                  {card.label}
                </span>
                {card.actionBadge && (
                  <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold text-[#A67F2E]">
                    {card.actionBadge}
                  </span>
                )}
              </div>
              <div className="rounded-lg border border-[#EEE8D8] bg-[#FAF8F3] p-1.5 text-slate-600">
                <Icon className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {card.value}
              </span>
              <span className={`text-xs font-semibold ${card.tagColor}`}>
                {card.tag}
              </span>
            </div>

            <p className="mt-1 text-[11px] text-slate-500 truncate">{card.sub}</p>

            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[#F1ECE0]">
              <div
                className={`h-full rounded-full ${card.barColor}`}
                style={{ width: `${Math.min(100, Math.max(4, card.progress))}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}