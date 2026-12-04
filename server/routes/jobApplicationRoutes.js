import { Router } from "express";

import * as jobApplicationController from "../controllers/jobApplicationController.js";

import {
  uploadJobApplicationDocuments,
} from "../middlewares/uploadMiddleware.js";

import {
  verifyToken,
  authorizeRole,
} from "../middlewares/authMiddleware.js";

const router = Router();

// ------------------------------------------
// JOB APPLICATION ROUTES
// ------------------------------------------

// CREATE JOB APPLICATION
router.post(
  "/create",
  uploadJobApplicationDocuments,
  jobApplicationController.createJobApplication
);

// VIEW ALL JOB APPLICATIONS
router.get(
  "/view-all",
  jobApplicationController.getAllJobApplications
);

// VIEW ONE JOB APPLICATION
router.get(
  "/view-one/:id",
  jobApplicationController.getJobApplicationById
);

// UPDATE JOB APPLICATION
router.put(
  "/update/:id",
  verifyToken,
  authorizeRole("owner"),
  uploadJobApplicationDocuments,
  jobApplicationController.updateJobApplication
);

// DELETE JOB APPLICATION
router.delete(
  "/delete/:id",
  verifyToken,
  authorizeRole("owner"),
  jobApplicationController.deleteJobApplication
);

export default router;