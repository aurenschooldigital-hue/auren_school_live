"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  FileText,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Mail,
  MessageSquare,
  Newspaper,
  Search,
  X,
} from "lucide-react";
import { enquiryService } from "@/services/enquiryService";
import { contactService } from "@/services/contactService";
import { newsEventService } from "@/services/newsEventService";
import { jobService } from "@/services/jobService";
import { applicationService } from "@/services/applicationService";
import { galleryService } from "@/services/galleryService";
import { JobOpening } from "@/types/jobTypes";
import { JobApplication } from "@/types/applicationTypes";
import { Gallery } from "@/types/galleryTypes";

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  type: "enquiry" | "contact" | "news" | "job" | "application" | "gallery" | "nav";
  url: string;
}

const STATIC_PAGES: SearchResultItem[] = [
  {
    id: "nav-dashboard",
    title: "Dashboard",
    subtitle: "Overview & Analytics KPI metrics",
    type: "nav",
    url: "/dashboard",
  },
  {
    id: "nav-enquiries",
    title: "Admissions Enquiries",
    subtitle: "Manage student applications & triage",
    type: "nav",
    url: "/enquiries",
  },
  {
    id: "nav-contacts",
    title: "Contact Requests",
    subtitle: "Parent discovery calls & consultation slots",
    type: "nav",
    url: "/contacts",
  },
  {
    id: "nav-news",
    title: "News & Events CMS",
    subtitle: "Chronicles, campus symposia & press",
    type: "nav",
    url: "/news-events",
  },
  {
    id: "nav-gallery",
    title: "Gallery & Media",
    subtitle: "Photo albums and campus media assets",
    type: "nav",
    url: "/gallery",
  },
  {
    id: "nav-jobs",
    title: "Job Openings",
    subtitle: "Faculty and administrative job listings",
    type: "nav",
    url: "/careers/jobs",
  },
  {
    id: "nav-applications",
    title: "Job Applications",
    subtitle: "Candidate resumes and career dossiers",
    type: "nav",
    url: "/careers/applications",
  },
];

