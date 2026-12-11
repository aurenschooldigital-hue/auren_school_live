"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import SummaryApi from "@/common/SummaryApi";

interface ActivePopupData {
  _id: string;
  name: string;
  artwork: {
    url: string;
  };
  destinationUrl?: string;
}

const BASE_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
)
  .replace(/\/api\/auren\/?$/, "")
  .replace(/\/$/, "");

// In-memory flags (reset ONLY on full browser reload/refresh, NOT on SPA navigation)
let hasVisitedOtherPage = false;
let dismissedThisLoad = false;

const PromotionalPopupModal: React.FC = () => {
  const pathname = usePathname();
  const [popup, setPopup] = useState<ActivePopupData | null>(null);
  const [open, setOpen] = useState(false);

  const handleDismiss = useCallback(() => {
    dismissedThisLoad = true;
    setOpen(false);
  }, []);

  useEffect(() => {
    // If user visits any non-home page (e.g. /careers), mark flag and close popup
    if (pathname !== "/") {
      hasVisitedOtherPage = true;
      queueMicrotask(() => setOpen(false));
      return;
    }

    // Do NOT show if user navigated here from another page or already dismissed in this load
    if (hasVisitedOtherPage || dismissedThisLoad) {
      return;
    }

    let mounted = true;

    const fetchActivePopup = async () => {
      try {
        const res = await fetch(
          `${BASE_ORIGIN}${SummaryApi.getActivePromotionalPopup.url}`,
          {
            method: SummaryApi.getActivePromotionalPopup.method.toUpperCase(),
            cache: "no-store",
          }
        );

        const json = await res.json().catch(() => null);

        if (
          mounted &&
          res.ok &&
          json?.success &&
          json?.data?.artwork?.url &&
          !hasVisitedOtherPage &&
          !dismissedThisLoad
        ) {
          setPopup(json.data);
          setOpen(true);
        }
      } catch {
        // Silent fallback so website never breaks if API fails
      }
    };

    void fetchActivePopup();

    return () => {
      mounted = false;
    };
  }, [pathname]);

  // Lock background scroll & close on Escape while modal is open
  useEffect(() => {
    if (!open || pathname !== "/") return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, pathname, handleDismiss]);

  if (!open || pathname !== "/" || !popup) return null;

  const destination = popup.destinationUrl?.trim() || "";
  const isInternalLink = destination.startsWith("/");

  const artworkContent = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={popup.artwork.url}
      alt={popup.name || "AUREN Promotional Announcement"}
      className="h-full w-full object-cover"
    />
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={popup.name || "Promotional Announcement"}
      onClick={handleDismiss}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 p-4 backdrop-blur-xs"
    >
      {/* Centered 500x500px Square Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative aspect-square w-full max-w-[500px] overflow-hidden border border-secondary/50 bg-white shadow-[0_28px_60px_-15px_rgba(10,33,72,0.75)]"
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close promotional popup"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-heading-dark/90 text-white border border-white/20 transition-colors hover:bg-secondary hover:text-heading-dark"
        >
          <X size={18} />
        </button>

        {destination ? (
          isInternalLink ? (
            <Link
              href={destination}
              onClick={handleDismiss}
              className="block h-full w-full"
            >
              {artworkContent}
            </Link>
          ) : (
            <a
              href={destination}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDismiss}
              className="block h-full w-full"
            >
              {artworkContent}
            </a>
          )
        ) : (
          <div className="h-full w-full">{artworkContent}</div>
        )}
      </div>
    </div>
  );
};

export default PromotionalPopupModal;