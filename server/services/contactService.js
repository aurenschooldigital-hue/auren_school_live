
import mongoose from "mongoose";

import * as contactRepo from "../repositories/contactRepo.js";
import { paginationHelper } from "../utils/paginationHelper.js";
import { appendToGoogleSheet } from "../utils/googleSheetsUtil.js";
import { notifyAdmins } from "../services/notificationService.js"; 

// Connect this import to your existing Auren email utility.
// It should send one confirmation email to the customer
// and one notification email to the admin.
import {
  sendContactConfirmationEmail,
  sendContactNotificationEmail,
} from "../utils/emailUtil.js";

const ALLOWED_STATUSES = [
  "Pending",
  "Contacted",
  "Scheduled",
  "Completed",
  "Cancelled",
];

const escapeRegex = (value = "") => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// ------------------------------------------
// CREATE CONTACT ENQUIRY
// ------------------------------------------

export const createContactService = async (data) => {
  const contact = await contactRepo.createContactRepo({
    ...data,
    status: "Pending",
  });

  // Prepare Google Sheets row
  const sheetData = {
    ...contact.toObject(),
    phoneNumber: `${contact.countryCode || "+91"} ${contact.phone}`,
    preferredDate: contact.preferredDate
      ? new Date(contact.preferredDate).toLocaleDateString("en-IN")
      : "",
  };

  // Run all integrations independently
  const integrationResults = await Promise.allSettled([
    sendContactConfirmationEmail(contact),
    sendContactNotificationEmail(contact),

    appendToGoogleSheet({
      sheetName: "Contact Enquiries",
      columns: [
        { key: "fullName", header: "Full Name" },
        { key: "email", header: "Email" },
        { key: "phoneNumber", header: "Phone Number" },
        {
          key: "anticipatedGradeLevel",
          header: "Anticipated Grade Level",
        },
        { key: "preferredDate", header: "Preferred Date" },
        { key: "preferredWindow", header: "Preferred Window" },
        { key: "discussionAreas", header: "Discussion Areas" },
        { key: "status", header: "Status" },
        { key: "createdAt", header: "Submitted At" },
      ],
      data: sheetData,
    }),

    notifyAdmins({
    module: "campus_visit",
    type: "NEW_CONTACT_ENQUIRY",
    title: "New Contact Enquiry",
    message: `${contact.fullName} submitted a contact enquiry for ${
      contact.anticipatedGradeLevel || "admission"
    }.`,
    referenceId: contact._id,
    actionUrl: `/contacts?id=${contact._id}`, // un frontend-la contact list page route
    metadata: {
      email: contact.email,
      phone: contact.phone,
      preferredDate: contact.preferredDate,
    },
  }),
  ]);

  const [customerEmailResult, adminEmailResult, sheetResult,  notificationResult] =
    integrationResults;

  if (customerEmailResult.status === "rejected") {
    console.error(
      "Contact customer confirmation email failed:",
      customerEmailResult.reason?.message || customerEmailResult.reason
    );
  }

  if (adminEmailResult.status === "rejected") {
    console.error(
      "Contact admin notification email failed:",
      adminEmailResult.reason?.message || adminEmailResult.reason
    );
  }

  if (sheetResult.status === "rejected") {
    console.error(
      "Contact enquiry Google Sheets update failed:",
      sheetResult.reason?.message || sheetResult.reason
    );
  }

  if (notificationResult.status === "rejected") {
  console.error(
    "Contact admin notification failed:",
    notificationResult.reason?.message || notificationResult.reason
  );
}

  return {
    contact,
    integrations: {
      customerEmailSent: customerEmailResult.status === "fulfilled",
      adminEmailSent: adminEmailResult.status === "fulfilled",
      googleSheetUpdated: sheetResult.status === "fulfilled",
      notificationSent: notificationResult.status === "fulfilled",
    },
  };
};

// ------------------------------------------
// GET ALL CONTACT ENQUIRIES
// WITH PAGINATION + DASHBOARD
// ------------------------------------------

