"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { io } from "socket.io-client";
import { useAuth } from "@/context/AuthContext";
import { getAuthTokenCookie } from "@/lib/cookies";
import { notificationService } from "@/services/notificationService";
import { showToast } from "@/lib/toast";
import { AppNotification } from "@/types/notificationTypes";

interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  drawerOpen: boolean;
  pushEnabled: boolean;
  liveAlert: AppNotification | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  dismissAlert: () => void;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  clearAllNotifications: () => Promise<void>;
  enablePushNotifications: () => Promise<boolean>;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined
);

const SOCKET_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
)
  .replace(/\/api\/auren\/?$/, "")
  .replace(/\/$/, "");

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((c) => c.charCodeAt(0)));
}

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pushEnabled, setPushEnabled] = useState(false);
  const [liveAlert, setLiveAlert] = useState<AppNotification | null>(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    let mounted = true;

    const loadInitial = async () => {
      try {
        const res = await notificationService.getAll();
        if (mounted && res.data) {
          setNotifications(res.data.notifications);
          setUnreadCount(res.data.unreadCount);
        }
      } catch {
        // Silent fallback
      }
      if (
        mounted &&
        typeof window !== "undefined" &&
        "Notification" in window
      ) {
        setPushEnabled(Notification.permission === "granted");
      }
    };

    void loadInitial();

    const token = getAuthTokenCookie();
    const socket = io(SOCKET_URL, {
      auth: { token },
      withCredentials: true,
    });

socket.on("notification:new", (incoming: AppNotification) => {
      setNotifications((prev) => [incoming, ...prev]);
      setUnreadCount((c) => c + 1);
      setLiveAlert(incoming);
      window.dispatchEvent(new Event("auren:refresh-counts"));
      setTimeout(() => {
        setLiveAlert((cur) => (cur?._id === incoming._id ? null : cur));
      }, 5000);
    }); 

    return () => {
      mounted = false;
      socket.disconnect();
    };
  }, [isAuthenticated]);

  const markAsRead = useCallback(async (id: string) => {
    await notificationService.markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((c) => Math.max(0, c - 1));
  }, []);

  const markAllAsRead = useCallback(async () => {
    await notificationService.markAllAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    showToast("All notifications marked as read.", "success");
  }, []);

  const deleteNotification = useCallback(async (id: string) => {
    await notificationService.remove(id);
    setNotifications((prev) => {
      const target = prev.find((n) => n._id === id);
      if (target && !target.isRead) {
        setUnreadCount((c) => Math.max(0, c - 1));
      }
      return prev.filter((n) => n._id !== id);
    });
  }, []);

  const clearAllNotifications = useCallback(async () => {
    await notificationService.clearAll();
    setNotifications([]);
    setUnreadCount(0);
    showToast("All notifications cleared permanently.", "success");
  }, []);

const enablePushNotifications = useCallback(async () => {
    if (
      typeof window === "undefined" ||
      !("serviceWorker" in navigator) ||
      !("PushManager" in window)
    ) {
      showToast("Browser does not support Push Notifications.", "error");
      return false;
    }

    const vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    console.log("🔑 Frontend VAPID Key status:", vapidKey ? "Loaded ✅" : "MISSING ❌");

    if (!vapidKey) {
      showToast("NEXT_PUBLIC_VAPID_PUBLIC_KEY missing in frontend .env.local", "error");
      console.error("VAPID Public Key is undefined! Check .env.local and restart Next.js server.");
      return false;
    }

    try {
      const permission = await Notification.requestPermission();
      console.log("🔔 Notification permission:", permission);
      if (permission !== "granted") {
        showToast("Browser notification permission denied.", "error");
        return false;
      }

      const registration = await navigator.serviceWorker.register("/sw.js");
      await navigator.serviceWorker.ready;
      console.log("👷 Service Worker ready");

      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription = await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidKey),
        });
      }

      console.log("📡 PushSubscription generated, sending to backend...");
      const subJson = subscription.toJSON();

      // Send to backend endpoint /notifications/push/subscribe
      const res = await notificationService.subscribePush(subJson);
      console.log("✅ Backend subscription response:", res);

      setPushEnabled(true);
      showToast("Browser push alerts enabled successfully.", "success");
      return true;
    } catch (err) {
      console.error("❌ Push subscription failed:", err);
      showToast(
        err instanceof Error ? err.message : "Failed to enable push alerts",
        "error"
      );
      return false;
    }
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        drawerOpen,
        pushEnabled,
        liveAlert,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        dismissAlert: () => setLiveAlert(null),
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearAllNotifications,
        enablePushNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotifications must be used inside NotificationProvider");
  }
  return ctx;
}