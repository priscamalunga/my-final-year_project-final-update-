

// // // // src/pages/Recruitment.tsx
// // // import React, { useState, useEffect } from "react";
// // // import {
// // //   Briefcase, Users, Plus, Search, Eye, CheckCircle2, XCircle,
// // //   Clock, ChevronDown, Star, MapPin, Calendar, FileText,
// // //   Filter, ChevronRight, Building2, Loader2, AlertCircle,
// // //   BadgeCheck, UserCheck, ThumbsUp, ThumbsDown, MessageSquare,
// // //   Zap, Inbox,
// // // } from "lucide-react";
// // // import { Card, CardContent, CardHeader } from "@/components/ui/card";
// // // import { Button } from "@/components/ui/button";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import { Textarea } from "@/components/ui/textarea";
// // // import { Badge } from "@/components/ui/badge";
// // // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// // // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // // import { Progress } from "@/components/ui/progress";
// // // import StatCard from "@/components/StatCard";
// // // import { useAuth } from "@/contexts/AuthContext";
// // // import { useToast } from "@/hooks/use-toast";
// // // import api from "@/services/api";

// // // // ─── Types ────────────────────────────────────────────────────────────────────
// // // interface JobPosting {
// // //   jobId: number;
// // //   title: string;
// // //   description?: string;
// // //   requiredSkills?: string;
// // //   minExperienceYears?: number;
// // //   requiredEducation?: string;
// // //   department?: string;
// // //   branch?: string;
// // //   deadline?: string;
// // //   status: string;
// // //   createdAt?: string;
// // // }

// // // interface Applicant {
// // //   recruitmentId: number;
// // //   fullName: string;
// // //   email: string;
// // //   phone?: string;
// // //   positionApplied: string;
// // //   skills?: string;
// // //   experienceYears?: number;
// // //   education?: string;
// // //   systemMatchScore?: number;
// // //   matchedSkills?: string;
// // //   missingSkills?: string;
// // //   status: string;
// // //   finalStatus?: string;
// // //   currentStep: number;
// // //   systemPreSelected?: boolean;
// // //   hrReviewed?: boolean;
// // //   hrSelected?: boolean;
// // //   teamApproved?: boolean;
// // //   interviewDate?: string;
// // //   appliedDate?: string;
// // //   hrNotes?: string;
// // //   teamNotes?: string;
// // // }

// // // // ─── Helpers ──────────────────────────────────────────────────────────────────
// // // const scoreColor = (s?: number) =>
// // //   !s ? "#6b7280" : s >= 80 ? "#10b981" : s >= 60 ? "#f59e0b" : "#ef4444";

// // // const statusStyle: Record<string, { bg: string; text: string }> = {
// // //   "Applied":       { bg: "rgba(59,130,246,0.12)",  text: "#2563eb" },
// // //   "Pre-selected":  { bg: "rgba(16,185,129,0.12)",  text: "#059669" },
// // //   "Not Qualified": { bg: "rgba(107,114,128,0.10)", text: "#6b7280" },
// // //   "Under Review":  { bg: "rgba(245,158,11,0.12)",  text: "#d97706" },
// // //   "Approved":      { bg: "rgba(16,185,129,0.15)",  text: "#047857" },
// // //   "Rejected":      { bg: "rgba(239,68,68,0.12)",   text: "#dc2626" },
// // // };

// // // const StepBadge = ({ step }: { step: number }) => {
// // //   const labels = ["", "System Review", "HR Review", "Team Approval"];
// // //   const colors = ["", "#3b82f6", "#f59e0b", "#10b981"];
// // //   return (
// // //     <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: `${colors[step]}20`, color: colors[step], fontWeight: 600, border: `1px solid ${colors[step]}30` }}>
// // //       Step {step}: {labels[step]}
// // //     </span>
// // //   );
// // // };

// // // const StatusPill = ({ status }: { status: string }) => {
// // //   const s = statusStyle[status] ?? { bg: "rgba(107,114,128,0.10)", text: "#6b7280" };
// // //   return (
// // //     <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 20, background: s.bg, color: s.text, fontWeight: 500 }}>
// // //       {status}
// // //     </span>
// // //   );
// // // };

// // // // ─── Applicant detail modal ───────────────────────────────────────────────────
// // // const ApplicantModal = ({ app, jobs, onClose, onAction }: {
// // //   app: Applicant;
// // //   jobs: JobPosting[];
// // //   onClose: () => void;
// // //   onAction: () => void;
// // // }) => {
// // //   const { user } = useAuth();
// // //   const { toast } = useToast();
// // //   const [hrNotes, setHrNotes] = useState("");
// // //   const [teamNotes, setTeamNotes] = useState("");
// // //   const [working, setWorking] = useState(false);
// // //   const isAdmin = user?.role === "admin";

// // //   const act = async (path: string, params: Record<string, string>) => {
// // //     setWorking(true);
// // //     try {
// // //       const query = new URLSearchParams(params).toString();
// // //       await api.put(`/recruitment/${app.recruitmentId}/${path}?${query}`);
// // //       toast({ title: "Done", description: "Action completed successfully" });
// // //       onAction(); onClose();
// // //     } catch (e: any) {
// // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // //     } finally { setWorking(false); }
// // //   };

// // //   const runAutoSelect = async () => {
// // //     setWorking(true);
// // //     try {
// // //       const job = jobs.find(j => j.title === app.positionApplied);
// // //       if (!job) throw new Error("Job posting not found for this position");
// // //       await api.post(`/recruitment/${app.recruitmentId}/system-select?jobId=${job.jobId}`);
// // //       toast({ title: "Pre-selection run", description: "Match score calculated" });
// // //       onAction(); onClose();
// // //     } catch (e: any) {
// // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // //     } finally { setWorking(false); }
// // //   };

// // //   return (
// // //     <Dialog open onOpenChange={onClose}>
// // //       <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
// // //         <DialogHeader>
// // //           <DialogTitle className="flex items-center gap-2">
// // //             {app.fullName}
// // //             <StatusPill status={app.status} />
// // //           </DialogTitle>
// // //         </DialogHeader>

// // //         {/* Basic info */}
// // //         <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm py-2">
// // //           {[
// // //             ["Position", app.positionApplied],
// // //             ["Email",    app.email],
// // //             ["Phone",    app.phone],
// // //             ["Experience", app.experienceYears ? `${app.experienceYears} yrs` : "—"],
// // //             ["Education",  app.education],
// // //             ["Applied",    app.appliedDate],
// // //           ].map(([k, v]) => v && (
// // //             <div key={k as string}>
// // //               <p className="text-xs text-muted-foreground">{k}</p>
// // //               <p className="font-medium">{v}</p>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* Match score */}
// // //         {app.systemMatchScore !== undefined && (
// // //           <div className="rounded-lg bg-muted/40 p-3 space-y-2">
// // //             <div className="flex justify-between items-center text-sm">
// // //               <span className="font-semibold">AI Match Score</span>
// // //               <span className="font-bold text-lg" style={{ color: scoreColor(app.systemMatchScore) }}>
// // //                 {app.systemMatchScore.toFixed(0)}%
// // //               </span>
// // //             </div>
// // //             <Progress value={app.systemMatchScore} className="h-2" />
// // //             {app.matchedSkills && (
// // //               <div className="text-xs flex gap-2 flex-wrap mt-1">
// // //                 {app.matchedSkills.split(",").map(s => (
// // //                   <span key={s} className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{s.trim()}</span>
// // //                 ))}
// // //                 {app.missingSkills?.split(",").map(s => (
// // //                   <span key={s} className="px-2 py-0.5 rounded-full bg-red-100 text-red-600">{s.trim()}</span>
// // //                 ))}
// // //               </div>
// // //             )}
// // //           </div>
// // //         )}

// // //         {/* Pipeline progress */}
// // //         <div className="rounded-lg border border-border/50 p-3">
// // //           <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Pipeline Stage</p>
// // //           <StepBadge step={app.currentStep} />
// // //         </div>

// // //         {/* Actions */}
// // //         {isAdmin && (
// // //           <div className="space-y-3 pt-1">
// // //             {app.currentStep === 1 && !app.systemPreSelected && (
// // //               <Button className="w-full gap-2" onClick={runAutoSelect} disabled={working}>
// // //                 {working ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
// // //                 Run AI Pre-Selection
// // //               </Button>
// // //             )}

// // //             {app.currentStep === 2 && !app.hrReviewed && (
// // //               <div className="space-y-2">
// // //                 <Label>HR Notes</Label>
// // //                 <Textarea rows={2} placeholder="Add review notes…" value={hrNotes} onChange={e => setHrNotes(e.target.value)} />
// // //                 <div className="grid grid-cols-2 gap-2">
// // //                   <Button variant="outline" className="gap-2 text-red-600 hover:text-red-700" disabled={working}
// // //                     onClick={() => act("hr-review", { selected: "false", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}>
// // //                     <ThumbsDown className="w-4 h-4" /> Reject
// // //                   </Button>
// // //                   <Button className="gap-2" disabled={working}
// // //                     onClick={() => act("hr-review", { selected: "true", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}>
// // //                     <ThumbsUp className="w-4 h-4" /> Advance to Team
// // //                   </Button>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {app.currentStep === 3 && !app.teamApproved && (
// // //               <div className="space-y-2">
// // //                 <Label>Team Notes</Label>
// // //                 <Textarea rows={2} placeholder="Final decision notes…" value={teamNotes} onChange={e => setTeamNotes(e.target.value)} />
// // //                 <div className="grid grid-cols-2 gap-2">
// // //                   <Button variant="outline" className="gap-2 text-red-600" disabled={working}
// // //                     onClick={() => act("team-approve", { approved: "false", approvers: user?.name ?? "Team", notes: teamNotes })}>
// // //                     <XCircle className="w-4 h-4" /> Reject
// // //                   </Button>
// // //                   <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700" disabled={working}
// // //                     onClick={() => act("team-approve", { approved: "true", approvers: user?.name ?? "Team", notes: teamNotes })}>
// // //                     <BadgeCheck className="w-4 h-4" /> Hire & Generate Contract
// // //                   </Button>
// // //                 </div>
// // //               </div>
// // //             )}

// // //             {app.finalStatus === "Approved" && (
// // //               <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 rounded-lg p-3">
// // //                 <CheckCircle2 className="w-4 h-4" />
// // //                 Hired — Appointment letter & email sent automatically
// // //               </div>
// // //             )}
// // //           </div>
// // //         )}
// // //       </DialogContent>
// // //     </Dialog>
// // //   );
// // // };

// // // // ─── Post Job Dialog ──────────────────────────────────────────────────────────
// // // const PostJobDialog = ({ onCreated }: { onCreated: () => void }) => {
// // //   const { toast } = useToast();
// // //   const [open, setOpen] = useState(false);
// // //   const [saving, setSaving] = useState(false);
// // //   const [form, setForm] = useState({
// // //     title: "", description: "", requiredSkills: "", minExperienceYears: "",
// // //     requiredEducation: "", department: "", branch: "", deadline: "",
// // //   });

// // //   const set = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// // //     setForm(v => ({ ...v, [f]: e.target.value }));

// // //   const submit = async () => {
// // //     if (!form.title || !form.requiredSkills) {
// // //       toast({ title: "Required", description: "Title and required skills are needed", variant: "destructive" }); return;
// // //     }
// // //     setSaving(true);
// // //     try {
// // //       await api.post("/recruitment/jobs", { ...form, minExperienceYears: Number(form.minExperienceYears) || 0 });
// // //       toast({ title: "Job posted!", description: `${form.title} is now live` });
// // //       setOpen(false);
// // //       setForm({ title: "", description: "", requiredSkills: "", minExperienceYears: "", requiredEducation: "", department: "", branch: "", deadline: "" });
// // //       onCreated();
// // //     } catch (e: any) {
// // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // //     } finally { setSaving(false); }
// // //   };

// // //   return (
// // //     <Dialog open={open} onOpenChange={setOpen}>
// // //       <DialogTrigger asChild>
// // //         <Button className="gap-2"><Plus className="w-4 h-4" /> Post Job</Button>
// // //       </DialogTrigger>
// // //       <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
// // //         <DialogHeader><DialogTitle>Create Job Posting</DialogTitle></DialogHeader>
// // //         <div className="space-y-4 pt-2">
// // //           <div className="space-y-1.5">
// // //             <Label>Job Title *</Label>
// // //             <Input placeholder="e.g. Senior Driver, HR Officer" value={form.title} onChange={set("title")} />
// // //           </div>
// // //           <div className="space-y-1.5">
// // //             <Label>Description</Label>
// // //             <Textarea rows={3} placeholder="Describe the role and responsibilities…" value={form.description} onChange={set("description")} />
// // //           </div>
// // //           <div className="space-y-1.5">
// // //             <Label>Required Skills * <span className="text-xs text-muted-foreground">(comma-separated)</span></Label>
// // //             <Input placeholder="e.g. CDL, Safety, First Aid" value={form.requiredSkills} onChange={set("requiredSkills")} />
// // //           </div>
// // //           <div className="grid grid-cols-2 gap-4">
// // //             <div className="space-y-1.5">
// // //               <Label>Min. Experience (years)</Label>
// // //               <Input type="number" placeholder="0" value={form.minExperienceYears} onChange={set("minExperienceYears")} />
// // //             </div>
// // //             <div className="space-y-1.5">
// // //               <Label>Required Education</Label>
// // //               <Input placeholder="e.g. Bachelor's degree" value={form.requiredEducation} onChange={set("requiredEducation")} />
// // //             </div>
// // //           </div>
// // //           <div className="grid grid-cols-2 gap-4">
// // //             <div className="space-y-1.5">
// // //               <Label>Department</Label>
// // //               <Input placeholder="e.g. Operations" value={form.department} onChange={set("department")} />
// // //             </div>
// // //             <div className="space-y-1.5">
// // //               <Label>Branch</Label>
// // //               <Input placeholder="e.g. HQ Kigali" value={form.branch} onChange={set("branch")} />
// // //             </div>
// // //           </div>
// // //           <div className="space-y-1.5">
// // //             <Label>Application Deadline</Label>
// // //             <Input type="date" value={form.deadline} onChange={set("deadline")} />
// // //           </div>
// // //           <Button className="w-full" onClick={submit} disabled={saving}>
// // //             {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
// // //             Post Job
// // //           </Button>
// // //         </div>
// // //       </DialogContent>
// // //     </Dialog>
// // //   );
// // // };

// // // // ─── Main page ────────────────────────────────────────────────────────────────
// // // const Recruitment = () => {
// // //   const { user } = useAuth();
// // //   const { toast } = useToast();
// // //   const [tab, setTab] = useState("pipeline");
// // //   const [jobs, setJobs] = useState<JobPosting[]>([]);
// // //   const [applicants, setApplicants] = useState<Applicant[]>([]);
// // //   const [stats, setStats] = useState<Record<string, number>>({});
// // //   const [search, setSearch] = useState("");
// // //   const [statusFilter, setStatusFilter] = useState("all");
// // //   const [loading, setLoading] = useState(true);
// // //   const [selected, setSelected] = useState<Applicant | null>(null);
// // //   const [displayedJobs, setDisplayedJobs] = useState(8);
// // //   const [displayedApps, setDisplayedApps] = useState(10);
// // //   const isAdmin = user?.role === "admin";

// // //   const load = async () => {
// // //     setLoading(true);
// // //     try {
// // //       const [j, a, s] = await Promise.all([
// // //         api.get("/recruitment/jobs").then(r => r.data),
// // //         api.get("/recruitment").then(r => r.data),
// // //         api.get("/recruitment/stats").then(r => r.data),
// // //       ]);
// // //       setJobs(Array.isArray(j) ? j : []);
// // //       setApplicants(Array.isArray(a) ? a : []);
// // //       setStats(s ?? {});
// // //     } catch {
// // //       // Use mock data when backend not available
// // //       setJobs([
// // //         { jobId: 1, title: "Senior Driver",  branch: "HQ Kigali", department: "Operations", requiredSkills: "CDL,Safety,First Aid", minExperienceYears: 3, status: "Open",   deadline: "2026-05-01" },
// // //         { jobId: 2, title: "HR Officer",     branch: "Goma",      department: "HR",         requiredSkills: "HR Mgmt,Payroll,Admin", minExperienceYears: 2, status: "Open",   deadline: "2026-05-15" },
// // //         { jobId: 3, title: "Ticket Manager", branch: "Bukavu",    department: "Finance",    requiredSkills: "Management,CRM,Excel",  minExperienceYears: 4, status: "Closed", deadline: "2026-03-30" },
// // //       ]);
// // //       setApplicants([
// // //         { recruitmentId: 1, fullName: "Claude Mugisha",  email: "c.mugisha@email.com",  positionApplied: "Senior Driver",  skills: "CDL,Safety,First Aid", experienceYears: 5, systemMatchScore: 92, matchedSkills: "CDL,Safety,First Aid", missingSkills: "", status: "Pre-selected",  currentStep: 2, systemPreSelected: true },
// // //         { recruitmentId: 2, fullName: "Diane Uwimana",   email: "d.uwimana@email.com",  positionApplied: "Senior Driver",  skills: "CDL,First Aid",        experienceYears: 4, systemMatchScore: 87, matchedSkills: "CDL,First Aid",        missingSkills: "Safety", status: "Pre-selected",  currentStep: 2, systemPreSelected: true },
// // //         { recruitmentId: 3, fullName: "Emmanuel Nseng",  email: "e.nseng@email.com",    positionApplied: "HR Officer",     skills: "HR Mgmt,Payroll",       experienceYears: 3, systemMatchScore: 78, matchedSkills: "HR Mgmt,Payroll",      missingSkills: "Admin",  status: "Under Review",  currentStep: 3, hrReviewed: true, hrSelected: true },
// // //         { recruitmentId: 4, fullName: "Francine Irad",   email: "f.irad@email.com",     positionApplied: "HR Officer",     skills: "Admin,Excel",           experienceYears: 2, systemMatchScore: 65, matchedSkills: "Admin",                missingSkills: "HR Mgmt,Payroll", status: "Under Review", currentStep: 2, systemPreSelected: true },
// // //         { recruitmentId: 5, fullName: "Gérard Habim",    email: "g.habim@email.com",    positionApplied: "Senior Driver",  skills: "Basic driving",         experienceYears: 1, systemMatchScore: 45, matchedSkills: "",                     missingSkills: "CDL,Safety,First Aid", status: "Not Qualified", currentStep: 1 },
// // //         { recruitmentId: 6, fullName: "Hélène Niyons",   email: "h.niyons@email.com",   positionApplied: "Ticket Manager", skills: "Management,CRM,Excel",  experienceYears: 6, systemMatchScore: 95, matchedSkills: "Management,CRM,Excel", missingSkills: "", status: "Approved", finalStatus: "Approved", currentStep: 3, systemPreSelected: true, hrSelected: true, teamApproved: true },
// // //       ]);
// // //       setStats({ totalApplications: 6, openJobs: 2, step1SystemReview: 1, step2HRReview: 2, step3TeamApproval: 1, approved: 1, rejected: 0 });
// // //     } finally { setLoading(false); }
// // //   };

