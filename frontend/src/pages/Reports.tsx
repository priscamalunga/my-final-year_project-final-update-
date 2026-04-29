// src/pages/Reports.tsx
import React, { useState, useEffect, useCallback } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area,
} from "recharts";
import {
  Users, Building2, Car, CalendarCheck, ClipboardList,
  Megaphone, TrendingUp, Download, RefreshCw,
  CheckCircle2, XCircle, Clock, AlertCircle, Briefcase,
  Link2, Copy, ExternalLink, FileText, BadgeCheck,
  MapPin, Activity, Shield,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

// ─── Service imports ──────────────────────────────────────────────────────────
import employeeService, { Employee } from "@/services/employeeService";
import leaveService, { LeaveRequest } from "@/services/leaveService";
import branchService, { Branch } from "@/services/branchService";
import announcementService, { Announcement } from "@/services/announcementService";
import { attendanceStore, LiveAttendanceRecord } from "@/store/AttendanceStore";
import api from "@/services/api";

// ─── Types ────────────────────────────────────────────────────────────────────
interface JobPosting {
  jobId: number;
  title: string;
  description?: string;
  requiredSkills?: string;
  minExperienceYears?: number;
  department?: string;
  branch?: string;
  deadline?: string;
  status: string;
  jobType: "daily" | "contract_determinate" | "contract_indeterminate";
}

interface Applicant {
  recruitmentId: number;
  fullName: string;
  positionApplied: string;
  status: string;
  finalStatus?: string;
  currentStep: number;
  systemMatchScore?: number;
  jobType?: string;
}

interface ReportData {
  employees: Employee[];
  leaves: LeaveRequest[];
  branches: Branch[];
  announcements: Announcement[];
  attendanceRecords: LiveAttendanceRecord[];
  jobs: JobPosting[];
  applicants: Applicant[];
}

// ─── Palette ──────────────────────────────────────────────────────────────────
const PALETTE = ["#0f766e", "#0284c7", "#7c3aed", "#b45309", "#be123c", "#166534", "#1d4ed8"];
const PIE_COLORS = ["#0f766e", "#0284c7", "#7c3aed", "#b45309", "#be123c", "#166534"];

const JOB_TYPE_LABELS: Record<string, string> = {
  daily: "Daily",
  contract_determinate: "Fixed Term",
  contract_indeterminate: "Permanent",
};

// ─── Export CSV ───────────────────────────────────────────────────────────────
const exportCSV = (filename: string, rows: Record<string, unknown>[]) => {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]).join(",");
  const body = rows.map(r =>
    Object.values(r).map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob([`${headers}\n${body}`], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

// ─── Section wrapper ──────────────────────────────────────────────────────────
const Section: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; id?: string }> = ({
  icon, title, children, id,
}) => (
  <div id={id} className="space-y-4 scroll-mt-20">
    <div className="flex items-center gap-3 pb-3 border-b border-border/60">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-600 to-cyan-600 flex items-center justify-center text-white shadow-sm">
        {icon}
      </div>
      <h2 className="text-lg font-bold tracking-tight text-foreground">{title}</h2>
    </div>
    {children}
  </div>
);

// ─── Stat card ────────────────────────────────────────────────────────────────
const StatCard: React.FC<{
  label: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  sub?: string;
}> = ({ label, value, icon, color, sub }) => (
  <div className={`relative overflow-hidden rounded-xl border border-border/40 bg-white dark:bg-slate-900 p-4 shadow-sm`}>
    <div className={`absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-[40px] ${color}`} />
    <div className="flex items-start gap-3">
      <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-2xl font-black text-foreground">{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  </div>
);

// ─── Apply link component ─────────────────────────────────────────────────────
const ApplyLink: React.FC<{ job: JobPosting; onCopy: (link: string) => void }> = ({ job, onCopy }) => {
  const base = window.location.origin;
  const type = job.jobType === "daily" ? "daily" : "contract";
  const link = `${base}/apply/${type}/${job.jobId}`;
  const isOpen = job.status === "Open";

  return (
    <div className={`rounded-xl border p-4 transition-all ${isOpen ? "border-teal-200 bg-teal-50 dark:bg-teal-950/20 dark:border-teal-800" : "border-border/40 bg-muted/30 opacity-60"}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-bold text-sm text-foreground">{job.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
              job.status === "Open" ? "bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300" : "bg-gray-100 text-gray-500"
            }`}>{job.status}</span>
            <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
              {JOB_TYPE_LABELS[job.jobType] ?? job.jobType}
            </span>
          </div>
          {job.department && <p className="text-xs text-muted-foreground">{job.department}{job.branch ? ` · ${job.branch}` : ""}</p>}
          {job.deadline && <p className="text-xs text-muted-foreground mt-0.5">Deadline: {job.deadline}</p>}
          {isOpen && (
            <div className="mt-2 flex items-center gap-1.5 min-w-0">
              <Link2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
              <code className="text-xs text-teal-700 dark:text-teal-400 truncate font-mono bg-teal-100/60 dark:bg-teal-900/30 px-1.5 py-0.5 rounded max-w-xs">
                {link}
              </code>
            </div>
          )}
        </div>
        {isOpen && (
          <div className="flex gap-1.5 flex-shrink-0">
            <Button size="sm" variant="outline" className="text-xs gap-1 border-teal-200 text-teal-700 hover:bg-teal-100 dark:border-teal-800 dark:text-teal-400" onClick={() => onCopy(link)}>
              <Copy className="w-3 h-3" /> Copy
            </Button>
            <a href={link} target="_blank" rel="noopener noreferrer">
              <Button size="sm" variant="outline" className="text-xs gap-1 border-teal-200 text-teal-700 hover:bg-teal-100 dark:border-teal-800 dark:text-teal-400">
                <ExternalLink className="w-3 h-3" /> Open
              </Button>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
const Reports: React.FC = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [data, setData] = useState<ReportData>({
    employees: [], leaves: [], branches: [], announcements: [],
    attendanceRecords: [], jobs: [], applicants: [],
  });

  // ── Fetch all data ───────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [employees, leaves, branches, announcements] = await Promise.allSettled([
        employeeService.getAllEmployees(),
        leaveService.getAllLeaves(),
        branchService.getAllBranches(),
        announcementService.getAllAnnouncements(),
      ]);

      // Attendance
      await attendanceStore.refresh();
      const attendanceRecords = attendanceStore.getTodayRecords();

      // Recruitment
      let jobs: JobPosting[] = [];
      let applicants: Applicant[] = [];
      try {
        const [j, a] = await Promise.all([
          api.get("/recruitment/jobs").then(r => r.data),
          api.get("/recruitment").then(r => r.data),
        ]);
        jobs = Array.isArray(j) ? j : [];
        applicants = Array.isArray(a) ? a : [];
      } catch {
        // recruitment may not be available
      }

      setData({
        employees: employees.status === "fulfilled" ? employees.value : [],
        leaves: leaves.status === "fulfilled" ? leaves.value : [],
        branches: branches.status === "fulfilled" ? branches.value : [],
        announcements: announcements.status === "fulfilled" ? (Array.isArray(announcements.value) ? announcements.value : []) : [],
        attendanceRecords,
        jobs,
        applicants,
      });
    } catch (err) {
      console.error("Reports fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // ── Derived stats ────────────────────────────────────────────────────────

  const { employees, leaves, branches, announcements, attendanceRecords, jobs, applicants } = data;

  // Employees
  const activeEmployees = employees.filter(e => !e.status || e.status === "Active").length;
  const onLeaveEmployees = employees.filter(e => e.status === "On Leave").length;
  const terminatedEmployees = employees.filter(e => e.status === "Terminated" || e.status === "Inactive").length;

  // Group employees by branch
  const empByBranch: Record<string, number> = {};
  employees.forEach(e => {
    const b = e.branchName || "Unassigned";
    empByBranch[b] = (empByBranch[b] || 0) + 1;
  });
  const empByBranchData = Object.entries(empByBranch)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([branch, count]) => ({ branch, count }));

  // Group employees by department
  const empByDept: Record<string, number> = {};
  employees.forEach(e => {
    const d = e.department || "Other";
    empByDept[d] = (empByDept[d] || 0) + 1;
  });
  const empByDeptData = Object.entries(empByDept)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([role, count]) => ({ role, count }));

  // Gender split
  const maleCount = employees.filter(e => e.gender === "Male").length;
  const femaleCount = employees.filter(e => e.gender === "Female").length;
  const otherGender = employees.length - maleCount - femaleCount;
  const genderData = [
    { name: "Male", value: maleCount },
    { name: "Female", value: femaleCount },
    ...(otherGender > 0 ? [{ name: "Other", value: otherGender }] : []),
  ].filter(g => g.value > 0);

  // Employment type
  const empTypeData: Record<string, number> = {};
  employees.forEach(e => {
    const t = e.employmentType || "Unknown";
    empTypeData[t] = (empTypeData[t] || 0) + 1;
  });
  const empTypeChartData = Object.entries(empTypeData).map(([type, count]) => ({ type, count }));

  // Leaves
  const approvedLeaves = leaves.filter(l => l.status === "Approved").length;
  const pendingLeaves = leaves.filter(l => l.status === "Pending").length;
  const rejectedLeaves = leaves.filter(l => l.status === "Rejected").length;

  const leaveByType: Record<string, number> = {};
  leaves.forEach(l => {
    const t = l.leaveType || "Other";
    leaveByType[t] = (leaveByType[t] || 0) + 1;
  });
  const leaveByTypeData = Object.entries(leaveByType).map(([type, count]) => ({ type, count }));

  const leaveStatusData = [
    { status: "Approved", count: approvedLeaves },
    { status: "Pending", count: pendingLeaves },
    { status: "Rejected", count: rejectedLeaves },
  ];

  // Attendance
  const presentToday = attendanceRecords.filter(r => r.status === "Present").length;
  const lateToday = attendanceRecords.filter(r => r.status === "Late").length;
  const earlyLeaveToday = attendanceRecords.filter(r => r.status === "Early Leave").length;
  const flaggedToday = attendanceRecords.filter(r => !r.faceMatchVerified || !r.locationVerified).length;

  // Attendance rate
  const totalExpected = Math.max(employees.length, attendanceRecords.length);
  const attendanceRate = totalExpected > 0 ? Math.round((presentToday / totalExpected) * 100) : 0;

  // Branches
  const activeBranches = branches.filter(b => (b.status || "Active") === "Active").length;
  const totalBranchEmployees = branches.reduce((a, b) => a + (b.totalEmployees || 0), 0);
  const totalBranchVehicles = branches.reduce((a, b) => a + (b.totalVehicles || 0), 0);

  const branchStatsData = branches
    .sort((a, b) => (b.totalEmployees || 0) - (a.totalEmployees || 0))
    .slice(0, 8)
    .map(b => ({
      name: (b.branchName || "").replace("Bus Park", "").replace("–", "-").trim(),
      employees: b.totalEmployees || 0,
      vehicles: b.totalVehicles || 0,
    }));

  // Announcements
  const importantAnnouncements = announcements.filter(a => a.isImportant || (a as { important?: boolean }).important).length;
  const meetingAnnouncements = announcements.filter(a => a.announcementType === "MEETING").length;
  const jobPostingAnnouncements = announcements.filter(a => a.announcementType === "JOB_POSTING").length;

  const annByType: Record<string, number> = {};
  announcements.forEach(a => {
    const t = a.announcementType || "GENERAL";
    annByType[t] = (annByType[t] || 0) + 1;
  });
  const annByTypeData = Object.entries(annByType).map(([type, count]) => ({
    type: type.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, c => c.toUpperCase()),
    count,
  }));

  // Recruitment
  const openJobs = jobs.filter(j => j.status === "Open").length;
  const preSelected = applicants.filter(a => a.currentStep >= 2).length;
  const hired = applicants.filter(a => a.finalStatus === "Approved").length;
  const rejected = applicants.filter(a => a.finalStatus === "Rejected").length;

  const recruitmentFunnel = [
    { stage: "Applied", count: applicants.length },
    { stage: "Pre-selected", count: applicants.filter(a => a.systemPreSelected || a.currentStep >= 2).length },
    { stage: "HR Review", count: applicants.filter(a => a.currentStep >= 2).length },
    { stage: "Team Approval", count: applicants.filter(a => a.currentStep >= 3).length },
    { stage: "Hired", count: hired },
  ];

  // Job type breakdown
  const jobTypeData = [
    { type: "Daily", count: jobs.filter(j => j.jobType === "daily").length },
    { type: "Fixed Term", count: jobs.filter(j => j.jobType === "contract_determinate").length },
    { type: "Permanent", count: jobs.filter(j => j.jobType === "contract_indeterminate").length },
  ].filter(j => j.count > 0);

  // ── Apply link copy ──────────────────────────────────────────────────────
  const copyLink = (link: string) => {
    navigator.clipboard.writeText(link).then(() =>
      toast({ title: "Link copied!", description: "Application link copied to clipboard" })
    );
  };

  // ── CSV export data ──────────────────────────────────────────────────────
  const exportEmployeeData = employees.map(e => ({
    name: `${e.firstName} ${e.lastName}`,
    email: e.email || "",
    department: e.department || "",
    branch: e.branchName || "",
    status: e.status || "Active",
    employmentType: e.employmentType || "",
    startDate: e.startDate || "",
  }));

  const exportLeaveData = leaves.map(l => ({
    employee: l.employeeName || "",
    type: l.leaveType || "",
    startDate: l.startDate || "",
    endDate: l.endDate || "",
    days: l.totalDays || "",
    status: l.status || "",
  }));

  const exportBranchData = branches.map(b => ({
    name: b.branchName || "",
    location: b.location || "",
    manager: b.manager || "",
    employees: b.totalEmployees || 0,
    vehicles: b.totalVehicles || 0,
    status: b.status || "Active",
  }));

  const sections = [
    { id: "employee",     label: "Employees",     icon: <Users className="w-4 h-4" /> },
    { id: "attendance",   label: "Attendance",    icon: <CalendarCheck className="w-4 h-4" /> },
    { id: "leave",        label: "Leave",         icon: <Clock className="w-4 h-4" /> },
    { id: "branch",       label: "Branches",      icon: <Building2 className="w-4 h-4" /> },
    { id: "recruitment",  label: "Recruitment",   icon: <Briefcase className="w-4 h-4" /> },
    { id: "announcement", label: "Announcements", icon: <Megaphone className="w-4 h-4" /> },
  ];

  const show = (id: string) => activeSection === "all" || activeSection === id;

  const scrollTo = (id: string) => {
    if (id === "all") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // ── Loading ──────────────────────────────────────────────────────────────
  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-muted-foreground text-sm">Loading reports…</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 p-1 animate-fade-in">

      {/* ── Header ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 p-6 text-white shadow-xl">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-cyan-500/15 rounded-full blur-3xl" />
        </div>
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-teal-300" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">Reports & Analytics</h1>
              <p className="text-white/60 text-sm mt-0.5">
                Live data from all modules · {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={fetchAll} className="border-white/20 text-white hover:bg-white/10 bg-transparent">
              <RefreshCw className="w-4 h-4 mr-1.5" /> Refresh
            </Button>
            <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-white border-0 shadow-lg" onClick={() => exportCSV("full-report.csv", exportEmployeeData)}>
              <Download className="w-4 h-4 mr-1.5" /> Export
            </Button>
          </div>
        </div>

        {/* Global KPIs */}
        <div className="relative mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { label: "Total Staff", value: employees.length, icon: Users },
            { label: "Active", value: activeEmployees, icon: Activity },
            { label: "Branches", value: branches.length, icon: Building2 },
            { label: "Open Jobs", value: openJobs, icon: Briefcase },
            { label: "Pending Leave", value: pendingLeaves, icon: Clock },
            { label: "Present Today", value: presentToday, icon: CalendarCheck },
          ].map(item => (
            <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              <div className="flex items-center gap-1.5 mb-1">
                <item.icon className="w-3.5 h-3.5 text-teal-300" />
                <span className="text-white/60 text-xs">{item.label}</span>
              </div>
              <p className="text-xl font-black">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Filter bar ── */}
      <Card className="border-border/50">
        <CardContent className="pt-4 pb-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
              <Label className="text-xs font-medium text-muted-foreground">From</Label>
              <Input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="w-36 h-8 text-sm" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-medium text-muted-foreground">To</Label>
              <Input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="w-36 h-8 text-sm" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs font-medium text-muted-foreground">Branch</Label>
              <Select value={branchFilter} onValueChange={setBranchFilter}>
                <SelectTrigger className="w-44 h-8 text-sm">
                  <SelectValue placeholder="All branches" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Branches</SelectItem>
                  {branches.map(b => (
                    <SelectItem key={b.branchId} value={b.branchName || ""}>{b.branchName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Section nav pills */}
            <div className="flex gap-1.5 flex-wrap ml-auto">
              <button
                onClick={() => { setActiveSection("all"); scrollTo("all"); }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeSection === "all" ? "bg-teal-600 text-white shadow" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
              >
                <TrendingUp className="w-3.5 h-3.5" /> All
              </button>
              {sections.map(s => (
                <button
                  key={s.id}
                  onClick={() => { setActiveSection(s.id); scrollTo(s.id); }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeSection === s.id
                      ? "bg-teal-600 text-white shadow"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {s.icon} {s.label}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ══════════════════════════════════════════════════════════════════
          A. EMPLOYEE REPORT
      ══════════════════════════════════════════════════════════════════ */}
      {show("employee") && (
        <Section id="employee" icon={<Users className="w-4 h-4" />} title="Employee Report">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Total Employees"  value={employees.length}        icon={<Users className="w-4 h-4" />}        color="bg-teal-600"   />
            <StatCard label="Active"           value={activeEmployees}         icon={<CheckCircle2 className="w-4 h-4" />} color="bg-emerald-600" />
            <StatCard label="On Leave"         value={onLeaveEmployees}        icon={<Clock className="w-4 h-4" />}        color="bg-amber-600"  />
            <StatCard label="Inactive / Term." value={terminatedEmployees}     icon={<XCircle className="w-4 h-4" />}      color="bg-rose-600"   />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Employees per branch */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Employees per Branch</CardTitle>
              </CardHeader>
              <CardContent>
                {empByBranchData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={empByBranchData} layout="vertical" margin={{ left: 0, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11 }} />
                      <YAxis dataKey="branch" type="category" tick={{ fontSize: 10 }} width={90} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#0f766e" radius={[0, 6, 6, 0]} name="Employees" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[220px] flex items-center justify-center text-muted-foreground text-sm">No data</div>
                )}
              </CardContent>
            </Card>

            {/* Department breakdown */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">By Department</CardTitle>
              </CardHeader>
              <CardContent>
                {empByDeptData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={empByDeptData} dataKey="count" nameKey="role" cx="50%" cy="50%" outerRadius={80}
                        label={({ role, percent }) => `${role} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                        {empByDeptData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[220px] flex items-center justify-center text-muted-foreground text-sm">No data</div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Gender split */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Gender Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                {genderData.length > 0 ? (
                  <div className="space-y-3 py-2">
                    {genderData.map((g, i) => (
                      <div key={g.name} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground font-medium">{g.name}</span>
                          <span className="font-bold">{g.value} ({employees.length > 0 ? ((g.value / employees.length) * 100).toFixed(0) : 0}%)</span>
                        </div>
                        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${employees.length > 0 ? (g.value / employees.length) * 100 : 0}%`,
                              background: PIE_COLORS[i % PIE_COLORS.length]
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-[100px] flex items-center justify-center text-muted-foreground text-sm">No data</div>
                )}
              </CardContent>
            </Card>

            {/* Employment type */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Employment Type</CardTitle>
              </CardHeader>
              <CardContent>
                {empTypeChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={150}>
                    <BarChart data={empTypeChartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="type" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Employees">
                        {empTypeChartData.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[150px] flex items-center justify-center text-muted-foreground text-sm">No data</div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end">
            <Button size="sm" variant="outline" onClick={() => exportCSV("employee-report.csv", exportEmployeeData)}>
              <Download className="w-4 h-4 mr-1.5" /> Export Employee Report
            </Button>
          </div>
        </Section>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          B. ATTENDANCE REPORT
      ══════════════════════════════════════════════════════════════════ */}
      {show("attendance") && (
        <Section id="attendance" icon={<CalendarCheck className="w-4 h-4" />} title="Attendance Report">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Present Today"    value={presentToday}        icon={<CheckCircle2 className="w-4 h-4" />} color="bg-emerald-600" sub={`${attendanceRate}% rate`} />
            <StatCard label="Late Arrivals"    value={lateToday}           icon={<Clock className="w-4 h-4" />}        color="bg-amber-600"  />
            <StatCard label="Early Leave"      value={earlyLeaveToday}     icon={<Clock className="w-4 h-4" />}        color="bg-blue-600"   />
            <StatCard label="Verification ⚠"  value={flaggedToday}        icon={<AlertCircle className="w-4 h-4" />}  color="bg-rose-600"   sub="Face/GPS issues" />
          </div>

          {/* Attendance status breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Today's Status Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                {attendanceRecords.length > 0 ? (
                  <div className="space-y-3 py-2">
                    {[
                      { label: "Present", count: presentToday, color: "#16a34a" },
                      { label: "Late", count: lateToday, color: "#d97706" },
                      { label: "Early Leave", count: earlyLeaveToday, color: "#2563eb" },
                      { label: "Verification Failed", count: attendanceRecords.filter(r => r.status === "Verification Failed").length, color: "#dc2626" },
                    ].map(row => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground font-medium">{row.label}</span>
                          <span className="font-bold">{row.count}</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${attendanceRecords.length > 0 ? (row.count / attendanceRecords.length) * 100 : 0}%`,
                              background: row.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-10 text-center text-muted-foreground text-sm">No attendance records for today</div>
                )}
              </CardContent>
            </Card>

            {/* Verification stats */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Verification Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 py-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-green-50 dark:bg-green-950/20 border border-green-100 p-4 text-center">
                      <p className="text-2xl font-black text-green-700 dark:text-green-400">
                        {attendanceRecords.filter(r => r.faceMatchVerified).length}
                      </p>
                      <p className="text-xs text-green-600 mt-1 font-medium">Face Verified</p>
                    </div>
                    <div className="rounded-xl bg-blue-50 dark:bg-blue-950/20 border border-blue-100 p-4 text-center">
                      <p className="text-2xl font-black text-blue-700 dark:text-blue-400">
                        {attendanceRecords.filter(r => r.locationVerified).length}
                      </p>
                      <p className="text-xs text-blue-600 mt-1 font-medium">GPS Verified</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-muted/30 border border-border/30 p-3 text-center">
                    <p className="text-xs text-muted-foreground">Total check-ins today</p>
                    <p className="text-xl font-black mt-0.5">{attendanceRecords.length}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {employees.length > 0 && (
                        <>out of <strong>{employees.length}</strong> employees</>
                      )}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end">
            <Button size="sm" variant="outline" onClick={() => exportCSV("attendance-today.csv",
              attendanceRecords.map(r => ({
                name: `${r.firstName} ${r.lastName}`,
                status: r.status,
                checkIn: r.timeArrival || "",
                checkOut: r.endingTime || "",
                faceVerified: r.faceMatchVerified ? "Yes" : "No",
                gpsVerified: r.locationVerified ? "Yes" : "No",
              }))
            )}>
              <Download className="w-4 h-4 mr-1.5" /> Export Attendance
            </Button>
          </div>
        </Section>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          C. LEAVE REPORT
      ══════════════════════════════════════════════════════════════════ */}
      {show("leave") && (
        <Section id="leave" icon={<Clock className="w-4 h-4" />} title="Leave Report">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Total Requests" value={leaves.length}    icon={<ClipboardList className="w-4 h-4" />} color="bg-blue-600"    />
            <StatCard label="Approved"       value={approvedLeaves}   icon={<CheckCircle2 className="w-4 h-4" />}  color="bg-emerald-600" />
            <StatCard label="Pending"        value={pendingLeaves}    icon={<Clock className="w-4 h-4" />}         color="bg-amber-600"   sub="Needs review" />
            <StatCard label="Rejected"       value={rejectedLeaves}   icon={<XCircle className="w-4 h-4" />}       color="bg-rose-600"    />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Leave by Type</CardTitle>
              </CardHeader>
              <CardContent>
                {leaveByTypeData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={leaveByTypeData} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={75}
                        label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                        {leaveByTypeData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">No leave data</div>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Approval Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 py-2">
                  {[
                    { label: "Approved", count: approvedLeaves, color: "#16a34a" },
                    { label: "Pending",  count: pendingLeaves,  color: "#d97706" },
                    { label: "Rejected", count: rejectedLeaves, color: "#dc2626" },
                  ].map(r => (
                    <div key={r.label} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground font-medium">{r.label}</span>
                        <span className="font-bold">{r.count}{leaves.length > 0 ? ` (${((r.count / leaves.length) * 100).toFixed(0)}%)` : ""}</span>
                      </div>
                      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{ width: `${leaves.length > 0 ? (r.count / leaves.length) * 100 : 0}%`, background: r.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent leave requests */}
          {leaves.length > 0 && (
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Recent Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {leaves.slice(0, 8).map(leave => (
                    <div key={leave.leaveId} className="flex items-center justify-between p-2.5 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{leave.employeeName}</p>
                        <p className="text-xs text-muted-foreground">{leave.leaveType} · {leave.startDate} → {leave.endDate} ({leave.totalDays}d)</p>
                      </div>
                      <Badge className={`ml-2 border-0 flex-shrink-0 ${
                        leave.status === "Approved" ? "bg-emerald-100 text-emerald-700" :
                        leave.status === "Pending" ? "bg-amber-100 text-amber-700" :
                        "bg-red-100 text-red-600"
                      }`}>
                        {leave.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end">
            <Button size="sm" variant="outline" onClick={() => exportCSV("leave-report.csv", exportLeaveData)}>
              <Download className="w-4 h-4 mr-1.5" /> Export Leave Report
            </Button>
          </div>
        </Section>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          D. BRANCH REPORT
      ══════════════════════════════════════════════════════════════════ */}
      {show("branch") && (
        <Section id="branch" icon={<Building2 className="w-4 h-4" />} title="Branch Report">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Total Branches"  value={branches.length}       icon={<Building2 className="w-4 h-4" />}    color="bg-violet-600"  />
            <StatCard label="Active"          value={activeBranches}        icon={<CheckCircle2 className="w-4 h-4" />} color="bg-emerald-600" />
            <StatCard label="Total Employees" value={totalBranchEmployees}  icon={<Users className="w-4 h-4" />}        color="bg-blue-600"    />
            <StatCard label="Total Vehicles"  value={totalBranchVehicles}   icon={<Car className="w-4 h-4" />}          color="bg-amber-600"   />
          </div>

          {branchStatsData.length > 0 && (
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Employees & Vehicles per Branch</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={branchStatsData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="employees" name="Employees" fill="#0f766e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="vehicles"  name="Vehicles"  fill="#0284c7" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {/* Branch table */}
          {branches.length > 0 && (
            <Card className="border-border/50">
              <CardContent className="pt-4">
                <div className="overflow-x-auto rounded-lg border border-border/40">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/40">
                        <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Branch</th>
                        <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Location</th>
                        <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Manager</th>
                        <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Staff</th>
                        <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Vehicles</th>
                        <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {branches.slice(0, 12).map((b, i) => (
                        <tr key={b.branchId || i} className="border-t border-border/30 hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-2.5 font-semibold">{b.branchName}</td>
                          <td className="px-4 py-2.5 text-muted-foreground text-xs">
                            <div className="flex items-center gap-1"><MapPin className="w-3 h-3" />{b.location || "—"}</div>
                          </td>
                          <td className="px-4 py-2.5 text-muted-foreground text-xs">{b.manager || "—"}</td>
                          <td className="px-4 py-2.5 text-center font-bold">{b.totalEmployees || 0}</td>
                          <td className="px-4 py-2.5 text-center font-bold">{b.totalVehicles || 0}</td>
                          <td className="px-4 py-2.5 text-center">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                              (b.status || "Active") === "Active"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400"
                                : "bg-gray-100 text-gray-500"
                            }`}>{b.status || "Active"}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end">
            <Button size="sm" variant="outline" onClick={() => exportCSV("branch-report.csv", exportBranchData)}>
              <Download className="w-4 h-4 mr-1.5" /> Export Branch Report
            </Button>
          </div>
        </Section>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          E. RECRUITMENT REPORT + APPLICATION LINKS
      ══════════════════════════════════════════════════════════════════ */}
      {show("recruitment") && (
        <Section id="recruitment" icon={<Briefcase className="w-4 h-4" />} title="Recruitment Report">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Open Positions"   value={openJobs}            icon={<Briefcase className="w-4 h-4" />}     color="bg-teal-600"    />
            <StatCard label="Total Applicants" value={applicants.length}   icon={<Users className="w-4 h-4" />}         color="bg-blue-600"    />
            <StatCard label="Hired"            value={hired}               icon={<BadgeCheck className="w-4 h-4" />}    color="bg-emerald-600" />
            <StatCard label="Rejected"         value={rejected}            icon={<XCircle className="w-4 h-4" />}       color="bg-rose-600"    />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Recruitment funnel */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Hiring Funnel</CardTitle>
              </CardHeader>
              <CardContent>
                {applicants.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={recruitmentFunnel} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11 }} />
                      <YAxis dataKey="stage" type="category" width={100} tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]} name="Candidates">
                        {recruitmentFunnel.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">No applicant data</div>
                )}
              </CardContent>
            </Card>

            {/* Job type breakdown */}
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Jobs by Type</CardTitle>
              </CardHeader>
              <CardContent>
                {jobTypeData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={jobTypeData} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={75}
                        label={({ type, percent }) => `${type} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                        {jobTypeData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">No job data</div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* ── Application Links section ── */}
          <Card className="border-teal-200 dark:border-teal-800 bg-gradient-to-br from-teal-50/50 to-white dark:from-teal-950/20 dark:to-slate-900">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Link2 className="w-4 h-4 text-teal-600" />
                Application Links — Share with Candidates
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Copy any open position link and share it externally for applicants to submit their application.
              </p>
            </CardHeader>
            <CardContent>
              {jobs.length > 0 ? (
                <div className="space-y-2">
                  {jobs.map(job => (
                    <ApplyLink key={job.jobId} job={job} onCopy={copyLink} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-muted-foreground">
                  <Briefcase className="w-10 h-10 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No job postings yet. Create one in the Recruitment module.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Applicants table */}
          {applicants.length > 0 && (
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Recent Applicants</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-lg border border-border/40">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/40">
                        <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Candidate</th>
                        <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Position</th>
                        <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Type</th>
                        <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Score</th>
                        <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applicants.slice(0, 10).map(app => (
                        <tr key={app.recruitmentId} className="border-t border-border/30 hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-2.5 font-semibold">{app.fullName}</td>
                          <td className="px-4 py-2.5 text-muted-foreground text-xs">{app.positionApplied}</td>
                          <td className="px-4 py-2.5">
                            <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                              {JOB_TYPE_LABELS[app.jobType || "daily"] ?? app.jobType}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-center">
                            {app.systemMatchScore != null ? (
                              <span className="text-sm font-black" style={{
                                color: app.systemMatchScore >= 80 ? "#16a34a" : app.systemMatchScore >= 60 ? "#d97706" : "#dc2626"
                              }}>
                                {app.systemMatchScore.toFixed(0)}%
                              </span>
                            ) : <span className="text-xs text-muted-foreground">—</span>}
                          </td>
                          <td className="px-4 py-2.5 text-center">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                              app.finalStatus === "Approved" || app.status === "Approved" ? "bg-emerald-100 text-emerald-700" :
                              app.status === "Pre-selected" ? "bg-blue-100 text-blue-700" :
                              app.status === "Not Qualified" || app.finalStatus === "Rejected" ? "bg-red-100 text-red-600" :
                              "bg-amber-100 text-amber-700"
                            }`}>
                              {app.finalStatus || app.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end">
            <Button size="sm" variant="outline" onClick={() => exportCSV("recruitment-report.csv", applicants.map(a => ({
              name: a.fullName,
              position: a.positionApplied,
              type: a.jobType || "",
              score: a.systemMatchScore ?? "",
              step: a.currentStep,
              status: a.finalStatus || a.status,
            })))}>
              <Download className="w-4 h-4 mr-1.5" /> Export Recruitment
            </Button>
          </div>
        </Section>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          F. ANNOUNCEMENT REPORT
      ══════════════════════════════════════════════════════════════════ */}
      {show("announcement") && (
        <Section id="announcement" icon={<Megaphone className="w-4 h-4" />} title="Announcement Report">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatCard label="Total"          value={announcements.length}     icon={<Megaphone className="w-4 h-4" />}     color="bg-violet-600"  />
            <StatCard label="Important"      value={importantAnnouncements}   icon={<AlertCircle className="w-4 h-4" />}   color="bg-rose-600"    />
            <StatCard label="Meetings"       value={meetingAnnouncements}     icon={<CalendarCheck className="w-4 h-4" />} color="bg-blue-600"    />
            <StatCard label="Job Postings"   value={jobPostingAnnouncements}  icon={<Briefcase className="w-4 h-4" />}     color="bg-emerald-600" />
          </div>

          {annByTypeData.length > 0 && (
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Announcements by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={annByTypeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="type" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Count">
                      {annByTypeData.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          )}

          {/* Recent announcements */}
          {announcements.length > 0 && (
            <Card className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Recent Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {announcements.slice(0, 6).map((ann, i) => (
                    <div key={ann.announcementId ?? i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                      <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 bg-teal-500" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{ann.title}</p>
                        <p className="text-xs text-muted-foreground line-clamp-1">{ann.message || ann.content || ""}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          {ann.announcementType && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                              {ann.announcementType.replace(/_/g, " ")}
                            </span>
                          )}
                          {(ann.isImportant || (ann as { important?: boolean }).important) && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full bg-red-100 text-red-700 font-medium">Important</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex justify-end">
            <Button size="sm" variant="outline" onClick={() => exportCSV("announcements-report.csv",
              announcements.slice(0, 100).map(a => ({
                title: a.title || "",
                type: a.announcementType || "GENERAL",
                important: (a.isImportant || (a as { important?: boolean }).important) ? "Yes" : "No",
                date: a.sentAt || a.createdAt || "",
                sentBy: a.sentBy || "",
              }))
            )}>
              <Download className="w-4 h-4 mr-1.5" /> Export Announcements
            </Button>
          </div>
        </Section>
      )}

    </div>
  );
};

export default Reports;