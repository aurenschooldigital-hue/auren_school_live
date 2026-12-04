export type NotificationModule =
  | "enquiry"
  | "gallery"
  | "job_opening"
  | "job_application"
  | "campus_visit"
  | "system";

export interface AppNotification {
  _id: string;
  module: NotificationModule;
  type: string;
  title: string;
  message: string;
  referenceId: string | null;
  actionUrl: string;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export interface NotificationsResponse {
  success: boolean;
  data: {
    notifications: AppNotification[];
    unreadCount: number;
  };
}