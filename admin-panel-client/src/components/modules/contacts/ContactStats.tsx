"use client";

import React from "react";
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Inbox,
} from "lucide-react";
import { ContactDashboardSummary } from "@/types/contactTypes";

export default function ContactStats({
  summary,
}: {
  summary: ContactDashboardSummary;
}) {
  const pendingPercentage =
    summary.total > 0 ? Math.round((summary.pending / summary.total) * 100) : 0;
  const completedRate =
    summary.total > 0 ? Math.round((summary.completed / summary.total) * 100) : 0;

  const cards = [
    {
      label: "TOTAL REQUESTS",
      value: summary.total,
      tag: "All Time",
      sub: `${summary.today} new submitted today`,
      progress: 100,
      barColor: "bg-[#0F1D36]",
      tagColor: "text-slate-600",
      highlight: false,
      icon: Inbox,
    },
    {
      label: "PENDING ACTION",
      value: summary.pending,
      tag: "Needs Reply",
      sub: `${pendingPercentage}% of total requests`,
      progress: pendingPercentage,
      barColor: "bg-[#C4A04B]",
      tagColor: "text-[#A67F2E]",
      highlight: summary.pending > 0,
      actionBadge: summary.pending > 0 ? "ACTION REQ" : undefined,
      icon: AlertCircle,
    },
    {
      label: "SCHEDULED SESSIONS",
      value: summary.scheduled,
      tag: "Confirmed",
      sub: "Meeting slots booked",
      progress:
        summary.total > 0
          ? Math.round((summary.scheduled / summary.total) * 100)
          : 0,
      barColor: "bg-[#7C3AED]",
      tagColor: "text-violet-700",
      highlight: false,
      icon: CalendarCheck,
    },
    {
      label: "CONTACTED",
      value: summary.contacted,
      tag: "In Discussion",
      sub: "Follow-up initiated",
      progress:
        summary.total > 0
          ? Math.round((summary.contacted / summary.total) * 100)
          : 0,
      barColor: "bg-sky-600",
      tagColor: "text-sky-700",
      highlight: false,
      icon: Clock,
    },
    {
      label: "COMPLETED",
      value: summary.completed,
      tag: `${completedRate}% Done`,
      sub: `${summary.cancelled} cancelled requests`,
      progress: completedRate,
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
                style={{
                  width: `${Math.min(100, Math.max(4, card.progress))}%`,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}