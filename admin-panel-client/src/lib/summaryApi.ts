export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiEndpoint {
  url: string;
  method: HttpMethod;
}

const API = "/api/auren";

export const SummaryApi = {
 /* ---------- AUTH ---------- */
  registerOwner: { url: `${API}/auth/register-owner`, method: "POST" },
  registerUser: { url: `${API}/auth/register-user`, method: "POST" },
  login: { url: `${API}/auth/login`, method: "POST" },
  forgotPassword: { url: `${API}/auth/forgot-password`, method: "POST" },
  verifyOtp: { url: `${API}/auth/verify-otp`, method: "POST" },
  resetPassword: { url: `${API}/auth/reset-password`, method: "POST" },
  getProfile: { url: `${API}/auth/profile`, method: "GET" },

  /* ---------- ENQUIRIES ---------- */
  createEnquiry: { url: `${API}/enquiry/create`, method: "POST" },
  getAllEnquiries: { url: `${API}/enquiry/view-all`, method: "GET" },
  getEnquiryById: (id: string): ApiEndpoint => ({
    url: `${API}/enquiry/view-one/${id}`,
    method: "GET",
  }),
  updateEnquiryStatus: (id: string): ApiEndpoint => ({
    url: `${API}/enquiry/status/${id}`,
    method: "PATCH",
  }),
  deleteEnquiry: (id: string): ApiEndpoint => ({
    url: `${API}/enquiry/delete/${id}`,
    method: "DELETE",
  }),


  /* ---------- NOTIFICATIONS ---------- */
  getNotifications: { url: `${API}/notifications`, method: "GET" },
  markAllNotificationsRead: {
    url: `${API}/notifications/read-all`,
    method: "PATCH",
  },
  markNotificationRead: (id: string): ApiEndpoint => ({
    url: `${API}/notifications/${id}/read`,
    method: "PATCH",
  }),
  deleteNotification: (id: string): ApiEndpoint => ({
    url: `${API}/notifications/${id}`,
    method: "DELETE",
  }),
  subscribePush: {
    url: `${API}/notifications/push/subscribe`,
    method: "POST",
  },
  clearAllNotifications: {
    url: `${API}/notifications/clear-all`,
    method: "DELETE",
  },

/* ---------- GALLERY & MEDIA ---------- */
  createGallery: { url: `${API}/gallery/create`, method: "POST" },
  getAllGalleries: { url: `${API}/gallery/view-all`, method: "GET" },
  getGalleryById: (id: string): ApiEndpoint => ({
    url: `${API}/gallery/view-one/${id}`,
    method: "GET",
  }),
  updateGallery: (id: string): ApiEndpoint => ({
    url: `${API}/gallery/update/${id}`,
    method: "PUT",
  }),
  deleteGallery: (id: string): ApiEndpoint => ({
    url: `${API}/gallery/delete/${id}`,
    method: "DELETE",
  }),


  /* ---------- JOB OPENINGS ---------- */
  createJobOpening: { url: `${API}/job-openings/create`, method: "POST" },
  getAllJobOpenings: { url: `${API}/job-openings/view-all`, method: "GET" },
  getJobOpeningById: (id: string): ApiEndpoint => ({
    url: `${API}/job-openings/view-one/${id}`,
    method: "GET",
  }),
  updateJobOpening: (id: string): ApiEndpoint => ({
    url: `${API}/job-openings/update/${id}`,
    method: "PUT",
  }),
  updateJobOpeningStatus: (id: string): ApiEndpoint => ({
    url: `${API}/job-openings/status/${id}`,
    method: "PATCH",
  }),
  deleteJobOpening: (id: string): ApiEndpoint => ({
    url: `${API}/job-openings/delete/${id}`,
    method: "DELETE",
  }),

  /* ---------- JOB APPLICATIONS ---------- */
  createJobApplication: { url: `${API}/job-applications/create`, method: "POST" },
  getAllJobApplications: { url: `${API}/job-applications/view-all`, method: "GET" },
  getJobApplicationById: (id: string): ApiEndpoint => ({
    url: `${API}/job-applications/view-one/${id}`,
    method: "GET",
  }),
  updateJobApplication: (id: string): ApiEndpoint => ({
    url: `${API}/job-applications/update/${id}`,
    method: "PUT",
  }),
  deleteJobApplication: (id: string): ApiEndpoint => ({
    url: `${API}/job-applications/delete/${id}`,
    method: "DELETE",
  }),


  /* ---------- CONTACT ENQUIRIES ---------- */
  createContact: { url: `${API}/contact/create`, method: "POST" },
  getAllContacts: { url: `${API}/contact/view-all`, method: "GET" },
  getContactById: (id: string): ApiEndpoint => ({
    url: `${API}/contact/view-one/${id}`,
    method: "GET",
  }),
  updateContact: (id: string): ApiEndpoint => ({
    url: `${API}/contact/update/${id}`,
    method: "PUT",
  }),
  updateContactStatus: (id: string): ApiEndpoint => ({
    url: `${API}/contact/status/${id}`,
    method: "PATCH",
  }),
  deleteContact: (id: string): ApiEndpoint => ({
    url: `${API}/contact/delete/${id}`,
    method: "DELETE",
  }),


  /* ---------- NEWS & EVENTS ---------- */
  createNewsEvent: { url: `${API}/news-event/create`, method: "POST" },
  getAllNewsEvents: { url: `${API}/news-event/view-all`, method: "GET" },
  getNewsEventById: (id: string): ApiEndpoint => ({
    url: `${API}/news-event/view-one/${id}`,
    method: "GET",
  }),
  updateNewsEvent: (id: string): ApiEndpoint => ({
    url: `${API}/news-event/update/${id}`,
    method: "PUT",
  }),
  deleteNewsEvent: (id: string): ApiEndpoint => ({
    url: `${API}/news-event/delete/${id}`,
    method: "DELETE",
  }),

  /* ---------- DASHBOARD ---------- */
  getDashboardData: { url: `${API}/dashboard/overall-data`, method: "GET" },


  /* ---------- AI KNOWLEDGE BASE & CHATBOT ---------- */
  createKnowledge: { url: `${API}/knowledge/create`, method: "POST" },
  getAllKnowledge: { url: `${API}/knowledge/view-all`, method: "GET" },
  getKnowledgeById: (id: string): ApiEndpoint => ({
    url: `${API}/knowledge/view-one/${id}`,
    method: "GET",
  }),
  updateKnowledge: (id: string): ApiEndpoint => ({
    url: `${API}/knowledge/update/${id}`,
    method: "PUT",
  }),
  updateKnowledgeStatus: (id: string): ApiEndpoint => ({
    url: `${API}/knowledge/status/${id}`,
    method: "PATCH",
  }),
  deleteKnowledge: (id: string): ApiEndpoint => ({
    url: `${API}/knowledge/delete/${id}`,
    method: "DELETE",
  }),
  askChatbot: { url: `${API}/chatbot/ask`, method: "POST" },


  /* ---------- PROMOTIONAL POPUP ---------- */
  createPromotionalPopup: { url: `${API}/promotional-popup/create`, method: "POST" },
  getAllPromotionalPopups: { url: `${API}/promotional-popup/view-all`, method: "GET" },
  getActivePromotionalPopup: { url: `${API}/promotional-popup/active`, method: "GET" },
  getPromotionalPopupById: (id: string): ApiEndpoint => ({
    url: `${API}/promotional-popup/view-one/${id}`,
    method: "GET",
  }),
  updatePromotionalPopup: (id: string): ApiEndpoint => ({
    url: `${API}/promotional-popup/update/${id}`,
    method: "PUT",
  }),
  updatePromotionalPopupStatus: (id: string): ApiEndpoint => ({
    url: `${API}/promotional-popup/status/${id}`,
    method: "PATCH",
  }),
  deletePromotionalPopup: (id: string): ApiEndpoint => ({
    url: `${API}/promotional-popup/delete/${id}`,
    method: "DELETE",
  }),

} satisfies Record<string, ApiEndpoint | ((...args: string[]) => ApiEndpoint)>;