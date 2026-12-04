import express from "express";

import * as newsEventController from "../controllers/newsEventController.js";
import upload from "../middlewares/uploadMiddleware.js";
import {
  verifyToken,
  authorizeRole,
} from "../middlewares/authMiddleware.js";

const router = express.Router();

// Create News Event
router.post(
  "/create",
  verifyToken,
  authorizeRole("owner"),
  upload.single("primaryMedia"),
  newsEventController.createNewsEventController
);

// Get All News Events
router.get(
  "/view-all",
  newsEventController.getAllNewsEventsController
);

// Get News Event By ID
router.get(
  "/view-one/:id",
  newsEventController.getNewsEventByIdController
);

// Update News Event
router.put(
  "/update/:id",
    verifyToken,
    authorizeRole("owner"),
  upload.single("primaryMedia"),
  newsEventController.updateNewsEventController
);

// Permanently Delete News Event
router.delete(
  "/delete/:id",
  verifyToken,
  authorizeRole("owner"),
  newsEventController.deleteNewsEventController
);

export default router;