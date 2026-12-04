
import Enquiry from "../models/Enquiry.js";
import Contact from "../models/Contact.js";
import JobApplication from "../models/JobApplication.js";
import JobOpening from "../models/JobOpening.js";
import Gallery from "../models/Gallery.js";

// ------------------------------------------
// ADMISSION ENQUIRY STATISTICS
// ------------------------------------------

export const getAdmissionEnquiryStatsRepo = async () => {
  const [
    totalEnquiries,
    pendingEnquiries,
    contactedEnquiries,
    inProgressEnquiries,
    convertedEnquiries,
    closedEnquiries,
  ] = await Promise.all([
    Enquiry.countDocuments(),

    Enquiry.countDocuments({ status: "New" }),

    Enquiry.countDocuments({ status: "Contacted" }),

    Enquiry.countDocuments({ status: "In_Progress" }),

    Enquiry.countDocuments({ status: "Converted" }),

    Enquiry.countDocuments({ status: "Closed" }),
  ]);

  return {
    totalEnquiries,
    pendingEnquiries,
    contactedEnquiries,
    inProgressEnquiries,
    convertedEnquiries,
    closedEnquiries,
  };
};

// ------------------------------------------
// RECENT ADMISSION ENQUIRIES
// ------------------------------------------

export const getRecentAdmissionEnquiriesRepo = async (limit = 5) => {
  return await Enquiry.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
};

// ------------------------------------------
// CAMPUS VISIT / CONTACT STATISTICS
// ------------------------------------------

export const getContactStatsRepo = async () => {
  const [
    totalContacts,
    pendingContacts,
    scheduledContacts,
    completedContacts,
  ] = await Promise.all([
    Contact.countDocuments(),

    Contact.countDocuments({ status: "Pending" }),

    Contact.countDocuments({ status: "Scheduled" }),

    Contact.countDocuments({ status: "Completed" }),
  ]);

  return {
    totalContacts,
    pendingContacts,
    scheduledContacts,
    completedContacts,
  };
};

// ------------------------------------------
// RECENT CONTACT REQUESTS
// ------------------------------------------

export const getRecentContactsRepo = async (limit = 5) => {
  return await Contact.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
};

// ------------------------------------------
// JOB APPLICATION STATISTICS
// ------------------------------------------

export const getJobApplicationStatsRepo = async () => {
  const [
    totalApplications,
    receivedThisWeek,
    underReview,
    shortlisted,
    hired,
  ] = await Promise.all([
    JobApplication.countDocuments(),

    JobApplication.countDocuments({
      createdAt: {
        $gte: new Date(
          new Date().setDate(new Date().getDate() - 7)
        ),
      },
    }),

    JobApplication.countDocuments({
      status: "Under_Review",
    }),

    JobApplication.countDocuments({
      status: "Shortlisted",
    }),

    JobApplication.countDocuments({
      status: "Hired",
    }),
  ]);

  return {
    totalApplications,
    receivedThisWeek,
    underReview,
    shortlisted,
    hired,
  };
};

// ------------------------------------------
// JOB OPENING STATISTICS
// ------------------------------------------

export const getJobOpeningStatsRepo = async () => {
  const [
    totalJobOpenings,
    publishedJobOpenings,
    draftJobOpenings,
    closedJobOpenings,
  ] = await Promise.all([
    JobOpening.countDocuments(),

    JobOpening.countDocuments({ status: "Published" }),

    JobOpening.countDocuments({ status: "Draft" }),

    JobOpening.countDocuments({ status: "Closed" }),
  ]);

  return {
    totalJobOpenings,
    publishedJobOpenings,
    draftJobOpenings,
    closedJobOpenings,
  };
};

// ------------------------------------------
// GALLERY STATISTICS
// ------------------------------------------

export const getGalleryStatsRepo = async () => {
  const [
    totalGalleries,
    activeGalleries,
    inactiveGalleries,
  ] = await Promise.all([
    Gallery.countDocuments({ isDeleted: false }),

    Gallery.countDocuments({
      status: "Active",
      isDeleted: false,
    }),

    Gallery.countDocuments({
      status: "Inactive",
      isDeleted: false,
    }),
  ]);

  return {
    totalGalleries,
    activeGalleries,
    inactiveGalleries,
  };
};

// ------------------------------------------
// RECENT GALLERY RECORDS
// ------------------------------------------

export const getRecentGalleriesRepo = async (limit = 5) => {
  return await Gallery.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
};
