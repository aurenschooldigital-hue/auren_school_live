
import mongoose from "mongoose";

import * as jobOpeningRepo from "../repositories/jobOpeningRepo.js";
import * as jobApplicationRepo from "../repositories/jobApplicationRepo.js";
import { paginationHelper } from "../utils/paginationHelper.js";

// ------------------------------------------
// CREATE JOB OPENING
// ------------------------------------------

export const createJobOpeningService = async (data, createdBy) => {
  if (!data.jobTitle) {
    throw new Error("Job title is required");
  }

  if (!data.department) {
    throw new Error("Department is required");
  }
  if (!data.location?.trim()) {
  throw new Error("Job location is required");
}

  // Check duplicate requisition number if supplied
  if (data.requisitionNumber) {
    const existing =
      await jobOpeningRepo.getJobOpeningByRequisitionNumberRepo(
        data.requisitionNumber
      );

    if (existing) {
      throw new Error("Requisition number already exists");
    }
  }

  const jobOpeningData = {
    ...data,
     location: data.location.trim(),
    createdBy,
  };

  return await jobOpeningRepo.createJobOpeningRepo(jobOpeningData);
};

// ------------------------------------------
// VIEW ALL JOB OPENINGS + DASHBOARD SUMMARY
// ------------------------------------------

export const getAllJobOpeningsService = async (query = {}) => {
  // PAGINATION
  const { page, limit: defaultLimit, paginate } =
    paginationHelper(query);

  const limit = Math.min(defaultLimit, 100);
  const skip = paginate ? (page - 1) * limit : 0;

  // FILTER
  const filter = {};

  if (query.status && query.status !== "all") {
    filter.status = query.status;
  }

  if (query.department) {
    filter.department = query.department;
  }

  if (query.search?.trim()) {
    const search = query.search.trim();

    filter.$or = [
      { jobTitle: { $regex: search, $options: "i" } },
      { requisitionNumber: { $regex: search, $options: "i" } },
      { department: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
    ];
  }

  // SORTING
  const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "jobTitle",
    "requisitionNumber",
    "closingDate",
    "status",
  ];

  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : "createdAt";

  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";

  // START OF CURRENT WEEK (MONDAY)
  const now = new Date();

  const startOfWeek = new Date(now);
  startOfWeek.setHours(0, 0, 0, 0);

  const day = startOfWeek.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  startOfWeek.setDate(startOfWeek.getDate() + difference);

  // FETCH DATA
  const [
    allJobOpenings,
    jobOpenings,
    total,
    applicationStats,
  ] = await Promise.all([
    // All matching records for dashboard summary
    jobOpeningRepo.getAllJobOpeningsRepo(filter),

    // Paginated records
    jobOpeningRepo.getAllJobOpeningsRepo(filter, {
      skip,
      limit,
      paginate,
      sortBy,
      sortOrder,
    }),

    // Total matching records
    jobOpeningRepo.countJobOpeningsRepo(filter),

    // Application dashboard statistics
    jobApplicationRepo.getJobApplicationDashboardStatsRepo(
      startOfWeek
    ),
  ]);

  // PUBLISHED OPENINGS
  const publishedOpenings = allJobOpenings.filter(
    (job) => job.status === "Published"
  );

  // CLOSING SOON
  const closingDeadline = new Date(now);
  closingDeadline.setDate(closingDeadline.getDate() + 7);

  const closingSoon = publishedOpenings
    .filter((job) => {
      if (!job.closingDate) return false;

      const closingDate = new Date(job.closingDate);

      return closingDate >= now && closingDate <= closingDeadline;
    })
    .sort(
      (a, b) =>
        new Date(a.closingDate) - new Date(b.closingDate)
    );

  // NORMALIZE DEPARTMENTS
  const getDepartments = (job) => {
    if (Array.isArray(job.department)) {
      return job.department;
    }

    return job.department ? [job.department] : [];
  };

  // ACTIVE RECRUITING DEPARTMENTS
  const recruitingDepartments = [
    ...new Set(
      publishedOpenings.flatMap((job) => getDepartments(job))
    ),
  ].filter(Boolean);

  // PUBLIC PORTAL PUBLISHING
  const portalEnabled = publishedOpenings.filter(
    (job) => job.publishingChannels?.publicPortal === true
  );

  // TES GLOBAL PUBLISHING
  const tesEnabled = publishedOpenings.filter(
    (job) => job.publishingChannels?.tesGlobal === true
  );

  // LINKEDIN EDUCATION PUBLISHING
  const linkedinEnabled = publishedOpenings.filter(
    (job) =>
      job.publishingChannels?.linkedinEducation === true
  );

  // APPLICATION STATISTICS
  const applicationsReceivedThisWeek =
    applicationStats.receivedThisWeek || 0;

  const screenedApplications = applicationStats.screened || 0;

  const totalApplications = applicationStats.totalApplications || 0;

  const screenedPercentage =
    totalApplications > 0
      ? Math.round(
          (screenedApplications / totalApplications) * 100
        )
      : 0;

  // ACADEMIC OPENINGS
  const academicOpenings = publishedOpenings.filter(
    (job) =>
      getDepartments(job).some((department) =>
        /academic|stem|science|primary|arts|faculty/i.test(
          department
        )
      )
  ).length;

  // LEADERSHIP OPENINGS
  const leadershipOpenings = publishedOpenings.filter(
    (job) =>
      getDepartments(job).some((department) =>
        /leadership|principal|rector|director|head/i.test(
          department
        )
      )
  ).length;

  // PAGINATION
  const totalPages = paginate
    ? Math.ceil(total / limit)
    : 1;

  return {
    summary: {
      // Card 1: Active Openings
      activeOpenings: {
        total: publishedOpenings.length,
        academic: academicOpenings,
        leadership: leadershipOpenings,
      },

      // Card 2: Applications
      applications: {
        total: totalApplications,
        receivedThisWeek: applicationsReceivedThisWeek,
        screened: screenedApplications,
        screenedPercentage,
      },

      // Card 3: Closing Soon
      closingSoon: {
        total: closingSoon.length,
        openings: closingSoon.map((job) => ({
          _id: job._id,
          jobTitle: job.jobTitle,
          requisitionNumber: job.requisitionNumber,
          closingDate: job.closingDate,
        })),
      },

      // Card 4: Recruiting Departments
      recruitingDepartments: {
        total: recruitingDepartments.length,
        departments: recruitingDepartments,
      },

      // Card 5: Portal & Feeds
      portalAndFeeds: {
        publicPortal: {
          enabled: portalEnabled.length,
          totalPublished: publishedOpenings.length,
        },

        tesGlobal: {
          enabled: tesEnabled.length,
        },

        linkedinEducation: {
          enabled: linkedinEnabled.length,
        },

        syncTrackingAvailable: false,
      },
    },

    jobOpenings,

    pagination: {
      totalRecords: total,
      currentPage: page,
      limit: paginate ? limit : total,
      totalPages,
      hasNextPage: paginate && page < totalPages,
      hasPrevPage: paginate && page > 1,
    },
  };
};

