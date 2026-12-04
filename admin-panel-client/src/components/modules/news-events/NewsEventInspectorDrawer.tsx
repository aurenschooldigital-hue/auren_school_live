"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Pencil,
  Printer,
  Radio,
  Trash2,
  X,
} from "lucide-react";
import { NewsEvent, NewsEventStatus } from "@/types/newsEventTypes";
import {
  formatChronicleCode,
  NEWS_EVENT_STATUS_META,
} from "@/lib/newsEventUtils";
import { formatDateTime } from "@/lib/enquiryUtils";

interface NewsEventInspectorDrawerProps {
  event: NewsEvent | null;
  onClose: () => void;
  onEdit: (event: NewsEvent) => void;
  onStatusChange: (id: string, status: NewsEventStatus) => Promise<void>;
  onDeleteRequest: (event: NewsEvent) => void;
}

export default function NewsEventInspectorDrawer({
  event,
  onClose,
  onEdit,
  onStatusChange,
  onDeleteRequest,
}: NewsEventInspectorDrawerProps) {
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    if (!event) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [event, onClose]);

  if (!event) return null;

  const statusMeta = NEWS_EVENT_STATUS_META[event.status];
  const { dateLabel, timeLabel } = formatDateTime(event.createdAt);

  const formattedEventDate = event.eventDate
    ? new Date(event.eventDate).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : null;

  const authorName =
    typeof event.createdBy === "object" && event.createdBy !== null
      ? event.createdBy.name || event.createdBy.username || event.createdBy.email
      : "Rectorate Office";

  const handlePublishToggle = async () => {
    setUpdatingStatus(true);
    try {
      const nextStatus: NewsEventStatus =
        event.status === "Published" ? "Draft" : "Published";
      await onStatusChange(event._id, nextStatus);
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full sm:max-w-[480px] flex-col bg-white shadow-2xl border-l border-[#E5DEC9]"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#EFEAE0] px-5 sm:px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-bold text-[#855E14]">
              {statusMeta.label.toUpperCase()}
            </span>
            <span className="text-xs font-bold tracking-wider text-[#855E14]">
              {formatChronicleCode(event)}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
              title="Print record"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F1D36]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-5 space-y-6">
          {/* Headline & Location */}
          <div>
            <h2 className="font-playfair text-[22px] font-bold leading-snug text-[#0F1D36]">
              {event.headline}
            </h2>
            {event.campusLocation && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#855E14]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{event.campusLocation}</span>
              </p>
            )}
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(event)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white py-2 text-xs font-semibold text-[#0F1D36] hover:bg-[#FAF8F3]"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit Story
            </button>
            {event.slug && (
              <a
                href={`/news-events/${event.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white py-2 text-xs font-semibold text-[#0F1D36] hover:bg-[#FAF8F3]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Preview Link
              </a>
            )}
          </div>

          {/* Primary Media Asset */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-2">
              <span>Primary Media Asset</span>
              <span className="text-emerald-700">Ready</span>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FAF8F3]">
              {event.primaryMedia?.url ? (
                <Image
                  src={event.primaryMedia.url}
                  alt={event.headline}
                  fill
                  className="object-cover"
                  sizes="(max-width: 600px) 100vw, 480px"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                  No image asset uploaded
                </div>
              )}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500 truncate">
              {event.primaryMedia?.originalFilename || "Asset: High-Res Editorial Photography"}
            </p>
          </div>

          {/* Schedule & Coordinates Card */}
          {(formattedEventDate || event.eventTime || event.campusLocation) && (
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4 space-y-3">
              <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                Schedule & Coordinates
              </span>

              {formattedEventDate && (
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Calendar className="h-4 w-4 shrink-0 text-[#C4A04B] mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0F1D36]">{formattedEventDate}</p>
                    {event.eventTime && (
                      <p className="text-[11px] text-slate-500">
                        {event.eventTime} ({event.timezone || "Campus Time"})
                      </p>
                    )}
                  </div>
                </div>
              )}

              {event.campusLocation && (
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C4A04B] mt-0.5" />
                  <div>
                    <p className="font-bold text-[#0F1D36]">Campus Location</p>
                    <p className="text-[11px] text-slate-500">
                      {event.campusLocation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Synopsis */}
          {event.synopsis && (
            <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-4">
              <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                Synopsis & Editorial Brief
              </span>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                {event.synopsis}
              </p>
            </div>
          )}

          {/* Publishing & Distribution Details */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase block">
              Publishing & Distribution
            </span>

            {event.slug && (
              <div className="rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] p-2.5 text-xs flex items-center justify-between">
                <span className="text-slate-500">URL:</span>
                <span className="font-mono text-[11px] font-semibold text-[#0F1D36] truncate ml-2">
                  /news-events/{event.slug}
                </span>
              </div>
            )}

            <div className="space-y-2 pt-1 text-xs">
              <div className="flex items-center justify-between text-slate-700">
                <span>Hero Carousel Placement</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    event.syndication?.pinToHomepage
                      ? "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span>Allow Public RSVPs</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    event.syndication?.enablePublicRSVP
                      ? "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span>Syndicate to Admissions Portal</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    event.syndication?.syndicateToAdmissions
                      ? "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span>Dispatch Email Digest</span>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    event.syndication?.dispatchEmailDigest
                      ? "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Sign-off & Author */}
          <div className="rounded-xl border border-[#EAE3D2] bg-[#FAF8F3] p-3.5 flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-xs font-bold text-[#E0BE6B]">
              AD
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#0F1D36] truncate">
                {authorName}
              </p>
              <p className="text-[11px] text-slate-500">
                Created {dateLabel} at {timeLabel}
              </p>
            </div>
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="border-t border-[#EFEAE0] bg-[#FAF8F3] px-5 sm:px-6 py-4 space-y-2.5">
          <button
            type="button"
            disabled={updatingStatus}
            onClick={handlePublishToggle}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1D36] py-3 text-xs font-semibold text-white hover:bg-[#192C4F] disabled:opacity-60 shadow-sm"
          >
            <Radio className="h-4 w-4 text-[#E0BE6B]" />
            {updatingStatus
              ? "Updating..."
              : event.status === "Published"
              ? "Revert to Draft"
              : "Publish to Website Immediately"}
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onEdit(event)}
              className="rounded-lg border border-[#E5DEC9] bg-white py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Edit Chronicle
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(event)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}