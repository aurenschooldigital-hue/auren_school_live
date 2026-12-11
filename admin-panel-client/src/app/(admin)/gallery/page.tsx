"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CloudCheck,
  Download,
  Edit3,
  Eye,
  LayoutGrid,
  List,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import Pagination from "@/components/ui/Pagination";
import GalleryStats from "@/components/modules/gallery/GalleryStats";
import GalleryInspectorDrawer from "@/components/modules/gallery/GalleryInspectorDrawer";
import GalleryFormModal from "@/components/modules/gallery/GalleryFormModal";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { galleryService } from "@/services/galleryService";
import { showToast } from "@/lib/toast";
import {
  exportGalleriesToCsv,
  formatShortGalleryId,
  getGalleryDisplayTitle,
  getImageOrientation,
  getImageTag,
} from "@/lib/galleryUtils";
import { formatDateTime } from "@/lib/enquiryUtils";
import {
  ExistingImageUpdate,
  Gallery,
  GalleryStatus,
} from "@/types/galleryTypes";

const PAGE_SIZE = 9;

function GalleryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const createParam = searchParams.get("create");

  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | GalleryStatus>("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "title">("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const [activeGallery, setActiveGallery] = useState<Gallery | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Gallery | null>(null);
  const isFormOpen = formOpen || createParam === "true";
  const activeEditTarget =
    createParam === "true" && !formOpen ? null : editTarget;
  const [deleteTarget, setDeleteTarget] = useState<Gallery | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    const initFetch = async () => {
      try {
        const res = await galleryService.getAll();
        if (mounted) setGalleries(res.data || []);
      } catch (err) {
        if (mounted) {
          const msg =
            err instanceof Error ? err.message : "Failed to load galleries";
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

  const reloadGalleries = useCallback(async () => {
    setError("");
    try {
      const res = await galleryService.getAll();
      setGalleries(res.data || []);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to refresh galleries";
      setError(msg);
      showToast(msg, "error");
    }
  }, []);

  const tagCounts = useMemo(() => {
    const map: Record<string, number> = {};
    galleries.forEach((g) => {
      const galleryTags = new Set(
        g.images.map((img) => getImageTag(img)).filter(Boolean)
      );
      galleryTags.forEach((tag) => {
        map[tag] = (map[tag] || 0) + 1;
      });
    });
    return map;
  }, [galleries]);

  const sortedTags = useMemo(() => Object.keys(tagCounts).sort(), [tagCounts]);

  const filteredGalleries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = galleries.filter((g) => {
      if (statusFilter !== "ALL" && g.status !== statusFilter) return false;
      if (selectedTag !== "ALL") {
        const hasTag = g.images.some((img) => getImageTag(img) === selectedTag);
        if (!hasTag) return false;
      }
      if (q) {
        const haystack = [
          formatShortGalleryId(g._id),
          ...g.images.map((i) => i.title || ""),
          ...g.images.map((i) => i.originalFilename),
          ...g.images.map((i) => getImageTag(i)),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") {
        return getGalleryDisplayTitle(a).localeCompare(
          getGalleryDisplayTitle(b)
        );
      }
      const tA = new Date(a.createdAt).getTime();
      const tB = new Date(b.createdAt).getTime();
      return sortBy === "newest" ? tB - tA : tA - tB;
    });
  }, [galleries, statusFilter, selectedTag, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredGalleries.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedGalleries = filteredGalleries.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedTag("ALL");
    setStatusFilter("ALL");
    setSortBy("newest");
    setCurrentPage(1);
  };

  const handleCreate = async (payload: {
    status: GalleryStatus;
    files: File[];
    imageTags: string[];
    imageTitles: string[];
  }) => {
    await galleryService.create(payload);
    showToast("Media uploaded & published.", "success", "Media CMS");
    await reloadGalleries();
  };

  const handleUpdate = async (
    id: string,
    payload: {
      status: GalleryStatus;
      existingImages: ExistingImageUpdate[];
      newFiles: File[];
      newImageTags: string[];
      newImageTitles: string[];
    }
  ) => {
    const res = await galleryService.update(id, payload);
    if (res.data && activeGallery?._id === id) {
      setActiveGallery(res.data);
    }
    showToast("Media updated successfully.", "success", "Media CMS");
    await reloadGalleries();
  };

  const handleQuickSave = async (
    id: string,
    payload: {
      status: GalleryStatus;
      existingImages: ExistingImageUpdate[];
    }
  ) => {
    const res = await galleryService.update(id, payload);
    if (res.data) setActiveGallery(res.data);
    showToast("Asset metadata saved.", "success", "Media CMS");
    await reloadGalleries();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await galleryService.remove(deleteTarget._id);
      if (activeGallery?._id === deleteTarget._id) setActiveGallery(null);
      setDeleteTarget(null);
      showToast(
        "Media and its Cloudinary assets permanently deleted.",
        "success",
        "Media CMS"
      );
      await reloadGalleries();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to delete media",
        "error"
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-full">
      <TopHeader
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        onCreateNew={() => {
          setEditTarget(null);
          setFormOpen(true);
        }}
        createLabel="Upload Assets"
      />

      <main className="px-4 sm:px-6 pt-5 sm:pt-7 pb-8 space-y-5 sm:space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="font-playfair text-2xl sm:text-[28px] font-bold text-[#0F1D36]">
              Gallery & Media CMS
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 max-w-2xl">
              Curate, organize, optimize, and catalog high-resolution campus
              photography and media assets across digital touchpoints.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => exportGalleriesToCsv(filteredGalleries)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F1D36] hover:border-[#C4A04B]"
            >
              <Download className="h-3.5 w-3.5 text-slate-500" />
              Export Metadata CSV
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
              Batch Upload Assets
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <GalleryStats galleries={galleries} />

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
                placeholder="Search by image title, tag, filename, or #MED ID..."
                className="w-full rounded-lg border border-[#EAE3D2] bg-[#FAF8F3] py-2.5 pl-10 pr-4 text-xs sm:text-sm focus:border-[#C4A04B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 text-xs">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                {filteredGalleries.length} Items
              </span>

              <div className="inline-flex rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    viewMode === "grid"
                      ? "bg-white text-[#0F1D36] shadow-2xs"
                      : "text-slate-500"
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                    viewMode === "list"
                      ? "bg-white text-[#0F1D36] shadow-2xs"
                      : "text-slate-500"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  List
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#A67F2E] hover:text-[#0F1D36]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto rounded-lg bg-[#FAF8F3] p-1.5 border border-[#EFEAE0]">
            <button
              type="button"
              onClick={() => {
                setSelectedTag("ALL");
                setCurrentPage(1);
              }}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                selectedTag === "ALL"
                  ? "bg-[#0F1D36] text-white"
                  : "text-slate-600 hover:bg-white"
              }`}
            >
              All Media ({galleries.length})
            </button>
            {sortedTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSelectedTag(tag);
                  setCurrentPage(1);
                }}
                className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                  selectedTag === tag
                    ? "bg-[#0F1D36] text-white"
                    : "text-slate-600 hover:bg-white"
                }`}
              >
                {tag} ({tagCounts[tag]})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as "ALL" | GalleryStatus);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="ALL">All Statuses (Active & Inactive)</option>
              <option value="Active">Active (Published)</option>
              <option value="Inactive">Inactive (Draft)</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "newest" | "oldest" | "title")
              }
              className="w-full rounded-lg border border-[#EAE3D2] bg-white px-3 py-2 text-xs font-medium text-[#0F1D36] focus:border-[#C4A04B] focus:outline-none"
            >
              <option value="newest">Sort: Most Recent Uploads</option>
              <option value="oldest">Sort: Oldest Uploads</option>
              <option value="title">Sort: Image Title (A–Z)</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-12 text-center text-xs text-slate-500">
            Loading gallery assets...
          </div>
        ) : paginatedGalleries.length === 0 ? (
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-12 text-center space-y-3">
            <p className="font-playfair text-lg font-bold text-[#0F1D36]">
              No Media Assets Found
            </p>
            <p className="text-xs text-slate-500">
              Upload your first campus photography asset or clear active filters.
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {paginatedGalleries.map((item) => {
              const cover = item.images[0];
              const displayTitle = getGalleryDisplayTitle(item);
              const coverTag = getImageTag(cover);
              const allTags = Array.from(
                new Set(item.images.map((img) => getImageTag(img)).filter(Boolean))
              );
              return (
                <div
                  key={item._id}
                  className="group overflow-hidden rounded-xl border border-[#E5DEC9] bg-white shadow-2xs hover:border-[#C4A04B] transition flex flex-col"
                >
                  <div
                    onClick={() => setActiveGallery(item)}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#0F1D36]"
                  >
                    {cover && (
                      <Image
                        src={cover.url}
                        alt={displayTitle}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span className="rounded bg-[#0F1D36]/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                        {item.images.length} Photo
                        {item.images.length > 1 ? "s" : ""} ·{" "}
                        {getImageOrientation(cover) === "portrait"
                          ? "Portrait"
                          : "Landscape"}
                      </span>
                      <span
                        className={`rounded px-2.5 py-1 text-[10px] font-bold ${
                          item.status === "Active"
                            ? "bg-[#C4A04B] text-[#0F1D36]"
                            : "bg-slate-800/85 text-slate-200"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[10.5px] text-white/90">
                      <span className="truncate max-w-[70%]">
                        {cover?.originalFilename}
                      </span>
                      <span className="font-bold text-[#E0BE6B]">
                        {formatShortGalleryId(item._id)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveGallery(item)}
                        className="cursor-pointer font-playfair text-left text-base font-bold text-[#0F1D36] hover:text-[#855E14] line-clamp-1"
                      >
                        {displayTitle}
                      </button>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {coverTag ? (
                          <span className="rounded bg-[#FAF8F3] border border-[#EAE3D2] px-2 py-0.5 text-[10.5px] font-semibold text-[#855E14]">
                            {coverTag}
                          </span>
                        ) : allTags.length > 0 ? (
                          <span className="rounded bg-[#FAF8F3] border border-[#EAE3D2] px-2 py-0.5 text-[10.5px] font-semibold text-slate-600">
                            {allTags[0]}
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-400">
                            Untagged asset
                          </span>
                        )}
                        {allTags.length > 1 && (
                          <span className="text-[10.5px] font-semibold text-slate-500">
                            +{allTags.length - 1} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F3EFE6] pt-3">
                      <span className="text-[11px] font-medium text-slate-500">
                        {formatDateTime(item.createdAt).dateLabel}
                      </span>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveGallery(item);
                          }}
                          title="Inspect"
                          className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditTarget(item);
                            setFormOpen(true);
                          }}
                          title="Edit"
                          className="cursor-pointer rounded-lg p-1.5 text-slate-500 hover:bg-[#FAF8F3] hover:text-[#0F1D36]"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteTarget(item);
                          }}
                          title="Delete"
                          className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFEAE0] bg-[#FAF8F3]/70 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase">
                    <th className="px-5 py-3.5">Image Title</th>
                    <th className="px-4 py-3.5">Assets</th>
                    <th className="px-4 py-3.5">Category Tag</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3EFE6] text-sm">
                  {paginatedGalleries.map((item) => {
                    const displayTitle = getGalleryDisplayTitle(item);
                    const tags = Array.from(
                      new Set(
                        item.images.map((img) => getImageTag(img)).filter(Boolean)
                      )
                    );
                    return (
                      <tr key={item._id} className="hover:bg-[#FAF8F3]/80">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            {item.images[0] && (
                              <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-[#E5DEC9]">
                                <Image
                                  src={item.images[0].url}
                                  alt={displayTitle}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              </div>
                            )}
                            <div className="min-w-0">
                              <button
                                type="button"
                                onClick={() => setActiveGallery(item)}
                                className="cursor-pointer font-bold text-[#0F1D36] hover:text-[#855E14] truncate block text-left"
                              >
                                {displayTitle}
                              </button>
                              <p className="text-[11px] font-bold text-[#A67F2E]">
                                {formatShortGalleryId(item._id)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-semibold text-[#0F1D36]">
                          {item.images.length} Photo(s)
                        </td>
                        <td className="px-4 py-3.5 text-xs text-slate-600">
                          {tags.join(", ") || "—"}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                              item.status === "Active"
                                ? "bg-[#FEF3C7] text-[#855E14]"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setActiveGallery(item)}
                              className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3]"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditTarget(item);
                                setFormOpen(true);
                              }}
                              className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-[#FAF8F3]"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(item)}
                              className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <Pagination
          currentPage={safePage}
          totalItems={filteredGalleries.length}
          pageSize={PAGE_SIZE}
          itemLabel="items"
          variant="card"
          onPageChange={setCurrentPage}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#EAE3D2] bg-white px-5 py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] text-[#A67F2E]">
              <CloudCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0F1D36]">
                Cloudinary WebP Optimization Pipeline Active
              </p>
              <p className="text-[11.5px] text-slate-500">
                All uploads are automatically compressed via Sharp and delivered in WebP format.
              </p>
            </div>
          </div>
        </div>
      </main>

      {activeGallery && (
        <GalleryInspectorDrawer
          key={`drawer-${activeGallery._id}`}
          gallery={activeGallery}
          onClose={() => setActiveGallery(null)}
          onQuickSave={handleQuickSave}
          onOpenFullEdit={(g) => {
            setEditTarget(g);
            setFormOpen(true);
          }}
          onDeleteRequest={(g) => setDeleteTarget(g)}
        />
      )}

      {isFormOpen && (
        <GalleryFormModal
          key={
            activeEditTarget
              ? `form-edit-${activeEditTarget._id}`
              : "form-create"
          }
          open={isFormOpen}
          editGallery={activeEditTarget}
          onClose={() => {
            setFormOpen(false);
            setEditTarget(null);
            if (createParam) {
              router.replace("/gallery", { scroll: false });
            }
          }}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
        />
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Are you sure you want to permanently delete "${
          deleteTarget ? getGalleryDisplayTitle(deleteTarget) : ""
        }" and remove all ${
          deleteTarget?.images.length || 0
        } image(s) from Cloudinary?`}
        isLoading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}

export default function GalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-xs font-semibold text-slate-500">
          Loading Gallery & Media CMS...
        </div>
      }
    >
      <GalleryContent />
    </Suspense>
  );
}