// // //   useEffect(() => { load(); }, []);

// // //   const filtered = applicants.filter(a => {
// // //     const nm = a.fullName.toLowerCase().includes(search.toLowerCase()) ||
// // //                a.positionApplied.toLowerCase().includes(search.toLowerCase());
// // //     const st = statusFilter === "all" || a.status === statusFilter;
// // //     return nm && st;
// // //   });

// // //   // Group by step for pipeline view
// // //   const byStep = (step: number) => applicants.filter(a => a.currentStep === step);

// // //   if (loading) return (
// // //     <div className="flex items-center justify-center h-96">
// // //       <Loader2 className="w-8 h-8 animate-spin text-primary" />
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="space-y-6 animate-fade-in">

// // //       {/* Header */}
// // //       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
// // //         <div>
// // //           <h1 className="text-2xl font-display font-bold text-foreground">Recruitment</h1>
// // //           <p className="text-muted-foreground mt-1">Smart 3-stage hiring pipeline with AI pre-selection</p>
// // //         </div>
// // //         {isAdmin && <PostJobDialog onCreated={load} />}
// // //       </div>

// // //       {/* Stats */}
// // //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// // //         <StatCard title="Open Positions"   value={stats.openJobs ?? 0}          icon={<Briefcase className="w-5 h-5" />} />
// // //         <StatCard title="Total Applicants" value={stats.totalApplications ?? 0} icon={<Users className="w-5 h-5" />} />
// // //         <StatCard title="Pre-selected"     value={stats.systemPreSelected ?? 0} icon={<CheckCircle2 className="w-5 h-5" />} />
// // //         <StatCard title="Hired"            value={stats.approved ?? 0}          icon={<BadgeCheck className="w-5 h-5" />} />
// // //       </div>

// // //       <Tabs value={tab} onValueChange={setTab}>
// // //         <TabsList className="mb-2">
// // //           <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
// // //           <TabsTrigger value="applicants">All Applicants</TabsTrigger>
// // //           <TabsTrigger value="jobs">Job Postings</TabsTrigger>
// // //           <TabsTrigger value="archived">Archived</TabsTrigger>
// // //         </TabsList>

// // //         {/* ── Pipeline view ──────────────────────────────────────────────── */}
// // //         <TabsContent value="pipeline">
// // //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// // //             {[
// // //               { step: 1, title: "System Pre-Selection", icon: <Zap className="w-4 h-4" />, color: "#3b82f6", desc: "AI scores CVs against job requirements" },
// // //               { step: 2, title: "HR Review",            icon: <UserCheck className="w-4 h-4" />, color: "#f59e0b", desc: "HR manually reviews and advances candidates" },
// // //               { step: 3, title: "Team Approval",        icon: <BadgeCheck className="w-4 h-4" />, color: "#10b981", desc: "Final team vote — approve or reject" },
// // //             ].map(col => (
// // //               <div key={col.step} className="rounded-xl border border-border/50 overflow-hidden">
// // //                 {/* Column header */}
// // //                 <div className="p-4 border-b border-border/40" style={{ background: `${col.color}10` }}>
// // //                   <div className="flex items-center gap-2">
// // //                     <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: col.color }}>
// // //                       {col.step}
// // //                     </div>
// // //                     <div>
// // //                       <p className="font-semibold text-sm text-foreground">{col.title}</p>
// // //                       <p className="text-xs text-muted-foreground">{byStep(col.step).length} candidates</p>
// // //                     </div>
// // //                   </div>
// // //                   <p className="text-xs text-muted-foreground mt-2">{col.desc}</p>
// // //                 </div>

// // //                 {/* Cards */}
// // //                 <div className="p-3 space-y-2 min-h-[200px] bg-muted/10">
// // //                   {byStep(col.step).length === 0 ? (
// // //                     <div className="text-center py-8 text-muted-foreground/50 text-xs">No candidates at this stage</div>
// // //                   ) : byStep(col.step).map(app => (
// // //                     <div
// // //                       key={app.recruitmentId}
// // //                       className="bg-background rounded-lg p-3 border border-border/40 cursor-pointer hover:border-primary/40 hover:shadow-sm transition-all"
// // //                       onClick={() => setSelected(app)}
// // //                     >
// // //                       <div className="flex items-start justify-between gap-2">
// // //                         <div>
// // //                           <p className="font-semibold text-sm text-foreground leading-tight">{app.fullName}</p>
// // //                           <p className="text-xs text-muted-foreground mt-0.5">{app.positionApplied}</p>
// // //                         </div>
// // //                         {app.systemMatchScore !== undefined && (
// // //                           <span className="text-sm font-bold shrink-0" style={{ color: scoreColor(app.systemMatchScore) }}>
// // //                             {app.systemMatchScore.toFixed(0)}%
// // //                           </span>
// // //                         )}
// // //                       </div>
// // //                       <div className="mt-2 flex items-center justify-between">
// // //                         <StatusPill status={app.status} />
// // //                         <ChevronRight className="w-3 h-3 text-muted-foreground" />
// // //                       </div>
// // //                     </div>
// // //                   ))}
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </TabsContent>

// // //         {/* ── All Applicants ─────────────────────────────────────────────── */}
// // //         <TabsContent value="applicants">
// // //           <Card className="border-border/50">
// // //             <CardHeader className="pb-3">
// // //               <div className="flex flex-col sm:flex-row gap-3">
// // //                 <div className="relative flex-1">
// // //                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // //                   <Input className="pl-9" placeholder="Search by name or position…" value={search} onChange={e => setSearch(e.target.value)} />
// // //                 </div>
// // //                 <Select value={statusFilter} onValueChange={setStatusFilter}>
// // //                   <SelectTrigger className="w-full sm:w-[180px]">
// // //                     <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" />
// // //                   </SelectTrigger>
// // //                   <SelectContent>
// // //                     <SelectItem value="all">All Statuses</SelectItem>
// // //                     {["Applied","Pre-selected","Not Qualified","Under Review","Approved","Rejected"].map(s => (
// // //                       <SelectItem key={s} value={s}>{s}</SelectItem>
// // //                     ))}
// // //                   </SelectContent>
// // //                 </Select>
// // //               </div>
// // //             </CardHeader>
// // //             <CardContent>
// // //               <div className="rounded-lg border border-border/40 overflow-x-auto">
// // //                 <Table>
// // //                   <TableHeader>
// // //                     <TableRow className="bg-muted/30 hover:bg-muted/30">
// // //                       <TableHead>Candidate</TableHead>
// // //                       <TableHead>Position</TableHead>
// // //                       <TableHead>Match Score</TableHead>
// // //                       <TableHead className="hidden md:table-cell">Stage</TableHead>
// // //                       <TableHead>Status</TableHead>
// // //                       <TableHead className="text-right">Action</TableHead>
// // //                     </TableRow>
// // //                   </TableHeader>
// // //                   <TableBody>
// // //                     {filtered.slice(0, displayedApps).map(app => (
// // //                       <TableRow key={app.recruitmentId} className="hover:bg-muted/20">
// // //                         <TableCell>
// // //                           <div>
// // //                             <p className="font-semibold text-sm">{app.fullName}</p>
// // //                             <p className="text-xs text-muted-foreground">{app.email}</p>
// // //                           </div>
// // //                         </TableCell>
// // //                         <TableCell className="text-sm text-muted-foreground">{app.positionApplied}</TableCell>
// // //                         <TableCell>
// // //                           {app.systemMatchScore !== undefined ? (
// // //                             <div className="flex items-center gap-2">
// // //                               <Progress value={app.systemMatchScore} className="w-16 h-1.5" />
// // //                               <span className="text-xs font-bold" style={{ color: scoreColor(app.systemMatchScore) }}>
// // //                                 {app.systemMatchScore.toFixed(0)}%
// // //                               </span>
// // //                             </div>
// // //                           ) : (
// // //                             <span className="text-xs text-muted-foreground">Pending</span>
// // //                           )}
// // //                         </TableCell>
// // //                         <TableCell className="hidden md:table-cell">
// // //                           <StepBadge step={app.currentStep} />
// // //                         </TableCell>
// // //                         <TableCell><StatusPill status={app.status} /></TableCell>
// // //                         <TableCell className="text-right">
// // //                           <Button variant="ghost" size="sm" className="gap-1" onClick={() => setSelected(app)}>
// // //                             <Eye className="w-3.5 h-3.5" /> Review
// // //                           </Button>
// // //                         </TableCell>
// // //                       </TableRow>
// // //                     ))}
// // //                   </TableBody>
// // //                 </Table>
// // //               </div>
// // //               {filtered.length > displayedApps && (
// // //                 <Button variant="outline" className="w-full mt-4" onClick={() => setDisplayedApps(n => n + 10)}>
// // //                   <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayedApps} remaining)
// // //                 </Button>
// // //               )}
// // //             </CardContent>
// // //           </Card>
// // //         </TabsContent>

// // //         {/* ── Job Postings ───────────────────────────────────────────────── */}
// // //         <TabsContent value="jobs">
// // //           <Card className="border-border/50">
// // //             <CardContent className="pt-6">
// // //               <div className="rounded-lg border border-border/40 overflow-x-auto">
// // //                 <Table>
// // //                   <TableHeader>
// // //                     <TableRow className="bg-muted/30 hover:bg-muted/30">
// // //                       <TableHead>Position</TableHead>
// // //                       <TableHead className="hidden md:table-cell">Branch</TableHead>
// // //                       <TableHead className="hidden md:table-cell">Required Skills</TableHead>
// // //                       <TableHead className="hidden lg:table-cell">Deadline</TableHead>
// // //                       <TableHead>Status</TableHead>
// // //                       <TableHead className="text-right">Applicants</TableHead>
// // //                     </TableRow>
// // //                   </TableHeader>
// // //                   <TableBody>
// // //                     {jobs.slice(0, displayedJobs).map(job => (
// // //                       <TableRow key={job.jobId} className="hover:bg-muted/20">
// // //                         <TableCell>
// // //                           <div>
// // //                             <p className="font-semibold text-sm">{job.title}</p>
// // //                             <p className="text-xs text-muted-foreground">{job.department}</p>
// // //                           </div>
// // //                         </TableCell>
// // //                         <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
// // //                           <div className="flex items-center gap-1"><Building2 className="w-3 h-3" />{job.branch}</div>
// // //                         </TableCell>
// // //                         <TableCell className="hidden md:table-cell">
// // //                           <div className="flex flex-wrap gap-1">
// // //                             {job.requiredSkills?.split(",").slice(0, 3).map(s => (
// // //                               <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">{s.trim()}</span>
// // //                             ))}
// // //                           </div>
// // //                         </TableCell>
// // //                         <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{job.deadline ?? "—"}</TableCell>
// // //                         <TableCell>
// // //                           <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${job.status === "Open" ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}>
// // //                             {job.status}
// // //                           </span>
// // //                         </TableCell>
// // //                         <TableCell className="text-right text-sm font-semibold">
// // //                           {applicants.filter(a => a.positionApplied === job.title).length}
// // //                         </TableCell>
// // //                       </TableRow>
// // //                     ))}
// // //                   </TableBody>
// // //                 </Table>
// // //               </div>
// // //               {jobs.length > displayedJobs && (
// // //                 <Button variant="outline" className="w-full mt-4" onClick={() => setDisplayedJobs(n => n + 8)}>
// // //                   <ChevronDown className="w-4 h-4 mr-2" /> Load More
// // //                 </Button>
// // //               )}
// // //             </CardContent>
// // //           </Card>
// // //         </TabsContent>

// // //         {/* ── Archived ───────────────────────────────────────────────────── */}
// // //         <TabsContent value="archived">
// // //           <Card className="border-border/50">
// // //             <CardContent className="pt-6">
// // //               <div className="rounded-lg border border-border/40 overflow-x-auto">
// // //                 <Table>
// // //                   <TableHeader>
// // //                     <TableRow className="bg-muted/30 hover:bg-muted/30">
// // //                       <TableHead>Candidate</TableHead>
// // //                       <TableHead>Position</TableHead>
// // //                       <TableHead>Match Score</TableHead>
// // //                       <TableHead>Final Decision</TableHead>
// // //                       <TableHead className="text-right">Date</TableHead>
// // //                     </TableRow>
// // //                   </TableHeader>
// // //                   <TableBody>
// // //                     {applicants.filter(a => a.finalStatus === "Approved" || a.finalStatus === "Rejected").map(app => (
// // //                       <TableRow key={app.recruitmentId} className="hover:bg-muted/20">
// // //                         <TableCell>
// // //                           <p className="font-semibold text-sm">{app.fullName}</p>
// // //                           <p className="text-xs text-muted-foreground">{app.email}</p>
// // //                         </TableCell>
// // //                         <TableCell className="text-sm text-muted-foreground">{app.positionApplied}</TableCell>
// // //                         <TableCell>
// // //                           {app.systemMatchScore !== undefined && (
// // //                             <span className="text-sm font-bold" style={{ color: scoreColor(app.systemMatchScore) }}>
// // //                               {app.systemMatchScore.toFixed(0)}%
// // //                             </span>
// // //                           )}
// // //                         </TableCell>
// // //                         <TableCell><StatusPill status={app.finalStatus ?? app.status} /></TableCell>
// // //                         <TableCell className="text-right text-xs text-muted-foreground">{app.appliedDate ?? "—"}</TableCell>
// // //                       </TableRow>
// // //                     ))}
// // //                     {applicants.filter(a => a.finalStatus).length === 0 && (
// // //                       <TableRow>
// // //                         <TableCell colSpan={5} className="text-center py-10 text-muted-foreground text-sm">
// // //                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No archived applications yet
// // //                         </TableCell>
// // //                       </TableRow>
// // //                     )}
// // //                   </TableBody>
// // //                 </Table>
// // //               </div>
// // //             </CardContent>
// // //           </Card>
// // //         </TabsContent>
// // //       </Tabs>

// // //       {/* Detail modal */}
// // //       {selected && (
// // //         <ApplicantModal
// // //           app={selected}
// // //           jobs={jobs}
// // //           onClose={() => setSelected(null)}
// // //           onAction={load}
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default Recruitment;



// // // src/pages/Recruitment.tsx
// // import React, { useState, useEffect } from "react";
// // import {
// //   Briefcase, Users, Plus, Search, Eye, CheckCircle2,
// //   Clock, ChevronDown, ChevronRight, Building2, Loader2,
// //   BadgeCheck, UserCheck, ThumbsUp, ThumbsDown,
// //   Zap, Inbox, FileText, X, Calendar, Filter,
// // } from "lucide-react";
// // import { Card, CardContent, CardHeader } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // import { Progress } from "@/components/ui/progress";
// // import StatCard from "@/components/StatCard";
// // import { useAuth } from "@/contexts/AuthContext";
// // import { useToast } from "@/hooks/use-toast";
// // import api from "@/services/api";

// // // ─── Types ────────────────────────────────────────────────────────────────────
// // interface JobPosting {
// //   jobId: number;
// //   title: string;
// //   description?: string;
// //   requiredSkills?: string;
// //   minExperienceYears?: number;
// //   requiredEducation?: string;
// //   department?: string;
// //   branch?: string;
// //   deadline?: string;
// //   status: string;
// //   createdAt?: string;
// //   jobType: "daily" | "contract_determinate" | "contract_indeterminate";
// //   contractDuration?: string;
// // }

// // interface Applicant {
// //   recruitmentId: number;
// //   fullName: string;
// //   email: string;
// //   phone?: string;
// //   positionApplied: string;
// //   skills?: string;
// //   experienceYears?: number;
// //   education?: string;
// //   systemMatchScore?: number;
// //   matchedSkills?: string;
// //   missingSkills?: string;
// //   status: string;
// //   finalStatus?: string;
// //   currentStep: number;
// //   systemPreSelected?: boolean;
// //   hrReviewed?: boolean;
// //   hrSelected?: boolean;
// //   teamApproved?: boolean;
// //   interviewDate?: string;
// //   appliedDate?: string;
// //   hrNotes?: string;
// //   teamNotes?: string;
// //   jobType?: string;
// // }

// // // ─── Helpers ──────────────────────────────────────────────────────────────────
// // const scoreColor = (s?: number) =>
// //   !s ? "#9ca3af" : s >= 80 ? "#16a34a" : s >= 60 ? "#ca8a04" : "#dc2626";

// // const JOB_TYPE_LABELS: Record<string, { label: string; color: string; bg: string }> = {
// //   daily:                   { label: "Daily",                  color: "#166534", bg: "#dcfce7" },
// //   contract_determinate:    { label: "Contract (Fixed Term)",   color: "#1e3a5f", bg: "#dbeafe" },
// //   contract_indeterminate:  { label: "Contract (Permanent)",    color: "#3f1d6b", bg: "#ede9fe" },
// // };

// // const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
// //   "Applied":       { bg: "#f0fdf4", text: "#166534" },
// //   "Pre-selected":  { bg: "#dcfce7", text: "#15803d" },
// //   "Not Qualified": { bg: "#f3f4f6", text: "#6b7280" },
// //   "Under Review":  { bg: "#fefce8", text: "#a16207" },
// //   "Approved":      { bg: "#dcfce7", text: "#166534" },
// //   "Rejected":      { bg: "#fef2f2", text: "#dc2626" },
// // };