export default function GlobalSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close when clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Clean input handler without cascading renders
  const handleInputChange = (val: string) => {
    setQuery(val);
    setIsOpen(true);
    if (!val.trim()) {
      setResults([]);
      setLoading(false);
    }
  };

  // Debounced parallel multi-entity search
  useEffect(() => {
    const term = query.trim().toLowerCase();
    if (!term) return;

    let mounted = true;
    const timer = setTimeout(async () => {
      setLoading(true);

      try {
        const matchingNavs = STATIC_PAGES.filter(
          (p) =>
            p.title.toLowerCase().includes(term) ||
            p.subtitle.toLowerCase().includes(term)
        );

        // Run parallel queries safely across all backend endpoints
        const [enqRes, contactRes, newsRes, jobRes, appRes, galleryRes] =
          await Promise.allSettled([
            enquiryService.getAll({paginate:false}),
            contactService.getAll({ paginate: false }),
            newsEventService.getAll({ paginate: false }),
            jobService.getAll(),
            applicationService.getAll(),
            galleryService.getAll(),
          ]);

        if (!mounted) return;

        const combined: SearchResultItem[] = [...matchingNavs];

        // 1. Enquiries
        if (enqRes.status === "fulfilled" && enqRes.value?.data) {
          const matchedEnquiries = enqRes.value.data
            .filter((item) =>
              [
                item.fullName,
                item.studentFullName,
                item.email,
                item.phoneNumber,
              ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(term)
            )
            .slice(0, 3)
            .map((item) => ({
              id: item._id,
              title: item.studentFullName || item.fullName,
              subtitle: `Admissions · ${item.email} · Grade ${item.gradeInterestedIn?.join(", ") || ""}`,
              type: "enquiry" as const,
              url: `/enquiries?id=${item._id}`,
            }));
          combined.push(...matchedEnquiries);
        }

        // 2. Contacts
        if (contactRes.status === "fulfilled" && contactRes.value?.data) {
          const matchedContacts = contactRes.value.data
            .filter((item) =>
              [item.fullName, item.email, item.phone]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(term)
            )
            .slice(0, 3)
            .map((item) => ({
              id: item._id,
              title: item.fullName,
              subtitle: `Contact Request · Grade ${item.anticipatedGradeLevel} · ${item.email}`,
              type: "contact" as const,
              url: `/contacts?id=${item._id}`,
            }));
          combined.push(...matchedContacts);
        }

        // 3. News & Events
        if (newsRes.status === "fulfilled" && newsRes.value?.data) {
          const matchedNews = newsRes.value.data
            .filter((item) =>
              [item.headline, item.chronicleCode, item.synopsis]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(term)
            )
            .slice(0, 3)
            .map((item) => ({
              id: item._id,
              title: item.headline,
              subtitle: `Chronicle · ${item.chronicleCode || "News Event"} · Status: ${item.status}`,
              type: "news" as const,
              url: `/news-events?id=${item._id}`,
            }));
          combined.push(...matchedNews);
        }

        // 4. Job Openings (Uses jobTitle & department array)
        if (jobRes.status === "fulfilled" && jobRes.value?.data) {
          const jobsList: JobOpening[] = Array.isArray(jobRes.value.data)
            ? (jobRes.value.data as JobOpening[])
            : [];

          const matchedJobs = jobsList
            .filter((item: JobOpening) =>
              [
                item.jobTitle,
                item.requisitionNumber,
                ...(item.department || []),
              ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(term)
            )
            .slice(0, 2)
            .map((item: JobOpening) => ({
              id: item._id,
              title: item.jobTitle,
              subtitle: `Job Opening · ${item.department?.join(", ") || "Faculty"} · ${item.status}`,
              type: "job" as const,
              url: `/careers/jobs?id=${item._id}`,
            }));
          combined.push(...matchedJobs);
        }

        // 5. Job Applications (Uses applicantName, jobTitle & email)
        if (appRes.status === "fulfilled" && appRes.value?.data) {
          const appsList: JobApplication[] = Array.isArray(appRes.value.data)
            ? (appRes.value.data as JobApplication[])
            : [];

          const matchedApps = appsList
            .filter((item: JobApplication) =>
              [
                item.applicantName,
                item.email,
                item.jobTitle,
                item.applicationNumber,
              ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(term)
            )
            .slice(0, 2)
            .map((item: JobApplication) => ({
              id: item._id,
              title: item.applicantName,
              subtitle: `Applicant · ${item.jobTitle} · ${item.email}`,
              type: "application" as const,
              url: `/careers/applications?id=${item._id}`,
            }));
          combined.push(...matchedApps);
        }

        // 6. Gallery Media (Optional search in photo albums)
        if (galleryRes.status === "fulfilled" && galleryRes.value?.data) {
          const galleryList: Gallery[] = Array.isArray(galleryRes.value.data)
            ? (galleryRes.value.data as Gallery[])
            : [];

          const matchedGalleries = galleryList
            .filter((item: Gallery) =>
              (item.title || "").toLowerCase().includes(term)
            )
            .slice(0, 2)
            .map((item: Gallery) => ({
              id: item._id,
              title: item.title || "Campus Gallery Album",
              subtitle: `Media Album · ${item.images?.length || 0} photos`,
              type: "gallery" as const,
              url: `/gallery?id=${item._id}`,
            }));
          combined.push(...matchedGalleries);
        }

        setResults(combined);
      } catch {
        // Silent graceful fallback
      } finally {
        if (mounted) setLoading(false);
      }
    }, 250);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [query]);

  const handleSelect = (url: string) => {
    setIsOpen(false);
    setQuery("");
    setResults([]);
    router.push(url);
  };

  const getIcon = (type: SearchResultItem["type"]) => {
    switch (type) {
      case "enquiry":
        return <Mail className="h-4 w-4 text-[#855E14]" />;
      case "contact":
        return <MessageSquare className="h-4 w-4 text-emerald-600" />;
      case "news":
        return <Newspaper className="h-4 w-4 text-[#0F1D36]" />;
      case "job":
        return <Briefcase className="h-4 w-4 text-sky-600" />;
      case "application":
        return <FileText className="h-4 w-4 text-violet-600" />;
      case "gallery":
        return <ImageIcon className="h-4 w-4 text-[#C4A04B]" />;
      case "nav":
      default:
        return <LayoutGrid className="h-4 w-4 text-slate-500" />;
    }
  };

  return (
    <div ref={containerRef} className="relative w-80 lg:w-96">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Global Search (Enquiries, News, Jobs...)"
          className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 pl-9 pr-14 text-[13px] text-[#0F1D36] placeholder:text-slate-400 focus:border-[#C4A04B] focus:bg-white focus:outline-none transition shadow-2xs"
        />

        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-400" />
          ) : query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setResults([]);
                setLoading(false);
              }}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block rounded border border-[#E5DEC9] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 shadow-2xs">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Global Results Dropdown */}
      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-1.5 w-full max-h-[380px] overflow-y-auto rounded-xl border border-[#E5DEC9] bg-white shadow-2xl divide-y divide-[#F3EFE6]">
          {query.trim().length === 0 ? (
            <div className="p-3">
              <p className="px-2 pb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Quick Navigation
              </p>
              <div className="space-y-0.5">
                {STATIC_PAGES.slice(0, 5).map((page) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelect(page.url)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-[#FAF8F3] transition"
                  >
                    {getIcon(page.type)}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#0F1D36]">
                        {page.title}
                      </p>
                      <p className="text-[10.5px] text-slate-500 truncate">
                        {page.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 && !loading ? (
            <div className="p-6 text-center text-xs text-slate-500">
              No matching records found across AUREN Portal.
            </div>
          ) : (
            <div className="p-2 space-y-1">
              <p className="px-2 py-1 text-[10.5px] font-bold tracking-wider text-[#855E14] uppercase">
                {results.length} Search Results
              </p>
              {results.map((item) => (
                <button
                  key={`${item.type}-${item.id}`}
                  type="button"
                  onClick={() => handleSelect(item.url)}
                  className="flex w-full items-start gap-3 rounded-lg px-2.5 py-2 text-left hover:bg-[#FAF8F3] transition"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#FAF8F3] border border-[#EAE3D2]">
                    {getIcon(item.type)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#0F1D36] truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}