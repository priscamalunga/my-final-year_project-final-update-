// src/services/notificationService.ts
import { fetchAPI } from "./api";

export interface NotificationRequest {
  employeeId: number;
  type: "check-in" | "check-out";
  time: string;
  date: string;
  status: string;
}

export const notificationService = {
  async sendAttendanceConfirmation(request: NotificationRequest): Promise<{ success: boolean }> {
    try {
      // Call backend notification endpoint (if you have one)
      // For now, just log and return success
      console.log("📧 Attendance confirmation would be sent:", request);
      
      // You can also show a browser notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Attendance Recorded", {
          body: `You have successfully ${request.type}ed at ${request.time}`,
          icon: "/vite.svg"
        });
      }
      
      return { success: true };
    } catch (error) {
      console.error("Failed to send notification:", error);
      return { success: false };
    }
  },
  
  async requestNotificationPermission() {
    if ("Notification" in window && Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }
    return false;
  }
};

export default notificationService;