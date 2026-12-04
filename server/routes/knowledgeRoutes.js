
import express from "express";

import * as knowledgeController from "../controllers/knowledgeController.js";

// Replace this import with your actual upload middleware.
import {
  uploadKnowledgeDocument,
} from "../middlewares/uploadMiddleware.js";

import {
  verifyToken,
  authorizeRole,
} from "../middlewares/authMiddleware.js";


// Import your existing admin authentication middleware.
// import { adminAuthMiddleware } from "../middlewares/adminAuthMiddleware.js";

const router = express.Router();

// ------------------------------------------
// KNOWLEDGE DOCUMENT ROUTES
// ------------------------------------------

// Create knowledge document
router.post(
  "/create",
  verifyToken,
  authorizeRole("owner"),
  uploadKnowledgeDocument,
  knowledgeController.createKnowledgeController
);

// Get all knowledge documents
router.get(
  "/view-all",
  // adminAuthMiddleware,
  knowledgeController.getAllKnowledgeController
);

// Get knowledge document by ID
router.get(
  "/view-one/:id",
  // adminAuthMiddleware,
  knowledgeController.getKnowledgeByIdController
);

// Update knowledge document
router.put(
  "/update/:id",
  verifyToken,
  authorizeRole("owner"),
  uploadKnowledgeDocument,
  knowledgeController.updateKnowledgeController
);

// Activate / Deactivate knowledge document
router.patch(
  "/status/:id",
  verifyToken,
  authorizeRole("owner"),
  knowledgeController.updateKnowledgeStatusController
);

// Permanently delete knowledge document
router.delete(
  "/delete/:id",
  verifyToken,
  authorizeRole("owner"),
  knowledgeController.deleteKnowledgeController
);

export default router;
