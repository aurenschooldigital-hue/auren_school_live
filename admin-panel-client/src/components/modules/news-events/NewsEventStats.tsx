"use client";

import React from "react";
import {
  AlertCircle,
  Calendar,
  FileText,
  Newspaper,
  Radio,
} from "lucide-react";
import { NewsEvent } from "@/types/newsEventTypes";

export default function NewsEventStats({
  events,
}: {
  events: NewsEvent[];
}) {
  const totalEntries = events.length;
  const publishedCount = events.filter((e) => e.status === "Published").length;
  const draftCount = events.filter((e) => e.status === "Draft").length;
  const scheduledEvents = events.filter((e) =>
    e.entryClassification?.some((c) =>
      c.toLowerCase().includes("event") || c.toLowerCase().includes("sympos")
    )
  ).length;
  const releasesCount = events.filter((e) =>
    e.entryClassification?.some((c) =>
      c.toLowerCase().includes("press") || c.toLowerCase().includes("release")
    )
  ).length;

  const publishedPercent =
    totalEntries > 0 ? Math.round((publishedCount / totalEntries) * 100) : 0;

  const cards = [
    {
      label: "TOTAL CHRONICLES",
      value: totalEntries,
      tag: "Entries",
      sub: `${publishedCount} Public · ${totalEntries - publishedCount} Draft/Archive`,
      progress: 100,
      barColor: "bg-[#0F1D36]",
      tagColor: "text-slate-600",
      highlight: false,
      actionBadge: undefined,
      icon: Newspaper,
    },
    {
      label: "UPCOMING EVENTS",
      value: scheduledEvents,
      tag: "Events",
      sub: "Campus & hybrid calendar items",
      progress:
        totalEntries > 0
          ? Math.round((scheduledEvents / totalEntries) * 100)
          : 0,
      barColor: "bg-[#C4A04B]",
      tagColor: "text-[#A67F2E]",
      highlight: false,
      actionBadge: undefined,
      icon: Calendar,
    },
    {
      label: "EDITORIAL REVIEW",
      value: draftCount,
      tag: "Drafts",
      sub: "Awaiting publication approval",
      progress:
        totalEntries > 0
          ? Math.round((draftCount / totalEntries) * 100)
          : 0,
      barColor: "bg-[#0F1D36]",
      tagColor: "text-slate-600",
      highlight: draftCount > 0,
      actionBadge: draftCount > 0 ? "ACTION REQ" : undefined,
      icon: AlertCircle,
    },
    {
      label: "PRESS & RELEASES",
      value: releasesCount,
      tag: "Releases",
      sub: "Institutional press syndications",
      progress:
        totalEntries > 0
          ? Math.round((releasesCount / totalEntries) * 100)
          : 0,
      barColor: "bg-emerald-600",
      tagColor: "text-emerald-700",
      highlight: false,
      actionBadge: undefined,
      icon: FileText,
    },
    {
      label: "PUBLICATION RATE",
      value: `${publishedPercent}%`,
      tag: "Live",
      sub: `${publishedCount} active website stories`,
      progress: publishedPercent,
      barColor: "bg-emerald-600",
      tagColor: "text-emerald-700",
      highlight: false,
      actionBadge: undefined,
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