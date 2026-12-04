  import { randomUUID } from "node:crypto";

import * as jobApplicationRepository from "../repositories/jobApplicationRepo.js";

import * as emailService from "../utils/emailUtil.js";

import * as googleSheetUtil from "../utils/googleSheetsUtil.js";

import * as cloudinaryUtil from "../utils/cloudinaryUtil.js";

import { paginationHelper } from "../utils/paginationHelper.js";

import { notifyAdmins } from "./notificationService.js";



const JOB_APPLICATION_SHEET = "Job Applications";

const JOB_APPLICATION_COLUMNS = [
  { key: "applicationNumber", header: "Application Number" },
  { key: "appliedDate", header: "Applied Date" },
  { key: "applicantName", header: "Applicant Name" },
  { key: "email", header: "Email" },
  { key: "phoneNumber", header: "Phone Number" },
  { key: "jobTitle", header: "Job Title" },
  { key: "currentInstitutionAndRole", header: "Current Institution & Role" },
  { key: "teachingExperience", header: "Teaching Experience" },
  { key: "coverLetter", header: "Cover Letter" },
  { key: "documents", header: "CV / Portfolio" },
  { key: "status", header: "Application Status" },
];


// ==========================================
// UPLOAD JOB APPLICATION DOCUMENT TO CLOUDINARY
// ==========================================

const uploadJobApplicationDocument = async (file) => {
  if (!file?.buffer) {
    throw new Error("Document file buffer is required");
  }

  const uploadedDocument =
    await cloudinaryUtil.uploadDocumentToCloudinary(
      file.buffer,
      "auren/job-applications",
      file.originalname
    );

  return {
    url: uploadedDocument.url,
    publicId: uploadedDocument.publicId,
    resourceType: uploadedDocument.resourceType,
    originalFilename: file.originalname,
    format: uploadedDocument.format,
  };
};

// ==========================================
// GOOGLE SHEETS SYNC
// ==========================================

const addJobApplicationToSheet = async (application) => {
  const documents = (application.documents || [])
    .map((doc) => doc.url)
    .filter(Boolean)
    .join("\n");

  return googleSheetUtil.appendToGoogleSheet({
    sheetName: JOB_APPLICATION_SHEET,
    columns: JOB_APPLICATION_COLUMNS,
    data: {
      applicationNumber: application.applicationNumber,
      appliedDate: application.createdAt
        ? new Date(application.createdAt).toLocaleString(
            "en-IN",
            {
              timeZone: "Asia/Kolkata",
            }
          )
        : new Date().toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
          }),
      applicantName: application.applicantName,
      email: application.email,
      phoneNumber: String(application.phoneNumber || ""),
      jobTitle: application.jobTitle,
      currentInstitutionAndRole:
        application.currentInstitutionAndRole,
      teachingExperience: application.teachingExperience,
      coverLetter: application.coverLetter,
      documents,
      status: application.status,
    },
  });
};



// ==========================================
// GENERATE APPLICATION NUMBER
// ==========================================

const generateApplicationNumber = async () => {
  let applicationNumber;
  let existingApplication;

  do {
    const date = new Date()
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "");

    const uniqueCode = randomUUID()
      .split("-")[0]
      .toUpperCase();

    applicationNumber = `AUR-APP-${date}-${uniqueCode}`;

    existingApplication =
      await jobApplicationRepository.getApplicationByNumber(
        applicationNumber
      );
  } while (existingApplication);

  return applicationNumber;
};
// ==========================================
// CREATE JOB APPLICATION
// ==========================================

// ==========================================
// CREATE JOB APPLICATION
// ==========================================

export const createJobApplicationService = async (payload) => {
  const email = payload.email?.trim().toLowerCase();

  // CHECK REQUIRED DOCUMENT
  if (!payload.documents?.length) {
    const error = new Error(
      "At least one CV or portfolio document is required."
    );

    error.statusCode = 400;
    throw error;
  }

  // CHECK DUPLICATE APPLICATION
  const existingApplication =
    await jobApplicationRepository.findDuplicateApplication(
      payload.jobOpening,
      email
    );

  if (existingApplication) {
    const error = new Error(
      "You have already applied for this job opening."
    );

    error.statusCode = 409;
    throw error;
  }

  // GENERATE APPLICATION NUMBER
  const applicationNumber =
    await generateApplicationNumber();

  // UPLOAD DOCUMENT TO CLOUDINARY
  const documents = await Promise.all(
    payload.documents.map((file) =>
      uploadJobApplicationDocument(file)
    )
  );

  // SAVE APPLICATION TO MONGODB
  const application =
    await jobApplicationRepository.createJobApplication({
      ...payload,
      email,
      applicationNumber,
      documents,
    });

  // SEND ADMIN NOTIFICATION
  notifyAdmins({
    module: "job_application",
    type: "NEW_APPLICATION",
    title: "New Job Application",
    message: `${application.applicantName} applied for ${application.jobTitle}`,
    referenceId: application._id,
    actionUrl: `/careers/applications?id=${application._id}`,
    metadata: {
      applicationNumber: application.applicationNumber,
    },
  }).catch((err) =>
    console.error(
      "Job application notification failed:",
      err.message
    )
  );

  // SEND EMAILS AND GOOGLE SHEETS SYNC
  const integrationResults = await Promise.allSettled([
    emailService.sendJobApplicationConfirmationEmail(
      application
    ),

    emailService.sendJobApplicationNotificationEmail(
      application,
        payload.documents 
    ),

    addJobApplicationToSheet(application),
  ]);

  const integrationNames = [
    "Applicant confirmation email",
    "Admin notification email",
    "Google Sheets synchronization",
  ];

  integrationResults.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(
        `${integrationNames[index]} failed:`,
        result.reason?.message
      );
    }
  });

  return {
    application,
    notifications: {
      applicantEmail:
        integrationResults[0].status === "fulfilled",

      adminEmail:
        integrationResults[1].status === "fulfilled",

      googleSheet:
        integrationResults[2].status === "fulfilled",
    },
  };
};

