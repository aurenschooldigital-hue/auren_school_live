import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  AppNotification,
  NotificationsResponse,
} from "@/types/notificationTypes";

export const notificationService = {
  getAll: (limit = 30) =>
    apiClient<NotificationsResponse>(SummaryApi.getNotifications, {
      params: { limit },
    }),

  markAsRead: (id: string) =>
    apiClient<ApiResponse<AppNotification>>(SummaryApi.markNotificationRead(id)),

  markAllAsRead: () =>
    apiClient<ApiResponse>(SummaryApi.markAllNotificationsRead),

  remove: (id: string) =>
    apiClient<ApiResponse>(SummaryApi.deleteNotification(id)),

  clearAll: () =>
    apiClient<ApiResponse>(SummaryApi.clearAllNotifications),

  subscribePush: (subscription: PushSubscriptionJSON) =>
    apiClient<ApiResponse>(SummaryApi.subscribePush, {
      data: { subscription },
    }),
};