// // const StatusPill = ({ status }: { status: string }) => {
// //   const s = STATUS_STYLE[status] ?? { bg: "#f3f4f6", text: "#6b7280" };
// //   return (
// //     <span style={{
// //       fontSize: 11, padding: "3px 10px", borderRadius: 20,
// //       background: s.bg, color: s.text, fontWeight: 600,
// //       border: `1px solid ${s.text}22`,
// //     }}>
// //       {status}
// //     </span>
// //   );
// // };

// // const JobTypeBadge = ({ type }: { type?: string }) => {
// //   const t = JOB_TYPE_LABELS[type ?? "daily"] ?? JOB_TYPE_LABELS.daily;
// //   return (
// //     <span style={{
// //       fontSize: 11, padding: "3px 10px", borderRadius: 20,
// //       background: t.bg, color: t.color, fontWeight: 600,
// //     }}>
// //       {t.label}
// //     </span>
// //   );
// // };

// // const StepBadge = ({ step }: { step: number }) => {
// //   const labels = ["", "System Review", "HR Review", "Team Approval"];
// //   const colors = ["", "#16a34a", "#ca8a04", "#15803d"];
// //   const c = colors[step] ?? "#6b7280";
// //   return (
// //     <span style={{
// //       fontSize: 11, padding: "2px 8px", borderRadius: 20,
// //       background: `${c}18`, color: c, fontWeight: 600,
// //       border: `1px solid ${c}30`,
// //     }}>
// //       Step {step}: {labels[step]}
// //     </span>
// //   );
// // };

// // // ─── Score bar ────────────────────────────────────────────────────────────────
// // const ScoreBar = ({ score }: { score?: number }) => {
// //   if (score === undefined) return <span style={{ fontSize: 12, color: "#9ca3af" }}>Pending</span>;
// //   return (
// //     <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
// //       <div style={{ width: 64, height: 6, borderRadius: 4, background: "#e5e7eb", overflow: "hidden" }}>
// //         <div style={{ height: "100%", width: `${score}%`, background: scoreColor(score), borderRadius: 4, transition: "width 0.4s" }} />
// //       </div>
// //       <span style={{ fontSize: 12, fontWeight: 700, color: scoreColor(score) }}>{score.toFixed(0)}%</span>
// //     </div>
// //   );
// // };

// // // ─── Applicant detail modal ───────────────────────────────────────────────────
// // const ApplicantModal = ({ app, jobs, onClose, onAction }: {
// //   app: Applicant; jobs: JobPosting[]; onClose: () => void; onAction: () => void;
// // }) => {
// //   const { user } = useAuth();
// //   const { toast } = useToast();
// //   const [hrNotes, setHrNotes] = useState(app.hrNotes ?? "");
// //   const [teamNotes, setTeamNotes] = useState(app.teamNotes ?? "");
// //   const [working, setWorking] = useState(false);
// //   const isAdmin = user?.role === "admin";

// //   const act = async (path: string, params: Record<string, string>) => {
// //     setWorking(true);
// //     try {
// //       const query = new URLSearchParams(params).toString();
// //       await api.put(`/recruitment/${app.recruitmentId}/${path}?${query}`);
// //       toast({ title: "Done", description: "Action completed successfully" });
// //       onAction();
// //       onClose();
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e?.message ?? "Unknown error", variant: "destructive" });
// //     } finally {
// //       setWorking(false);
// //     }
// //   };

// //   const runAutoSelect = async () => {
// //     setWorking(true);
// //     try {
// //       const job = jobs.find(j => j.title === app.positionApplied);
// //       if (!job) throw new Error("Job posting not found for this position");
// //       await api.post(`/recruitment/${app.recruitmentId}/system-select?jobId=${job.jobId}`);
// //       toast({ title: "Pre-selection run", description: "Match score calculated" });
// //       onAction();
// //       onClose();
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e?.message ?? "Unknown error", variant: "destructive" });
// //     } finally {
// //       setWorking(false);
// //     }
// //   };

// //   return (
// //     <Dialog open onOpenChange={onClose}>
// //       <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
// //         <DialogHeader>
// //           <DialogTitle className="flex items-center gap-2 flex-wrap">
// //             <span className="font-bold text-gray-900">{app.fullName}</span>
// //             <StatusPill status={app.status} />
// //             {app.jobType && <JobTypeBadge type={app.jobType} />}
// //           </DialogTitle>
// //         </DialogHeader>

// //         {/* Basic info */}
// //         <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm py-2 border-b border-gray-100 pb-4">
// //           {([
// //             ["Position",   app.positionApplied],
// //             ["Email",      app.email],
// //             ["Phone",      app.phone],
// //             ["Experience", app.experienceYears ? `${app.experienceYears} yrs` : undefined],
// //             ["Education",  app.education],
// //             ["Applied",    app.appliedDate],
// //           ] as [string, string | undefined][]).map(([k, v]) => v ? (
// //             <div key={k}>
// //               <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{k}</p>
// //               <p className="font-semibold text-gray-800 mt-0.5">{v}</p>
// //             </div>
// //           ) : null)}
// //         </div>

// //         {/* Match score */}
// //         {app.systemMatchScore !== undefined && (
// //           <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 space-y-3">
// //             <div className="flex justify-between items-center">
// //               <span className="text-sm font-bold text-gray-700">AI Match Score</span>
// //               <span className="text-xl font-black" style={{ color: scoreColor(app.systemMatchScore) }}>
// //                 {app.systemMatchScore.toFixed(0)}%
// //               </span>
// //             </div>
// //             <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
// //               <div
// //                 className="h-full rounded-full transition-all"
// //                 style={{ width: `${app.systemMatchScore}%`, background: scoreColor(app.systemMatchScore) }}
// //               />
// //             </div>
// //             {(app.matchedSkills || app.missingSkills) && (
// //               <div className="flex flex-wrap gap-1.5 mt-1">
// //                 {app.matchedSkills?.split(",").filter(Boolean).map(s => (
// //                   <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 font-medium">✓ {s.trim()}</span>
// //                 ))}
// //                 {app.missingSkills?.split(",").filter(Boolean).map(s => (
// //                   <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-600 font-medium">✗ {s.trim()}</span>
// //                 ))}
// //               </div>
// //             )}
// //           </div>
// //         )}

// //         {/* Stage */}
// //         <div className="rounded-xl border border-gray-100 p-3 flex items-center justify-between">
// //           <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Pipeline Stage</span>
// //           <StepBadge step={app.currentStep} />
// //         </div>

// //         {/* Actions — admin only */}
// //         {isAdmin && (
// //           <div className="space-y-3 pt-1">
// //             {app.currentStep === 1 && !app.systemPreSelected && (
// //               <Button
// //                 className="w-full gap-2"
// //                 style={{ background: "#16a34a", color: "#fff" }}
// //                 onClick={runAutoSelect}
// //                 disabled={working}
// //               >
// //                 {working ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
// //                 Run AI Pre-Selection
// //               </Button>
// //             )}

// //             {app.currentStep === 2 && !app.hrReviewed && (
// //               <div className="space-y-2">
// //                 <Label className="text-xs font-semibold text-gray-500 uppercase">HR Review Notes</Label>
// //                 <Textarea rows={2} placeholder="Add review notes…" value={hrNotes} onChange={e => setHrNotes(e.target.value)} />
// //                 <div className="grid grid-cols-2 gap-2">
// //                   <Button
// //                     variant="outline"
// //                     className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
// //                     disabled={working}
// //                     onClick={() => act("hr-review", { selected: "false", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}
// //                   >
// //                     <ThumbsDown className="w-4 h-4" /> Reject
// //                   </Button>
// //                   <Button
// //                     className="gap-2"
// //                     style={{ background: "#16a34a", color: "#fff" }}
// //                     disabled={working}
// //                     onClick={() => act("hr-review", { selected: "true", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}
// //                   >
// //                     <ThumbsUp className="w-4 h-4" /> Advance to Team
// //                   </Button>
// //                 </div>
// //               </div>
// //             )}

// //             {app.currentStep === 3 && !app.teamApproved && (
// //               <div className="space-y-2">
// //                 <Label className="text-xs font-semibold text-gray-500 uppercase">Team Decision Notes</Label>
// //                 <Textarea rows={2} placeholder="Final decision notes…" value={teamNotes} onChange={e => setTeamNotes(e.target.value)} />
// //                 <div className="grid grid-cols-2 gap-2">
// //                   <Button
// //                     variant="outline"
// //                     className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
// //                     disabled={working}
// //                     onClick={() => act("team-approve", { approved: "false", approvers: user?.name ?? "Team", notes: teamNotes })}
// //                   >
// //                     <X className="w-4 h-4" /> Reject
// //                   </Button>
// //                   <Button
// //                     className="gap-2"
// //                     style={{ background: "#16a34a", color: "#fff" }}
// //                     disabled={working}
// //                     onClick={() => act("team-approve", { approved: "true", approvers: user?.name ?? "Team", notes: teamNotes })}
// //                   >
// //                     <BadgeCheck className="w-4 h-4" /> Hire & Generate Contract
// //                   </Button>
// //                 </div>
// //               </div>
// //             )}

// //             {app.finalStatus === "Approved" && (
// //               <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl p-3">
// //                 <CheckCircle2 className="w-4 h-4 shrink-0" />
// //                 Hired — Appointment letter &amp; email sent automatically
// //               </div>
// //             )}
// //           </div>
// //         )}
// //       </DialogContent>
// //     </Dialog>
// //   );
// // };

// // // ─── Post Job Dialog ──────────────────────────────────────────────────────────
// // const PostJobDialog = ({ onCreated }: { onCreated: () => void }) => {
// //   const { toast } = useToast();
// //   const [open, setOpen] = useState(false);
// //   const [saving, setSaving] = useState(false);
// //   const [jobType, setJobType] = useState<"daily" | "contract_determinate" | "contract_indeterminate">("daily");
// //   const [form, setForm] = useState({
// //     title: "", description: "", requiredSkills: "", minExperienceYears: "",
// //     requiredEducation: "", department: "", branch: "", deadline: "", contractDuration: "",
// //   });

// //   const setF = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// //     setForm(v => ({ ...v, [f]: e.target.value }));

// //   const reset = () => {
// //     setForm({ title: "", description: "", requiredSkills: "", minExperienceYears: "", requiredEducation: "", department: "", branch: "", deadline: "", contractDuration: "" });
// //     setJobType("daily");
// //   };

// //   const submit = async () => {
// //     if (!form.title.trim()) {
// //       toast({ title: "Required", description: "Job title is required", variant: "destructive" }); return;
// //     }
// //     setSaving(true);
// //     try {
// //       await api.post("/recruitment/jobs", {
// //         ...form,
// //         jobType,
// //         minExperienceYears: form.minExperienceYears ? Number(form.minExperienceYears) : 0,
// //       });
// //       toast({ title: "Job posted!", description: `"${form.title}" is now live — employees have been notified by email` });
// //       setOpen(false);
// //       reset();
// //       onCreated();
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e?.message ?? "Could not create job posting", variant: "destructive" });
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const isContract = jobType === "contract_determinate" || jobType === "contract_indeterminate";

// //   return (
// //     <Dialog open={open} onOpenChange={v => { setOpen(v); if (!v) reset(); }}>
// //       <DialogTrigger asChild>
// //         <Button style={{ background: "#16a34a", color: "#fff" }} className="gap-2 hover:opacity-90">
// //           <Plus className="w-4 h-4" /> Post New Job
// //         </Button>
// //       </DialogTrigger>
// //       <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
// //         <DialogHeader>
// //           <DialogTitle className="text-xl font-black text-gray-900">Create Job Posting</DialogTitle>
// //         </DialogHeader>

// //         <div className="space-y-5 pt-2">

// //           {/* Job Type selector */}
// //           <div className="space-y-2">
// //             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Job Type *</Label>
// //             <div className="grid grid-cols-3 gap-2">
// //               {(["daily", "contract_determinate", "contract_indeterminate"] as const).map(type => {
// //                 const t = JOB_TYPE_LABELS[type];
// //                 const active = jobType === type;
// //                 return (
// //                   <button
// //                     key={type}
// //                     type="button"
// //                     onClick={() => setJobType(type)}
// //                     style={{
// //                       padding: "10px 8px", borderRadius: 10, border: `2px solid`,
// //                       borderColor: active ? "#16a34a" : "#e5e7eb",
// //                       background: active ? "#f0fdf4" : "#fff",
// //                       cursor: "pointer", transition: "all 0.15s",
// //                       fontSize: 12, fontWeight: 700,
// //                       color: active ? "#166534" : "#6b7280",
// //                     }}
// //                   >
// //                     {t.label}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </div>

// //           <div className="h-px bg-gray-100" />

// //           {/* Title */}
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Job Title *</Label>
// //             <Input placeholder="e.g. Senior Driver, HR Officer, Accountant" value={form.title} onChange={setF("title")} />
// //           </div>

// //           {/* Description */}
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Description</Label>
// //             <Textarea
// //               rows={isContract ? 4 : 3}
// //               placeholder="Describe the role, responsibilities, and what makes it unique…"
// //               value={form.description}
// //               onChange={setF("description")}
// //             />
// //           </div>

// //           {/* Skills — required for contract */}
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
// //               Required Skills {isContract && "*"} <span className="font-normal normal-case text-gray-400">(comma-separated)</span>
// //             </Label>
// //             <Input
// //               placeholder="e.g. CDL, Safety, First Aid, Communication"
// //               value={form.requiredSkills}
// //               onChange={setF("requiredSkills")}
// //             />
// //           </div>

// //           {/* Experience + Education */}
// //           <div className="grid grid-cols-2 gap-4">
// //             <div className="space-y-1.5">
// //               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Min. Experience (years)</Label>
// //               <Input type="number" min="0" placeholder="0" value={form.minExperienceYears} onChange={setF("minExperienceYears")} />
// //             </div>
// //             <div className="space-y-1.5">
// //               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Required Education</Label>
// //               <Input placeholder="e.g. Bachelor's Degree" value={form.requiredEducation} onChange={setF("requiredEducation")} />
// //             </div>
// //           </div>

// //           {/* Department + Branch */}
// //           <div className="grid grid-cols-2 gap-4">
// //             <div className="space-y-1.5">
// //               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Department</Label>
// //               <Input placeholder="e.g. Operations, HR, Finance" value={form.department} onChange={setF("department")} />
// //             </div>
// //             <div className="space-y-1.5">
// //               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Branch</Label>
// //               <Input placeholder="e.g. HQ Kigali, Goma" value={form.branch} onChange={setF("branch")} />
// //             </div>
// //           </div>

// //           {/* Contract-specific: duration */}
// //           {jobType === "contract_determinate" && (
// //             <div className="space-y-1.5">
// //               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Contract Duration *</Label>
// //               <Input placeholder="e.g. 6 months, 1 year" value={form.contractDuration} onChange={setF("contractDuration")} />
// //             </div>
// //           )}

// //           {/* Deadline */}
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Application Deadline</Label>
// //             <Input type="date" value={form.deadline} onChange={setF("deadline")} />
// //           </div>

// //           {/* Email notification note */}
// //           <div className="flex items-start gap-3 p-3 rounded-xl bg-green-50 border border-green-100 text-sm">
// //             <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
// //             <span className="text-green-800 text-xs">
// //               All employees will be notified by email when this job is published. The posting will appear on the employee job board with a direct application link.
// //             </span>
// //           </div>

// //           <Button
// //             className="w-full font-bold text-sm"
// //             style={{ background: "#111827", color: "#fff" }}
// //             onClick={submit}
// //             disabled={saving}
// //           >
// //             {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
// //             Publish Job Posting
// //           </Button>
// //         </div>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // };

// // // ─── Main page ────────────────────────────────────────────────────────────────
// // const Recruitment: React.FC = () => {
// //   const { user } = useAuth();
// //   const { toast } = useToast();
// //   const [tab, setTab] = useState("pipeline");
// //   const [jobs, setJobs] = useState<JobPosting[]>([]);
// //   const [applicants, setApplicants] = useState<Applicant[]>([]);
// //   const [stats, setStats] = useState<Record<string, number>>({});
// //   const [search, setSearch] = useState("");
// //   const [statusFilter, setStatusFilter] = useState("all");
// //   const [loading, setLoading] = useState(true);
// //   const [selected, setSelected] = useState<Applicant | null>(null);
// //   const [displayedJobs, setDisplayedJobs] = useState(8);
// //   const [displayedApps, setDisplayedApps] = useState(10);
// //   const isAdmin = user?.role === "admin";