// ==========================================
// VIEW ALL JOB APPLICATIONS
// ==========================================

export const getAllJobApplicationsService = async (query = {}) => {
  // PAGINATION
  const { page, limit: defaultLimit, paginate, skip } =
    paginationHelper(query);

  // Keep maximum limit at 100
  const limit = Math.min(defaultLimit, 100);

  const finalSkip = paginate
    ? (page - 1) * limit
    : 0;

  const filter = {};

  // STATUS FILTER
  if (query.status && query.status !== "all") {
    filter.status = query.status;
  }

  // JOB OPENING FILTER
  if (query.jobOpening) {
    filter.jobOpening = query.jobOpening;
  }

  // SEARCH FILTER
  if (query.search?.trim()) {
    const search = query.search.trim();

    filter.$or = [
      {
        applicantName: {
          $regex: search,
          $options: "i",
        },
      },
      {
        email: {
          $regex: search,
          $options: "i",
        },
      },
      {
        applicationNumber: {
          $regex: search,
          $options: "i",
        },
      },
      {
        jobTitle: {
          $regex: search,
          $options: "i",
        },
      },
      {
        currentInstitutionAndRole: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  // SORTING
  const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "applicantName",
    "applicationNumber",
    "jobTitle",
    "status",
  ];

  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : "createdAt";

  const sortOrder =
    query.sortOrder === "asc" ? "asc" : "desc";

  // FETCH APPLICATIONS
  const result =
    await jobApplicationRepository.getAllJobApplications(
      filter,
      {
        skip: finalSkip,
        page,
        limit,
        paginate,
        sortBy,
        sortOrder,
      }
    );

  return {
    applications: result.applications,

    pagination: {
      total: result.total,
      page,
      limit: paginate ? limit : result.total,
      totalPages: paginate
        ? Math.ceil(result.total / limit)
        : 1,
      hasNextPage: paginate && page < Math.ceil(result.total / limit),
      hasPreviousPage: paginate && page > 1,
    },
  };
};

// ==========================================
// VIEW ONE JOB APPLICATION
// ==========================================

export const getJobApplicationByIdService = async (id) => {
  const application =
    await jobApplicationRepository.getJobApplicationById(id);

  if (!application) {
    const error = new Error("Job application not found.");
    error.statusCode = 404;
    throw error;
  }

  return application;
};

// ==========================================
// UPDATE JOB APPLICATION
// ==========================================

export const updateJobApplicationService = async (
  id,
  payload
) => {
  const existingApplication =
    await jobApplicationRepository.getJobApplicationById(id);

  if (!existingApplication) {
    const error = new Error("Job application not found.");
    error.statusCode = 404;
    throw error;
  }

  const updatePayload = { ...payload };

  // PREVENT APPLICATION NUMBER UPDATE
  delete updatePayload.applicationNumber;

  // NORMALIZE EMAIL
  if (updatePayload.email) {
    updatePayload.email = updatePayload.email
      .trim()
      .toLowerCase();
  }

  // UPLOAD NEW PDF IF PROVIDED
  if (payload.documents?.length) {
    const newDocuments = await Promise.all(
      payload.documents.map((file) =>
        uploadJobApplicationDocument(file)
      )
    );

    updatePayload.documents = [
      ...(existingApplication.documents || []),
      ...newDocuments,
    ];
  } else {
    delete updatePayload.documents;
  }

  // UPDATE MONGODB
  const application =
    await jobApplicationRepository.updateJobApplication(
      id,
      updatePayload
    );

  return application;
};

// ==========================================
// DELETE JOB APPLICATION
// ==========================================

export const deleteJobApplicationService = async (id) => {
  const existingApplication =
    await jobApplicationRepository.getJobApplicationById(id);

  if (!existingApplication) {
    const error = new Error("Job application not found.");
    error.statusCode = 404;
    throw error;
  }

  const deletedApplication =
    await jobApplicationRepository.deleteJobApplication(id);

  return deletedApplication;
};