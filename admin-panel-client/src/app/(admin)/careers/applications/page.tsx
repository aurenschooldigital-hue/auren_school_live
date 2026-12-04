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
  Download,
  Eye,
  FileText,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import Pagination from "@/components/ui/Pagination";
import ConfirmModal from "@/components/ui/ConfirmModal";
import ApplicationStats from "@/components/modules/applications/ApplicationStats";
import ApplicationDrawer from "@/components/modules/applications/ApplicationDrawer";
import { applicationService } from "@/services/applicationService";
import { jobService } from "@/services/jobService";
import { showToast } from "@/lib/toast";
import {
  APPLICATION_STATUS_META,
  exportApplicationsToCsv,
} from "@/lib/applicationUtils";
import { formatDateTime } from "@/lib/enquiryUtils";
import { getInitials } from "@/lib/utils";
import {
  ApplicationStatus,
  JobApplication,
} from "@/types/applicationTypes";
import { JobOpening } from "@/types/jobTypes";

const PAGE_SIZE = 10;

function ApplicationsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const inspectId = searchParams.get("id");
  const jobOpeningFilterParam = searchParams.get("jobOpening");

  const [applications, setApplications] = useState<JobApplication[]>([]);
  const applicationsRef = useRef<JobApplication[]>([]);
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [statusTab, setStatusTab] = useState<"ALL" | ApplicationStatus>("ALL");
  const [jobFilter, setJobFilter] = useState(jobOpeningFilterParam || "ALL");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeApplication, setActiveApplication] =
    useState<JobApplication | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<JobApplication | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    applicationsRef.current = applications;
  }, [applications]);

  // Initial fetch
  useEffect(() => {
    let mounted = true;
    const initFetch = async () => {
      try {
        const [appRes, jobsRes] = await Promise.allSettled([
          applicationService.getAll(),
          jobService.getAll(),
        ]);

        if (!mounted) return;

        if (appRes.status === "fulfilled" && appRes.value.data) {
          setApplications(appRes.value.data);
        }
        if (jobsRes.status === "fulfilled" && jobsRes.value.data) {
          setJobs(jobsRes.value.data);
        }
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error ? err.message : "Failed to load applications";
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

  // Auto-open drawer if ?id=... is present in URL (e.g. from notification)
  useEffect(() => {
    if (!inspectId) return;
    let mounted = true;

    const openFromUrl = async () => {
      try {
        const res = await applicationService.getById(inspectId);
        if (mounted && res.data) {
          setActiveApplication(res.data);
          return;
        }
      } catch (err) {
        const fallback = applicationsRef.current.find(
          (a) => a._id === inspectId
        );
        if (mounted && fallback) {
          setActiveApplication(fallback);
          return;
        }
        if (mounted) {
          showToast(
            err instanceof Error ? err.message : "Application not found",
            "error"
          );
        }
      }
    };

    void openFromUrl();
    return () => {
      mounted = false;
    };
  }, [inspectId]);

  const reloadApplications = useCallback(async () => {
    setError("");
    try {
      const res = await applicationService.getAll();
      setApplications(res.data || []);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to refresh applications";
      setError(msg);
      showToast(msg, "error");
    }
  }, []);

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = applications.filter((app) => {
      if (statusTab !== "ALL" && app.status !== statusTab) return false;
      if (jobFilter !== "ALL") {
        const jobId =
          typeof app.jobOpening === "object"
            ? app.jobOpening?._id
            : app.jobOpening;
        if (jobId !== jobFilter) return false;
      }
      if (q) {
        const haystack = [
          app.applicantName,
          app.applicationNumber,
          app.jobTitle,
          app.email,
          app.phoneNumber,
          app.currentInstitutionAndRole,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const tA = new Date(a.createdAt).getTime();
      const tB = new Date(b.createdAt).getTime();
      return sortOrder === "newest" ? tB - tA : tA - tB;
    });
  }, [applications, statusTab, jobFilter, searchQuery, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApplications.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedApplications = filteredApplications.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleCloseDrawer = useCallback(() => {
    setActiveApplication(null);
    if (inspectId) {
      router.replace("/careers/applications", { scroll: false });
    }
  }, [inspectId, router]);

  const handleStatusChange = async (
    id: string,
    nextStatus: ApplicationStatus
  ) => {
    try {
      const res = await applicationService.update(id, { status: nextStatus });
      if (res.data && activeApplication?._id === id) {
        setActiveApplication(res.data);
      }
      showToast(
        `Application advanced to ${APPLICATION_STATUS_META[nextStatus]?.label || nextStatus}.`,
        "success",
        "Pipeline Updated"
      );
      await reloadApplications();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Status update failed";
      showToast(msg, "error");
    }
  };

  const handleBulkStatusChange = async (status: ApplicationStatus) => {
    if (selectedIds.length === 0) return;
    try {
      await Promise.all(
        selectedIds.map((id) => applicationService.update(id, { status }))
      );
      showToast(
        `${selectedIds.length} candidate dossiers updated to ${APPLICATION_STATUS_META[status].label}.`,
        "success"
      );
      setSelectedIds([]);
      await reloadApplications();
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
      await applicationService.remove(deleteTarget._id);
      if (activeApplication?._id === deleteTarget._id) handleCloseDrawer();
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast("Job application deleted permanently.", "success");
      await reloadApplications();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to delete application",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  const statusCounts = useMemo(() => {
    const map: Record<string, number> = { ALL: applications.length };
    applications.forEach((a) => {
      map[a.status] = (map[a.status] || 0) + 1;
    });
    return map;
  }, [applications]);

  const tabs: Array<{ key: "ALL" | ApplicationStatus; label: string }> = [
    { key: "ALL", label: "All Applications" },
    { key: "Applied", label: "New Submissions" },
    { key: "Under_Review", label: "Under Review" },
    { key: "Shortlisted", label: "Shortlisted" },
    { key: "Interview_Scheduled", label: "Demo & Interview" },
    { key: "Offered", label: "Offer Stage" },
    { key: "Rejected", label: "Archived / Rejected" },
  ];

  return (
    <div className="min-h-full">
      <TopHeader />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 pb-8 space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              Job Applications & Candidate Dossiers
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Review, evaluate, advance, and curate incoming educator,
              leadership, and operational dossiers across institutional academic
              cycles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                exportApplicationsToCsv(
                  selectedIds.length > 0
                    ? applications.filter((a) => selectedIds.includes(a._id))
                    : filteredApplications
                )
              }
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              Batch Export CSV
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <ApplicationStats applications={applications} />

        {/* Filters Box */}
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] p-1.5 border border-[#EFEAE0]">
              {tabs.map((tab) => {
                const active = statusTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setStatusTab(tab.key);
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
                setStatusTab("ALL");
                setJobFilter("ALL");
                setSortOrder("newest");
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
                placeholder="Search candidate name, requisition code, degree, specialty..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] py-2 pl-10 pr-3 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={jobFilter}
              onChange={(e) => {
                setJobFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="ALL">All Requisitions & Roles</option>
              {jobs.map((j) => (
                <option key={j._id} value={j._id}>
                  {j.requisitionNumber || j.jobTitle} - {j.jobTitle}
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
              <option value="newest">Sort: Most Recent Submissions</option>
              <option value="oldest">Sort: Oldest Submissions First</option>
            </select>
          </div>
        </div>

        {/* Candidate Dossier Table / Cards */}
        <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white">
          {selectedIds.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE0] bg-[#FAF8F3] px-5 py-3">
              <span className="text-xs font-bold text-[#0F1D36]">
                {selectedIds.length} Candidate Dossier(s) Selected
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleBulkStatusChange("Shortlisted")}
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                >
                  Mark Shortlisted
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void handleBulkStatusChange("Interview_Scheduled")
                  }
                  className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                >
                  Schedule Demo / Intv
                </button>
              </div>
            </div>
          )}

          {/* Mobile View (< md) */}
          <div className="divide-y divide-[#EFEAE0] md:hidden">
            {loading ? (
              <p className="p-8 text-center text-xs text-slate-500">
                Loading candidate dossiers...
              </p>
            ) : paginatedApplications.length === 0 ? (
              <p className="p-8 text-center text-xs text-slate-500">
                No job applications match your filters.
              </p>
            ) : (
              paginatedApplications.map((app) => {
                const meta = APPLICATION_STATUS_META[app.status];
                return (
                  <div key={app._id} className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-xs font-bold text-white">
                          {getInitials(app.applicantName)}
                        </div>
                        <div>
                          <button
                            type="button"
                            onClick={() => setActiveApplication(app)}
                            className="font-playfair text-base font-bold text-[#0F1D36] text-left block"
                          >
                            {app.applicantName}
                          </button>
                          <p className="text-xs font-semibold text-[#855E14]">
                            {app.jobTitle}
                          </p>
                        </div>
                      </div>
                      <span className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-bold border ${meta.pillClass}`}>
                        {meta.label}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 space-y-1">
                      <p>{app.currentInstitutionAndRole} · {app.teachingExperience}</p>
                      <p className="flex items-center gap-1.5 text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Safeguarding: {app.safeguardingStatus}
                      </p>
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveApplication(app)}
                        className="rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-semibold text-[#0F1D36]"
                      >
                        Inspect Dossier
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(app)}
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

          {/* Desktop Table View (>= md) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEAE0] bg-[#FAF8F3]/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                  <th className="w-12 px-5 py-3.5">
                    <input
                      type="checkbox"
                      checked={
                        paginatedApplications.length > 0 &&
                        paginatedApplications.every((a) =>
                          selectedIds.includes(a._id)
                        )
                      }
                      onChange={() => {
                        const pageIds = paginatedApplications.map((a) => a._id);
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
                  <th className="px-4 py-3.5">Candidate & Applied Role</th>
                  <th className="px-4 py-3.5">Experience & Institution</th>
                  <th className="px-4 py-3.5">Documents & Vetting</th>
                  <th className="px-4 py-3.5">Pipeline Stage</th>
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
                      Loading candidate dossiers...
                    </td>
                  </tr>
                ) : paginatedApplications.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-12 text-center text-xs text-slate-500"
                    >
                      No candidate dossiers match your criteria.
                    </td>
                  </tr>
                ) : (
                  paginatedApplications.map((app) => {
                    const meta = APPLICATION_STATUS_META[app.status];
                    const { dateLabel } = formatDateTime(app.createdAt);
                    return (
                      <tr key={app._id} className="hover:bg-[#FAF8F3]/80">
                        <td className="px-5 py-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(app._id)}
                            onChange={() =>
                              setSelectedIds((prev) =>
                                prev.includes(app._id)
                                  ? prev.filter((i) => i !== app._id)
                                  : [...prev, app._id]
                              )
                            }
                            className="h-4 w-4 rounded accent-[#0F1D36]"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1D36] text-xs font-bold text-white">
                              {getInitials(app.applicantName)}
                            </div>
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => setActiveApplication(app)}
                                className="cursor-pointer font-playfair text-base font-bold text-[#0F1D36] hover:text-[#855E14] text-left block"
                              >
                                {app.applicantName}
                              </button>
                              <p className="text-xs font-semibold text-[#855E14]">
                                {app.jobTitle}
                              </p>
                              <p className="text-[11px] font-bold text-[#A67F2E]">
                                {app.applicationNumber}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <p className="text-xs font-bold text-[#0F1D36] truncate max-w-[220px]">
                            {app.currentInstitutionAndRole}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {app.teachingExperience}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                            <FileText className="h-3.5 w-3.5 text-[#C4A04B]" />
                            <span>{app.documents.length} Document(s) (PDF)</span>
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                            <ShieldCheck className="h-3 w-3" />
                            <span>Safeguarding: {app.safeguardingStatus}</span>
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
                          <p className="mt-1 text-[11px] text-slate-400">
                            Applied: {dateLabel}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setActiveApplication(app)}
                              title="Inspect Dossier"
                              className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(app)}
                              title="Delete Dossier"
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
            totalItems={filteredApplications.length}
            pageSize={PAGE_SIZE}
            itemLabel="dossiers"
            variant="embedded"
            onPageChange={setCurrentPage}
          />
        </div>
      </main>

      {activeApplication && (
        <ApplicationDrawer
          key={`drawer-app-${activeApplication._id}`}
          application={activeApplication}
          onClose={handleCloseDrawer}
          onStatusChange={handleStatusChange}
          onDeleteRequest={(a) => setDeleteTarget(a)}
        />
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Candidate Dossier"
        description={`Are you sure you want to permanently delete the application of "${
          deleteTarget?.applicantName || ""
        }" (${deleteTarget?.applicationNumber || ""})?`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}

export default function ApplicationsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading Candidate Dossiers...
        </div>
      }
    >
      <ApplicationsContent />
    </Suspense>
  );
}