// //   const load = async () => {
// //     setLoading(true);
// //     try {
// //       const [j, a, s] = await Promise.all([
// //         api.get("/recruitment/jobs").then(r => r.data),
// //         api.get("/recruitment").then(r => r.data),
// //         api.get("/recruitment/stats").then(r => r.data),
// //       ]);
// //       setJobs(Array.isArray(j) ? j : []);
// //       setApplicants(Array.isArray(a) ? a : []);
// //       setStats(s && typeof s === "object" ? s : {});
// //     } catch {
// //       // Fallback mock data
// //       setJobs([
// //         { jobId: 1, title: "Senior Driver", branch: "HQ Kigali", department: "Operations", requiredSkills: "CDL,Safety,First Aid", minExperienceYears: 3, status: "Open", deadline: "2026-05-01", jobType: "daily" },
// //         { jobId: 2, title: "HR Officer", branch: "Goma", department: "HR", requiredSkills: "HR Mgmt,Payroll,Admin", minExperienceYears: 2, status: "Open", deadline: "2026-05-15", jobType: "contract_determinate", contractDuration: "1 year" },
// //         { jobId: 3, title: "Ticket Manager", branch: "Bukavu", department: "Finance", requiredSkills: "Management,CRM,Excel", minExperienceYears: 4, status: "Closed", deadline: "2026-03-30", jobType: "contract_indeterminate" },
// //       ]);
// //       setApplicants([
// //         { recruitmentId: 1, fullName: "Claude Mugisha", email: "c.mugisha@email.com", positionApplied: "Senior Driver", skills: "CDL,Safety,First Aid", experienceYears: 5, systemMatchScore: 92, matchedSkills: "CDL,Safety,First Aid", missingSkills: "", status: "Pre-selected", currentStep: 2, systemPreSelected: true, jobType: "daily" },
// //         { recruitmentId: 2, fullName: "Diane Uwimana", email: "d.uwimana@email.com", positionApplied: "Senior Driver", skills: "CDL,First Aid", experienceYears: 4, systemMatchScore: 87, matchedSkills: "CDL,First Aid", missingSkills: "Safety", status: "Pre-selected", currentStep: 2, systemPreSelected: true, jobType: "daily" },
// //         { recruitmentId: 3, fullName: "Emmanuel Nseng", email: "e.nseng@email.com", positionApplied: "HR Officer", skills: "HR Mgmt,Payroll", experienceYears: 3, systemMatchScore: 78, matchedSkills: "HR Mgmt,Payroll", missingSkills: "Admin", status: "Under Review", currentStep: 3, hrReviewed: true, hrSelected: true, jobType: "contract_determinate" },
// //         { recruitmentId: 4, fullName: "Francine Irad", email: "f.irad@email.com", positionApplied: "HR Officer", skills: "Admin,Excel", experienceYears: 2, systemMatchScore: 65, matchedSkills: "Admin", missingSkills: "HR Mgmt,Payroll", status: "Under Review", currentStep: 2, systemPreSelected: true, jobType: "contract_determinate" },
// //         { recruitmentId: 5, fullName: "Gérard Habim", email: "g.habim@email.com", positionApplied: "Senior Driver", skills: "Basic driving", experienceYears: 1, systemMatchScore: 45, matchedSkills: "", missingSkills: "CDL,Safety,First Aid", status: "Not Qualified", currentStep: 1, jobType: "daily" },
// //         { recruitmentId: 6, fullName: "Hélène Niyons", email: "h.niyons@email.com", positionApplied: "Ticket Manager", skills: "Management,CRM,Excel", experienceYears: 6, systemMatchScore: 95, matchedSkills: "Management,CRM,Excel", missingSkills: "", status: "Approved", finalStatus: "Approved", currentStep: 3, systemPreSelected: true, hrSelected: true, teamApproved: true, jobType: "contract_indeterminate" },
// //       ]);
// //       setStats({ totalApplications: 6, openJobs: 2, step1SystemReview: 1, step2HRReview: 2, step3TeamApproval: 1, approved: 1, rejected: 0, systemPreSelected: 4 });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => { load(); }, []);

// //   const filtered = applicants.filter(a => {
// //     const q = search.toLowerCase();
// //     const nm = a.fullName.toLowerCase().includes(q) || a.positionApplied.toLowerCase().includes(q) || a.email.toLowerCase().includes(q);
// //     const st = statusFilter === "all" || a.status === statusFilter;
// //     return nm && st;
// //   });

// //   const byStep = (step: number) => applicants.filter(a => a.currentStep === step);

// //   // Generate the application link for a job posting
// //   const appLink = (job: JobPosting) => {
// //     const base = window.location.origin;
// //     const type = job.jobType === "daily" ? "daily" : "contract";
// //     return `${base}/apply/${type}/${job.jobId}`;
// //   };

// //   const copyLink = (job: JobPosting) => {
// //     navigator.clipboard.writeText(appLink(job)).then(() =>
// //       toast({ title: "Link copied!", description: "Application link copied to clipboard" })
// //     );
// //   };

// //   if (loading) return (
// //     <div className="flex items-center justify-center h-96">
// //       <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#16a34a" }} />
// //     </div>
// //   );

// //   return (
// //     <div className="space-y-6 animate-fade-in">

// //       {/* Header */}
// //       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
// //         <div>
// //           <h1 className="text-2xl font-black text-gray-900 tracking-tight">Recruitment</h1>
// //           <p className="text-gray-500 mt-1 text-sm">Smart 3-stage hiring pipeline — Daily &amp; Contract positions</p>
// //         </div>
// //         {isAdmin && <PostJobDialog onCreated={load} />}
// //       </div>

// //       {/* Stats */}
// //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// //         <StatCard title="Open Positions"   value={stats.openJobs ?? 0}            icon={<Briefcase className="w-5 h-5" />} />
// //         <StatCard title="Total Applicants" value={stats.totalApplications ?? 0}   icon={<Users className="w-5 h-5" />} />
// //         <StatCard title="Pre-selected"     value={stats.systemPreSelected ?? 0}   icon={<CheckCircle2 className="w-5 h-5" />} />
// //         <StatCard title="Hired"            value={stats.approved ?? 0}            icon={<BadgeCheck className="w-5 h-5" />} />
// //       </div>

// //       <Tabs value={tab} onValueChange={setTab}>
// //         <TabsList className="mb-2">
// //           <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
// //           <TabsTrigger value="applicants">All Applicants</TabsTrigger>
// //           <TabsTrigger value="jobs">Job Postings</TabsTrigger>
// //           <TabsTrigger value="archived">Archived</TabsTrigger>
// //         </TabsList>

// //         {/* ── Pipeline ───────────────────────────────────────────── */}
// //         <TabsContent value="pipeline">
// //           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //             {([
// //               { step: 1, title: "System Pre-Selection", icon: <Zap className="w-4 h-4" />, color: "#16a34a", desc: "AI scores CVs against job requirements" },
// //               { step: 2, title: "HR Review", icon: <UserCheck className="w-4 h-4" />, color: "#ca8a04", desc: "HR manually reviews and advances candidates" },
// //               { step: 3, title: "Team Approval", icon: <BadgeCheck className="w-4 h-4" />, color: "#111827", desc: "Final team vote — approve or reject" },
// //             ] as const).map(col => (
// //               <div key={col.step} className="rounded-xl border border-gray-200 overflow-hidden bg-white">
// //                 <div className="p-4 border-b border-gray-100" style={{ background: `${col.color}08` }}>
// //                   <div className="flex items-center gap-2">
// //                     <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: col.color }}>
// //                       {col.step}
// //                     </div>
// //                     <div>
// //                       <p className="font-bold text-sm text-gray-900">{col.title}</p>
// //                       <p className="text-xs text-gray-400">{byStep(col.step).length} candidates</p>
// //                     </div>
// //                   </div>
// //                   <p className="text-xs text-gray-400 mt-2">{col.desc}</p>
// //                 </div>
// //                 <div className="p-3 space-y-2 min-h-[200px] bg-gray-50/50">
// //                   {byStep(col.step).length === 0 ? (
// //                     <div className="text-center py-8 text-gray-300 text-xs">No candidates at this stage</div>
// //                   ) : byStep(col.step).map(app => (
// //                     <div
// //                       key={app.recruitmentId}
// //                       className="bg-white rounded-lg p-3 border border-gray-200 cursor-pointer hover:border-green-300 hover:shadow-sm transition-all"
// //                       onClick={() => setSelected(app)}
// //                     >
// //                       <div className="flex items-start justify-between gap-2">
// //                         <div>
// //                           <p className="font-bold text-sm text-gray-900 leading-tight">{app.fullName}</p>
// //                           <p className="text-xs text-gray-400 mt-0.5">{app.positionApplied}</p>
// //                         </div>
// //                         {app.systemMatchScore !== undefined && (
// //                           <span className="text-sm font-black shrink-0" style={{ color: scoreColor(app.systemMatchScore) }}>
// //                             {app.systemMatchScore.toFixed(0)}%
// //                           </span>
// //                         )}
// //                       </div>
// //                       <div className="mt-2 flex items-center justify-between">
// //                         <StatusPill status={app.status} />
// //                         <ChevronRight className="w-3 h-3 text-gray-300" />
// //                       </div>
// //                       {app.jobType && (
// //                         <div className="mt-1.5">
// //                           <JobTypeBadge type={app.jobType} />
// //                         </div>
// //                       )}
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </TabsContent>

// //         {/* ── All Applicants ─────────────────────────────────────── */}
// //         <TabsContent value="applicants">
// //           <Card className="border-gray-200">
// //             <CardHeader className="pb-3">
// //               <div className="flex flex-col sm:flex-row gap-3">
// //                 <div className="relative flex-1">
// //                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
// //                   <Input className="pl-9" placeholder="Search by name, email, or position…" value={search} onChange={e => setSearch(e.target.value)} />
// //                 </div>
// //                 <Select value={statusFilter} onValueChange={setStatusFilter}>
// //                   <SelectTrigger className="w-full sm:w-[180px]">
// //                     <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     <SelectItem value="all">All Statuses</SelectItem>
// //                     {["Applied","Pre-selected","Not Qualified","Under Review","Approved","Rejected"].map(s => (
// //                       <SelectItem key={s} value={s}>{s}</SelectItem>
// //                     ))}
// //                   </SelectContent>
// //                 </Select>
// //               </div>
// //             </CardHeader>
// //             <CardContent>
// //               <div className="rounded-xl border border-gray-100 overflow-x-auto">
// //                 <Table>
// //                   <TableHeader>
// //                     <TableRow className="bg-gray-50 hover:bg-gray-50">
// //                       <TableHead className="font-bold text-gray-600">Candidate</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Position</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Type</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Match Score</TableHead>
// //                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Stage</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Status</TableHead>
// //                       <TableHead className="text-right font-bold text-gray-600">Action</TableHead>
// //                     </TableRow>
// //                   </TableHeader>
// //                   <TableBody>
// //                     {filtered.slice(0, displayedApps).map(app => (
// //                       <TableRow key={app.recruitmentId} className="hover:bg-gray-50 border-gray-100">
// //                         <TableCell>
// //                           <div>
// //                             <p className="font-bold text-sm text-gray-900">{app.fullName}</p>
// //                             <p className="text-xs text-gray-400">{app.email}</p>
// //                           </div>
// //                         </TableCell>
// //                         <TableCell className="text-sm text-gray-600">{app.positionApplied}</TableCell>
// //                         <TableCell><JobTypeBadge type={app.jobType} /></TableCell>
// //                         <TableCell><ScoreBar score={app.systemMatchScore} /></TableCell>
// //                         <TableCell className="hidden md:table-cell"><StepBadge step={app.currentStep} /></TableCell>
// //                         <TableCell><StatusPill status={app.status} /></TableCell>
// //                         <TableCell className="text-right">
// //                           <Button variant="ghost" size="sm" className="gap-1 text-gray-600 hover:text-gray-900" onClick={() => setSelected(app)}>
// //                             <Eye className="w-3.5 h-3.5" /> Review
// //                           </Button>
// //                         </TableCell>
// //                       </TableRow>
// //                     ))}
// //                     {filtered.length === 0 && (
// //                       <TableRow>
// //                         <TableCell colSpan={7} className="text-center py-12 text-gray-400">
// //                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No applicants match your search
// //                         </TableCell>
// //                       </TableRow>
// //                     )}
// //                   </TableBody>
// //                 </Table>
// //               </div>
// //               {filtered.length > displayedApps && (
// //                 <Button variant="outline" className="w-full mt-4 border-gray-200 text-gray-600" onClick={() => setDisplayedApps(n => n + 10)}>
// //                   <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayedApps} remaining)
// //                 </Button>
// //               )}
// //             </CardContent>
// //           </Card>
// //         </TabsContent>

// //         {/* ── Job Postings ───────────────────────────────────────── */}
// //         <TabsContent value="jobs">
// //           <Card className="border-gray-200">
// //             <CardContent className="pt-6">
// //               <div className="rounded-xl border border-gray-100 overflow-x-auto">
// //                 <Table>
// //                   <TableHeader>
// //                     <TableRow className="bg-gray-50 hover:bg-gray-50">
// //                       <TableHead className="font-bold text-gray-600">Position</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Type</TableHead>
// //                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Branch</TableHead>
// //                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Skills Required</TableHead>
// //                       <TableHead className="hidden lg:table-cell font-bold text-gray-600">Deadline</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Status</TableHead>
// //                       <TableHead className="text-right font-bold text-gray-600">Applicants / Link</TableHead>
// //                     </TableRow>
// //                   </TableHeader>
// //                   <TableBody>
// //                     {jobs.slice(0, displayedJobs).map(job => (
// //                       <TableRow key={job.jobId} className="hover:bg-gray-50 border-gray-100">
// //                         <TableCell>
// //                           <div>
// //                             <p className="font-bold text-sm text-gray-900">{job.title}</p>
// //                             <p className="text-xs text-gray-400">{job.department}</p>
// //                           </div>
// //                         </TableCell>
// //                         <TableCell><JobTypeBadge type={job.jobType} /></TableCell>
// //                         <TableCell className="hidden md:table-cell text-sm text-gray-500">
// //                           <div className="flex items-center gap-1"><Building2 className="w-3 h-3" />{job.branch}</div>
// //                         </TableCell>
// //                         <TableCell className="hidden md:table-cell">
// //                           <div className="flex flex-wrap gap-1">
// //                             {job.requiredSkills?.split(",").slice(0, 3).map(s => (
// //                               <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 font-medium border border-green-100">{s.trim()}</span>
// //                             ))}
// //                           </div>
// //                         </TableCell>
// //                         <TableCell className="hidden lg:table-cell text-sm text-gray-400">
// //                           <div className="flex items-center gap-1"><Calendar className="w-3 h-3" />{job.deadline ?? "Open"}</div>
// //                         </TableCell>
// //                         <TableCell>
// //                           <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${job.status === "Open" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
// //                             {job.status}
// //                           </span>
// //                         </TableCell>
// //                         <TableCell className="text-right">
// //                           <div className="flex items-center justify-end gap-2">
// //                             <span className="text-sm font-bold text-gray-700">
// //                               {applicants.filter(a => a.positionApplied === job.title).length}
// //                             </span>
// //                             {isAdmin && job.status === "Open" && (
// //                               <Button
// //                                 variant="ghost"
// //                                 size="sm"
// //                                 className="text-xs gap-1 text-green-700 hover:text-green-800 hover:bg-green-50"
// //                                 onClick={() => copyLink(job)}
// //                               >
// //                                 <FileText className="w-3 h-3" /> Copy Link
// //                               </Button>
// //                             )}
// //                           </div>
// //                         </TableCell>
// //                       </TableRow>
// //                     ))}
// //                     {jobs.length === 0 && (
// //                       <TableRow>
// //                         <TableCell colSpan={7} className="text-center py-12 text-gray-400">
// //                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No job postings yet
// //                         </TableCell>
// //                       </TableRow>
// //                     )}
// //                   </TableBody>
// //                 </Table>
// //               </div>
// //               {jobs.length > displayedJobs && (
// //                 <Button variant="outline" className="w-full mt-4 border-gray-200 text-gray-600" onClick={() => setDisplayedJobs(n => n + 8)}>
// //                   <ChevronDown className="w-4 h-4 mr-2" /> Load More
// //                 </Button>
// //               )}
// //             </CardContent>
// //           </Card>
// //         </TabsContent>

// //         {/* ── Archived ───────────────────────────────────────────── */}
// //         <TabsContent value="archived">
// //           <Card className="border-gray-200">
// //             <CardContent className="pt-6">
// //               <div className="rounded-xl border border-gray-100 overflow-x-auto">
// //                 <Table>
// //                   <TableHeader>
// //                     <TableRow className="bg-gray-50 hover:bg-gray-50">
// //                       <TableHead className="font-bold text-gray-600">Candidate</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Position</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Type</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Match Score</TableHead>
// //                       <TableHead className="font-bold text-gray-600">Final Decision</TableHead>
// //                       <TableHead className="text-right font-bold text-gray-600">Date</TableHead>
// //                     </TableRow>
// //                   </TableHeader>
// //                   <TableBody>
// //                     {applicants.filter(a => a.finalStatus === "Approved" || a.finalStatus === "Rejected").map(app => (
// //                       <TableRow key={app.recruitmentId} className="hover:bg-gray-50 border-gray-100">
// //                         <TableCell>
// //                           <p className="font-bold text-sm text-gray-900">{app.fullName}</p>
// //                           <p className="text-xs text-gray-400">{app.email}</p>
// //                         </TableCell>
// //                         <TableCell className="text-sm text-gray-500">{app.positionApplied}</TableCell>
// //                         <TableCell><JobTypeBadge type={app.jobType} /></TableCell>
// //                         <TableCell>
// //                           {app.systemMatchScore !== undefined && (
// //                             <span className="text-sm font-black" style={{ color: scoreColor(app.systemMatchScore) }}>
// //                               {app.systemMatchScore.toFixed(0)}%
// //                             </span>
// //                           )}
// //                         </TableCell>
// //                         <TableCell><StatusPill status={app.finalStatus ?? app.status} /></TableCell>
// //                         <TableCell className="text-right text-xs text-gray-400">{app.appliedDate ?? "—"}</TableCell>
// //                       </TableRow>
// //                     ))}
// //                     {applicants.filter(a => a.finalStatus).length === 0 && (
// //                       <TableRow>
// //                         <TableCell colSpan={6} className="text-center py-12 text-gray-400">
// //                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No archived applications yet
// //                         </TableCell>
// //                       </TableRow>
// //                     )}
// //                   </TableBody>
// //                 </Table>
// //               </div>
// //             </CardContent>
// //           </Card>
// //         </TabsContent>
// //       </Tabs>

// //       {/* Detail modal */}
// //       {selected && (
// //         <ApplicantModal
// //           app={selected}
// //           jobs={jobs}
// //           onClose={() => setSelected(null)}
// //           onAction={load}
// //         />
// //       )}
// //     </div>
// //   );
// // };

// // export default Recruitment;



// import React, { useState, useEffect } from "react";
// import {
//   Briefcase, Users, Plus, Search, Eye, CheckCircle2,
//   Clock, ChevronDown, ChevronRight, Building2, Loader2,
//   BadgeCheck, UserCheck, ThumbsUp, ThumbsDown,
//   Zap, Inbox, FileText, X, Calendar, Filter,
// } from "lucide-react";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import StatCard from "@/components/StatCard";
// import { useAuth } from "@/contexts/AuthContext";
// import { useToast } from "@/hooks/use-toast";
// import api from "@/services/api";
// import announcementService from "@/services/announcementService";
// import { broadcastToAllEmployees } from "@/services/emailService";

