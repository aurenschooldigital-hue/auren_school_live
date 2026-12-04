"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Download,
  Eye,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import AdminFooter from "@/components/layout/AdminFooter";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import NewsEventStats from "@/components/modules/news-events/NewsEventStats";
import NewsEventInspectorDrawer from "@/components/modules/news-events/NewsEventInspectorDrawer";
import NewsEventFormModal from "@/components/modules/news-events/NewsEventFormModal";
import { newsEventService } from "@/services/newsEventService";
import { showToast } from "@/lib/toast";
import {
  CreateNewsEventPayload,
  NewsEvent,
  NewsEventStatus,
  UpdateNewsEventPayload,
} from "@/types/newsEventTypes";
import {
  exportNewsEventsToCsv,
  formatChronicleCode,
  NEWS_EVENT_STATUS_META,
} from "@/lib/newsEventUtils";
import { formatDateTime } from "@/lib/enquiryUtils";

type TabFilter = "ALL" | "EVENTS" | "NEWS" | "SYMPOSIA" | "CAMPUS";
const PAGE_SIZE = 10;

function NewsEventsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inspectId = searchParams.get("id");
  const createParam = searchParams.get("create");

  const [events, setEvents] = useState<NewsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<TabFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeEvent, setActiveEvent] = useState<NewsEvent | null>(null);
