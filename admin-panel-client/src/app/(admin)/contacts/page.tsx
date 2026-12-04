"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Calendar,
  Clock,
  Download,
  Eye,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import AdminFooter from "@/components/layout/AdminFooter";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import ContactStats from "@/components/modules/contacts/ContactStats";
import ContactDrawer from "@/components/modules/contacts/ContactDrawer";
import CreateContactModal from "@/components/modules/contacts/CreateContactModal";
import { contactService } from "@/services/contactService";
import { showToast } from "@/lib/toast";
import {
  Contact,
  ContactDashboardSummary,
  ContactStatus,
  CreateContactPayload,
} from "@/types/contactTypes";
import {
  CONTACT_STATUS_META,
  exportContactsToCsv,
  formatDisplayDate,
  formatShortContactId,
} from "@/lib/contactUtils";
import { formatDateTime } from "@/lib/enquiryUtils";
import { getInitials } from "@/lib/utils";

type StatusTab = "ALL" | ContactStatus;
const PAGE_SIZE = 10;

function ContactsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inspectId = searchParams.get("id");
  const createParam = searchParams.get("create");

  const [contacts, setContacts] = useState<Contact[]>([]);
  const contactsRef = useRef<Contact[]>([]);
  const [summary, setSummary] = useState<ContactDashboardSummary>({
    total: 0,
    pending: 0,
    contacted: 0,
    scheduled: 0,
    completed: 0,
    cancelled: 0,
    today: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<StatusTab>("ALL");
  const [gradeFilter, setGradeFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);
const [createOpen, setCreateOpen] = useState(false);
  const isCreateOpen = createOpen || createParam === "true";
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    contactsRef.current = contacts;
  }, [contacts]);

  // Initial fetch
  useEffect(() => {
    let mounted = true;
    const initFetch = async () => {
      try {
        const res = await contactService.getAll({ paginate: false });
        if (!mounted) return;
        setContacts(res.data || []);
        if (res.summary) setSummary(res.summary);
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error ? err.message : "Failed to load contact requests";
          setError(msg);
          showToast(msg, "error");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    void initFetch();
    return () => {
      mounted = false;
    };
  }, []);

  // Deep-link inspect (?id=...)
  useEffect(() => {
    if (!inspectId) return;
    let mounted = true;

    const openFromNotification = async () => {
      try {
        const res = await contactService.getById(inspectId);
        if (mounted && res.data) {
          setActiveContact(res.data);
          return;
        }
      } catch (err) {
        const fallback = contactsRef.current.find(
          (item) => item._id === inspectId
        );
        if (mounted && fallback) {
          setActiveContact(fallback);
          return;
        }
        if (mounted) {
          showToast(
            err instanceof Error
              ? err.message
              : "Contact record not found or removed.",
            "error"
          );
        }
      }
    };

    void openFromNotification();
    return () => {
      mounted = false;
    };
  }, [inspectId]);

const reloadContacts = useCallback(async () => {
    setError("");
    try {
      const res = await contactService.getAll({ paginate: false });
      setContacts(res.data || []);
      if (res.summary) {
        setSummary(res.summary);
        window.dispatchEvent(
          new CustomEvent("auren:refresh-counts", {
            detail: { contacts: res.summary.pending },
          })
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to refresh contacts";
      setError(msg);
      showToast(msg, "error");
    }
  }, []);

  const availableGrades = useMemo(() => {
    const set = new Set<string>();
    contacts.forEach((c) => {
      if (c.anticipatedGradeLevel) set.add(c.anticipatedGradeLevel);
    });
    return Array.from(set).sort();
  }, [contacts]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = contacts.filter((item) => {
      if (activeTab !== "ALL" && item.status !== activeTab) return false;
      if (gradeFilter !== "ALL" && item.anticipatedGradeLevel !== gradeFilter) {
        return false;
      }
      if (q) {
        const haystack = [
          item.fullName,
          item.email,
          item.phone,
          item.anticipatedGradeLevel,
          item.preferredWindow,
          item.discussionAreas,
          formatShortContactId(item._id),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      const tA = new Date(a.createdAt).getTime();
      const tB = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? tB - tA : tA - tB;
    });
  }, [contacts, activeTab, gradeFilter, searchQuery, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredContacts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedContacts = filteredContacts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveTab("ALL");
    setGradeFilter("ALL");
    setSortOrder("newest");
    setCurrentPage(1);
  };

  const handleToggleSelectAll = () => {
    const pageIds = paginatedContacts.map((c) => c._id);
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

  const handleViewDetail = async (item: Contact) => {
    setActiveContact(item);
    try {
      const res = await contactService.getById(item._id);
      if (res.data) setActiveContact(res.data);
    } catch {
      // Keep cached
    }
  };

  const handleCloseDrawer = useCallback(() => {
    setActiveContact(null);
    if (inspectId) {
      router.replace("/contacts", { scroll: false });
    }
  }, [inspectId, router]);

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    try {
      const res = await contactService.updateStatus(id, status);
      if (res.data) {
        setActiveContact((prev) => (prev?._id === id ? res.data! : prev));
      }
      showToast(
        `Status updated to ${CONTACT_STATUS_META[status].label}`,
        "success"
      );
      await reloadContacts();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to update status";
      showToast(msg, "error");
    }
  };

  const handleBulkAdvance = async (status: ContactStatus) => {
    if (selectedIds.length === 0) return;
    try {
      await Promise.all(
        selectedIds.map((id) => contactService.updateStatus(id, status))
      );
      showToast(`${selectedIds.length} contact enquiries updated`, "success");
      setSelectedIds([]);
      await reloadContacts();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Bulk update failed";
      showToast(msg, "error");
    }
  };

  const handleCreateContact = async (payload: CreateContactPayload) => {
    await contactService.create(payload);
    showToast("Contact enquiry logged successfully", "success");
    await reloadContacts();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await contactService.remove(deleteTarget._id);
      if (activeContact?._id === deleteTarget._id) handleCloseDrawer();
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast("Contact enquiry deleted successfully", "success");
      await reloadContacts();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Delete failed";
      showToast(msg, "error");
    } finally {
      setDeleting(false);
    }
  };

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: contacts.length };
    contacts.forEach((c) => {
      counts[c.status] = (counts[c.status] || 0) + 1;
    });
    return counts;
  }, [contacts]);

  const tabs: Array<{ key: StatusTab; label: string }> = [
    { key: "ALL", label: "All" },
    { key: "Pending", label: "Pending" },
    { key: "Contacted", label: "Contacted" },
    { key: "Scheduled", label: "Scheduled" },
    { key: "Completed", label: "Completed" },
    { key: "Cancelled", label: "Cancelled" },
  ];

  return (
    <div className="min-h-full">
    <TopHeader
        onCreateNew={() => setCreateOpen(true)}
        createLabel="Log Contact"
      />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              Contact Enquiries
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-xl">
              Track, organize, respond to, and schedule discovery calls for incoming
              website consultation requests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                exportContactsToCsv(
                  selectedIds.length > 0
                    ? contacts.filter((c) => selectedIds.includes(c._id))
                    : filteredContacts
                )
              }
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E0BE6B]" />
              Log Offline Request
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <ContactStats summary={summary} />

        {/* Filter Controls */}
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
                placeholder="Search by name, email, phone, grade, notes, or #CNT ID..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] py-2.5 pl-10 pr-4 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 text-[11px] font-bold uppercase tracking-wider">
              <span className="text-slate-500">
                {filteredContacts.length} FOUND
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

          {/* Status Tabs */}
          <div className="flex gap-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] p-1.5 border border-[#EFEAE0]">
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.key);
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
                    {statusCounts[tab.key] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={gradeFilter}
              onChange={(e) => {
                setGradeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="ALL">All Grade Levels</option>
              {availableGrades.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>

            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as "newest" | "oldest")
              }
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="newest">Sort: Most Recent</option>
              <option value="oldest">Sort: Oldest First</option>
            </select>
          </div>
        </div>

        {/* Contacts Container */}
        <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white">
          {selectedIds.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE0] bg-[#FAF8F3] px-4 sm:px-5 py-3">
              <span className="text-xs font-bold text-[#0F1D36]">
                {selectedIds.length} Selected
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleBulkAdvance("Contacted")}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                >
                  Mark Contacted
                </button>
                <button
                  type="button"
                  onClick={() => handleBulkAdvance("Scheduled")}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                >
                  Schedule Call
                </button>
                <button
                  type="button"
                  onClick={() => handleBulkAdvance("Completed")}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                >
                  Mark Completed
                </button>
              </div>
            </div>
          )}

          {/* Mobile Card View */}
          <div className="divide-y divide-[#EFEAE0] md:hidden">
            {loading ? (
              <p className="p-8 text-center text-xs text-slate-500">
                Loading contact enquiries...
              </p>
            ) : paginatedContacts.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No contact requests match your filters.
              </p>
            ) : (
              paginatedContacts.map((item) => {
                const meta = CONTACT_STATUS_META[item.status];
                return (
                  <div key={item._id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-xs font-bold text-white">
                          {getInitials(item.fullName)}
                        </div>
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => handleViewDetail(item)}
                            className="font-bold text-sm text-[#0F1D36] truncate block text-left"
                          >
                            {item.fullName}
                          </button>
                          <p className="text-xs text-slate-500 truncate">
                            {formatShortContactId(item._id)} · Grade{" "}
                            {item.anticipatedGradeLevel}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.pillClass}`}
                      >
                        {meta.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>{formatDisplayDate(item.preferredDate)}</span>
                      <span>{item.preferredWindow}</span>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleViewDetail(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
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
                        paginatedContacts.length > 0 &&
                        paginatedContacts.every((c) =>
                          selectedIds.includes(c._id)
                        )
                      }
                      onChange={handleToggleSelectAll}
                      className="h-4 w-4 rounded accent-[#0F1D36]"
                    />
                  </th>
                  <th className="px-4 py-3.5">Candidate / Contact</th>
                  <th className="px-4 py-3.5">Anticipated Grade</th>
                  <th className="px-4 py-3.5">Preferred Slot</th>
                  <th className="px-4 py-3.5">Lifecycle Status</th>
                  <th className="px-4 py-3.5">Lodged</th>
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
                      Loading contact enquiries...
                    </td>
                  </tr>
                ) : paginatedContacts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      No contact enquiries match your current filters.
                    </td>
                  </tr>
                ) : (
                  paginatedContacts.map((item) => {
                    const meta = CONTACT_STATUS_META[item.status];
                    const { dateLabel, timeLabel } = formatDateTime(
                      item.createdAt
                    );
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
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-xs font-bold text-white">
                              {getInitials(item.fullName)}
                            </div>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => handleViewDetail(item)}
                                className="font-bold text-[#0F1D36] hover:text-[#855E14] truncate block text-left"
                              >
                                {item.fullName}
                              </button>
                              <p className="text-xs text-slate-500 truncate">
                                {item.email}
                              </p>
                              <p className="text-[11px] font-bold text-[#A67F2E]">
                                {formatShortContactId(item._id)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="inline-block rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-2.5 py-1 text-xs font-bold text-[#0F1D36]">
                            {item.anticipatedGradeLevel}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36] flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-slate-400" />
                            {formatDisplayDate(item.preferredDate)}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 flex items-center gap-1">
                            <Clock className="h-3 w-3 text-slate-400" />
                            {item.preferredWindow}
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
                          <p className="mt-1 text-[11px] text-slate-400">
                            {item.countryCode || "+91"} {item.phone}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36]">
                            {dateLabel}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {timeLabel}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleViewDetail(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                              title="Inspect Enquiry"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
                              className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                              title="Delete Record"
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
            totalItems={filteredContacts.length}
            pageSize={PAGE_SIZE}
            itemLabel="contact enquiries"
            variant="embedded"
            onPageChange={setCurrentPage}
          />
        </div>
      </main>

      <div className="px-4 sm:px-6 pb-6">
        <AdminFooter />
      </div>

      <ContactDrawer
        contact={activeContact}
        onClose={handleCloseDrawer}
        onStatusChange={handleStatusChange}
        onDeleteRequest={(item) => setDeleteTarget(item)}
      />

   <CreateContactModal
        open={isCreateOpen}
        onClose={() => {
          setCreateOpen(false);
          if (createParam) {
            router.replace("/contacts", { scroll: false });
          }
        }}
        onSubmit={handleCreateContact}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Contact Enquiry"
        description={`Are you sure you want to permanently remove the contact enquiry for ${
          deleteTarget?.fullName || "this candidate"
        }? This action cannot be reversed.`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default function ContactsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading Contact Enquiries...
        </div>
      }
    >
      <ContactsContent />
    </Suspense>
  );
}