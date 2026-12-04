
import express from "express";

import * as enquiryController from "../controllers/enquiryController.js";
import {  verifyToken, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTE - Submit Enquiry
router.post("/create", enquiryController.createEnquiry);

// ADMIN ROUTES - Authentication required
router.get(
  "/view-all",
  // authMiddleware,
  enquiryController.getAllEnquiries
);

router.get(
  "/view-one/:id",
  // authMiddleware,
  enquiryController.getEnquiryById
);

router.patch(
  "/status/:id",
   verifyToken,
  authorizeRole("owner"),
  enquiryController.updateEnquiryStatus
);

router.delete(
  "/delete/:id",
   verifyToken,
   authorizeRole("owner"),
  enquiryController.deleteEnquiry
);

export default router;
