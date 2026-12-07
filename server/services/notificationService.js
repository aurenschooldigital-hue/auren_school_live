import * as webpush from "web-push";
import Notification from "../models/Notification.js";
import PushSubscription from "../models/PushSubscription.js";
import { getIO } from "../config/socket.js";

if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || "mailto:sreemedhafoundation@gmail.com",
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
}

// CALL THIS FROM ANY MODULE (Enquiry, Jobs, Applications, Visits...)
export const notifyAdmins = async ({
  module,
  type,
  title,
  message,
  referenceId = null,
  actionUrl = "/enquiries",
  metadata = {},
  recipientRole = "owner",
}) => {
  // 1. Save In-App Notification in MongoDB
  const notification = await Notification.create({
    recipientRole,
    module,
    type,
    title,
    message,
    referenceId,
    actionUrl,
    metadata,
  });

  // 2. Instant WebSocket Broadcast (In-App Live)
  const io = getIO();
  if (io) {
    io.to("admins").emit("notification:new", notification);
  }

  // 3. Web Push Notification (Background / Tab Closed)
  if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
    const subscriptions = await PushSubscription.find();
    const pushPayload = JSON.stringify({
      title,
      body: message,
      url: actionUrl,
      notificationId: notification._id,
    });

    await Promise.allSettled(
      subscriptions.map(async (sub) => {
        try {
          await webpush.sendNotification(
            { endpoint: sub.endpoint, keys: sub.keys },
            pushPayload
          );
        } catch (err) {
          if (err.statusCode === 404 || err.statusCode === 410) {
            await PushSubscription.deleteOne({ _id: sub._id });
          }
        }
      })
    );
  }

  return notification;
};

export const getNotificationsService = async (limit = 30) => {
  const [notifications, unreadCount] = await Promise.all([
    Notification.find().sort({ createdAt: -1 }).limit(limit),
    Notification.countDocuments({ isRead: false }),
  ]);
  return { notifications, unreadCount };
};

export const markNotificationReadService = async (id) => {
  return await Notification.findByIdAndUpdate(
    id,
    { isRead: true, readAt: new Date() },
    { new: true }
  );
};

export const markAllNotificationsReadService = async () => {
  await Notification.updateMany(
    { isRead: false },
    { isRead: true, readAt: new Date() }
  );
};

export const deleteNotificationService = async (id) => {
  return await Notification.findByIdAndDelete(id);
};

export const savePushSubscriptionService = async (userId, subscription, userAgent) => {
  return await PushSubscription.findOneAndUpdate(
    { endpoint: subscription.endpoint },
    {
      userId,
      endpoint: subscription.endpoint,
      keys: subscription.keys,
      userAgent,
    },
    { upsert: true, new: true }
  );
};

export const clearAllNotificationsService = async () => {
  return await Notification.deleteMany({});
};

export const removePushSubscriptionService = async (endpoint) => {
  return await PushSubscription.deleteOne({ endpoint });
};