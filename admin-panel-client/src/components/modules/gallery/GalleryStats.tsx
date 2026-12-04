"use client";

import React from "react";
import {
  CheckCircle2,
  EyeOff,
  FolderOpen,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";
import { Gallery } from "@/types/galleryTypes";
import { getImageTag } from "@/lib/galleryUtils";

export default function GalleryStats({ galleries }: { galleries: Gallery[] }) {
  const totalCollections = galleries.length;
  const totalImages = galleries.reduce((sum, g) => sum + g.images.length, 0);
  const activeCount = galleries.filter((g) => g.status === "Active").length;
  const inactiveCount = galleries.filter((g) => g.status === "Inactive").length;
  const uniqueTagsCount = new Set(
    galleries.flatMap((g) => g.images.map((img) => getImageTag(img)).filter(Boolean))
  ).size;

  const cards = [
    {
      label: "TOTAL ASSETS",
      value: totalImages,
      tag: "Images",
      sub: `${totalCollections} curated collections`,
      badge: "Tier A1",
      badgeClass: "text-[#855E14] bg-[#FEF3C7]",
      highlight: false,
      icon: FolderOpen,
    },
    {
      label: "ACTIVE & LIVE",
      value: activeCount,
      tag: "Published",
      sub: "Visible on public gallery",
      badge: "AY 26/27 Ready",
      badgeClass: "text-[#855E14] bg-[#FEF3C7]",
      highlight: false,
      icon: CheckCircle2,
    },
    {
      label: "INACTIVE / DRAFT",
      value: inactiveCount,
      tag: "Hold",
      sub: "Unlisted or awaiting review",
      badge: inactiveCount > 0 ? "Action Required" : "All Clear",
      badgeClass:
        inactiveCount > 0
          ? "text-red-700 bg-red-50"
          : "text-emerald-700 bg-emerald-50",
      highlight: inactiveCount > 0,
      icon: EyeOff,
    },
    {
      label: "CURATED TAGS",
      value: uniqueTagsCount,
      tag: "Categories",
      sub: "Single tag per image asset",
      icon: ImageIcon,
    },
    {
      label: "CDN OPTIMIZATION",
      value: "100%",
      tag: "WebP",
      sub: "Sharp + Cloudinary compressed",
      badge: "CDN Healthy",
      badgeClass: "text-white bg-[#0F1D36]",
      highlight: false,
      icon: Sparkles,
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
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold tracking-[0.12em] text-[#6B7A99]">
                {card.label}
              </span>
              {card.badge ? (
                <span
                  className={`rounded px-2 py-0.5 text-[9.5px] font-bold ${card.badgeClass}`}
                >
                  {card.badge}
                </span>
              ) : (
                <div className="rounded-lg border border-[#EEE8D8] bg-[#FAF8F3] p-1 text-slate-600">
                  <Icon className="h-3.5 w-3.5" />
                </div>
              )}
            </div>

            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="font-playfair text-2xl font-bold text-[#0F1D36]">
                {card.value}
              </span>
              <span className="text-xs font-semibold text-slate-600">
                {card.tag}
              </span>
            </div>

            <p className="mt-1 text-[11px] text-slate-500 truncate">{card.sub}</p>
          </div>
        );
      })}
    </div>
  );
}