// // ─── Branch list (shared with Employees page) ────────────────────────────────
// const BRANCHES = [
//   { value: "1",  label: "Nyabugogo Bus Park" },
//   { value: "2",  label: "Nyamirambo" },
//   { value: "3",  label: "Nyanza–Kicukiro" },
//   { value: "4",  label: "Musanze" },
//   { value: "5",  label: "Gicumbi" },
//   { value: "6",  label: "Base" },
//   { value: "7",  label: "Mukamira" },
//   { value: "8",  label: "Rubavu" },
//   { value: "9",  label: "Karongi" },
//   { value: "10", label: "Ngororero" },
//   { value: "11", label: "Rusizi" },
//   { value: "12", label: "Nyamasheke" },
//   { value: "13", label: "Muhanga" },
//   { value: "14", label: "Ruhango" },
//   { value: "15", label: "Nyanza" },
//   { value: "16", label: "Huye" },
//   { value: "17", label: "Nyamagabe" },
//   { value: "18", label: "Kamembe" },
//   { value: "19", label: "Rwamagana" },
//   { value: "20", label: "Kayonza" },
//   { value: "21", label: "Kagitumba" },
//   { value: "22", label: "Nyagatare" },
//   { value: "23", label: "Rusumo" },
// ];

// // ─── Types ────────────────────────────────────────────────────────────────────
// interface JobPosting {
//   jobId: number;
//   title: string;
//   description?: string;
//   requiredSkills?: string;
//   minExperienceYears?: number;
//   requiredEducation?: string;
//   department?: string;
//   branch?: string;
//   deadline?: string;
//   status: string;
//   createdAt?: string;
//   jobType: "daily" | "contract_determinate" | "contract_indeterminate";
//   contractDuration?: string;
// }

// interface Applicant {
//   recruitmentId: number;
//   fullName: string;
//   email: string;
//   phone?: string;
//   positionApplied: string;
//   skills?: string;
//   experienceYears?: number;
//   education?: string;
//   systemMatchScore?: number;
//   matchedSkills?: string;
//   missingSkills?: string;
//   status: string;
//   finalStatus?: string;
//   currentStep: number;
//   systemPreSelected?: boolean;
//   hrReviewed?: boolean;
//   hrSelected?: boolean;
//   teamApproved?: boolean;
//   interviewDate?: string;
//   appliedDate?: string;
//   hrNotes?: string;
//   teamNotes?: string;
//   jobType?: string;
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────
// const scoreColor = (s?: number) =>
//   !s ? "#9ca3af" : s >= 80 ? "#16a34a" : s >= 60 ? "#ca8a04" : "#dc2626";

// const JOB_TYPE_LABELS: Record<string, { label: string; color: string; bg: string }> = {
//   daily:                   { label: "Daily",                  color: "#166534", bg: "#dcfce7" },
//   contract_determinate:    { label: "Contract (Fixed Term)",   color: "#1e3a5f", bg: "#dbeafe" },
//   contract_indeterminate:  { label: "Contract (Permanent)",    color: "#3f1d6b", bg: "#ede9fe" },
// };

// const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
//   "Applied":       { bg: "#f0fdf4", text: "#166534" },
//   "Pre-selected":  { bg: "#dcfce7", text: "#15803d" },
//   "Not Qualified": { bg: "#f3f4f6", text: "#6b7280" },
//   "Under Review":  { bg: "#fefce8", text: "#a16207" },
//   "Approved":      { bg: "#dcfce7", text: "#166534" },
//   "Rejected":      { bg: "#fef2f2", text: "#dc2626" },
// };

// const StatusPill = ({ status }: { status: string }) => {
//   const s = STATUS_STYLE[status] ?? { bg: "#f3f4f6", text: "#6b7280" };
//   return (
//     <span style={{
//       fontSize: 11, padding: "3px 10px", borderRadius: 20,
//       background: s.bg, color: s.text, fontWeight: 600,
//       border: `1px solid ${s.text}22`,
//     }}>
//       {status}
//     </span>
//   );
// };

// const JobTypeBadge = ({ type }: { type?: string }) => {
//   const t = JOB_TYPE_LABELS[type ?? "daily"] ?? JOB_TYPE_LABELS.daily;
//   return (
//     <span style={{
//       fontSize: 11, padding: "3px 10px", borderRadius: 20,
//       background: t.bg, color: t.color, fontWeight: 600,
//     }}>
//       {t.label}
//     </span>
//   );
// };

// const StepBadge = ({ step }: { step: number }) => {
//   const labels = ["", "System Review", "HR Review", "Team Approval"];
//   const colors = ["", "#16a34a", "#ca8a04", "#15803d"];
//   const c = colors[step] ?? "#6b7280";
//   return (
//     <span style={{
//       fontSize: 11, padding: "2px 8px", borderRadius: 20,
//       background: `${c}18`, color: c, fontWeight: 600,
//       border: `1px solid ${c}30`,
//     }}>
//       Step {step}: {labels[step]}
//     </span>
//   );
// };

// const ScoreBar = ({ score }: { score?: number }) => {
//   if (score === undefined) return <span style={{ fontSize: 12, color: "#9ca3af" }}>Pending</span>;
//   return (
//     <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//       <div style={{ width: 64, height: 6, borderRadius: 4, background: "#e5e7eb", overflow: "hidden" }}>
//         <div style={{ height: "100%", width: `${score}%`, background: scoreColor(score), borderRadius: 4, transition: "width 0.4s" }} />
//       </div>
//       <span style={{ fontSize: 12, fontWeight: 700, color: scoreColor(score) }}>{score.toFixed(0)}%</span>
//     </div>
//   );
// };

// // ─── Applicant detail modal ───────────────────────────────────────────────────
// const ApplicantModal = ({ app, jobs, onClose, onAction }: {
//   app: Applicant; jobs: JobPosting[]; onClose: () => void; onAction: () => void;
// }) => {
//   const { user } = useAuth();
//   const { toast } = useToast();
//   const [hrNotes, setHrNotes] = useState(app.hrNotes ?? "");
//   const [teamNotes, setTeamNotes] = useState(app.teamNotes ?? "");
//   const [working, setWorking] = useState(false);
//   const isAdmin = user?.role === "admin";

//   const act = async (path: string, params: Record<string, string>) => {
//     setWorking(true);
//     try {
//       const query = new URLSearchParams(params).toString();
//       await api.put(`/recruitment/${app.recruitmentId}/${path}?${query}`);
//       toast({ title: "Done", description: "Action completed successfully" });
//       onAction();
//       onClose();
//     } catch (e: any) {
//       toast({ title: "Error", description: e?.message ?? "Unknown error", variant: "destructive" });
//     } finally {
//       setWorking(false);
//     }
//   };

//   const runAutoSelect = async () => {
//     setWorking(true);
//     try {
//       const job = jobs.find(j => j.title === app.positionApplied);
//       if (!job) throw new Error("Job posting not found for this position");
//       await api.post(`/recruitment/${app.recruitmentId}/system-select?jobId=${job.jobId}`);
//       toast({ title: "Pre-selection run", description: "Match score calculated" });
//       onAction();
//       onClose();
//     } catch (e: any) {
//       toast({ title: "Error", description: e?.message ?? "Unknown error", variant: "destructive" });
//     } finally {
//       setWorking(false);
//     }
//   };

//   return (
//     <Dialog open onOpenChange={onClose}>
//       <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="flex items-center gap-2 flex-wrap">
//             <span className="font-bold text-gray-900">{app.fullName}</span>
//             <StatusPill status={app.status} />
//             {app.jobType && <JobTypeBadge type={app.jobType} />}
//           </DialogTitle>
//         </DialogHeader>

//         <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm py-2 border-b border-gray-100 pb-4">
//           {([
//             ["Position",   app.positionApplied],
//             ["Email",      app.email],
//             ["Phone",      app.phone],
//             ["Experience", app.experienceYears ? `${app.experienceYears} yrs` : undefined],
//             ["Education",  app.education],
//             ["Applied",    app.appliedDate],
//           ] as [string, string | undefined][]).map(([k, v]) => v ? (
//             <div key={k}>
//               <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{k}</p>
//               <p className="font-semibold text-gray-800 mt-0.5">{v}</p>
//             </div>
//           ) : null)}
//         </div>

//         {app.systemMatchScore !== undefined && (
//           <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 space-y-3">
//             <div className="flex justify-between items-center">
//               <span className="text-sm font-bold text-gray-700">AI Match Score</span>
//               <span className="text-xl font-black" style={{ color: scoreColor(app.systemMatchScore) }}>
//                 {app.systemMatchScore.toFixed(0)}%
//               </span>
//             </div>
//             <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
//               <div
//                 className="h-full rounded-full transition-all"
//                 style={{ width: `${app.systemMatchScore}%`, background: scoreColor(app.systemMatchScore) }}
//               />
//             </div>
//             {(app.matchedSkills || app.missingSkills) && (
//               <div className="flex flex-wrap gap-1.5 mt-1">
//                 {app.matchedSkills?.split(",").filter(Boolean).map(s => (
//                   <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700 font-medium">✓ {s.trim()}</span>
//                 ))}
//                 {app.missingSkills?.split(",").filter(Boolean).map(s => (
//                   <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-600 font-medium">✗ {s.trim()}</span>
//                 ))}
//               </div>
//             )}
//           </div>
//         )}

//         <div className="rounded-xl border border-gray-100 p-3 flex items-center justify-between">
//           <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Pipeline Stage</span>
//           <StepBadge step={app.currentStep} />
//         </div>

//         {isAdmin && (
//           <div className="space-y-3 pt-1">
//             {app.currentStep === 1 && !app.systemPreSelected && (
//               <Button
//                 className="w-full gap-2"
//                 style={{ background: "#16a34a", color: "#fff" }}
//                 onClick={runAutoSelect}
//                 disabled={working}
//               >
//                 {working ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
//                 Run AI Pre-Selection
//               </Button>
//             )}

//             {app.currentStep === 2 && !app.hrReviewed && (
//               <div className="space-y-2">
//                 <Label className="text-xs font-semibold text-gray-500 uppercase">HR Review Notes</Label>
//                 <Textarea rows={2} placeholder="Add review notes…" value={hrNotes} onChange={e => setHrNotes(e.target.value)} />
//                 <div className="grid grid-cols-2 gap-2">
//                   <Button
//                     variant="outline"
//                     className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
//                     disabled={working}
//                     onClick={() => act("hr-review", { selected: "false", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}
//                   >
//                     <ThumbsDown className="w-4 h-4" /> Reject
//                   </Button>
//                   <Button
//                     className="gap-2"
//                     style={{ background: "#16a34a", color: "#fff" }}
//                     disabled={working}
//                     onClick={() => act("hr-review", { selected: "true", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}
//                   >
//                     <ThumbsUp className="w-4 h-4" /> Advance to Team
//                   </Button>
//                 </div>
//               </div>
//             )}

//             {app.currentStep === 3 && !app.teamApproved && (
//               <div className="space-y-2">
//                 <Label className="text-xs font-semibold text-gray-500 uppercase">Team Decision Notes</Label>
//                 <Textarea rows={2} placeholder="Final decision notes…" value={teamNotes} onChange={e => setTeamNotes(e.target.value)} />
//                 <div className="grid grid-cols-2 gap-2">
//                   <Button
//                     variant="outline"
//                     className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
//                     disabled={working}
//                     onClick={() => act("team-approve", { approved: "false", approvers: user?.name ?? "Team", notes: teamNotes })}
//                   >
//                     <X className="w-4 h-4" /> Reject
//                   </Button>
//                   <Button
//                     className="gap-2"
//                     style={{ background: "#16a34a", color: "#fff" }}
//                     disabled={working}
//                     onClick={() => act("team-approve", { approved: "true", approvers: user?.name ?? "Team", notes: teamNotes })}
//                   >
//                     <BadgeCheck className="w-4 h-4" /> Hire & Generate Contract
//                   </Button>
//                 </div>
//               </div>
//             )}

//             {app.finalStatus === "Approved" && (
//               <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl p-3">
//                 <CheckCircle2 className="w-4 h-4 shrink-0" />
//                 Hired — Appointment letter &amp; email sent automatically
//               </div>
//             )}
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Post Job Dialog ──────────────────────────────────────────────────────────
// const PostJobDialog = ({ onCreated }: { onCreated: () => void }) => {
//   const { toast } = useToast();
//   const { user } = useAuth();
//   const [open, setOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [jobType, setJobType] = useState<"daily" | "contract_determinate" | "contract_indeterminate">("daily");
//   const [form, setForm] = useState({
//     title: "", description: "", requiredSkills: "", minExperienceYears: "",
//     requiredEducation: "", department: "", branchId: "", deadline: "", contractDuration: "",
//   });

//   const setF = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
//     setForm(v => ({ ...v, [f]: e.target.value }));

//   const reset = () => {
//     setForm({ title: "", description: "", requiredSkills: "", minExperienceYears: "", requiredEducation: "", department: "", branchId: "", deadline: "", contractDuration: "" });
//     setJobType("daily");
//   };

//   // Build a rich announcement message from job details
//   const buildAnnouncementMessage = () => {
//     const branchLabel = BRANCHES.find(b => b.value === form.branchId)?.label ?? form.branchId ?? "All branches";
//     const typeLabel = JOB_TYPE_LABELS[jobType]?.label ?? jobType;
//     const lines: string[] = [
//       `We are excited to announce a new job opening at our organisation!`,
//       ``,
//       `🏢 Position    : ${form.title}`,
//       `📋 Type        : ${typeLabel}`,
//       form.department  ? `🏬 Department  : ${form.department}`  : "",
//       form.branchId    ? `📍 Branch      : ${branchLabel}`      : "",
//       form.requiredSkills ? `🛠  Skills      : ${form.requiredSkills}` : "",
//       form.minExperienceYears ? `📅 Experience  : ${form.minExperienceYears}+ years` : "",
//       form.requiredEducation  ? `🎓 Education   : ${form.requiredEducation}` : "",
//       jobType === "contract_determinate" && form.contractDuration ? `⏳ Duration    : ${form.contractDuration}` : "",
//       form.deadline ? `⏰ Deadline    : ${form.deadline}` : "",
//       ``,
//       form.description ? form.description : "",
//       ``,
//       `Interested? Apply through the HR portal or contact HR directly. We encourage internal referrals!`,
//     ].filter(l => l !== null);

//     return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
//   };

//   const submit = async () => {
//     if (!form.title.trim()) {
//       toast({ title: "Required", description: "Job title is required", variant: "destructive" });
//       return;
//     }

//     setSaving(true);
//     try {
//       // 1️⃣ Create the job posting in recruitment
//       const branchLabel = BRANCHES.find(b => b.value === form.branchId)?.label ?? form.branchId;
//       await api.post("/recruitment/jobs", {
//         ...form,
//         branch: branchLabel,          // send human-readable branch name to backend
//         jobType,
//         minExperienceYears: form.minExperienceYears ? Number(form.minExperienceYears) : 0,
//       });

//       // 2️⃣ Create a JOB_POSTING announcement so it appears in the Announcements page
//       const announcementMessage = buildAnnouncementMessage();
//       try {
//         await announcementService.createJobPosting({
//           title:               `We're Hiring — ${form.title}`,
//           message:             announcementMessage,
//           announcementType:    "JOB_POSTING",
//           jobPosition:         form.title,
//           jobDepartment:       form.department   || undefined,
//           jobLocation:         branchLabel       || undefined,
//           jobType:             JOB_TYPE_LABELS[jobType]?.label,
//           applicationDeadline: form.deadline     || undefined,
//           qualifications:      form.requiredEducation ? `Education: ${form.requiredEducation}` : undefined,
//           responsibilities:    form.requiredSkills ? `Required skills: ${form.requiredSkills}` : undefined,
//           priority:            "NORMAL",
//           status:              "SENT",
//         });
//       } catch (annErr) {
//         // Non-blocking: log but don't abort
//         console.warn("Announcement creation failed:", annErr);
//       }

//       // 3️⃣ Send broadcast email to all employees
//       const emailSubject = `📢 New Job Opening: ${form.title}`;
//       const emailBody = [
//         `Dear Employee,`,
//         ``,
//         `A new position has been published on the HR portal.`,
//         ``,
//         announcementMessage,
//         ``,
//         `Log in to the HR portal to apply or refer a qualified colleague.`,
//         ``,
//         `Best regards,`,
//         `HR Department`,
//       ].join("\n");

//       try {
//         const emailResult = await broadcastToAllEmployees(emailSubject, emailBody);
//         if (emailResult.success && emailResult.data) {
//           toast({
//             title: "Job posted & employees notified! 🎉",
//             description: `"${form.title}" is now live. Announcement created and email sent to ${emailResult.data.sent} employees.`,
//           });
//         } else {
//           toast({
//             title: "Job posted!",
//             description: `"${form.title}" is live. Announcement created. Email notification had issues — check email service.`,
//           });
//         }
//       } catch {
//         toast({
//           title: "Job posted!",
//           description: `"${form.title}" is live and announcement created. Email service unavailable.`,
//         });
//       }

//       setOpen(false);
//       reset();
//       onCreated();
//     } catch (e: any) {
//       toast({ title: "Error", description: e?.message ?? "Could not create job posting", variant: "destructive" });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const isContract = jobType === "contract_determinate" || jobType === "contract_indeterminate";

//   return (
//     <Dialog open={open} onOpenChange={v => { setOpen(v); if (!v) reset(); }}>
//       <DialogTrigger asChild>
//         <Button style={{ background: "#16a34a", color: "#fff" }} className="gap-2 hover:opacity-90">
//           <Plus className="w-4 h-4" /> Post New Job
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="text-xl font-black text-gray-900">Create Job Posting</DialogTitle>
//         </DialogHeader>

//         <div className="space-y-5 pt-2">

//           {/* Job Type selector */}
//           <div className="space-y-2">
//             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Job Type *</Label>
//             <div className="grid grid-cols-3 gap-2">
//               {(["daily", "contract_determinate", "contract_indeterminate"] as const).map(type => {
//                 const t = JOB_TYPE_LABELS[type];
//                 const active = jobType === type;
//                 return (
//                   <button
//                     key={type}
//                     type="button"
//                     onClick={() => setJobType(type)}
//                     style={{
//                       padding: "10px 8px", borderRadius: 10, border: `2px solid`,
//                       borderColor: active ? "#16a34a" : "#e5e7eb",
//                       background: active ? "#f0fdf4" : "#fff",
//                       cursor: "pointer", transition: "all 0.15s",
//                       fontSize: 12, fontWeight: 700,
//                       color: active ? "#166534" : "#6b7280",
//                     }}
//                   >
//                     {t.label}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="h-px bg-gray-100" />

