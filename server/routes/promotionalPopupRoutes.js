import express from "express";
import * as popupController from "../controllers/promotionalPopupController.js";
import upload from "../middlewares/uploadMiddleware.js";
import { verifyToken, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public Website Route (returns single currently active & scheduled popup)
router.get("/active", popupController.getActivePromotionalPopupController);

// Admin CMS Routes
router.post(
  "/create",
  verifyToken,
  authorizeRole("owner"),
  upload.single("artwork"),
  popupController.createPromotionalPopupController
);

router.get(
  "/view-all",
  verifyToken,
  authorizeRole("owner"),
  popupController.getAllPromotionalPopupsController
);

router.get(
  "/view-one/:id",
  verifyToken,
  authorizeRole("owner"),
  popupController.getPromotionalPopupByIdController
);

router.put(
  "/update/:id",
  verifyToken,
  authorizeRole("owner"),
  upload.single("artwork"),
  popupController.updatePromotionalPopupController
);

router.patch(
  "/status/:id",
  verifyToken,
  authorizeRole("owner"),
  popupController.updatePromotionalPopupStatusController
);

router.delete(
  "/delete/:id",
  verifyToken,
  authorizeRole("owner"),
  popupController.deletePromotionalPopupController
);

export default router;