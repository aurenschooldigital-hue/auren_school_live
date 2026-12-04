
import mongoose from "mongoose";

import * as enquiryRepo from "../repositories/enquiryRepo.js";
import * as sendMail from "../utils/emailUtil.js";
import { appendToGoogleSheet } from "../utils/googleSheetsUtil.js";
import { paginationHelper } from "../utils/paginationHelper.js";
import { notifyAdmins } from "./notificationService.js";

const enquiryColumns = [
  { header: "Name", key: "fullName" },
  { header: "Email", key: "email" },
  { header: "Phone Number", key: "phoneNumber" },
  { header: "Grade", key: "gradeInterestedIn" },
  { header: "Academic Year", key: "academicYearOfInterest" },
];


// ------------------------------------------
// CREATE ENQUIRY
// ------------------------------------------

export const createEnquiryService = async (data) => {
  // 1. Save enquiry in MongoDB first
  const enquiry = await enquiryRepo.createEnquiryRepo(data);

  notifyAdmins({
  module: "enquiry",
  type: "NEW_ENQUIRY",
  title: "New Admission Enquiry",
  message: `${enquiry.studentFullName || enquiry.fullName} · ${enquiry.gradeInterestedIn.join(", ")}`,
  referenceId: enquiry._id,
  actionUrl: `/enquiries?id=${enquiry._id}`,
  metadata: {
    fullName: enquiry.fullName,
    email: enquiry.email,
  },
}).catch((err) => console.error("Enquiry notification failed:", err.message));

  // 2. Prepare only important information for Google Sheets
  const sheetData = {
    fullName: enquiry.fullName,
    email: enquiry.email,
    phoneNumber: `${enquiry.countryCode || "+91"} ${enquiry.phoneNumber}`,
    gradeInterestedIn: enquiry.gradeInterestedIn,
    academicYearOfInterest: enquiry.academicYearOfInterest,
  };


  // 3. Update Google Sheets in the background
// 3. Update Google Sheets and wait for the result
let googleSheetStatus = false;

try {
  const sheetResult = await appendToGoogleSheet({
    sheetName: "Enquiries",
    columns: enquiryColumns,
    data: sheetData,
  });

  googleSheetStatus = sheetResult.success;

  console.log("Enquiry added to Google Sheets:", {
    sheetName: sheetResult.sheetName,
    rowsAdded: sheetResult.rowsAdded,
    updatedRange: sheetResult.updatedRange,
  });
} catch (error) {
  console.error(
    "Enquiry Google Sheets update failed:",
    error.response?.data || error.message
  );
}

  // 4. Send customer and admin emails independently
  const emailResults = await Promise.allSettled([
    sendMail.sendEnquiryConfirmationEmail(enquiry),
    sendMail.sendEnquiryNotificationEmail(enquiry),
  ]);

  const emailStatus = {
    customerEmail: emailResults[0].status === "fulfilled",
    adminEmail: emailResults[1].status === "fulfilled",
  };

  emailResults.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(
        index === 0
          ? "Customer enquiry email failed:"
          : "Admin enquiry email failed:",
        result.reason?.message
      );
    }
  });

  return {
    enquiry,
    emailStatus,
      googleSheetStatus,
  };
};

// ------------------------------------------
// UPDATE ENQUIRY STATUS
// ------------------------------------------

export const updateEnquiryStatusService = async (
  id,
  status,
  updatedBy
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid enquiry ID");
  }

  const enquiry = await enquiryRepo.getEnquiryByIdRepo(id);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

 const allowedStatuses = [
  "New",
  "Contacted",
  "In_Progress",
  "Visit_Scheduled",
  "Enrollment_Ready",
  "Converted",
  "Closed",
];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid enquiry status");
  }

  return await enquiryRepo.updateEnquiryStatusRepo(
    id,
    status,
    updatedBy
  );
};

// ------------------------------------------
// VIEW ONE ENQUIRY
// ------------------------------------------

export const getEnquiryByIdService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid enquiry ID");
  }

  const enquiry = await enquiryRepo.getEnquiryByIdRepo(id);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return enquiry;
};



// ------------------------------------------
// VIEW ALL ENQUIRIES WITH PAGINATION
// ------------------------------------------

export const getAllEnquiriesService = async (query = {}) => {
  const { page, limit, paginate, skip } = paginationHelper(query);

  // Fetch all enquiries for summary calculations
  const allEnquiries = await enquiryRepo.getAllEnquiriesRepo();

  // Fetch paginated enquiries
  const enquiries = await enquiryRepo.getAllEnquiriesRepo(
    {},
    { skip, limit, paginate }
  );

  const totalIntake = allEnquiries.length;

  const newUnreviewed = allEnquiries.filter(
    (item) => item.status === "New"
  ).length;

  const underReview = allEnquiries.filter(
    (item) => item.status === "In_Progress"
  ).length;

  const visitScheduled = allEnquiries.filter(
    (item) => item.status === "Visit_Scheduled"
  ).length;

  const enrollmentReady = allEnquiries.filter(
    (item) => item.status === "Converted"
  ).length;

  const getPercentage = (count) =>
    totalIntake > 0
      ? Math.round((count / totalIntake) * 100)
      : 0;

  const totalPages = paginate
    ? Math.ceil(totalIntake / limit)
    : 1;

  return {
    summary: {
      totalIntake,
      newUnreviewed,
      underReview,
      underReviewPercentage: getPercentage(underReview),
      visitScheduled,
      visitScheduledPercentage: getPercentage(visitScheduled),
      enrollmentReady,
    },

    enquiries,

    pagination: {
      totalRecords: totalIntake,
      currentPage: page,
      limit: paginate ? limit : totalIntake,
      totalPages,
      hasNextPage: paginate && page < totalPages,
      hasPrevPage: paginate && page > 1,
    },
  };
};

// ------------------------------------------
// DELETE ENQUIRY
// ------------------------------------------

export const deleteEnquiryService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid enquiry ID");
  }

  const enquiry = await enquiryRepo.getEnquiryByIdRepo(id);

  if (!enquiry) {
    throw new Error("Enquiry not found");
  }

  return await enquiryRepo.deleteEnquiryRepo(id);
};
