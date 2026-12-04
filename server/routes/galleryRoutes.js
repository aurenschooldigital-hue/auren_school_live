
import express from "express";

import * as galleryController from "../controllers/galleryController.js";

import { uploadGalleryImages } from "../middlewares/uploadMiddleware.js";

import { verifyToken, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();
// Create Gallery
router.post(
  "/create",
  verifyToken,
  authorizeRole("owner"),
  uploadGalleryImages,
  galleryController.createGalleryController
);

// View All Galleries
router.get(
  "/view-all",

  galleryController.getAllGalleriesController
);

// View One Gallery
router.get(
  "/view-one/:id",

  galleryController.getGalleryByIdController
);

// Update Gallery
router.put(
  "/update/:id",
  verifyToken,
  authorizeRole("owner"),
  uploadGalleryImages,
  galleryController.updateGalleryController
);

// Permanently Delete Gallery
router.delete(
  "/delete/:id",
  verifyToken,
  authorizeRole("owner"),
  galleryController.deleteGalleryController
);


export default router;
