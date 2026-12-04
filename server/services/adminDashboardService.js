
import * as admissionDashboardRepo from "../repositories/adminDashboardRepo.js";

// ------------------------------------------
// GET ADMISSION DASHBOARD DATA
// ------------------------------------------

export const getAdmissionDashboardService = async () => {
  const [
    admissionEnquiryStats,
    recentAdmissionEnquiries,
    contactStats,
    recentContacts,
    jobApplicationStats,
    jobOpeningStats,
    galleryStats,
    recentGalleries,
  ] = await Promise.all([
    admissionDashboardRepo.getAdmissionEnquiryStatsRepo(),

    admissionDashboardRepo.getRecentAdmissionEnquiriesRepo(5),

    admissionDashboardRepo.getContactStatsRepo(),

    admissionDashboardRepo.getRecentContactsRepo(5),

    admissionDashboardRepo.getJobApplicationStatsRepo(),

    admissionDashboardRepo.getJobOpeningStatsRepo(),

    admissionDashboardRepo.getGalleryStatsRepo(),

    admissionDashboardRepo.getRecentGalleriesRepo(5),
  ]);

  return {
    summary: {
      ...admissionEnquiryStats,
      ...contactStats,
      ...jobApplicationStats,
      ...jobOpeningStats,
      ...galleryStats,
    },

    recentAdmissionEnquiries,
    recentContacts,
    recentGalleries,
  };
};
