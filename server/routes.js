// import { Router } from "express";
// import authRoutes from "./routes/authRoutes.js";
// import enquiryRoutes from "./routes/enquiryRoutes.js";
// import galleryRoutes from "./routes/galleryRoutes.js";
// import jobOpeningRoutes from "./routes/jobOpeningRoutes.js";
// import jobApplicationRoutes from "./routes/jobApplicationRoutes.js";
// import newsEventRoutes from "./routes/newsEventRoutes.js";
// import notificationRoutes from "./routes/notificationRoutes.js";
// import contactRoutes from "./routes/contactRoutes.js";
// import dashboardRoutes from "./routes/dashboardRoutes.js";
// import chatbotRoutes from "./routes/chatbotRoutes.js";


// const router = Router();




// router.use("/auth",authRoutes);
// router.use("/enquiry",enquiryRoutes);
// router.use("/gallery", galleryRoutes);

// router.use("/job-openings", jobOpeningRoutes);
// router.use("/job-applications", jobApplicationRoutes);

// router.use("/news-event", newsEventRoutes);
// router.use("/notifications", notificationRoutes);

// router.use("/contact", contactRoutes);
// router.use("/dashboard", dashboardRoutes);

// router.use("/chatbot", chatbotRoutes);


// export default router;




// import { Router } from "express";

// // ==========================================
// // AUTHENTICATION
// // ==========================================
// import authRoutes from "./routes/authRoutes.js";

// // ==========================================
// // ENQUIRY AND GALLERY
// // ==========================================
// import enquiryRoutes from "./routes/enquiryRoutes.js";
// import galleryRoutes from "./routes/galleryRoutes.js";

// // ==========================================
// // JOB MANAGEMENT
// // ==========================================
// import jobOpeningRoutes from "./routes/jobOpeningRoutes.js";
// import jobApplicationRoutes from "./routes/jobApplicationRoutes.js";

// // ==========================================
// // NEWS AND NOTIFICATIONS
// // ==========================================
// import newsEventRoutes from "./routes/newsEventRoutes.js";
// import notificationRoutes from "./routes/notificationRoutes.js";

// // ==========================================
// // CONTACT AND DASHBOARD
// // ==========================================
// import contactRoutes from "./routes/contactRoutes.js";
// import dashboardRoutes from "./routes/dashboardRoutes.js";

// // ==========================================
// // AI CHATBOT
// // ==========================================
// import chatbotRoutes from "./routes/chatbotRoutes.js";

// const router = Router();

// // ==========================================
// // AUTHENTICATION ROUTES
// // ==========================================
// router.use("/auth", authRoutes);

// // ==========================================
// // ENQUIRY AND GALLERY ROUTES
// // ==========================================
// router.use("/enquiry", enquiryRoutes);
// router.use("/gallery", galleryRoutes);

// // ==========================================
// // JOB MANAGEMENT ROUTES
// // ==========================================
// router.use("/job-openings", jobOpeningRoutes);
// router.use("/job-applications", jobApplicationRoutes);

// // ==========================================
// // NEWS AND NOTIFICATION ROUTES
// // ==========================================
// router.use("/news-event", newsEventRoutes);
// router.use("/notifications", notificationRoutes);

// // ==========================================
// // CONTACT AND DASHBOARD ROUTES
// // ==========================================
// router.use("/contact", contactRoutes);
// router.use("/dashboard", dashboardRoutes);

// // ==========================================
// // AI CHATBOT ROUTES
// // ==========================================
// router.use("/chatbot", chatbotRoutes);

// export default router;


import { Router } from "express";

// ==========================================
// AUTHENTICATION
// ==========================================
import authRoutes from "./routes/authRoutes.js";

// ==========================================
// ENQUIRY AND GALLERY
// ==========================================
import enquiryRoutes from "./routes/enquiryRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";

// ==========================================
// JOB MANAGEMENT
// ==========================================
import jobOpeningRoutes from "./routes/jobOpeningRoutes.js";
import jobApplicationRoutes from "./routes/jobApplicationRoutes.js";

// ==========================================
// NEWS AND EVENTS
// ==========================================
import newsEventRoutes from "./routes/newsEventRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";



import contactRoutes from "./routes/contactRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

import chatbotRoutes from "./routes/chatbotRoutes.js";

import knowledgeRoutes from "./routes/knowledgeRoutes.js";

import promotionalPopupRoutes from "./routes/promotionalPopupRoutes.js";

import sitemapRoutes from "./routes/sitemapRoutes.js";








const router = Router();

// Authentication
router.use("/auth", authRoutes);

// Enquiry and Gallery
router.use("/enquiry", enquiryRoutes);
router.use("/gallery", galleryRoutes);

// Job Management
router.use("/job-openings", jobOpeningRoutes);
router.use("/job-applications", jobApplicationRoutes);

// News and Events
router.use("/news-event", newsEventRoutes);
router.use("/notifications", notificationRoutes);


router.use("/contact", contactRoutes);
router.use("/dashboard", dashboardRoutes);


router.use("/chatbot", chatbotRoutes);


router.use("/knowledge", knowledgeRoutes);


router.use("/promotional-popup", promotionalPopupRoutes);

router.use("/", sitemapRoutes);


export default router;