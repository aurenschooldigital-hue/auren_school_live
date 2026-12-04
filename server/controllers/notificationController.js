// controllers/notificationController.js
import * as notificationService from "../services/notificationService.js";

export const getNotifications = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 30;
    const result = await notificationService.getNotificationsService(limit);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
};

export const markAsRead = async (req, res, next) => {
  try {
    const item = await notificationService.markNotificationReadService(req.params.id);
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

export const markAllAsRead = async (req, res, next) => {
  try {
    await notificationService.markAllNotificationsReadService();
    res.status(200).json({ success: true, message: "All notifications marked as read" });
  } catch (err) {
    next(err);
  }
};

export const deleteNotification = async (req, res, next) => {
  try {
    await notificationService.deleteNotificationService(req.params.id);
    res.status(200).json({ success: true, message: "Notification removed" });
  } catch (err) {
    next(err);
  }
};

export const subscribePush = async (req, res, next) => {
  try {
    // FIX: Accept either req.body.subscription OR direct req.body ({ endpoint, keys })
    const sub = req.body?.subscription || req.body;

    if (!sub || !sub.endpoint) {
      return res.status(400).json({
        success: false,
        message: "Push subscription endpoint is missing in request body",
      });
    }

    // Safe user ID detection from JWT token
    const userId = req.user?.id || req.user?._id || req.member_id || null;
    const userAgent = req.headers["user-agent"] || "";

    const savedDoc = await notificationService.savePushSubscriptionService(
      userId,
      sub,
      userAgent
    );

    console.log("✅ Push subscription registered in MongoDB for user:", userId);

    res.status(201).json({
      success: true,
      message: "Push notifications enabled successfully",
      data: savedDoc,
    });
  } catch (err) {
    console.error("❌ Failed to save push subscription:", err);
    next(err);
  }
};

export const unsubscribePush = async (req, res, next) => {
  try {
    const endpoint = req.body?.endpoint || req.body?.subscription?.endpoint;
    if (endpoint) {
      await notificationService.removePushSubscriptionService(endpoint);
    }
    res.status(200).json({ success: true, message: "Push notifications disabled" });
  } catch (err) {
    next(err);
  }
};

export const clearAllNotifications = async (req, res, next) => {
  try {
    await notificationService.clearAllNotificationsService();
    res.status(200).json({
      success: true,
      message: "All notifications cleared successfully",
    });
  } catch (err) {
    next(err);
  }
};