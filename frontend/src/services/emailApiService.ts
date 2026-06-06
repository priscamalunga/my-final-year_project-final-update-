// src/services/emailApiService.ts
import { EmailParams } from "./emailService";

// Use a free email API service like EmailJS, SendGrid, or your own backend
const EMAIL_API_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send";

export const sendEmailViaAPI = async (params: EmailParams): Promise<boolean> => {
  try {
    // For EmailJS - replace with your credentials
    const response = await fetch(EMAIL_API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service_id: "YOUR_SERVICE_ID",
        template_id: "YOUR_TEMPLATE_ID",
        user_id: "YOUR_USER_ID",
        template_params: {
          to_email: params.employeeEmail,
          to_name: params.employeeName,
          subject: params.subject,
          message: params.message,
          report_summary: params.reportContent?.summary || "",
          report_tasks: params.reportContent?.tasks?.join(", ") || "",
          photo_url: params.photoBase64 ? `data:image/jpeg;base64,${params.photoBase64}` : "",
        },
      }),
    });

    if (response.ok) {
      console.log("✅ Email sent successfully");
      return true;
    } else {
      console.error("Email send failed:", await response.text());
      return false;
    }
  } catch (error) {
    console.error("Email API error:", error);
    return false;
  }
};