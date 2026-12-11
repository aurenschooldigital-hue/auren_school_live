"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Download,
  Edit3,
  Eye,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import JobStats from "@/components/modules/jobs/JobStats";
import JobInspectorDrawer from "@/components/modules/jobs/JobInspectorDrawer";
import JobFormModal from "@/components/modules/jobs/JobFormModal";
import { jobService } from "@/services/jobService";
import { showToast } from "@/lib/toast";
import {
  exportJobsToCsv,
  formatClosingDate,
  JOB_STATUS_META,
} from "@/lib/jobUtils";
import {
  JobOpening,
  JobOpeningPayload,
  JobOpeningSummary,
  JobStatus,
  PublishingChannels,
} from "@/types/jobTypes";

const PAGE_SIZE = 10;

const EMPTY_SUMMARY: JobOpeningSummary = {
  activeOpenings: { total: 0, academic: 0, leadership: 0 },
  applications: {
    total: 0,
    receivedThisWeek: 0,
    screened: 0,
    screenedPercentage: 0,
  },
  closingSoon: { total: 0, openings: [] },
  recruitingDepartments: { total: 0, departments: [] },
  portalAndFeeds: {
    publicPortal: { enabled: 0, totalPublished: 0 },
    tesGlobal: { enabled: 0 },
    linkedinEducation: { enabled: 0 },
    syncTrackingAvailable: false,
  },
};

function JobOpeningsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const createParam = searchParams.get("create");

  const [jobs, setJobs] = useState<JobOpening[]>([]);  const [summary, setSummary] = useState<JobOpeningSummary>(EMPTY_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | JobStatus>("ALL");
  const [deptFilter, setDeptFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "closingSoon" | "title">(
    "newest"
  );
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<JobOpening | null>(null);
  const isFormOpen = formOpen || createParam === "true";
  const activeEditTarget =
    createParam === "true" && !formOpen ? null : editTarget;
  const [deleteTarget, setDeleteTarget] = useState<JobOpening | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    const initFetch = async () => {
      try {
        const res = await jobService.getAll();
        if (!mounted) return;
        setJobs(res.data || []);
        if (res.summary) setSummary(res.summary);
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error ? err.message : "Failed to load job openings";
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

  const reloadJobs = useCallback(async () => {
    setError("");
    try {
      const res = await jobService.getAll();
      setJobs(res.data || []);
      if (res.summary) setSummary(res.summary);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to refresh job openings";
      setError(msg);
      showToast(msg, "error");
    }
  }, []);

  const departments = useMemo(() => {
    const set = new Set<string>();
    jobs.forEach((j) => j.department.forEach((d) => set.add(d)));
    return Array.from(set).sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = jobs.filter((job) => {
      if (statusFilter !== "ALL" && job.status !== statusFilter) return false;
      if (deptFilter !== "ALL" && !job.department.includes(deptFilter)) {
        return false;
      }
      if (q) {
     const haystack = [
          job.jobTitle,
          job.requisitionNumber,
          job.location,
          ...job.department,
          ...job.gradeLevels,
          ...job.requiredQualifications,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") return a.jobTitle.localeCompare(b.jobTitle);
      if (sortBy === "closingSoon") {
        const cA = a.closingDate
          ? new Date(a.closingDate).getTime()
          : Number.MAX_SAFE_INTEGER;
        const cB = b.closingDate
          ? new Date(b.closingDate).getTime()
          : Number.MAX_SAFE_INTEGER;
        return cA - cB;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [jobs, statusFilter, deptFilter, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedJobs = filteredJobs.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCreate = async (payload: JobOpeningPayload) => {
    await jobService.create(payload);
    showToast("Job opening created successfully.", "success", "Careers CMS");
    await reloadJobs();
  };

  const handleUpdate = async (
    id: string,
    payload: Partial<JobOpeningPayload>
  ) => {
    const res = await jobService.update(id, payload);
    if (res.data && activeJob?._id === id) setActiveJob(res.data);
    showToast("Job opening updated successfully.", "success", "Careers CMS");
    await reloadJobs();
  };

  const handleQuickUpdate = async (
    id: string,
    payload: {
      requiredQualifications: string[];
      publishingChannels: PublishingChannels;
      status: JobStatus;
    }
  ) => {
    const res = await jobService.update(id, payload);
    if (res.data) setActiveJob(res.data);
    showToast("Job requisition updated.", "success", "Careers CMS");
    await reloadJobs();
  };

  const handleBulkStatus = async (status: JobStatus) => {
    if (selectedIds.length === 0) return;
    try {
      await Promise.all(
        selectedIds.map((id) => jobService.updateStatus(id, status))
      );
      showToast(`${selectedIds.length} openings updated to ${status}.`, "success");
      setSelectedIds([]);
      await reloadJobs();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Bulk update failed",
        "error"
      );
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await jobService.remove(deleteTarget._id);
      if (activeJob?._id === deleteTarget._id) setActiveJob(null);
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast("Job opening deleted permanently.", "success", "Careers CMS");
      await reloadJobs();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to delete opening",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  const statusCounts = useMemo(() => {
    const map: Record<string, number> = { ALL: jobs.length };
    jobs.forEach((j) => {
      map[j.status] = (map[j.status] || 0) + 1;
    });
    return map;
  }, [jobs]);

  const tabs: Array<{ key: "ALL" | JobStatus; label: string }> = [
    { key: "ALL", label: "All Openings" },
    { key: "Published", label: "Published" },
    { key: "Draft", label: "Drafts" },
    { key: "Inactive", label: "Inactive" },
    { key: "Closed", label: "Closed" },
  ];

  return (
    <div className="min-h-full">
    <TopHeader
        onCreateNew={() => {
          setEditTarget(null);
          setFormOpen(true);
        }}
        createLabel="Post New Job"
      />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 pb-8 space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              Job Openings CMS
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Publish, curate, schedule, and review academic, administrative, and
              pastoral vacancies across the AUREN public careers portal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                exportJobsToCsv(
                  selectedIds.length > 0
                    ? jobs.filter((j) => selectedIds.includes(j._id))
                    : filteredJobs
                )
              }
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={() => {
                setEditTarget(null);
                setFormOpen(true);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F1D36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#192C4F]"
            >
              <Plus className="h-3.5 w-3.5 text-[#E0BE6B]" />
              Post New Job Opening
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <JobStats summary={summary} />

        {/* Filters */}
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] p-1.5 border border-[#EFEAE0]">
              {tabs.map((tab) => {
                const active = statusFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setStatusFilter(tab.key);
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

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("ALL");
                setDeptFilter("ALL");
                setSortBy("newest");
                setCurrentPage(1);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#A67F2E] hover:text-[#0F1D36]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <div className="relative md:col-span-2">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search job title, requisition code, or department..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] py-2 pl-10 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={deptFilter}
              onChange={(e) => {
                setDeptFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="ALL">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "newest" | "closingSoon" | "title"
                )
              }
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="newest">Sort: Most Recent</option>
              <option value="closingSoon">Sort: Closing Soonest</option>
              <option value="title">Sort: Job Title (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Table / Mobile Cards */}
        <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white">
          {selectedIds.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3">
              <span className="text-xs font-bold text-[#0F1D36]">
                {selectedIds.length} Requisition(s) Selected
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleBulkStatus("Published")}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                >
                  Publish Selected
                </button>
                <button
                  type="button"
                  onClick={() => void handleBulkStatus("Closed")}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-red-600"
                >
                  Close Selected
                </button>
              </div>
            </div>
          )}

          {/* Mobile Cards */}
          <div className="divide-y divide-[#EFEAE0] md:hidden">
            {loading ? (
              <p className="p-8 text-center text-xs text-slate-500">
                Loading job openings...
              </p>
            ) : paginatedJobs.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No job openings match your filters.
              </p>
            ) : (
              paginatedJobs.map((job) => {
                const meta = JOB_STATUS_META[job.status];
                const closing = formatClosingDate(job.closingDate);
                return (
                  <div key={job._id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveJob(job)}
                          className="font-playfair text-base font-bold text-[#0F1D36] text-left"
                        >
                          {job.jobTitle}
                        </button>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {job.requisitionNumber || `#JOB-${job._id.slice(-6).toUpperCase()}`} · {job.department.join(", ")}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold border ${meta.pillClass}`}
                      >
                        {job.status}
                      </span>
                    </div>

<div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        {job.gradeLevels.join(", ")}
                        {job.location ? ` · ${job.location}` : ""}
                      </span>
                      <span>{closing.label}</span>
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveJob(job)}
                        className="rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditTarget(job);
                          setFormOpen(true);
                        }}
                        className="rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(job)}
                        className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEAE0] bg-[#FAF8F3]/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="w-12 px-5 py-3.5">
                    <input
                      type="checkbox"
                      checked={
                        paginatedJobs.length > 0 &&
                        paginatedJobs.every((j) => selectedIds.includes(j._id))
                      }
                      onChange={() => {
                        const pageIds = paginatedJobs.map((j) => j._id);
                        const allSelected =
                          pageIds.length > 0 &&
                          pageIds.every((id) => selectedIds.includes(id));
                        setSelectedIds((prev) =>
                          allSelected
                            ? prev.filter((id) => !pageIds.includes(id))
                            : Array.from(new Set([...prev, ...pageIds]))
                        );
                      }}
                      className="h-4 w-4 rounded accent-[#0F1D36]"
                    />
                  </th>
                  <th className="px-4 py-3.5">Role & Requisition Code</th>
                  <th className="px-4 py-3.5">Department & Modality</th>
                  <th className="px-4 py-3.5">Qualifications</th>
                  <th className="px-4 py-3.5">Status & Deadline</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE6] text-sm">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      Loading job openings...
                    </td>
                  </tr>
                ) : paginatedJobs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      No job openings found.
                    </td>
                  </tr>
                ) : (
                  paginatedJobs.map((job) => {
                    const meta = JOB_STATUS_META[job.status];
                    const closing = formatClosingDate(job.closingDate);
                    return (
                      <tr key={job._id} className="hover:bg-[#FAF8F3]/80">
                        <td className="px-5 py-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(job._id)}
                            onChange={() =>
                              setSelectedIds((prev) =>
                                prev.includes(job._id)
                                  ? prev.filter((id) => id !== job._id)
                                  : [...prev, job._id]
                              )
                            }
                            className="h-4 w-4 rounded accent-[#0F1D36]"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <button
                            type="button"
                            onClick={() => setActiveJob(job)}
                            className="cursor-pointer font-playfair text-base font-bold text-[#0F1D36] hover:text-[#855E14] text-left block"
                          >
                            {job.jobTitle}
                          </button>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="rounded bg-[#FAF8F3] border border-[#E5DEC9] px-2 py-0.5 text-[10.5px] font-bold text-[#0F1D36]">
                              {job.requisitionNumber ||
                                `#JOB-${job._id.slice(-6).toUpperCase()}`}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {job.gradeLevels.join(", ")}
                            </span>
                          </div>
                        </td>
                       <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36]">
                            {job.department.join(", ")}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {job.employmentModality.join(", ")}
                          </p>
                          {job.location && (
                            <p className="mt-0.5 text-[11px] font-semibold text-[#855E14]">
                              {job.location}
                            </p>
                          )}
                        </td>
                        <td className="px-4 py-4 text-xs text-slate-600 max-w-[220px]">
                          <p className="line-clamp-2">
                            {job.requiredQualifications.join(" · ") ||
                              "Standard institutional criteria"}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[10.5px] font-bold border ${meta.pillClass}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                            />
                            {meta.label}
                          </span>
                          <p className="mt-1 text-[11px] text-slate-500">
                            {closing.label}
                            {closing.daysLeft !== null &&
                            closing.daysLeft >= 0 &&
                            closing.daysLeft <= 7
                              ? ` (${closing.daysLeft}d left)`
                              : ""}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setActiveJob(job)}
                              title="Inspect"
                              className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditTarget(job);
                                setFormOpen(true);
                              }}
                              title="Edit"
                              className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(job)}
                              title="Delete"
                              className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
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
            totalItems={filteredJobs.length}
            pageSize={PAGE_SIZE}
            itemLabel="job openings"
            variant="embedded"
            onPageChange={setCurrentPage}
          />
        </div>
      </main>

      {activeJob && (
        <JobInspectorDrawer
          key={`drawer-job-${activeJob._id}`}
          job={activeJob}
          onClose={() => setActiveJob(null)}
          onQuickUpdate={handleQuickUpdate}
          onOpenFullEdit={(j) => {
            setEditTarget(j);
            setFormOpen(true);
          }}
          onDeleteRequest={(j) => setDeleteTarget(j)}
        />
      )}

{isFormOpen && (
        <JobFormModal
          key={
            activeEditTarget
              ? `form-job-edit-${activeEditTarget._id}`
              : "form-job-create"
          }
          open={isFormOpen}
          editJob={activeEditTarget}
          onClose={() => {
            setFormOpen(false);
            setEditTarget(null);
            if (createParam) {
              router.replace("/careers/jobs", { scroll: false });
            }
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Job Opening"
        description={`Are you sure you want to permanently delete "${
          deleteTarget?.jobTitle || ""
        }"?`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}

export default function JobOpeningsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading Job Openings CMS...
        </div>
      }
    >
      <JobOpeningsContent />
    </Suspense>
  );
}