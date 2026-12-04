import express from "express";

import {
  getAdmissionDashboardController,
} from "../controllers/adminDashboardController.js";

import {
  verifyToken,
  authorizeRole,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/overall-data", verifyToken, authorizeRole("owner"), getAdmissionDashboardController);

export default router;