const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<NewsEvent | null>(null);
  const isFormOpen = formOpen || createParam === "true";
  const activeEditingEvent =
    createParam === "true" && !formOpen ? null : editingEvent;
  const [deleteTarget, setDeleteTarget] = useState<NewsEvent | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Initial Fetch pattern (matches Enquiries)
  useEffect(() => {
    let mounted = true;
    const fetchNewsEvents = async () => {
      try {
        const res = await newsEventService.getAll({ paginate: false });
        if (!mounted) return;
        setEvents(res.data || []);
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error ? err.message : "Failed to load news & events";
          setError(msg);
          showToast(msg, "error");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void fetchNewsEvents();
    return () => {
      mounted = false;
    };
  }, []);

  const reloadEvents = useCallback(async () => {
    setError("");
    try {
      const res = await newsEventService.getAll({ paginate: false });
      setEvents(res.data || []);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to refresh news & events";
      setError(msg);
      showToast(msg, "error");
    }
  }, []);

  // Deep-link inspect (?id=...)
  useEffect(() => {
    if (!inspectId) return;
    let mounted = true;

    const fetchById = async () => {
      try {
        const res = await newsEventService.getById(inspectId);
        if (mounted && res.data) {
          setActiveEvent(res.data);
          return;
        }
      } catch {
        const match = events.find((e) => e._id === inspectId);
        if (mounted && match) setActiveEvent(match);
      }
    };

    void fetchById();
    return () => {
      mounted = false;
    };
  }, [inspectId, events]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;

      if (activeTab === "EVENTS") {
        const hasEvent = item.entryClassification?.some((c) =>
          c.toLowerCase().includes("event")
        );
        if (!hasEvent) return false;
      } else if (activeTab === "NEWS") {
        const hasNews = item.entryClassification?.some((c) =>
          c.toLowerCase().includes("news")
        );
        if (!hasNews) return false;
      } else if (activeTab === "SYMPOSIA") {
        const hasSymp = item.entryClassification?.some((c) =>
          c.toLowerCase().includes("sympos")
        );
        if (!hasSymp) return false;
      } else if (activeTab === "CAMPUS") {
        const hasCampus = item.entryClassification?.some((c) =>
          c.toLowerCase().includes("campus") || c.toLowerCase().includes("arts")
        );
        if (!hasCampus) return false;
      }

      if (q) {
        const haystack = [
          item.headline,
          item.chronicleCode,
          item.campusLocation,
          item.synopsis,
          item.slug,
          ...(item.entryClassification || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [events, activeTab, statusFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEvents = filteredEvents.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveTab("ALL");
    setStatusFilter("ALL");
    setCurrentPage(1);
  };

  const handleToggleSelectAll = () => {
    const pageIds = paginatedEvents.map((e) => e._id);
    const allSelected =
      pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    setSelectedIds((prev) =>
      allSelected
        ? prev.filter((id) => !pageIds.includes(id))
        : Array.from(new Set([...prev, ...pageIds]))
    );
  };

  const handleToggleOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleStatusChange = async (id: string, status: NewsEventStatus) => {
    try {
      const res = await newsEventService.update(id, { status });
      if (res.data) {
        setActiveEvent((cur) => (cur?._id === id ? res.data! : cur));
      }
      showToast(`Publication status changed to ${status}`, "success");
      await reloadEvents();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to update status",
        "error"
      );
    }
  };

  const handleFormSubmit = async (
    payload: CreateNewsEventPayload | UpdateNewsEventPayload,
    isEdit: boolean
  ) => {
    if (isEdit && editingEvent) {
      await newsEventService.update(editingEvent._id, payload);
      showToast("Chronicle entry updated successfully", "success");
    } else {
      await newsEventService.create(payload as CreateNewsEventPayload);
      showToast("Chronicle entry published successfully", "success");
    }
    await reloadEvents();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await newsEventService.remove(deleteTarget._id);
      if (activeEvent?._id === deleteTarget._id) setActiveEvent(null);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast("News event permanently deleted", "success");
      await reloadEvents();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    } finally {
      setDeleting(false);
    }
  };

  const tabCounts = useMemo(() => {
    return {
      ALL: events.length,
      EVENTS: events.filter((e) =>
        e.entryClassification?.some((c) => c.toLowerCase().includes("event"))
      ).length,
      NEWS: events.filter((e) =>
        e.entryClassification?.some((c) => c.toLowerCase().includes("news"))
      ).length,
      SYMPOSIA: events.filter((e) =>
        e.entryClassification?.some((c) => c.toLowerCase().includes("sympos"))
      ).length,
      CAMPUS: events.filter((e) =>
        e.entryClassification?.some(
          (c) =>
            c.toLowerCase().includes("campus") ||
            c.toLowerCase().includes("arts")
        )
      ).length,
    };
  }, [events]);

  return (
    <div className="min-h-full">
     <TopHeader
        onCreateNew={() => {
          setEditingEvent(null);
          setFormOpen(true);
        }}
        createLabel="Create New Entry"
      />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 space-y-5 sm:space-y-6">
        {/* Page Title & Actions */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              News & Events CMS
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Curate, schedule, and publish institutional announcements, academic
              symposia, campus milestones, and press communications across the
              Auren digital network.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                exportNewsEventsToCsv(
                  selectedIds.length > 0
                    ? events.filter((e) => selectedIds.includes(e._id))
                    : filteredEvents
                )
              }
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              Export Press Archive
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingEvent(null);
                setFormOpen(true);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F] shadow-sm"
            >
              <Plus className="h-3.5 w-3.5 text-[#E0BE6B]" />
              Create New Entry
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <NewsEventStats events={events} />

        {/* Filter Toolbar */}
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search headlines, synopsis, venue, or #CHRON code..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] py-2.5 pl-10 pr-4 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 text-[11px] font-bold uppercase tracking-wider">
              <span className="text-slate-500">
                {filteredEvents.length} FOUND
              </span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-[#A67F2E] hover:text-[#0F1D36]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Classification Tabs */}
          <div className="flex gap-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] p-1.5 border border-[#EFEAE0]">
            {[
              { key: "ALL", label: "All Chronicles" },
              { key: "EVENTS", label: "Upcoming Events" },
              { key: "NEWS", label: "Institutional News" },
              { key: "SYMPOSIA", label: "Academic Symposia" },
              { key: "CAMPUS", label: "Campus Life & Arts" },
            ].map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key as TabFilter);
                    setCurrentPage(1);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0F1D36] text-white"
                      : "text-slate-600 hover:bg-white"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? "bg-[#C4A04B]/25 text-[#E0BE6B]"
                        : "bg-slate-200/70 text-slate-600"
                    }`}
                  >
                    {tabCounts[tab.key as TabFilter] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="ALL">Status: All</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Archived">Archived</option>
            </select>
          </div>
        </div>

        {/* Table / List Container */}
        <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white">
          {/* Mobile View */}
          <div className="divide-y divide-[#EFEAE0] md:hidden">
            {loading ? (
              <p className="p-8 text-center text-xs text-slate-500">
                Loading chronicles...
              </p>
            ) : paginatedEvents.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No chronicles match your current filters.
              </p>
            ) : (
              paginatedEvents.map((item) => {
                const meta = NEWS_EVENT_STATUS_META[item.status];
                return (
                  <div key={item._id} className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#E5DEC9] bg-[#FAF8F3]">
                        {item.primaryMedia?.url && (
                          <Image
                            src={item.primaryMedia.url}
                            alt={item.headline}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-bold text-[#A67F2E]">
                          {formatChronicleCode(item)}
                        </span>
                        <h3
                          onClick={() => setActiveEvent(item)}
                          className="font-bold text-sm text-[#0F1D36] truncate cursor-pointer hover:text-[#855E14]"
                        >
                          {item.headline}
                        </h3>
                        <p className="text-xs text-slate-500 truncate">
                          {item.entryClassification?.join(", ") || "General"}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.pillClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#EFEAE0]">
                      <button
                        type="button"
                        onClick={() => setActiveEvent(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEvent(item);
                          setFormOpen(true);
                        }}
                        className="rounded-lg border border-[#E5DEC9] p-1.5 text-slate-600 hover:bg-[#FAF8F3]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEAE0] bg-[#FAF8F3]/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="w-12 px-5 py-3.5">
                    <input
                      type="checkbox"
                      checked={
                        paginatedEvents.length > 0 &&
                        paginatedEvents.every((e) =>
                          selectedIds.includes(e._id)
                        )
                      }
                      onChange={handleToggleSelectAll}
                      className="h-4 w-4 rounded accent-[#0F1D36]"
                    />
                  </th>
                  <th className="px-4 py-3.5">Chronicle & Headline</th>
                  <th className="px-4 py-3.5">Classification</th>
                  <th className="px-4 py-3.5">Schedule / Release</th>
                  <th className="px-4 py-3.5">Location / Venue</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE6] text-sm">
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      Loading chronicles...
                    </td>
                  </tr>
                ) : paginatedEvents.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      No news or events match your current filters.
                    </td>
                  </tr>
                ) : (
                  paginatedEvents.map((item) => {
                    const meta = NEWS_EVENT_STATUS_META[item.status];
                    const { dateLabel } = formatDateTime(item.createdAt);

                    const formattedEventDate = item.eventDate
                      ? new Date(item.eventDate).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      : dateLabel;

                    return (
                      <tr key={item._id} className="hover:bg-[#FAF8F3]/80">
                        <td className="px-5 py-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(item._id)}
                            onChange={() => handleToggleOne(item._id)}
                            className="h-4 w-4 rounded accent-[#0F1D36]"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E5DEC9] bg-[#FAF8F3]">
                              {item.primaryMedia?.url && (
                                <Image
                                  src={item.primaryMedia.url}
                                  alt={item.headline}
                                  fill
                                  className="object-cover"
                                />
                              )}
                            </div>
                            <div className="min-w-0 max-w-sm">
                              <div className="flex items-center gap-2">
                                <span className="text-[11px] font-bold text-[#A67F2E]">
                                  {formatChronicleCode(item)}
                                </span>
                                {item.syndication?.pinToHomepage && (
                                  <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[9px] font-bold text-[#855E14]">
                                    HERO PINNED
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => setActiveEvent(item)}
                                className="font-bold text-[#0F1D36] hover:text-[#855E14] truncate block text-left"
                              >
                                {item.headline}
                              </button>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-block rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-2.5 py-1 text-xs font-semibold text-[#0F1D36]">
                            {item.entryClassification?.[0] || "Campus Event"}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36]">
                            {formattedEventDate}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {item.eventTime || "Published Archive"}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-xs text-[#0F1D36] truncate max-w-[160px]">
                            {item.campusLocation || "Auren Global Campus"}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${meta.pillClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                            />
                            {meta.label}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setActiveEvent(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                              title="Inspect Entry"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingEvent(item);
                                setFormOpen(true);
                              }}
                              className="rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                              title="Edit Entry"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
                              className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                              title="Delete Entry"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={safePage}
            totalItems={filteredEvents.length}
            pageSize={PAGE_SIZE}
            itemLabel="chronicles"
            variant="embedded"
            onPageChange={setCurrentPage}
          />
        </div>
      </main>

      <div className="px-4 sm:px-6 pb-6">
        <AdminFooter />
      </div>

      <NewsEventInspectorDrawer
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
        onEdit={(item) => {
          setActiveEvent(null);
          setEditingEvent(item);
          setFormOpen(true);
        }}
        onStatusChange={handleStatusChange}
        onDeleteRequest={(item) => setDeleteTarget(item)}
      />

{/* key prop forces fresh state instantiation when opening/editing without cascading render warnings */}
      {isFormOpen && (
        <NewsEventFormModal
          key={activeEditingEvent?._id || "create-new"}
          open={isFormOpen}
          initialData={activeEditingEvent}
          onClose={() => {
            setFormOpen(false);
            setEditingEvent(null);
            if (createParam) {
              router.replace("/news-events", { scroll: false });
            }
          }}
          onSubmit={handleFormSubmit}
        />
      )}
      
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Chronicle Entry"
        description={`Are you sure you want to permanently delete "${deleteTarget?.headline}" and remove its primary image from Cloudinary?`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default function NewsEventsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading News & Events CMS...
        </div>
      }
    >
      <NewsEventsContent />
    </Suspense>
  );
}