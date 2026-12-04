// HTTP Method types
type HttpMethod = "get" | "post" | "put" | "delete" | "patch";

interface ApiEndpoint {
  url: string;
  method: HttpMethod;
}

interface SummaryApiType {
  createEnquiry: ApiEndpoint;
  createContact: ApiEndpoint;
  getAllNewsEvents: ApiEndpoint;
  getNewsEventById: (id: string) => ApiEndpoint;
  getAllGalleries: ApiEndpoint;
   getAllJobOpenings: ApiEndpoint;
  getJobOpeningById: (id: string) => ApiEndpoint;
   // Job applications
  createJobApplication: ApiEndpoint;
  askChatbot: ApiEndpoint;
  getActivePromotionalPopup: ApiEndpoint;
}

const SummaryApi: SummaryApiType = {
  // ===================== ENQUIRY PAGE ROUTES =====================
  createEnquiry: {
    url: "/api/auren/enquiry/create",
    method: "post",
  },

  // ===================== CONTACT PAGE ROUTES =====================
  createContact: {
    url: "/api/auren/contact/create",
    method: "post",
  },

  // ===================== NEWS & EVENTS ROUTES =====================
  getAllNewsEvents: {
    url: "/api/auren/news-event/view-all",
    method: "get",
  },
  getNewsEventById: (id: string) => ({
    url: `/api/auren/news-event/view-one/${id}`,
    method: "get",
  }),
  // ===================== GALLERY PAGE ROUTES =====================
  getAllGalleries: {
    url: "/api/auren/gallery/view-all",
    method: "get",
  },
  // ===================== JOB OPENINGS ROUTES =====================
  getAllJobOpenings: {
    url: "/api/auren/job-openings/view-all",
    method: "get",
  },
  getJobOpeningById: (id: string) => ({
    url: `/api/auren/job-openings/view-one/${id}`,
    method: "get",
  }),
  // ===================== JOB APPLICATION ROUTES =====================
  createJobApplication: {
    url: "/api/auren/job-applications/create",
    method: "post",
  },


  // ===================== AI CHATBOT ROUTES =====================
  askChatbot: {
    url: "/api/auren/chatbot/ask",
    method: "post",
  },

    // ===================== PROMOTIONAL POPUP ROUTES =====================
  getActivePromotionalPopup: {
    url: "/api/auren/promotional-popup/active",
    method: "get",
  },

};

export default SummaryApi;