// ------------------------------------------
// VIEW ONE JOB OPENING
// ------------------------------------------

export const getJobOpeningByIdService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid job opening ID");
  }

  const jobOpening =
    await jobOpeningRepo.getJobOpeningByIdRepo(id);

  if (!jobOpening) {
    throw new Error("Job opening not found");
  }

  return jobOpening;
};

// ------------------------------------------
// UPDATE JOB OPENING
// ------------------------------------------

export const updateJobOpeningService = async (
  id,
  data,
  updatedBy
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid job opening ID");
  }

  const existingJobOpening =
    await jobOpeningRepo.getJobOpeningByIdRepo(id);

  if (!existingJobOpening) {
    throw new Error("Job opening not found");
  }

  if (data.location !== undefined && !data.location.trim()) {
  throw new Error("Job location cannot be empty");
}

  // Check duplicate requisition number
  if (
    data.requisitionNumber &&
    data.requisitionNumber !== existingJobOpening.requisitionNumber
  ) {
    const duplicate =
      await jobOpeningRepo.getJobOpeningByRequisitionNumberRepo(
        data.requisitionNumber
      );

    if (duplicate) {
      throw new Error("Requisition number already exists");
    }
  }

  const updatedData = {
    ...data,
    updatedBy,
  };

  const updatedJobOpening =
    await jobOpeningRepo.updateJobOpeningRepo(id, updatedData);

  if (!updatedJobOpening) {
    throw new Error("Failed to update job opening");
  }

  return updatedJobOpening;
};

// ------------------------------------------
// DELETE JOB OPENING (PERMANENT)
// ------------------------------------------

export const deleteJobOpeningService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid job opening ID");
  }

  const existingJobOpening =
    await jobOpeningRepo.getJobOpeningByIdRepo(id);

  if (!existingJobOpening) {
    throw new Error("Job opening not found");
  }

  return await jobOpeningRepo.deleteJobOpeningRepo(id);
};

export const updateJobOpeningStatusService = async (id, status, updatedBy) => {
 const allowedStatuses = [
    "Draft",
    "Published",
    "Inactive",
    "Closed",
  ];

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid job opening ID");
  }

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid job opening status");
  }

  const existingJobOpening =
    await jobOpeningRepo.getJobOpeningByIdRepo(id);

  if (!existingJobOpening) {
    throw new Error("Job opening not found");
  }

  return await jobOpeningRepo.updateJobOpeningRepo(id, {
    status,
    updatedBy,
  });
};
