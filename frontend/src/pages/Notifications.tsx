
import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  Bell, Send, Megaphone, MessageSquare, Plus, Clock, CheckCircle2,
  AlertCircle, Users, Building2, User, Mail, Smartphone,
} from "lucide-react";
import StatCard from "@/components/StatCard";
import announcementService, { Announcement } from "@/services/announcementService";
import { useAuth } from "@/contexts/AuthContext";

// ─── Types ─────────────────────────────────────────────────────────────────────

interface Reply {
  replyId?: number;
  announcementId: number;
  senderId: string;
  senderName: string;
  message: string;
  sentAt: string;
  isFromHr: boolean;
}

// ─── Helpers ────────────────────────────────────────────────────────────────────

const typeBadge = (type?: string) => {
  switch (type) {
    case "MEETING":     return <Badge className="text-xs bg-primary/15 text-primary dark:bg-primary/30 dark:text-primary/70">Meeting</Badge>;
    case "JOB_POSTING": return <Badge className="text-xs bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300">Job</Badge>;
    case "MESSAGE":     return <Badge className="text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300">Message</Badge>;
    default:            return <Badge variant="secondary" className="text-xs">General</Badge>;
  }
};

const priorityBadge = (priority?: string) => {
  if (priority === "HIGH")   return <Badge variant="destructive" className="text-xs">Urgent</Badge>;
  if (priority === "LOW")    return <Badge variant="secondary" className="text-xs">Low</Badge>;
  return null;
};

const formatDate = (d?: string) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

// ─── Reply Thread Component ─────────────────────────────────────────────────────

