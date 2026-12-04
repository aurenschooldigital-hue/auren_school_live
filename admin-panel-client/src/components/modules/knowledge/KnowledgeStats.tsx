"use client";

import React from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Database,
  Layers,
} from "lucide-react";
import { KnowledgeDocument } from "@/types/knowledgeTypes";

export default function KnowledgeStats({
  documents,
}: {
  documents: KnowledgeDocument[];
}) {
  const totalDocs = documents.length;
  const activeDocs = documents.filter((d) => d.status === "Active").length;
  const indexedDocs = documents.filter(
    (d) => d.processingStatus === "Completed"
  ).length;
  const failedDocs = documents.filter(
    (d) => d.processingStatus === "Failed"
  ).length;
  const totalChunks = documents.reduce(
    (acc, doc) => acc + (doc.totalChunks || 0),
    0
  );

  const activeRate =
    totalDocs > 0 ? Math.round((activeDocs / totalDocs) * 100) : 0;

  const cards = [
    {
      label: "KNOWLEDGE SOURCES",
      value: totalDocs,
      tag: "Documents",
      sub: `${indexedDocs} processed & vectorized`,
      progress: 100,
      barColor: "bg-[#0F1D36]",
      tagColor: "text-slate-600",
      highlight: false,
      actionBadge: undefined,
      icon: Database,
    },
    {
      label: "ACTIVE IN CHATBOT",
      value: activeDocs,
      tag: `${activeRate}% Live`,
      sub: "Included in vector search",
      progress: activeRate,
      barColor: "bg-emerald-600",
      tagColor: "text-emerald-700",
      highlight: false,
      actionBadge: undefined,
      icon: Bot,
    },
    {
      label: "VECTOR CHUNKS",
      value: totalChunks,
      tag: "384-Dim",
      sub: "Indexed KnowledgeChunks in DB",
      progress: totalChunks > 0 ? 100 : 0,
      barColor: "bg-[#C4A04B]",
      tagColor: "text-[#855E14]",
      highlight: false,
      actionBadge: undefined,
      icon: Layers,
    },
    {
      label: "INDEXED READY",
      value: indexedDocs,
      tag: "Completed",
      sub: "Verified embedding pipelines",
      progress:
        totalDocs > 0 ? Math.round((indexedDocs / totalDocs) * 100) : 0,
      barColor: "bg-emerald-600",
      tagColor: "text-emerald-700",
      highlight: false,
      actionBadge: undefined,
      icon: CheckCircle2,
    },
    {
      label: "FAILED PIPELINES",
      value: failedDocs,
      tag: failedDocs > 0 ? "Needs Fix" : "Healthy",
      sub:
        failedDocs > 0
          ? "Re-upload or check text content"
          : "All embeddings healthy",
      progress: totalDocs > 0 ? Math.round((failedDocs / totalDocs) * 100) : 0,
      barColor: failedDocs > 0 ? "bg-red-600" : "bg-emerald-600",
      tagColor: failedDocs > 0 ? "text-red-700" : "text-emerald-700",
      highlight: failedDocs > 0,
      actionBadge: failedDocs > 0 ? "ERROR" : undefined,
      icon: AlertTriangle,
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
                ? "border-2 border-red-400"
                : "border border-[#E5DEC9]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold tracking-[0.12em] text-[#6B7A99]">
                  {card.label}
                </span>
                {card.actionBadge && (
                  <span className="rounded bg-red-100 px-1.5 py-0.5 text-[9px] font-bold text-red-700">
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