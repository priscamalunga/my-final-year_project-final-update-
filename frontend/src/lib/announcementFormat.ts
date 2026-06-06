import { Announcement } from "@/services/announcementService";

const SYSTEM_NAME = "RITCO HRMS";

export const formatInboxDate = (value?: string) => {
  if (!value) return "—";
  const d = new Date(value);
  const now = new Date();
  const isToday =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (isToday) {
    return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  }
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

export const formatDetailDate = (value?: string) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

export const isUrgent = (priority?: string) => {
  const p = priority?.toUpperCase();
  return p === "HIGH" || p === "URGENT";
};

/** Matches email subject: URGENT - ANNOUNCEMENT: Title - RITCO HRMS */
export const buildInboxSubject = (a: Announcement) => {
  const parts: string[] = [];
  if (isUrgent(a.priority)) parts.push("URGENT");
  parts.push(`ANNOUNCEMENT: ${a.title || "Untitled"}`);
  parts.push(SYSTEM_NAME);
  return parts.join(" - ");
};

/** Matches email snippet: ANNOUNCEMENT title Priority : HIGH Type : GENERAL Date : 2026-05-01 ... */
export const buildInboxSnippet = (a: Announcement) => {
  const dateStr = a.sentAt
    ? new Date(a.sentAt).toISOString().split("T")[0]
    : a.createdAt
      ? new Date(a.createdAt).toISOString().split("T")[0]
      : "—";
  const type = (a.announcementType || "GENERAL").replace(/_/g, " ");
  const priority = (a.priority || "NORMAL").toUpperCase();
  const preview = (a.message || a.content || "").replace(/\s+/g, " ").trim().slice(0, 80);
  return `ANNOUNCEMENT ${a.title || ""} Priority : ${priority} Type : ${type} Date : ${dateStr}${preview ? ` — ${preview}` : ""}`;
};

export const getAnnouncementIcon = (a: Announcement): "meeting" | "urgent" | "general" | "job" => {
  const type = a.announcementType?.toUpperCase();
  if (type === "MEETING" || a.meetingLink) return "meeting";
  if (type === "JOB_POSTING") return "job";
  if (isUrgent(a.priority) || a.isImportant) return "urgent";
  return "general";
};

export const openGoogleMeetScheduler = () => {
  window.open("https://meet.google.com/new", "_blank", "noopener,noreferrer");
};
