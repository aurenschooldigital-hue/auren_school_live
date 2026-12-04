
import express from "express";

import * as jobOpeningController from "../controllers/jobOpeningController.js";

import {
  verifyToken,
  authorizeRole,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// ------------------------------------------
// CREATE JOB OPENING
// ------------------------------------------
router.post(
  "/create",
  verifyToken,
  authorizeRole("owner"),
  jobOpeningController.createJobOpeningController
);

// ------------------------------------------
// VIEW ALL JOB OPENINGS + DASHBOARD SUMMARY
// ------------------------------------------
router.get(
  "/view-all",

  jobOpeningController.getAllJobOpeningsController
);

// ------------------------------------------
// VIEW ONE JOB OPENING
// ------------------------------------------
router.get(
  "/view-one/:id",

  jobOpeningController.getJobOpeningByIdController
);

// ------------------------------------------
// UPDATE JOB OPENING
// ------------------------------------------
router.put(
  "/update/:id",
  verifyToken,
  authorizeRole("owner"),
  jobOpeningController.updateJobOpeningController
);


// ------------------------------------------
// UPDATE JOB OPENING
// ------------------------------------------
router.patch(
  "/status/:id",
  verifyToken,
  authorizeRole("owner"),
  jobOpeningController.updateJobOpeningStatusController
);

// ------------------------------------------
// PERMANENT DELETE JOB OPENING
// ------------------------------------------
router.delete(
  "/delete/:id",
  verifyToken,
  authorizeRole("owner"),
  jobOpeningController.deleteJobOpeningController
);

export default router;