//           {/* Title */}
//           <div className="space-y-1.5">
//             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Job Title *</Label>
//             <Input placeholder="e.g. Senior Driver, HR Officer, Accountant" value={form.title} onChange={setF("title")} />
//           </div>

//           {/* Description */}
//           <div className="space-y-1.5">
//             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Description</Label>
//             <Textarea
//               rows={isContract ? 4 : 3}
//               placeholder="Describe the role, responsibilities, and what makes it unique…"
//               value={form.description}
//               onChange={setF("description")}
//             />
//           </div>

//           {/* Skills */}
//           <div className="space-y-1.5">
//             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
//               Required Skills {isContract && "*"} <span className="font-normal normal-case text-gray-400">(comma-separated)</span>
//             </Label>
//             <Input
//               placeholder="e.g. CDL, Safety, First Aid, Communication"
//               value={form.requiredSkills}
//               onChange={setF("requiredSkills")}
//             />
//           </div>

//           {/* Experience + Education */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-1.5">
//               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Min. Experience (years)</Label>
//               <Input type="number" min="0" placeholder="0" value={form.minExperienceYears} onChange={setF("minExperienceYears")} />
//             </div>
//             <div className="space-y-1.5">
//               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Required Education</Label>
//               <Input placeholder="e.g. Bachelor's Degree" value={form.requiredEducation} onChange={setF("requiredEducation")} />
//             </div>
//           </div>

//           {/* Department + Branch (from BRANCHES list) */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-1.5">
//               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Department</Label>
//               <Input placeholder="e.g. Operations, HR, Finance" value={form.department} onChange={setF("department")} />
//             </div>
//             <div className="space-y-1.5">
//               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Branch</Label>
//               <Select value={form.branchId} onValueChange={v => setForm(f => ({ ...f, branchId: v }))}>
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select branch…" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {BRANCHES.map(b => (
//                     <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           {/* Contract duration (only for fixed-term) */}
//           {jobType === "contract_determinate" && (
//             <div className="space-y-1.5">
//               <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Contract Duration *</Label>
//               <Input placeholder="e.g. 6 months, 1 year" value={form.contractDuration} onChange={setF("contractDuration")} />
//             </div>
//           )}

//           {/* Deadline */}
//           <div className="space-y-1.5">
//             <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Application Deadline</Label>
//             <Input type="date" value={form.deadline} onChange={setF("deadline")} />
//           </div>

//           {/* Info box */}
//           <div className="rounded-xl border border-green-100 bg-green-50 p-4 space-y-2">
//             <div className="flex items-start gap-2">
//               <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
//               <p className="text-green-800 text-xs font-semibold">What happens when you publish:</p>
//             </div>
//             <ul className="text-green-700 text-xs space-y-1 pl-6 list-disc">
//               <li>Job posting is created in the recruitment pipeline</li>
//               <li>A <strong>Job Posting announcement</strong> is automatically added to the Announcements page</li>
//               <li>A <strong>broadcast email</strong> is sent to all employees notifying them of the new opening</li>
//             </ul>
//           </div>

//           <Button
//             className="w-full font-bold text-sm"
//             style={{ background: "#111827", color: "#fff" }}
//             onClick={submit}
//             disabled={saving}
//           >
//             {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
//             {saving ? "Publishing & Notifying Employees…" : "Publish Job Posting"}
//           </Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Main page ────────────────────────────────────────────────────────────────
// const Recruitment: React.FC = () => {
//   const { user } = useAuth();
//   const { toast } = useToast();
//   const [tab, setTab] = useState("pipeline");
//   const [jobs, setJobs] = useState<JobPosting[]>([]);
//   const [applicants, setApplicants] = useState<Applicant[]>([]);
//   const [stats, setStats] = useState<Record<string, number>>({});
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [loading, setLoading] = useState(true);
//   const [selected, setSelected] = useState<Applicant | null>(null);
//   const [displayedJobs, setDisplayedJobs] = useState(8);
//   const [displayedApps, setDisplayedApps] = useState(10);
//   const isAdmin = user?.role === "admin";

//   const load = async () => {
//     setLoading(true);
//     try {
//       const [j, a, s] = await Promise.all([
//         api.get("/recruitment/jobs").then(r => r.data),
//         api.get("/recruitment").then(r => r.data),
//         api.get("/recruitment/stats").then(r => r.data),
//       ]);
//       setJobs(Array.isArray(j) ? j : []);
//       setApplicants(Array.isArray(a) ? a : []);
//       setStats(s && typeof s === "object" ? s : {});
//     } catch {
//       // Fallback mock data
//       setJobs([
//         { jobId: 1, title: "Senior Driver", branch: "Nyabugogo Bus Park", department: "Operations", requiredSkills: "CDL,Safety,First Aid", minExperienceYears: 3, status: "Open", deadline: "2026-05-01", jobType: "daily" },
//         { jobId: 2, title: "HR Officer", branch: "Musanze", department: "HR", requiredSkills: "HR Mgmt,Payroll,Admin", minExperienceYears: 2, status: "Open", deadline: "2026-05-15", jobType: "contract_determinate", contractDuration: "1 year" },
//         { jobId: 3, title: "Ticket Manager", branch: "Huye", department: "Finance", requiredSkills: "Management,CRM,Excel", minExperienceYears: 4, status: "Closed", deadline: "2026-03-30", jobType: "contract_indeterminate" },
//       ]);
//       setApplicants([
//         { recruitmentId: 1, fullName: "Claude Mugisha", email: "c.mugisha@email.com", positionApplied: "Senior Driver", skills: "CDL,Safety,First Aid", experienceYears: 5, systemMatchScore: 92, matchedSkills: "CDL,Safety,First Aid", missingSkills: "", status: "Pre-selected", currentStep: 2, systemPreSelected: true, jobType: "daily" },
//         { recruitmentId: 2, fullName: "Diane Uwimana", email: "d.uwimana@email.com", positionApplied: "Senior Driver", skills: "CDL,First Aid", experienceYears: 4, systemMatchScore: 87, matchedSkills: "CDL,First Aid", missingSkills: "Safety", status: "Pre-selected", currentStep: 2, systemPreSelected: true, jobType: "daily" },
//         { recruitmentId: 3, fullName: "Emmanuel Nseng", email: "e.nseng@email.com", positionApplied: "HR Officer", skills: "HR Mgmt,Payroll", experienceYears: 3, systemMatchScore: 78, matchedSkills: "HR Mgmt,Payroll", missingSkills: "Admin", status: "Under Review", currentStep: 3, hrReviewed: true, hrSelected: true, jobType: "contract_determinate" },
//         { recruitmentId: 4, fullName: "Francine Irad", email: "f.irad@email.com", positionApplied: "HR Officer", skills: "Admin,Excel", experienceYears: 2, systemMatchScore: 65, matchedSkills: "Admin", missingSkills: "HR Mgmt,Payroll", status: "Under Review", currentStep: 2, systemPreSelected: true, jobType: "contract_determinate" },
//         { recruitmentId: 5, fullName: "Gérard Habim", email: "g.habim@email.com", positionApplied: "Senior Driver", skills: "Basic driving", experienceYears: 1, systemMatchScore: 45, matchedSkills: "", missingSkills: "CDL,Safety,First Aid", status: "Not Qualified", currentStep: 1, jobType: "daily" },
//         { recruitmentId: 6, fullName: "Hélène Niyons", email: "h.niyons@email.com", positionApplied: "Ticket Manager", skills: "Management,CRM,Excel", experienceYears: 6, systemMatchScore: 95, matchedSkills: "Management,CRM,Excel", missingSkills: "", status: "Approved", finalStatus: "Approved", currentStep: 3, systemPreSelected: true, hrSelected: true, teamApproved: true, jobType: "contract_indeterminate" },
//       ]);
//       setStats({ totalApplications: 6, openJobs: 2, step1SystemReview: 1, step2HRReview: 2, step3TeamApproval: 1, approved: 1, rejected: 0, systemPreSelected: 4 });
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { load(); }, []);

//   const filtered = applicants.filter(a => {
//     const q = search.toLowerCase();
//     const nm = a.fullName.toLowerCase().includes(q) || a.positionApplied.toLowerCase().includes(q) || a.email.toLowerCase().includes(q);
//     const st = statusFilter === "all" || a.status === statusFilter;
//     return nm && st;
//   });

//   const byStep = (step: number) => applicants.filter(a => a.currentStep === step);

//   const copyLink = (job: JobPosting) => {
//     const base = window.location.origin;
//     const type = job.jobType === "daily" ? "daily" : "contract";
//     const link = `${base}/apply/${type}/${job.jobId}`;
//     navigator.clipboard.writeText(link).then(() =>
//       toast({ title: "Link copied!", description: "Application link copied to clipboard" })
//     );
//   };

//   if (loading) return (
//     <div className="flex items-center justify-center h-96">
//       <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#16a34a" }} />
//     </div>
//   );

//   return (
//     <div className="space-y-6 animate-fade-in">

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-black text-gray-900 tracking-tight">Recruitment</h1>
//           <p className="text-gray-500 mt-1 text-sm">Smart 3-stage hiring pipeline — Daily &amp; Contract positions</p>
//         </div>
//         {isAdmin && <PostJobDialog onCreated={load} />}
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         <StatCard title="Open Positions"   value={stats.openJobs ?? 0}            icon={<Briefcase className="w-5 h-5" />} />
//         <StatCard title="Total Applicants" value={stats.totalApplications ?? 0}   icon={<Users className="w-5 h-5" />} />
//         <StatCard title="Pre-selected"     value={stats.systemPreSelected ?? 0}   icon={<CheckCircle2 className="w-5 h-5" />} />
//         <StatCard title="Hired"            value={stats.approved ?? 0}            icon={<BadgeCheck className="w-5 h-5" />} />
//       </div>

//       <Tabs value={tab} onValueChange={setTab}>
//         <TabsList className="mb-2">
//           <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
//           <TabsTrigger value="applicants">All Applicants</TabsTrigger>
//           <TabsTrigger value="jobs">Job Postings</TabsTrigger>
//           <TabsTrigger value="archived">Archived</TabsTrigger>
//         </TabsList>

//         {/* ── Pipeline ───────────────────────────────────────────── */}
//         <TabsContent value="pipeline">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {([
//               { step: 1, title: "System Pre-Selection", icon: <Zap className="w-4 h-4" />, color: "#16a34a", desc: "AI scores CVs against job requirements" },
//               { step: 2, title: "HR Review", icon: <UserCheck className="w-4 h-4" />, color: "#ca8a04", desc: "HR manually reviews and advances candidates" },
//               { step: 3, title: "Team Approval", icon: <BadgeCheck className="w-4 h-4" />, color: "#111827", desc: "Final team vote — approve or reject" },
//             ] as const).map(col => (
//               <div key={col.step} className="rounded-xl border border-gray-200 overflow-hidden bg-white">
//                 <div className="p-4 border-b border-gray-100" style={{ background: `${col.color}08` }}>
//                   <div className="flex items-center gap-2">
//                     <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: col.color }}>
//                       {col.step}
//                     </div>
//                     <div>
//                       <p className="font-bold text-sm text-gray-900">{col.title}</p>
//                       <p className="text-xs text-gray-400">{byStep(col.step).length} candidates</p>
//                     </div>
//                   </div>
//                   <p className="text-xs text-gray-400 mt-2">{col.desc}</p>
//                 </div>
//                 <div className="p-3 space-y-2 min-h-[200px] bg-gray-50/50">
//                   {byStep(col.step).length === 0 ? (
//                     <div className="text-center py-8 text-gray-300 text-xs">No candidates at this stage</div>
//                   ) : byStep(col.step).map(app => (
//                     <div
//                       key={app.recruitmentId}
//                       className="bg-white rounded-lg p-3 border border-gray-200 cursor-pointer hover:border-green-300 hover:shadow-sm transition-all"
//                       onClick={() => setSelected(app)}
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div>
//                           <p className="font-bold text-sm text-gray-900 leading-tight">{app.fullName}</p>
//                           <p className="text-xs text-gray-400 mt-0.5">{app.positionApplied}</p>
//                         </div>
//                         {app.systemMatchScore !== undefined && (
//                           <span className="text-sm font-black shrink-0" style={{ color: scoreColor(app.systemMatchScore) }}>
//                             {app.systemMatchScore.toFixed(0)}%
//                           </span>
//                         )}
//                       </div>
//                       <div className="mt-2 flex items-center justify-between">
//                         <StatusPill status={app.status} />
//                         <ChevronRight className="w-3 h-3 text-gray-300" />
//                       </div>
//                       {app.jobType && (
//                         <div className="mt-1.5">
//                           <JobTypeBadge type={app.jobType} />
//                         </div>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </TabsContent>