const ReplyThread: React.FC<{
  announcement: Announcement;
  currentUserId: string;
  currentUserName: string;
  onClose: () => void;
}> = ({ announcement, currentUserId, currentUserName, onClose }) => {
  const [replies, setReplies]   = useState<Reply[]>([]);
  const [input, setInput]       = useState("");
  const [sending, setSending]   = useState(false);
  const bottomRef               = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchReplies();
  }, [announcement.announcementId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [replies]);

  const fetchReplies = async () => {
    try {
      const data = await fetch(
        `/api/announcements/${announcement.announcementId}/replies`
      ).then(r => r.json());
      setReplies(data);
    } catch {
      setReplies([]);
    }
  };

  const handleSend = async () => {
    const msg = input.trim();
    if (!msg) return;
    setSending(true);
    try {
      await fetch(`/api/announcements/${announcement.announcementId}/replies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderId: currentUserId,
          senderName: currentUserName,
          message: msg,
          isFromHr: false,
        }),
      });
      setInput("");
      await fetchReplies();
    } catch {
      alert("Failed to send reply");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-muted/40 rounded-lg p-3">
        <p className="text-xs text-muted-foreground font-medium mb-1">{announcement.sentBy} · {formatDate(announcement.sentAt)}</p>
        <p className="text-sm font-medium">{announcement.title}</p>
        <p className="text-sm text-muted-foreground mt-1">{announcement.message || announcement.content}</p>
      </div>

      <div className="flex flex-col gap-2 max-h-64 overflow-y-auto px-1">
        {replies.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-4">No replies yet. Be the first to reply.</p>
        )}
        {replies.map((r, i) => (
          <div key={i} className={`flex flex-col max-w-[80%] ${r.senderId === currentUserId ? "self-end items-end" : "self-start items-start"}`}>
            <span className="text-[11px] text-muted-foreground mb-1">{r.senderName}</span>
            <div className={`rounded-xl px-3 py-2 text-sm ${
              r.senderId === currentUserId
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-foreground"
            }`}>
              {r.message}
            </div>
            <span className="text-[10px] text-muted-foreground mt-1">{formatDate(r.sentAt)}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2 items-end border-t border-border pt-3">
        <Textarea
          rows={2}
          placeholder="Write a reply…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }}}
          className="flex-1 resize-none text-sm"
        />
        <Button size="sm" onClick={handleSend} disabled={sending || !input.trim()}>
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

// ─── Create Announcement Form ──────────────────────────────────────────────────

const STEPS = ["Details", "Audience", "Delivery", "Review"];

const CreateAnnouncementDialog: React.FC<{
  currentUserName: string;
  onCreated: () => void;
}> = ({ currentUserName, onCreated }) => {
  const [open, setOpen]     = useState(false);
  const [step, setStep]     = useState(0);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<Announcement>({
    title: "",
    message: "",
    announcementType: "GENERAL",
    priority: "MEDIUM",
    audience: "All",
    targetAudience: "All",
    sentBy: currentUserName,
    isImportant: false,
  });

  const [channels, setChannels]   = useState({ email: true, inApp: true, sms: false });
  const [timing, setTiming]       = useState<"now" | "schedule">("now");
  const [scheduleAt, setScheduleAt] = useState("");
  const [specificEmps, setSpecificEmps] = useState<string[]>([]);
  const [empInput, setEmpInput]   = useState("");

  const set = (field: keyof Announcement) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [field]: e.target.value }));

  const setVal = (field: keyof Announcement) => (val: string) =>
    setForm(f => ({ ...f, [field]: val, targetAudience: field === "audience" ? val : f.targetAudience }));

  const addEmp = () => {
    if (empInput.trim() && !specificEmps.includes(empInput.trim())) {
      setSpecificEmps(e => [...e, empInput.trim()]);
      setEmpInput("");
    }
  };

  const validate = () => {
    if (step === 0 && (!form.title || !form.message)) { alert("Title and message are required."); return false; }
    if (step === 2 && timing === "schedule" && !scheduleAt) { alert("Please pick a schedule date/time."); return false; }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload: Announcement = {
        ...form,
        sentBy: currentUserName,
        // store scheduling info in tags field as JSON (simple approach without schema change)
        tags: JSON.stringify({
          channels,
          timing,
          scheduleAt: timing === "schedule" ? scheduleAt : null,
          specificEmployees: form.audience === "Specific" ? specificEmps : [],
        }),
      };
      if (timing === "now") {
        await announcementService.createAnnouncement(payload);
      } else {
        // Save as SCHEDULED status — your backend scheduler picks this up
        await announcementService.createAnnouncement({ ...payload, announcementType: form.announcementType });
      }
      onCreated();
      setOpen(false);
      setStep(0);
    } catch {
      alert("Failed to create announcement.");
    } finally {
      setSaving(false);
    }
  };

  const audienceIcon = (a: string) => {
    if (a === "All")      return <Users className="w-4 h-4" />;
    if (a === "Specific") return <User className="w-4 h-4" />;
    return <Building2 className="w-4 h-4" />;
  };

  return (
    <Dialog open={open} onOpenChange={o => { setOpen(o); if (!o) setStep(0); }}>
      <DialogTrigger asChild>
        <Button><Plus className="w-4 h-4 mr-2" /> New Announcement</Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display">Create Announcement</DialogTitle>
        </DialogHeader>

        {/* Step indicator */}
        <div className="flex items-center gap-1 mb-2">
          {STEPS.map((label, i) => (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center gap-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                  i < step ? "bg-green-500 text-white" : i === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {i < step ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className="text-[10px] text-muted-foreground hidden sm:block">{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-1 ${i < step ? "bg-green-400" : "bg-border"}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Step 0 — Details */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select value={form.announcementType} onValueChange={setVal("announcementType")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GENERAL">General</SelectItem>
                    <SelectItem value="MEETING">Meeting</SelectItem>
                    <SelectItem value="JOB_POSTING">Job posting</SelectItem>
                    <SelectItem value="MESSAGE">Direct message</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Priority</Label>
                <Select value={form.priority} onValueChange={setVal("priority")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LOW">Low</SelectItem>
                    <SelectItem value="MEDIUM">Normal</SelectItem>
                    <SelectItem value="HIGH">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Title *</Label>
              <Input placeholder="Announcement title…" value={form.title} onChange={set("title")} />
            </div>
            <div className="space-y-1.5">
              <Label>Message *</Label>
              <Textarea placeholder="Write your announcement…" rows={5} value={form.message} onChange={set("message")} />
            </div>
            <div className="space-y-1.5">
              <Label>Expiry date (optional)</Label>
              <Input type="datetime-local" value={form.expiryDate || ""} onChange={set("expiryDate")} />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="important" checked={!!form.isImportant}
                onChange={e => setForm(f => ({ ...f, isImportant: e.target.checked }))} className="w-4 h-4" />
              <Label htmlFor="important" className="cursor-pointer">Mark as important</Label>
            </div>
          </div>
        )}

        {/* Step 1 — Audience */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Target audience</Label>
              <div className="grid grid-cols-2 gap-2">
                {["All", "Drivers", "HR", "Managers", "Branch", "Specific"].map(a => (
                  <button
                    key={a}
                    onClick={() => setForm(f => ({ ...f, audience: a, targetAudience: a }))}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm transition-colors ${
                      form.audience === a
                        ? "border-primary bg-primary/5 text-primary font-medium"
                        : "border-border text-muted-foreground hover:border-border/80 hover:bg-muted/40"
                    }`}
                  >
                    {audienceIcon(a)} {a === "All" ? "All employees" : a === "Specific" ? "Specific employees" : a === "Branch" ? "By branch" : `${a} only`}
                  </button>
                ))}
              </div>
            </div>

            {form.audience === "Branch" && (
              <div className="space-y-1.5">
                <Label>Branch name</Label>
                <Input placeholder="e.g. Kigali North Branch" onChange={e => setForm(f => ({ ...f, targetAudience: e.target.value }))} />
              </div>
            )}

            {form.audience === "Specific" && (
              <div className="space-y-2">
                <Label>Add employees by name or ID</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Employee name or ID…"
                    value={empInput}
                    onChange={e => setEmpInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addEmp()}
                  />
                  <Button variant="outline" size="sm" onClick={addEmp}>Add</Button>
                </div>
                <div className="flex flex-wrap gap-2 mt-1">
                  {specificEmps.map(e => (
                    <span key={e} className="inline-flex items-center gap-1 bg-primary/10 dark:bg-primary/30 text-primary dark:text-primary/70 rounded-full px-3 py-1 text-xs">
                      {e}
                      <button onClick={() => setSpecificEmps(s => s.filter(x => x !== e))} className="ml-1 text-primary hover:text-primary/90">×</button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg bg-muted/40 p-3 text-sm">
              <p className="text-muted-foreground">
                This announcement will be sent to: <span className="font-medium text-foreground">
                  {form.audience === "All" ? "all employees" : form.audience === "Specific" ? specificEmps.join(", ") || "no one selected" : form.audience}
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Step 2 — Delivery */}
        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Delivery channels</Label>
              <div className="flex flex-col gap-2">
                {[
                  { key: "email", label: "Email", icon: Mail, desc: "Send to employees' registered email addresses" },
                  { key: "inApp", label: "In-app notification", icon: Bell, desc: "Show in the notification inbox inside the HRMS" },
                  { key: "sms",   label: "SMS (optional)", icon: Smartphone, desc: "Send via SMS to registered phone numbers" },
                ].map(({ key, label, icon: Icon, desc }) => (
                  <label key={key} className={`flex items-start gap-3 px-3 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                    channels[key as keyof typeof channels] ? "border-primary bg-primary/5" : "border-border hover:bg-muted/30"
                  }`}>
                    <input
                      type="checkbox"
                      checked={channels[key as keyof typeof channels]}
                      onChange={e => setChannels(c => ({ ...c, [key]: e.target.checked }))}
                      className="mt-0.5 w-4 h-4"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm font-medium"><Icon className="w-4 h-4" />{label}</div>
                      <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Send timing</Label>
              <div className="flex flex-col gap-2">
                <label className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border cursor-pointer ${timing === "now" ? "border-primary bg-primary/5" : "border-border"}`}>
                  <input type="radio" name="timing" checked={timing === "now"} onChange={() => setTiming("now")} className="w-4 h-4" />
                  <div>
                    <p className="text-sm font-medium">Send immediately</p>
                    <p className="text-xs text-muted-foreground">Deliver to all targets right now</p>
                  </div>
                </label>
                <label className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border cursor-pointer ${timing === "schedule" ? "border-primary bg-primary/5" : "border-border"}`}>
                  <input type="radio" name="timing" checked={timing === "schedule"} onChange={() => setTiming("schedule")} className="w-4 h-4" />
                  <div className="flex-1">
                    <p className="text-sm font-medium flex items-center gap-2"><Clock className="w-4 h-4" />Schedule for later</p>
                    <p className="text-xs text-muted-foreground">Pick a future date and time</p>
                  </div>
                </label>
                {timing === "schedule" && (
                  <Input type="datetime-local" value={scheduleAt} onChange={e => setScheduleAt(e.target.value)} className="mt-1" />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3 — Review */}
        {step === 3 && (
          <div className="space-y-3">
            <div className="rounded-xl border border-border bg-muted/20 divide-y divide-border text-sm">
              {[
                ["Type",      form.announcementType],
                ["Title",     form.title],
                ["Priority",  form.priority],
                ["Audience",  form.audience === "Specific" ? specificEmps.join(", ") : form.audience],
                ["Channels",  Object.entries(channels).filter(([, v]) => v).map(([k]) => k === "inApp" ? "In-app" : k.charAt(0).toUpperCase() + k.slice(1)).join(", ")],
                ["Timing",    timing === "now" ? "Send immediately" : `Scheduled: ${scheduleAt}`],
                ["Important", form.isImportant ? "Yes" : "No"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between px-3 py-2 gap-4">
                  <span className="text-muted-foreground shrink-0">{label}</span>
                  <span className="font-medium text-right text-foreground truncate">{value || "—"}</span>
                </div>
              ))}
            </div>
            <div className="rounded-lg bg-muted/40 p-3">
              <p className="text-xs text-muted-foreground font-medium mb-1">Message preview</p>
              <p className="text-sm">{form.message}</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-4 border-t border-border mt-4">
          <Button variant="outline" onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}>Back</Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={() => { if (validate()) setStep(s => s + 1); }}>Continue</Button>
          ) : (
            <Button onClick={handleSubmit} disabled={saving}>
              {saving ? "Sending…" : timing === "schedule" ? "Schedule" : "Send now"}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Main Component ─────────────────────────────────────────────────────────────

const Notifications = () => {
  const { user } = useAuth();
  const [announcements, setAnnouncements]   = useState<Announcement[]>([]);
  const [myMessages, setMyMessages]         = useState<Announcement[]>([]);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState<string | null>(null);
  const [typeFilter, setTypeFilter]         = useState("all");
  const [searchQ, setSearchQ]               = useState("");
  const [selectedAnn, setSelectedAnn]       = useState<Announcement | null>(null);
  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [hrMessage, setHrMessage]           = useState("");
  const [hrSubject, setHrSubject]           = useState("");
  const [sendingHr, setSendingHr]           = useState(false);
  const [stats, setStats]                   = useState<Record<string, number>>({});
  const [unreadCount, setUnreadCount]       = useState(0);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      setError(null);
      const [all, statsData] = await Promise.all([
        announcementService.getAllAnnouncements(),
        announcementService.getStatistics(),
      ]);
      setAnnouncements(all);
      setStats(statsData as Record<string, number>);

      if (user?.id) {
        const msgs = await announcementService.getMessagesForUser(parseInt(user.id));
        setMyMessages(msgs);
        const unread = await announcementService.getUnreadMessageCount(parseInt(user.id));
        setUnreadCount(Number(unread.count));
      }
    } catch {
      setError("Failed to load notifications. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendToHR = async () => {
    if (!hrSubject.trim() || !hrMessage.trim()) {
      alert("Please enter subject and message.");
      return;
    }
    setSendingHr(true);
    try {
      await announcementService.sendMessage({
        title: hrSubject,
        message: hrMessage,
        announcementType: "MESSAGE",
        sentBy: user?.name || "Employee",
        audience: "HR",
        targetAudience: "HR",
        priority: "MEDIUM",
      });
      setHrMessage("");
      setHrSubject("");
      alert("Message sent to HR successfully!");
      fetchAll();
    } catch {
      alert("Failed to send message.");
    } finally {
      setSendingHr(false);
    }
  };

  const handleMarkAllRead = async () => {
    if (!user?.id) return;
    try {
      await announcementService.markMessagesAsRead(parseInt(user.id));
      setUnreadCount(0);
      fetchAll();
    } catch {
      alert("Failed to mark as read.");
    }
  };

  const filtered = announcements.filter(a => {
    const matchType = typeFilter === "all" || a.announcementType === typeFilter;
    const matchSearch = !searchQ || a.title?.toLowerCase().includes(searchQ.toLowerCase()) || a.message?.toLowerCase().includes(searchQ.toLowerCase());
    return matchType && matchSearch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin mb-4"><Bell className="w-8 h-8 text-muted-foreground" /></div>
          <p className="text-muted-foreground">Loading notifications…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Notifications &amp; Announcements</h1>
          <p className="text-muted-foreground mt-1">Stay updated with company communications</p>
        </div>
        {user?.role === "admin" && (
          <CreateAnnouncementDialog
            currentUserName={user.name || "Admin"}
            onCreated={fetchAll}
          />
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
          <span className="text-sm text-red-800 dark:text-red-300">{error}</span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Total"         value={String(stats.total    || 0)} icon={<Megaphone className="w-5 h-5" />} />
        <StatCard title="Unread"        value={String(unreadCount)}          icon={<Bell className="w-5 h-5" />} />
        <StatCard title="Announcements" value={String(announcements.filter(a => a.announcementType === "GENERAL" || a.announcementType === "MEETING").length)} icon={<MessageSquare className="w-5 h-5" />} />
        <StatCard title="My messages"   value={String(myMessages.length)}    icon={<Send className="w-5 h-5" />} />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="inbox">
        <TabsList>
          <TabsTrigger value="inbox">
            Inbox
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2 text-xs">{unreadCount}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="messages">Messages with HR</TabsTrigger>
          {user?.role === "admin" && <TabsTrigger value="all">All announcements</TabsTrigger>}
        </TabsList>

        {/* INBOX */}
        <TabsContent value="inbox" className="space-y-4 mt-4">
          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[150px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  <SelectItem value="GENERAL">General</SelectItem>
                  <SelectItem value="MEETING">Meetings</SelectItem>
                  <SelectItem value="JOB_POSTING">Job postings</SelectItem>
                  <SelectItem value="MESSAGE">Messages</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Search…"
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                className="w-[160px]"
              />
            </div>
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={handleMarkAllRead}>Mark all read</Button>
            )}
          </div>

          <div className="flex flex-col gap-2">
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Bell className="w-8 h-8 mx-auto mb-3 opacity-30" />
                <p>No notifications found</p>
              </div>
            ) : (
              filtered.map(ann => (
                <Card
                  key={ann.announcementId}
                  className={`border-border/50 cursor-pointer hover:bg-muted/20 transition-colors ${!ann.isRead ? "border-l-2 border-l-primary/50" : ""}`}
                  onClick={() => { setSelectedAnn(ann); setReplyDialogOpen(true); }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${!ann.isRead ? "bg-primary" : "bg-border"}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-medium text-sm">{ann.title}</p>
                            {typeBadge(ann.announcementType)}
                            {priorityBadge(ann.priority)}
                            {ann.isImportant && <Badge variant="destructive" className="text-xs">Important</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5 truncate">{ann.message || ann.content}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {ann.sentBy} · {formatDate(ann.sentAt)}
                            {(ann.audience || ann.targetAudience) && ` · ${ann.audience || ann.targetAudience}`}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="shrink-0"
                        onClick={e => { e.stopPropagation(); setSelectedAnn(ann); setReplyDialogOpen(true); }}
                      >
                        Reply
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* MESSAGES WITH HR */}
        <TabsContent value="messages" className="space-y-4 mt-4">
          {/* Thread */}
          {myMessages.length > 0 && (
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-base font-display">My conversation with HR</CardTitle>
                <p className="text-xs text-muted-foreground">Only you and HR can see these messages.</p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-3 max-h-72 overflow-y-auto mb-4 px-1">
                  {myMessages.map(msg => (
                    <div key={msg.announcementId} className="flex flex-col items-start max-w-[80%]">
                      <span className="text-[11px] text-muted-foreground mb-1">{msg.sentBy} · {formatDate(msg.sentAt)}</span>
                      <div className="bg-muted text-foreground rounded-xl px-3 py-2 text-sm">{msg.message}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Send new message to HR */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-base font-display">Send message to HR</CardTitle>
              <p className="text-xs text-muted-foreground">This message is private — only HR will see it.</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <Label>Subject</Label>
                <Input placeholder="What is this about?" value={hrSubject} onChange={e => setHrSubject(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Message</Label>
                <Textarea
                  placeholder="Write your message to HR…"
                  rows={4}
                  value={hrMessage}
                  onChange={e => setHrMessage(e.target.value)}
                />
              </div>
              <Button onClick={handleSendToHR} disabled={sendingHr}>
                <Send className="w-4 h-4 mr-2" />
                {sendingHr ? "Sending…" : "Send to HR"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ALL ANNOUNCEMENTS (admin) */}
        {user?.role === "admin" && (
          <TabsContent value="all" className="space-y-4 mt-4">
            <div className="flex flex-col gap-2">
              {announcements.map(ann => (
                <Card key={ann.announcementId} className="border-border/50">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-medium text-sm">{ann.title}</p>
                          {typeBadge(ann.announcementType)}
                          {priorityBadge(ann.priority)}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 truncate">{ann.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Sent to: <span className="font-medium">{ann.audience || ann.targetAudience || "All"}</span>
                          &nbsp;·&nbsp;{formatDate(ann.sentAt)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge variant={ann.isActive ? "default" : "secondary"} className="text-xs">
                          {ann.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-500 hover:text-red-600"
                          onClick={() => announcementService.deleteAnnouncement(ann.announcementId!).then(fetchAll)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        )}
      </Tabs>

      {/* Reply Dialog */}
      <Dialog open={replyDialogOpen} onOpenChange={setReplyDialogOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-base">{selectedAnn?.title}</DialogTitle>
          </DialogHeader>
          {selectedAnn && (
            <ReplyThread
              announcement={selectedAnn}
              currentUserId={user?.id || "0"}
              currentUserName={user?.name || "Employee"}
              onClose={() => setReplyDialogOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Notifications;