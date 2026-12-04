// routes/notificationRoutes.js
import express from "express";
import * as notificationController from "../controllers/notificationController.js";
import { verifyToken, authorizeRole } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(verifyToken, authorizeRole("owner"));

router.get("/", notificationController.getNotifications);
router.patch("/read-all", notificationController.markAllAsRead);
router.patch("/:id/read", notificationController.markAsRead);
router.delete("/clear-all", notificationController.clearAllNotifications);
router.delete("/:id", notificationController.deleteNotification);
router.post("/push/subscribe", notificationController.subscribePush);
router.post("/push/unsubscribe", notificationController.unsubscribePush);

export default router;