//         {/* ── All Applicants ─────────────────────────────────────── */}
//         <TabsContent value="applicants">
//           <Card className="border-gray-200">
//             <CardHeader className="pb-3">
//               <div className="flex flex-col sm:flex-row gap-3">
//                 <div className="relative flex-1">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                   <Input className="pl-9" placeholder="Search by name, email, or position…" value={search} onChange={e => setSearch(e.target.value)} />
//                 </div>
//                 <Select value={statusFilter} onValueChange={setStatusFilter}>
//                   <SelectTrigger className="w-full sm:w-[180px]">
//                     <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Statuses</SelectItem>
//                     {["Applied","Pre-selected","Not Qualified","Under Review","Approved","Rejected"].map(s => (
//                       <SelectItem key={s} value={s}>{s}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </CardHeader>
//             <CardContent>
//               <div className="rounded-xl border border-gray-100 overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-gray-50 hover:bg-gray-50">
//                       <TableHead className="font-bold text-gray-600">Candidate</TableHead>
//                       <TableHead className="font-bold text-gray-600">Position</TableHead>
//                       <TableHead className="font-bold text-gray-600">Type</TableHead>
//                       <TableHead className="font-bold text-gray-600">Match Score</TableHead>
//                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Stage</TableHead>
//                       <TableHead className="font-bold text-gray-600">Status</TableHead>
//                       <TableHead className="text-right font-bold text-gray-600">Action</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filtered.slice(0, displayedApps).map(app => (
//                       <TableRow key={app.recruitmentId} className="hover:bg-gray-50 border-gray-100">
//                         <TableCell>
//                           <div>
//                             <p className="font-bold text-sm text-gray-900">{app.fullName}</p>
//                             <p className="text-xs text-gray-400">{app.email}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-sm text-gray-600">{app.positionApplied}</TableCell>
//                         <TableCell><JobTypeBadge type={app.jobType} /></TableCell>
//                         <TableCell><ScoreBar score={app.systemMatchScore} /></TableCell>
//                         <TableCell className="hidden md:table-cell"><StepBadge step={app.currentStep} /></TableCell>
//                         <TableCell><StatusPill status={app.status} /></TableCell>
//                         <TableCell className="text-right">
//                           <Button variant="ghost" size="sm" className="gap-1 text-gray-600 hover:text-gray-900" onClick={() => setSelected(app)}>
//                             <Eye className="w-3.5 h-3.5" /> Review
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                     {filtered.length === 0 && (
//                       <TableRow>
//                         <TableCell colSpan={7} className="text-center py-12 text-gray-400">
//                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No applicants match your search
//                         </TableCell>
//                       </TableRow>
//                     )}
//                   </TableBody>
//                 </Table>
//               </div>
//               {filtered.length > displayedApps && (
//                 <Button variant="outline" className="w-full mt-4 border-gray-200 text-gray-600" onClick={() => setDisplayedApps(n => n + 10)}>
//                   <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayedApps} remaining)
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         </TabsContent>

//         {/* ── Job Postings ───────────────────────────────────────── */}
//         <TabsContent value="jobs">
//           <Card className="border-gray-200">
//             <CardContent className="pt-6">
//               <div className="rounded-xl border border-gray-100 overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-gray-50 hover:bg-gray-50">
//                       <TableHead className="font-bold text-gray-600">Position</TableHead>
//                       <TableHead className="font-bold text-gray-600">Type</TableHead>
//                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Branch</TableHead>
//                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Skills Required</TableHead>
//                       <TableHead className="hidden lg:table-cell font-bold text-gray-600">Deadline</TableHead>
//                       <TableHead className="font-bold text-gray-600">Status</TableHead>
//                       <TableHead className="text-right font-bold text-gray-600">Applicants / Link</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {jobs.slice(0, displayedJobs).map(job => (
//                       <TableRow key={job.jobId} className="hover:bg-gray-50 border-gray-100">
//                         <TableCell>
//                           <div>
//                             <p className="font-bold text-sm text-gray-900">{job.title}</p>
//                             <p className="text-xs text-gray-400">{job.department}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell><JobTypeBadge type={job.jobType} /></TableCell>
//                         <TableCell className="hidden md:table-cell text-sm text-gray-500">
//                           <div className="flex items-center gap-1"><Building2 className="w-3 h-3" />{job.branch}</div>
//                         </TableCell>
//                         <TableCell className="hidden md:table-cell">
//                           <div className="flex flex-wrap gap-1">
//                             {job.requiredSkills?.split(",").slice(0, 3).map(s => (
//                               <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 font-medium border border-green-100">{s.trim()}</span>
//                             ))}
//                           </div>
//                         </TableCell>
//                         <TableCell className="hidden lg:table-cell text-sm text-gray-400">
//                           <div className="flex items-center gap-1"><Calendar className="w-3 h-3" />{job.deadline ?? "Open"}</div>
//                         </TableCell>
//                         <TableCell>
//                           <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${job.status === "Open" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
//                             {job.status}
//                           </span>
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <div className="flex items-center justify-end gap-2">
//                             <span className="text-sm font-bold text-gray-700">
//                               {applicants.filter(a => a.positionApplied === job.title).length}
//                             </span>
//                             {isAdmin && job.status === "Open" && (
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 className="text-xs gap-1 text-green-700 hover:text-green-800 hover:bg-green-50"
//                                 onClick={() => copyLink(job)}
//                               >
//                                 <FileText className="w-3 h-3" /> Copy Link
//                               </Button>
//                             )}
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                     {jobs.length === 0 && (
//                       <TableRow>
//                         <TableCell colSpan={7} className="text-center py-12 text-gray-400">
//                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No job postings yet
//                         </TableCell>
//                       </TableRow>
//                     )}
//                   </TableBody>
//                 </Table>
//               </div>
//               {jobs.length > displayedJobs && (
//                 <Button variant="outline" className="w-full mt-4 border-gray-200 text-gray-600" onClick={() => setDisplayedJobs(n => n + 8)}>
//                   <ChevronDown className="w-4 h-4 mr-2" /> Load More
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         </TabsContent>

//         {/* ── Archived ───────────────────────────────────────────── */}
//         <TabsContent value="archived">
//           <Card className="border-gray-200">
//             <CardContent className="pt-6">
//               <div className="rounded-xl border border-gray-100 overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-gray-50 hover:bg-gray-50">
//                       <TableHead className="font-bold text-gray-600">Candidate</TableHead>
//                       <TableHead className="font-bold text-gray-600">Position</TableHead>
//                       <TableHead className="font-bold text-gray-600">Type</TableHead>
//                       <TableHead className="font-bold text-gray-600">Match Score</TableHead>
//                       <TableHead className="font-bold text-gray-600">Final Decision</TableHead>
//                       <TableHead className="text-right font-bold text-gray-600">Date</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {applicants.filter(a => a.finalStatus === "Approved" || a.finalStatus === "Rejected").map(app => (
//                       <TableRow key={app.recruitmentId} className="hover:bg-gray-50 border-gray-100">
//                         <TableCell>
//                           <p className="font-bold text-sm text-gray-900">{app.fullName}</p>
//                           <p className="text-xs text-gray-400">{app.email}</p>
//                         </TableCell>
//                         <TableCell className="text-sm text-gray-500">{app.positionApplied}</TableCell>
//                         <TableCell><JobTypeBadge type={app.jobType} /></TableCell>
//                         <TableCell>
//                           {app.systemMatchScore !== undefined && (
//                             <span className="text-sm font-black" style={{ color: scoreColor(app.systemMatchScore) }}>
//                               {app.systemMatchScore.toFixed(0)}%
//                             </span>
//                           )}
//                         </TableCell>
//                         <TableCell><StatusPill status={app.finalStatus ?? app.status} /></TableCell>
//                         <TableCell className="text-right text-xs text-gray-400">{app.appliedDate ?? "—"}</TableCell>
//                       </TableRow>
//                     ))}
//                     {applicants.filter(a => a.finalStatus).length === 0 && (
//                       <TableRow>
//                         <TableCell colSpan={6} className="text-center py-12 text-gray-400">
//                           <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No archived applications yet
//                         </TableCell>
//                       </TableRow>
//                     )}
//                   </TableBody>
//                 </Table>
//               </div>
//             </CardContent>
//           </Card>
//         </TabsContent>
//       </Tabs>

//       {/* Detail modal */}
//       {selected && (
//         <ApplicantModal
//           app={selected}
//           jobs={jobs}
//           onClose={() => setSelected(null)}
//           onAction={load}
//         />
//       )}
//     </div>
//   );
// };

// export default Recruitment;


import React, { useState, useEffect } from "react";
import {
  Briefcase, Users, Plus, Search, Eye, CheckCircle2,
  Clock, ChevronDown, ChevronRight, Building2, Loader2,
  BadgeCheck, UserCheck, ThumbsUp, ThumbsDown,
  Zap, Inbox, FileText, X, Calendar, Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatCard from "@/components/StatCard";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import api from "@/services/api";
import announcementService from "@/services/announcementService";
import { broadcastToAllEmployees } from "@/services/emailService";

// ─── Branch list (shared with Employees page) ────────────────────────────────
const BRANCHES = [
  { value: "1",  label: "Nyabugogo Bus Park" },
  { value: "2",  label: "Nyamirambo" },
  { value: "3",  label: "Nyanza–Kicukiro" },
  { value: "4",  label: "Musanze" },
  { value: "5",  label: "Gicumbi" },
  { value: "6",  label: "Base" },
  { value: "7",  label: "Mukamira" },
  { value: "8",  label: "Rubavu" },
  { value: "9",  label: "Karongi" },
  { value: "10", label: "Ngororero" },
  { value: "11", label: "Rusizi" },
  { value: "12", label: "Nyamasheke" },
  { value: "13", label: "Muhanga" },
  { value: "14", label: "Ruhango" },
  { value: "15", label: "Nyanza" },
  { value: "16", label: "Huye" },
  { value: "17", label: "Nyamagabe" },
  { value: "18", label: "Kamembe" },
  { value: "19", label: "Rwamagana" },
  { value: "20", label: "Kayonza" },
  { value: "21", label: "Kagitumba" },
  { value: "22", label: "Nyagatare" },
  { value: "23", label: "Rusumo" },
];

// ─── Types ────────────────────────────────────────────────────────────────────
interface JobPosting {
  jobId: number;
  title: string;
  description?: string;
  requiredSkills?: string;
  minExperienceYears?: number;
  requiredEducation?: string;
  department?: string;
  branch?: string;
  deadline?: string;
  status: string;
  createdAt?: string;
  jobType: "daily" | "contract_determinate" | "contract_indeterminate";
  contractDuration?: string;
}

interface Applicant {
  recruitmentId: number;
  fullName: string;
  email: string;
  phone?: string;
  positionApplied: string;
  skills?: string;
  experienceYears?: number;
  education?: string;
  systemMatchScore?: number;
  matchedSkills?: string;
  missingSkills?: string;
  status: string;
  finalStatus?: string;
  currentStep: number;
  systemPreSelected?: boolean;
  hrReviewed?: boolean;
  hrSelected?: boolean;
  teamApproved?: boolean;
  interviewDate?: string;
  appliedDate?: string;
  hrNotes?: string;
  teamNotes?: string;
  jobType?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const scoreColor = (s?: number) =>
  !s ? "#9ca3af" : s >= 80 ? "#2563eb" : s >= 60 ? "#ca8a04" : "#dc2626";

const JOB_TYPE_LABELS: Record<string, { label: string; color: string; bg: string }> = {
  daily:                   { label: "Daily",                  color: "#1d4ed8", bg: "#dbeafe" },
  contract_determinate:    { label: "Contract (Fixed Term)",   color: "#1e40af", bg: "#e0e7ff" },
  contract_indeterminate:  { label: "Contract (Permanent)",    color: "#3730a3", bg: "#e0e7ff" },
};

const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
  "Applied":       { bg: "#dbeafe", text: "#1d4ed8" },
  "Pre-selected":  { bg: "#dbeafe", text: "#2563eb" },
  "Not Qualified": { bg: "#f3f4f6", text: "#6b7280" },
  "Under Review":  { bg: "#fefce8", text: "#a16207" },
  "Approved":      { bg: "#dbeafe", text: "#1d4ed8" },
  "Rejected":      { bg: "#fef2f2", text: "#dc2626" },
};

const StatusPill = ({ status }: { status: string }) => {
  const s = STATUS_STYLE[status] ?? { bg: "#f3f4f6", text: "#6b7280" };
  return (
    <span style={{
      fontSize: 11, padding: "3px 10px", borderRadius: 20,
      background: s.bg, color: s.text, fontWeight: 600,
      border: `1px solid ${s.text}22`,
    }}>
      {status}
    </span>
  );
};

const JobTypeBadge = ({ type }: { type?: string }) => {
  const t = JOB_TYPE_LABELS[type ?? "daily"] ?? JOB_TYPE_LABELS.daily;
  return (
    <span style={{
      fontSize: 11, padding: "3px 10px", borderRadius: 20,
      background: t.bg, color: t.color, fontWeight: 600,
    }}>
      {t.label}
    </span>
  );
};

const StepBadge = ({ step }: { step: number }) => {
  const labels = ["", "System Review", "HR Review", "Team Approval"];
  const colors = ["", "#2563eb", "#ca8a04", "#0a7a6f"];
  const c = colors[step] ?? "#6b7280";
  return (
    <span style={{
      fontSize: 11, padding: "2px 8px", borderRadius: 20,
      background: `${c}18`, color: c, fontWeight: 600,
      border: `1px solid ${c}30`,
    }}>
      Step {step}: {labels[step]}
    </span>
  );
};

const ScoreBar = ({ score }: { score?: number }) => {
  if (score === undefined) return <span style={{ fontSize: 12, color: "#9ca3af" }}>Pending</span>;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 64, height: 6, borderRadius: 4, background: "#e5e7eb", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${score}%`, background: scoreColor(score), borderRadius: 4, transition: "width 0.4s" }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color: scoreColor(score) }}>{score.toFixed(0)}%</span>
    </div>
  );
};

// ─── Applicant detail modal ───────────────────────────────────────────────────
const ApplicantModal = ({ app, jobs, onClose, onAction }: {
  app: Applicant; jobs: JobPosting[]; onClose: () => void; onAction: () => void;
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [hrNotes, setHrNotes] = useState(app.hrNotes ?? "");
  const [teamNotes, setTeamNotes] = useState(app.teamNotes ?? "");
  const [working, setWorking] = useState(false);
  const isAdmin = user?.role === "admin";

  const act = async (path: string, params: Record<string, string>) => {
    setWorking(true);
    try {
      const query = new URLSearchParams(params).toString();
      await api.put(`/recruitment/${app.recruitmentId}/${path}?${query}`);
      toast({ title: "Done", description: "Action completed successfully" });
      onAction();
      onClose();
    } catch (e: any) {
      toast({ title: "Error", description: e?.message ?? "Unknown error", variant: "destructive" });
    } finally {
      setWorking(false);
    }
  };

  const runAutoSelect = async () => {
    setWorking(true);
    try {
      const job = jobs.find(j => j.title === app.positionApplied);
      if (!job) throw new Error("Job posting not found for this position");
      await api.post(`/recruitment/${app.recruitmentId}/system-select?jobId=${job.jobId}`);
      toast({ title: "Pre-selection run", description: "Match score calculated" });
      onAction();
      onClose();
    } catch (e: any) {
      toast({ title: "Error", description: e?.message ?? "Unknown error", variant: "destructive" });
    } finally {
      setWorking(false);
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-gray-900">{app.fullName}</span>
            <StatusPill status={app.status} />
            {app.jobType && <JobTypeBadge type={app.jobType} />}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm py-2 border-b border-gray-100 pb-4">
          {([
            ["Position",   app.positionApplied],
            ["Email",      app.email],
            ["Phone",      app.phone],
            ["Experience", app.experienceYears ? `${app.experienceYears} yrs` : undefined],
            ["Education",  app.education],
            ["Applied",    app.appliedDate],
          ] as [string, string | undefined][]).map(([k, v]) => v ? (
            <div key={k}>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{k}</p>
              <p className="font-semibold text-gray-800 mt-0.5">{v}</p>
            </div>
          ) : null)}
        </div>

        {app.systemMatchScore !== undefined && (
          <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-gray-700">AI Match Score</span>
              <span className="text-xl font-black" style={{ color: scoreColor(app.systemMatchScore) }}>
                {app.systemMatchScore.toFixed(0)}%
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${app.systemMatchScore}%`, background: scoreColor(app.systemMatchScore) }}
              />
            </div>
            {(app.matchedSkills || app.missingSkills) && (
              <div className="flex flex-wrap gap-1.5 mt-1">
                {app.matchedSkills?.split(",").filter(Boolean).map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-blue-100 text-blue-700 font-medium">✓ {s.trim()}</span>
                ))}
                {app.missingSkills?.split(",").filter(Boolean).map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-600 font-medium">✗ {s.trim()}</span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="rounded-xl border border-gray-100 p-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Pipeline Stage</span>
          <StepBadge step={app.currentStep} />
        </div>

        {isAdmin && (
          <div className="space-y-3 pt-1">
            {app.currentStep === 1 && !app.systemPreSelected && (
              <Button
                className="w-full gap-2"
                style={{ background: "#2563eb", color: "#fff" }}
                onClick={runAutoSelect}
                disabled={working}
              >
                {working ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                Run AI Pre-Selection
              </Button>
            )}

            {app.currentStep === 2 && !app.hrReviewed && (
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-500 uppercase">HR Review Notes</Label>
                <Textarea rows={2} placeholder="Add review notes…" value={hrNotes} onChange={e => setHrNotes(e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
                    disabled={working}
                    onClick={() => act("hr-review", { selected: "false", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}
                  >
                    <ThumbsDown className="w-4 h-4" /> Reject
                  </Button>
                  <Button
                    className="gap-2"
                    style={{ background: "#2563eb", color: "#fff" }}
                    disabled={working}
                    onClick={() => act("hr-review", { selected: "true", notes: hrNotes, reviewedBy: user?.name ?? "HR" })}
                  >
                    <ThumbsUp className="w-4 h-4" /> Advance to Team
                  </Button>
                </div>
              </div>
            )}

            {app.currentStep === 3 && !app.teamApproved && (
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-500 uppercase">Team Decision Notes</Label>
                <Textarea rows={2} placeholder="Final decision notes…" value={teamNotes} onChange={e => setTeamNotes(e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="gap-2 border-red-200 text-red-600 hover:bg-red-50"
                    disabled={working}
                    onClick={() => act("team-approve", { approved: "false", approvers: user?.name ?? "Team", notes: teamNotes })}
                  >
                    <X className="w-4 h-4" /> Reject
                  </Button>
                  <Button
                    className="gap-2"
                    style={{ background: "#2563eb", color: "#fff" }}
                    disabled={working}
                    onClick={() => act("team-approve", { approved: "true", approvers: user?.name ?? "Team", notes: teamNotes })}
                  >
                    <BadgeCheck className="w-4 h-4" /> Hire & Generate Contract
                  </Button>
                </div>
              </div>
            )}

            {app.finalStatus === "Approved" && (
              <div className="flex items-center gap-2 text-sm text-blue-700 bg-blue-50 border border-blue-100 rounded-xl p-3">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Hired — Appointment letter &amp; email sent automatically
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

// ─── Post Job Dialog ──────────────────────────────────────────────────────────
const PostJobDialog = ({ onCreated }: { onCreated: () => void }) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [jobType, setJobType] = useState<"daily" | "contract_determinate" | "contract_indeterminate">("daily");
  const [form, setForm] = useState({
    title: "", description: "", requiredSkills: "", minExperienceYears: "",
    requiredEducation: "", department: "", branchId: "", deadline: "", contractDuration: "",
  });

  const setF = (f: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(v => ({ ...v, [f]: e.target.value }));

  const reset = () => {
    setForm({ title: "", description: "", requiredSkills: "", minExperienceYears: "", requiredEducation: "", department: "", branchId: "", deadline: "", contractDuration: "" });
    setJobType("daily");
  };

  const buildAnnouncementMessage = () => {
    const branchLabel = BRANCHES.find(b => b.value === form.branchId)?.label ?? form.branchId ?? "All branches";
    const typeLabel = JOB_TYPE_LABELS[jobType]?.label ?? jobType;
    const lines: string[] = [
      `We are excited to announce a new job opening at our organisation!`,
      ``,
      `🏢 Position    : ${form.title}`,
      `📋 Type        : ${typeLabel}`,
      form.department  ? `🏬 Department  : ${form.department}`  : "",
      form.branchId    ? `📍 Branch      : ${branchLabel}`      : "",
      form.requiredSkills ? `🛠  Skills      : ${form.requiredSkills}` : "",
      form.minExperienceYears ? `📅 Experience  : ${form.minExperienceYears}+ years` : "",
      form.requiredEducation  ? `🎓 Education   : ${form.requiredEducation}` : "",
      jobType === "contract_determinate" && form.contractDuration ? `⏳ Duration    : ${form.contractDuration}` : "",
      form.deadline ? `⏰ Deadline    : ${form.deadline}` : "",
      ``,
      form.description ? form.description : "",
      ``,
      `Interested? Apply through the HR portal or contact HR directly. We encourage internal referrals!`,
    ].filter(l => l !== null);

    return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  };

  const submit = async () => {
    if (!form.title.trim()) {
      toast({ title: "Required", description: "Job title is required", variant: "destructive" });
      return;
    }

    setSaving(true);
    try {
      const branchLabel = BRANCHES.find(b => b.value === form.branchId)?.label ?? form.branchId;
      await api.post("/recruitment/jobs", {
        ...form,
        branch: branchLabel,
        jobType,
        minExperienceYears: form.minExperienceYears ? Number(form.minExperienceYears) : 0,
      });

      const announcementMessage = buildAnnouncementMessage();
      try {
        await announcementService.createJobPosting({
          title:               `We're Hiring — ${form.title}`,
          message:             announcementMessage,
          announcementType:    "JOB_POSTING",
          jobPosition:         form.title,
          jobDepartment:       form.department   || undefined,
          jobLocation:         branchLabel       || undefined,
          jobType:             JOB_TYPE_LABELS[jobType]?.label,
          applicationDeadline: form.deadline     || undefined,
          qualifications:      form.requiredEducation ? `Education: ${form.requiredEducation}` : undefined,
          responsibilities:    form.requiredSkills ? `Required skills: ${form.requiredSkills}` : undefined,
          priority:            "NORMAL",
          status:              "SENT",
        });
      } catch (annErr) {
        console.warn("Announcement creation failed:", annErr);
      }

      const emailSubject = `📢 New Job Opening: ${form.title}`;
      const emailBody = [
        `Dear Employee,`,
        ``,
        `A new position has been published on the HR portal.`,
        ``,
        announcementMessage,
        ``,
        `Log in to the HR portal to apply or refer a qualified colleague.`,
        ``,
        `Best regards,`,
        `HR Department`,
      ].join("\n");

      try {
        const emailResult = await broadcastToAllEmployees(emailSubject, emailBody);
        if (emailResult.success && emailResult.data) {
          toast({
            title: "Job posted & employees notified! 🎉",
            description: `"${form.title}" is now live. Announcement created and email sent to ${emailResult.data.sent} employees.`,
          });
        } else {
          toast({
            title: "Job posted!",
            description: `"${form.title}" is live. Announcement created. Email notification had issues — check email service.`,
          });
        }
      } catch {
        toast({
          title: "Job posted!",
          description: `"${form.title}" is live and announcement created. Email service unavailable.`,
        });
      }

      setOpen(false);
      reset();
      onCreated();
    } catch (e: any) {
      toast({ title: "Error", description: e?.message ?? "Could not create job posting", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const isContract = jobType === "contract_determinate" || jobType === "contract_indeterminate";

  return (
    <Dialog open={open} onOpenChange={v => { setOpen(v); if (!v) reset(); }}>
      <DialogTrigger asChild>
        <Button style={{ background: "#2563eb", color: "#fff" }} className="gap-2 hover:opacity-90">
          <Plus className="w-4 h-4" /> Post New Job
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-black text-gray-900">Create Job Posting</DialogTitle>
        </DialogHeader>

        <div className="space-y-5 pt-2">

          {/* Job Type selector */}
          <div className="space-y-2">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Job Type *</Label>
            <div className="grid grid-cols-3 gap-2">
              {(["daily", "contract_determinate", "contract_indeterminate"] as const).map(type => {
                const t = JOB_TYPE_LABELS[type];
                const active = jobType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setJobType(type)}
                    style={{
                      padding: "10px 8px", borderRadius: 10, border: `2px solid`,
                      borderColor: active ? "#2563eb" : "#e5e7eb",
                      background: active ? "#f0fdfa" : "#fff",
                      cursor: "pointer", transition: "all 0.15s",
                      fontSize: 12, fontWeight: 700,
                      color: active ? "#0c6b61" : "#6b7280",
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-gray-100" />

          {/* Title */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Job Title *</Label>
            <Input placeholder="e.g. Senior Driver, HR Officer, Accountant" value={form.title} onChange={setF("title")} />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Description</Label>
            <Textarea
              rows={isContract ? 4 : 3}
              placeholder="Describe the role, responsibilities, and what makes it unique…"
              value={form.description}
              onChange={setF("description")}
            />
          </div>

          {/* Skills */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">
              Required Skills {isContract && "*"} <span className="font-normal normal-case text-gray-400">(comma-separated)</span>
            </Label>
            <Input
              placeholder="e.g. CDL, Safety, First Aid, Communication"
              value={form.requiredSkills}
              onChange={setF("requiredSkills")}
            />
          </div>

          {/* Experience + Education */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Min. Experience (years)</Label>
              <Input type="number" min="0" placeholder="0" value={form.minExperienceYears} onChange={setF("minExperienceYears")} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Required Education</Label>
              <Input placeholder="e.g. Bachelor's Degree" value={form.requiredEducation} onChange={setF("requiredEducation")} />
            </div>
          </div>

          {/* Department + Branch */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Department</Label>
              <Input placeholder="e.g. Operations, HR, Finance" value={form.department} onChange={setF("department")} />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Branch</Label>
              <Select value={form.branchId} onValueChange={v => setForm(f => ({ ...f, branchId: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select branch…" />
                </SelectTrigger>
                <SelectContent>
                  {BRANCHES.map(b => (
                    <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Contract duration (only for fixed-term) */}
          {jobType === "contract_determinate" && (
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Contract Duration *</Label>
              <Input placeholder="e.g. 6 months, 1 year" value={form.contractDuration} onChange={setF("contractDuration")} />
            </div>
          )}

          {/* Deadline */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Application Deadline</Label>
            <Input type="date" value={form.deadline} onChange={setF("deadline")} />
          </div>

          {/* Info box */}
          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 space-y-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
              <p className="text-blue-800 text-xs font-semibold">What happens when you publish:</p>
            </div>
            <ul className="text-blue-700 text-xs space-y-1 pl-6 list-disc">
              <li>Job posting is created in the recruitment pipeline</li>
              <li>A <strong>Job Posting announcement</strong> is automatically added to the Announcements page</li>
              <li>A <strong>broadcast email</strong> is sent to all employees notifying them of the new opening</li>
            </ul>
          </div>

          <Button
            className="w-full font-bold text-sm"
            style={{ background: "#111827", color: "#fff" }}
            onClick={submit}
            disabled={saving}
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            {saving ? "Publishing & Notifying Employees…" : "Publish Job Posting"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Main page ────────────────────────────────────────────────────────────────
const Recruitment: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [tab, setTab] = useState("pipeline");
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [stats, setStats] = useState<Record<string, number>>({});
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Applicant | null>(null);
  const [displayedJobs, setDisplayedJobs] = useState(8);
  const [displayedApps, setDisplayedApps] = useState(10);
  const isAdmin = user?.role === "admin";

  const load = async () => {
    setLoading(true);
    try {
      const [j, a, s] = await Promise.all([
        api.get("/recruitment/jobs").then(r => r.data),
        api.get("/recruitment").then(r => r.data),
        api.get("/recruitment/stats").then(r => r.data),
      ]);
      setJobs(Array.isArray(j) ? j : []);
      setApplicants(Array.isArray(a) ? a : []);
      setStats(s && typeof s === "object" ? s : {});
    } catch {
      // Fallback mock data
      setJobs([
        { jobId: 1, title: "Senior Driver", branch: "Nyabugogo Bus Park", department: "Operations", requiredSkills: "CDL,Safety,First Aid", minExperienceYears: 3, status: "Open", deadline: "2026-05-01", jobType: "daily" },
        { jobId: 2, title: "HR Officer", branch: "Musanze", department: "HR", requiredSkills: "HR Mgmt,Payroll,Admin", minExperienceYears: 2, status: "Open", deadline: "2026-05-15", jobType: "contract_determinate", contractDuration: "1 year" },
        { jobId: 3, title: "Ticket Manager", branch: "Huye", department: "Finance", requiredSkills: "Management,CRM,Excel", minExperienceYears: 4, status: "Closed", deadline: "2026-03-30", jobType: "contract_indeterminate" },
      ]);
      setApplicants([
        { recruitmentId: 1, fullName: "Claude Mugisha", email: "c.mugisha@email.com", positionApplied: "Senior Driver", skills: "CDL,Safety,First Aid", experienceYears: 5, systemMatchScore: 92, matchedSkills: "CDL,Safety,First Aid", missingSkills: "", status: "Pre-selected", currentStep: 2, systemPreSelected: true, jobType: "daily" },
        { recruitmentId: 2, fullName: "Diane Uwimana", email: "d.uwimana@email.com", positionApplied: "Senior Driver", skills: "CDL,First Aid", experienceYears: 4, systemMatchScore: 87, matchedSkills: "CDL,First Aid", missingSkills: "Safety", status: "Pre-selected", currentStep: 2, systemPreSelected: true, jobType: "daily" },
        { recruitmentId: 3, fullName: "Emmanuel Nseng", email: "e.nseng@email.com", positionApplied: "HR Officer", skills: "HR Mgmt,Payroll", experienceYears: 3, systemMatchScore: 78, matchedSkills: "HR Mgmt,Payroll", missingSkills: "Admin", status: "Under Review", currentStep: 3, hrReviewed: true, hrSelected: true, jobType: "contract_determinate" },
        { recruitmentId: 4, fullName: "Francine Irad", email: "f.irad@email.com", positionApplied: "HR Officer", skills: "Admin,Excel", experienceYears: 2, systemMatchScore: 65, matchedSkills: "Admin", missingSkills: "HR Mgmt,Payroll", status: "Under Review", currentStep: 2, systemPreSelected: true, jobType: "contract_determinate" },
        { recruitmentId: 5, fullName: "Gérard Habim", email: "g.habim@email.com", positionApplied: "Senior Driver", skills: "Basic driving", experienceYears: 1, systemMatchScore: 45, matchedSkills: "", missingSkills: "CDL,Safety,First Aid", status: "Not Qualified", currentStep: 1, jobType: "daily" },
        { recruitmentId: 6, fullName: "Hélène Niyons", email: "h.niyons@email.com", positionApplied: "Ticket Manager", skills: "Management,CRM,Excel", experienceYears: 6, systemMatchScore: 95, matchedSkills: "Management,CRM,Excel", missingSkills: "", status: "Approved", finalStatus: "Approved", currentStep: 3, systemPreSelected: true, hrSelected: true, teamApproved: true, jobType: "contract_indeterminate" },
      ]);
      setStats({ totalApplications: 6, openJobs: 2, step1SystemReview: 1, step2HRReview: 2, step3TeamApproval: 1, approved: 1, rejected: 0, systemPreSelected: 4 });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = applicants.filter(a => {
    const q = search.toLowerCase();
    const nm = a.fullName.toLowerCase().includes(q) || a.positionApplied.toLowerCase().includes(q) || a.email.toLowerCase().includes(q);
    const st = statusFilter === "all" || a.status === statusFilter;
    return nm && st;
  });

  const byStep = (step: number) => applicants.filter(a => a.currentStep === step);

  const copyLink = (job: JobPosting) => {
    const base = window.location.origin;
    const type = job.jobType === "daily" ? "daily" : "contract";
    const link = `${base}/apply/${type}/${job.jobId}`;
    navigator.clipboard.writeText(link).then(() =>
      toast({ title: "Link copied!", description: "Application link copied to clipboard" })
    );
  };

  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#2563eb" }} />
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Recruitment</h1>
          <p className="text-gray-500 mt-1 text-sm">Smart 3-stage hiring pipeline — Daily &amp; Contract positions</p>
        </div>
        {isAdmin && <PostJobDialog onCreated={load} />}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Open Positions"   value={stats.openJobs ?? 0}            icon={<Briefcase className="w-5 h-5" />} />
        <StatCard title="Total Applicants" value={stats.totalApplications ?? 0}   icon={<Users className="w-5 h-5" />} />
        <StatCard title="Pre-selected"     value={stats.systemPreSelected ?? 0}   icon={<CheckCircle2 className="w-5 h-5" />} />
        <StatCard title="Hired"            value={stats.approved ?? 0}            icon={<BadgeCheck className="w-5 h-5" />} />
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="mb-2">
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="applicants">All Applicants</TabsTrigger>
          <TabsTrigger value="jobs">Job Postings</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>

        {/* ── Pipeline ───────────────────────────────────────────── */}
        <TabsContent value="pipeline">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {([
              { step: 1, title: "System Pre-Selection", icon: <Zap className="w-4 h-4" />, color: "#2563eb", desc: "AI scores CVs against job requirements" },
              { step: 2, title: "HR Review", icon: <UserCheck className="w-4 h-4" />, color: "#ca8a04", desc: "HR manually reviews and advances candidates" },
              { step: 3, title: "Team Approval", icon: <BadgeCheck className="w-4 h-4" />, color: "#111827", desc: "Final team vote — approve or reject" },
            ] as const).map(col => (
              <div key={col.step} className="rounded-xl border border-gray-200 overflow-hidden bg-white">
                <div className="p-4 border-b border-gray-100" style={{ background: `${col.color}08` }}>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: col.color }}>
                      {col.step}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">{col.title}</p>
                      <p className="text-xs text-gray-400">{byStep(col.step).length} candidates</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{col.desc}</p>
                </div>
                <div className="p-3 space-y-2 min-h-[200px] bg-gray-50/50">
                  {byStep(col.step).length === 0 ? (
                    <div className="text-center py-8 text-gray-300 text-xs">No candidates at this stage</div>
                  ) : byStep(col.step).map(app => (
                    <div
                      key={app.recruitmentId}
                      className="bg-white rounded-lg p-3 border border-gray-200 cursor-pointer hover:border-blue-300 hover:shadow-sm transition-all"
                      onClick={() => setSelected(app)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-bold text-sm text-gray-900 leading-tight">{app.fullName}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{app.positionApplied}</p>
                        </div>
                        {app.systemMatchScore !== undefined && (
                          <span className="text-sm font-black shrink-0" style={{ color: scoreColor(app.systemMatchScore) }}>
                            {app.systemMatchScore.toFixed(0)}%
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <StatusPill status={app.status} />
                        <ChevronRight className="w-3 h-3 text-gray-300" />
                      </div>
                      {app.jobType && (
                        <div className="mt-1.5">
                          <JobTypeBadge type={app.jobType} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* ── All Applicants ─────────────────────────────────────── */}
        <TabsContent value="applicants">
          <Card className="border-gray-200">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input className="pl-9" placeholder="Search by name, email, or position…" value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {["Applied","Pre-selected","Not Qualified","Under Review","Approved","Rejected"].map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-gray-100 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 hover:bg-gray-50">
                      <TableHead className="font-bold text-gray-600">Candidate</TableHead>
                      <TableHead className="font-bold text-gray-600">Position</TableHead>
                      <TableHead className="font-bold text-gray-600">Type</TableHead>
                      <TableHead className="font-bold text-gray-600">Match Score</TableHead>
                      <TableHead className="hidden md:table-cell font-bold text-gray-600">Stage</TableHead>
                      <TableHead className="font-bold text-gray-600">Status</TableHead>
                      <TableHead className="text-right font-bold text-gray-600">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.slice(0, displayedApps).map(app => (
                      <TableRow key={app.recruitmentId} className="hover:bg-gray-50 border-gray-100">
                        <TableCell>
                          <div>
                            <p className="font-bold text-sm text-gray-900">{app.fullName}</p>
                            <p className="text-xs text-gray-400">{app.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">{app.positionApplied}</TableCell>
                        <TableCell><JobTypeBadge type={app.jobType} /></TableCell>
                        <TableCell><ScoreBar score={app.systemMatchScore} /></TableCell>
                        <TableCell className="hidden md:table-cell"><StepBadge step={app.currentStep} /></TableCell>
                        <TableCell><StatusPill status={app.status} /></TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" className="gap-1 text-gray-600 hover:text-gray-900" onClick={() => setSelected(app)}>
                            <Eye className="w-3.5 h-3.5" /> Review
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                    {filtered.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-12 text-gray-400">
                          <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No applicants match your search
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              {filtered.length > displayedApps && (
                <Button variant="outline" className="w-full mt-4 border-gray-200 text-gray-600" onClick={() => setDisplayedApps(n => n + 10)}>
                  <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayedApps} remaining)
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Job Postings ───────────────────────────────────────── */}
        <TabsContent value="jobs">
          <Card className="border-gray-200">
            <CardContent className="pt-6">
              <div className="rounded-xl border border-gray-100 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 hover:bg-gray-50">
                      <TableHead className="font-bold text-gray-600">Position</TableHead>
                      <TableHead className="font-bold text-gray-600">Type</TableHead>
                      <TableHead className="hidden md:table-cell font-bold text-gray-600">Branch</TableHead>
                      <TableHead className="hidden md:table-cell font-bold text-gray-600">Skills Required</TableHead>
                      <TableHead className="hidden lg:table-cell font-bold text-gray-600">Deadline</TableHead>
                      <TableHead className="font-bold text-gray-600">Status</TableHead>
                      <TableHead className="text-right font-bold text-gray-600">Applicants / Link</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {jobs.slice(0, displayedJobs).map(job => (
                      <TableRow key={job.jobId} className="hover:bg-gray-50 border-gray-100">
                        <TableCell>
                          <div>
                            <p className="font-bold text-sm text-gray-900">{job.title}</p>
                            <p className="text-xs text-gray-400">{job.department}</p>
                          </div>
                        </TableCell>
                        <TableCell><JobTypeBadge type={job.jobType} /></TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-gray-500">
                          <div className="flex items-center gap-1"><Building2 className="w-3 h-3" />{job.branch}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {job.requiredSkills?.split(",").slice(0, 3).map(s => (
                              <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-100">{s.trim()}</span>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-gray-400">
                          <div className="flex items-center gap-1"><Calendar className="w-3 h-3" />{job.deadline ?? "Open"}</div>
                        </TableCell>
                        <TableCell>
                          <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${job.status === "Open" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                            {job.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <span className="text-sm font-bold text-gray-700">
                              {applicants.filter(a => a.positionApplied === job.title).length}
                            </span>
                            {isAdmin && job.status === "Open" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs gap-1 text-blue-700 hover:text-blue-800 hover:bg-blue-50"
                                onClick={() => copyLink(job)}
                              >
                                <FileText className="w-3 h-3" /> Copy Link
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {jobs.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-12 text-gray-400">
                          <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No job postings yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
              {jobs.length > displayedJobs && (
                <Button variant="outline" className="w-full mt-4 border-gray-200 text-gray-600" onClick={() => setDisplayedJobs(n => n + 8)}>
                  <ChevronDown className="w-4 h-4 mr-2" /> Load More
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ── Archived ───────────────────────────────────────────── */}
        <TabsContent value="archived">
          <Card className="border-gray-200">
            <CardContent className="pt-6">
              <div className="rounded-xl border border-gray-100 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50 hover:bg-gray-50">
                      <TableHead className="font-bold text-gray-600">Candidate</TableHead>
                      <TableHead className="font-bold text-gray-600">Position</TableHead>
                      <TableHead className="font-bold text-gray-600">Type</TableHead>
                      <TableHead className="font-bold text-gray-600">Match Score</TableHead>
                      <TableHead className="font-bold text-gray-600">Final Decision</TableHead>
                      <TableHead className="text-right font-bold text-gray-600">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {applicants.filter(a => a.finalStatus === "Approved" || a.finalStatus === "Rejected").map(app => (
                      <TableRow key={app.recruitmentId} className="hover:bg-gray-50 border-gray-100">
                        <TableCell>
                          <p className="font-bold text-sm text-gray-900">{app.fullName}</p>
                          <p className="text-xs text-gray-400">{app.email}</p>
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">{app.positionApplied}</TableCell>
                        <TableCell><JobTypeBadge type={app.jobType} /></TableCell>
                        <TableCell>
                          {app.systemMatchScore !== undefined && (
                            <span className="text-sm font-black" style={{ color: scoreColor(app.systemMatchScore) }}>
                              {app.systemMatchScore.toFixed(0)}%
                            </span>
                          )}
                        </TableCell>
                        <TableCell><StatusPill status={app.finalStatus ?? app.status} /></TableCell>
                        <TableCell className="text-right text-xs text-gray-400">{app.appliedDate ?? "—"}</TableCell>
                      </TableRow>
                    ))}
                    {applicants.filter(a => a.finalStatus).length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-12 text-gray-400">
                          <Inbox className="w-8 h-8 mx-auto mb-2 opacity-30" />No archived applications yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Detail modal */}
      {selected && (
        <ApplicantModal
          app={selected}
          jobs={jobs}
          onClose={() => setSelected(null)}
          onAction={load}
        />
      )}
    </div>
  );
};

export default Recruitment;