export const getAllContactsService = async (query = {}) => {
  const {
    page,
    limit,
    paginate,
    search,
    status,
    sortBy,
    sortOrder,
  } = query;

  const pagination = paginationHelper({
    page,
    limit,
    paginate,
  });

  const filter = {};

  // STATUS FILTER
  if (status && status !== "all") {
    if (!ALLOWED_STATUSES.includes(status)) {
      throw new Error("Invalid contact status filter");
    }

    filter.status = status;
  }

  // SEARCH FILTER
  if (search?.trim()) {
    const searchRegex = new RegExp(escapeRegex(search.trim()), "i");

    filter.$or = [
      { fullName: searchRegex },
      { email: searchRegex },
      { phone: searchRegex },
      { anticipatedGradeLevel: searchRegex },
      { discussionAreas: searchRegex },
    ];
  }

  // Allow only safe sorting fields.
  const allowedSortFields = [
    "createdAt",
    "updatedAt",
    "fullName",
    "preferredDate",
    "status",
  ];

  const safeSortBy = allowedSortFields.includes(sortBy)
    ? sortBy
    : "createdAt";

  const safeSortOrder = sortOrder === "asc" ? "asc" : "desc";

  // Dashboard is global and is not affected by list filters.
  const [
    contacts,
    totalRecords,
    summary,
  ] = await Promise.all([
    contactRepo.getAllContactsRepo(filter, {
      skip: pagination.skip,
      limit: Math.min(pagination.limit, 100),
      paginate: pagination.paginate,
      sortBy: safeSortBy,
      sortOrder: safeSortOrder,
    }),

    contactRepo.countContactsRepo(filter),

    contactRepo.getContactDashboardStatsRepo(),
  ]);

  const pageSize = Math.min(pagination.limit, 100);

  return {
    summary,
    contacts,
    pagination: {
      currentPage: pagination.page,
      limit: pageSize,
      totalRecords,
      totalPages: pagination.paginate
        ? Math.ceil(totalRecords / pageSize)
        : 1,
      hasNextPage: pagination.paginate
        ? pagination.page * pageSize < totalRecords
        : false,
      hasPrevPage: pagination.paginate
        ? pagination.page > 1
        : false,
      paginate: pagination.paginate,
    },
  };
};

// ------------------------------------------
// GET CONTACT BY ID
// ------------------------------------------

export const getContactByIdService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid contact ID");
  }

  const contact = await contactRepo.getContactByIdRepo(id);

  if (!contact) {
    throw new Error("Contact enquiry not found");
  }

  return contact;
};

// ------------------------------------------
// UPDATE CONTACT DETAILS
// ------------------------------------------

export const updateContactService = async (id, data) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid contact ID");
  }

  const existingContact = await contactRepo.getContactByIdRepo(id);

  if (!existingContact) {
    throw new Error("Contact enquiry not found");
  }

  // Status must be changed through the separate status API.
  const { status, ...updateData } = data;

  const updatedContact = await contactRepo.updateContactRepo(
    id,
    updateData
  );

  return updatedContact;
};

// ------------------------------------------
// UPDATE CONTACT STATUS
// SEPARATE PATCH SERVICE
// ------------------------------------------

export const updateContactStatusService = async (id, status) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid contact ID");
  }

  if (!ALLOWED_STATUSES.includes(status)) {
    throw new Error("Invalid contact status");
  }

  const existingContact = await contactRepo.getContactByIdRepo(id);

  if (!existingContact) {
    throw new Error("Contact enquiry not found");
  }

  return await contactRepo.updateContactStatusRepo(id, status);
};

// ------------------------------------------
// DELETE CONTACT - PERMANENT DELETE
// ------------------------------------------

export const deleteContactService = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid contact ID");
  }

  const existingContact = await contactRepo.getContactByIdRepo(id);

  if (!existingContact) {
    throw new Error("Contact enquiry not found");
  }

  return await contactRepo.deleteContactRepo(id);
};
