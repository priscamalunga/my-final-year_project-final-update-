

// src/services/emailService.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export interface EmailParams {
  employeeEmail: string;
  employeeName: string;
  subject: string;
  message: string;
  action:
    | "leave_approved"
    | "leave_rejected"
    | "salary_recorded"
    | "employee_added"
    | "leave_pending"
    | "attendance_checkin"
    | "attendance_checkout";
  details?: Record<string, string | number>;
  photoBase64?: string;
  reportContent?: {
    summary: string;
    tasks: string[];
    challenges: string;
  } | null;
}

export const generateEmailContent = (
  action: EmailParams["action"],
  employeeName: string,
  details?: Record<string, string | number>,
  reportContent?: { summary: string; tasks: string[]; challenges: string } | null,
): { subject: string; message: string } => {

  if (action === "attendance_checkin") {
    return {
      subject: "✅ Attendance – Check-In Confirmed",
      message: `Dear ${employeeName},\n\n` +
        `Your check-in has been recorded successfully.\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📅 ATTENDANCE DETAILS\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📅 Date     : ${details?.date}\n` +
        `⏰ Time     : ${details?.time}\n` +
        `📍 Location : ${details?.location}\n` +
        `🔐 Face ID  : ${details?.faceVerified}\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `Have a productive day!\n\n` +
        `Best regards,\nHR Team`
    };
  }

  if (action === "attendance_checkout") {
    const tasksList = reportContent?.tasks?.map((t, i) => `   ${i + 1}. ${t}`).join("\n") || "   No tasks listed";

    return {
      subject: "🏁 Attendance – Check-Out & Daily Report Summary",
      message: `Dear ${employeeName},\n\n` +
        `Your check-out has been recorded successfully.\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📅 ATTENDANCE DETAILS\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📅 Date       : ${details?.date}\n` +
        `⏰ Check-in   : ${details?.checkIn}\n` +
        `⏰ Check-out  : ${details?.checkOut}\n` +
        `⏱  Duration   : ${details?.duration}\n` +
        `📍 Location   : ${details?.location}\n` +
        `🔐 Face ID    : ${details?.faceVerified}\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `📝 YOUR DAILY REPORT\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `📌 SUMMARY:\n${reportContent?.summary || "No summary provided"}\n\n` +
        `✅ TASKS COMPLETED:\n${tasksList}\n\n` +
        `⚠️ CHALLENGES/NOTES:\n${reportContent?.challenges || "No challenges reported"}\n\n` +
        `Thank you for your work today. Have a great evening!\n\n` +
        `Best regards,\nHR Team`
    };
  }

  if (action === "leave_approved") {
    return {
      subject: "✅ Leave Request Approved",
      message: `Dear ${employeeName},\n\n` +
        `Your leave request has been approved.\n\n` +
        `📅 Leave Details:\n` +
        `• Type: ${details?.leaveType}\n` +
        `• Start Date: ${details?.startDate}\n` +
        `• End Date: ${details?.endDate}\n` +
        `• Days: ${details?.days}\n\n` +
        `Enjoy your time off!\n\n` +
        `Best regards,\nHR Team`
    };
  }

  if (action === "leave_rejected") {
    return {
      subject: "❌ Leave Request Update",
      message: `Dear ${employeeName},\n\n` +
        `Your leave request has been reviewed.\n\n` +
        `📅 Leave Details:\n` +
        `• Type: ${details?.leaveType}\n` +
        `• Start Date: ${details?.startDate}\n` +
        `• End Date: ${details?.endDate}\n` +
        `• Status: Not Approved\n` +
        `• Reason: ${details?.reason || "Contact HR for more information"}\n\n` +
        `Please contact HR if you have any questions.\n\n` +
        `Best regards,\nHR Team`
    };
  }

  return {
    subject: "HR Notification",
    message: `Dear ${employeeName},\n\nYou have a new notification from HR.\n\nBest regards,\nHR Team`
  };
};

// ✅ NEW: Send email through backend API
export const sendEmail = async (params: EmailParams): Promise<boolean> => {
  try {
    console.log("📧 Sending email via backend...", {
      to: params.employeeEmail,
      action: params.action,
      hasReport: !!params.reportContent,
      hasPhoto: !!params.photoBase64
    });

    const token = localStorage.getItem('token');
    
    const response = await axios.post(`${API_BASE_URL}/email/send-attendance`, {
      to: params.employeeEmail,
      employeeName: params.employeeName,
      subject: params.subject,
      body: params.message,
      action: params.action,
      details: params.details,
      photoBase64: params.photoBase64,
      reportContent: params.reportContent,
    }, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    });

    console.log("✅ Email sent successfully:", response.data);
    return true;
  } catch (error: any) {
    console.error("❌ Failed to send email:", error.response?.data || error.message);
    
    // Fallback: If backend fails, show the email content to user
    console.log("📋 Email content that would have been sent:");
    console.log("To:", params.employeeEmail);
    console.log("Subject:", params.subject);
    console.log("Body:", params.message);
    
    return false;
  }
};

// Broadcast to all employees (for announcements)
export const broadcastToAllEmployees = async (
  subject: string,
  message: string
): Promise<{ success: boolean; data?: { sent: number; failed: number; total: number }; error?: string }> => {
  try {
    const token = localStorage.getItem('token');
    
    const response = await axios.post(`${API_BASE_URL}/email/send-all`, {
      subject,
      message
    }, {
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      }
    });

    return {
      success: true,
      data: {
        sent: response.data.sent ?? 0,
        failed: response.data.failed ?? 0,
        total: response.data.total ?? 0,
      }
    };
  } catch (error: any) {
    console.error("Failed to broadcast:", error);
    return { 
      success: false, 
      error: error.response?.data?.error || "Failed to send emails" 
    };
  }
};

export const sendAnnouncementToAllEmployees = async (
  subject: string,
  message: string
): Promise<{ success: boolean; error?: string }> => {
  const result = await broadcastToAllEmployees(subject, message);
  return { success: result.success, error: result.error };
};