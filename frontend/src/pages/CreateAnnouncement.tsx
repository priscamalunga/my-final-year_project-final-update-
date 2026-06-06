// src/pages/CreateAnnouncement.tsx
import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import announcementService from "@/services/announcementService";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { openGoogleMeetScheduler, buildInboxSubject } from "@/lib/announcementFormat";
import {
  Video, ExternalLink, ArrowLeft, Megaphone, Calendar, Clock, MapPin, Link2,
} from "lucide-react";

interface Target {
  targetType: string;
  targetValue: string;
}

const CreateAnnouncement: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    announcementType: searchParams.get("type") === "MEETING" ? "MEETING" : "GENERAL",
    priority: "NORMAL",
    sendEmail: true,
    sendInApp: true,
    sendSms: false,
    scheduleType: "now",
    scheduledAt: "",
    meetingLink: "",
    meetingDate: "",
    meetingDuration: "60",
    meetingLocation: "",
    meetingType: "GOOGLE_MEET",
  });

  const [targets, setTargets] = useState<Target[]>([{ targetType: "ALL", targetValue: "" }]);

  useEffect(() => {
    const type = searchParams.get("type");
    if (type === "MEETING") {
      setFormData(f => ({ ...f, announcementType: "MEETING" }));
    }
  }, [searchParams]);

  const isMeeting = formData.announcementType === "MEETING";

  const addTarget = () => setTargets([...targets, { targetType: "ROLE", targetValue: "" }]);
  const removeTarget = (index: number) => setTargets(targets.filter((_, i) => i !== index));
  const updateTarget = (index: number, field: keyof Target, value: string) => {
    const updated = [...targets];
    if (field === "targetType" && value === "ALL") {
      updated[index] = { targetType: "ALL", targetValue: "" };
    } else {
      updated[index][field] = value;
    }
    setTargets(updated);
  };

  const handleScheduleGoogleMeet = () => {
    openGoogleMeetScheduler();
    setSuccess(
      "Google Meet opened in a new tab. After creating your meeting, copy the link and paste it below.",
    );
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!formData.message.trim()) {
      setError("Message is required.");
      return;
    }
    if (isMeeting && !formData.meetingLink.trim()) {
      setError("Please add a Google Meet link (use Schedule Google Meet, then paste the link).");
      return;
    }
    if (!formData.sendEmail && !formData.sendInApp && !formData.sendSms) {
      setError("Please select at least one delivery channel.");
      return;
    }

    setLoading(true);

    try {
      const channels: string[] = [];
      if (formData.sendEmail) channels.push("EMAIL");
      if (formData.sendInApp) channels.push("IN_APP");
      if (formData.sendSms) channels.push("SMS");

      const meetingPayload = isMeeting
        ? {
            meetingLink: formData.meetingLink.trim(),
            meetingDate: formData.meetingDate ? new Date(formData.meetingDate).toISOString() : undefined,
            meetingDuration: parseInt(formData.meetingDuration, 10) || 60,
            meetingLocation: formData.meetingLocation.trim() || undefined,
            meetingType: formData.meetingType,
          }
        : {};

      const created = await announcementService.createAnnouncement({
        title: formData.title.trim(),
        message: formData.message.trim(),
        priority: formData.priority,
        announcementType: formData.announcementType,
        status: formData.scheduleType === "schedule" ? "SCHEDULED" : "SENT",
        scheduledAt:
          formData.scheduleType === "schedule" && formData.scheduledAt
            ? formData.scheduledAt
            : undefined,
        sentBy: user?.name || "HR",
        isImportant: formData.priority === "URGENT" || formData.priority === "HIGH",
        ...meetingPayload,
      });

      const announcementId = created.announcementId;
      if (!announcementId) {
        throw new Error("Announcement was created but no ID was returned.");
      }

      await announcementService.sendExisting(announcementId, channels);

      setSuccess("Announcement created and sent successfully!");
      setTimeout(() => navigate("/announcements"), 1500);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to create announcement. Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const previewSubject = formData.title
    ? buildInboxSubject({
        title: formData.title,
        priority: formData.priority,
        announcementType: formData.announcementType,
        message: "",
        status: "",
      })
    : "";

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background min-h-screen max-w-3xl mx-auto">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/announcements">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to inbox
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="text-2xl font-black text-foreground">New announcement</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Recipients will receive emails formatted like RITCO HRMS notifications
        </p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm">{error}</div>
      )}
      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm">
          {success}
        </div>
      )}

      {/* Email preview */}
      {previewSubject && (
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
            Email preview
          </p>
          <p className="text-sm font-bold text-foreground">{previewSubject}</p>
          <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
            ANNOUNCEMENT {formData.title} Priority : {formData.priority} Type :{" "}
            {formData.announcementType.replace(/_/g, " ")} Date :{" "}
            {new Date().toISOString().split("T")[0]}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Type</Label>
              <Select
                value={formData.announcementType}
                onValueChange={v => setFormData({ ...formData, announcementType: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="GENERAL">General</SelectItem>
                  <SelectItem value="MEETING">Meeting (Google Meet)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={v => setFormData({ ...formData, priority: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NORMAL">Normal</SelectItem>
                  <SelectItem value="HIGH">High / Urgent</SelectItem>
                  <SelectItem value="URGENT">Urgent (email prefix)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Title *</Label>
            <Input
              placeholder="e.g. Schedule a Google Meet"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label>Message *</Label>
            <textarea
              required
              rows={5}
              value={formData.message}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
              placeholder="Write your announcement message…"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        {/* Google Meet block */}
        {isMeeting && (
          <div className="rounded-2xl border-2 border-primary/25 bg-primary/5 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Video className="w-5 h-5 text-primary" />
              <h2 className="font-bold text-foreground">Meeting schedule</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Create a Google Meet, then paste the join link so employees can join from the
              announcement inbox and email.
            </p>

            <Button
              type="button"
              variant="default"
              className="w-full sm:w-auto gap-2"
              onClick={handleScheduleGoogleMeet}
            >
              <Video className="w-4 h-4" />
              Schedule Google Meet
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </Button>

            <div className="space-y-1.5">
              <Label className="flex items-center gap-2">
                <Link2 className="w-4 h-4" /> Google Meet link *
              </Label>
              <Input
                placeholder="https://meet.google.com/xxx-xxxx-xxx"
                value={formData.meetingLink}
                onChange={e => setFormData({ ...formData, meetingLink: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Meeting date & time
                </Label>
                <Input
                  type="datetime-local"
                  value={formData.meetingDate}
                  onChange={e => setFormData({ ...formData, meetingDate: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Duration (minutes)
                </Label>
                <Input
                  type="number"
                  min={15}
                  step={15}
                  value={formData.meetingDuration}
                  onChange={e => setFormData({ ...formData, meetingDuration: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Location (optional)
              </Label>
              <Input
                placeholder="Office / branch / remote"
                value={formData.meetingLocation}
                onChange={e => setFormData({ ...formData, meetingLocation: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* Audience */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
          <h2 className="font-bold text-foreground flex items-center gap-2">
            <Megaphone className="w-4 h-4" /> Audience
          </h2>
          {targets.map((target, index) => (
            <div key={index} className="flex gap-2">
              <Select
                value={target.targetType}
                onValueChange={v => updateTarget(index, "targetType", v)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Employees</SelectItem>
                  <SelectItem value="ROLE">By Role</SelectItem>
                  <SelectItem value="BRANCH">By Branch</SelectItem>
                  <SelectItem value="USER">Specific User</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder={
                  target.targetType === "ROLE"
                    ? "e.g. Driver, HR"
                    : target.targetType === "BRANCH"
                      ? "Branch name"
                      : target.targetType === "USER"
                        ? "Employee ID"
                        : ""
                }
                value={target.targetValue}
                onChange={e => updateTarget(index, "targetValue", e.target.value)}
                disabled={target.targetType === "ALL"}
                className="flex-1"
              />
              {targets.length > 1 && (
                <Button type="button" variant="ghost" size="sm" onClick={() => removeTarget(index)}>
                  Remove
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addTarget}>
            + Add target group
          </Button>
        </div>

        {/* Channels & schedule */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
          <Label>Delivery channels *</Label>
          <div className="space-y-2">
            {[
              { key: "sendEmail" as const, label: "Email (RITCO HRMS format)" },
              { key: "sendInApp" as const, label: "In-app inbox" },
              { key: "sendSms" as const, label: "SMS" },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={formData[key]}
                  onChange={e => setFormData({ ...formData, [key]: e.target.checked })}
                  className="w-4 h-4"
                />
                {label}
              </label>
            ))}
          </div>

          <Label className="mt-4 block">Send timing</Label>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={formData.scheduleType === "now"}
                onChange={() => setFormData({ ...formData, scheduleType: "now" })}
              />
              Send now
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                checked={formData.scheduleType === "schedule"}
                onChange={() => setFormData({ ...formData, scheduleType: "schedule" })}
              />
              Schedule for later
            </label>
            {formData.scheduleType === "schedule" && (
              <Input
                type="datetime-local"
                value={formData.scheduledAt}
                onChange={e => setFormData({ ...formData, scheduledAt: e.target.value })}
                min={new Date().toISOString().slice(0, 16)}
              />
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={loading}>
            {loading ? "Sending…" : isMeeting ? "Send meeting announcement" : "Create & send"}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate("/announcements")} disabled={loading}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateAnnouncement;
