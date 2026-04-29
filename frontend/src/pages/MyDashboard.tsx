

// src/pages/MyDashboard.tsx
import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CalendarCheck, FileText, TrendingUp, Clock, Bell,
  User, Briefcase, Star, Target, CheckCircle, XCircle,
  AlertCircle, Calendar, BarChart3, Loader2, ArrowRight,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, AreaChart, Area,
} from "recharts";
import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
import leaveService, { LeaveRequest } from "@/services/leaveService";
import { useNavigate } from "react-router-dom";

interface DailyReport {
  summary: string; tasks: string[]; challenges: string; submittedAt: string;
}

const calcDuration = (start?: string, end?: string): number => {
  if (!start || !end) return 0;
  const [h1, m1] = start.split(":").map(Number);
  const [h2, m2] = end.split(":").map(Number);
  return Math.max(0, (h2 * 60 + m2 - (h1 * 60 + m1)) / 60);
};

const getReport = (empId: number, date: string): DailyReport | null => {
  try { return JSON.parse(localStorage.getItem(`daily_report_${empId}_${date}`) || "null"); }
  catch { return null; }
};

const fmt = (t?: string) => t ? t.substring(0, 5) : "—";

const MyDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [attendance,   setAttendance]   = useState<AttendanceRecord[]>([]);
  const [leaves,       setLeaves]       = useState<LeaveRequest[]>([]);
  const [todayRecord,  setTodayRecord]  = useState<AttendanceRecord | null>(null);
  const [loading,      setLoading]      = useState(true);

  const empId = user?.employeeId ?? user?.id ?? 0;
  const today = new Date().toISOString().split("T")[0];

  const load = useCallback(async () => {
    if (!empId) return;
    try {
      setLoading(true);
      const [att, lv, todayRes] = await Promise.all([
        attendanceService.getByEmployeeId(Number(empId)),
        leaveService.getAllLeaves(),
        attendanceService.getTodayAttendance(Number(empId)),
      ]);
      setAttendance([...att].sort((a, b) => b.date.localeCompare(a.date)));
      setLeaves(lv.filter(l => l.employeeId === String(empId)));
      setTodayRecord(todayRes.exists ? todayRes.attendance : null);
    } catch { /* graceful degradation */ }
    finally { setLoading(false); }
  }, [empId]);

  useEffect(() => { load(); }, [load]);

  // ── Derived stats ──────────────────────────────────────────────────────────
  const total          = attendance.length;
  const present        = attendance.filter(r => r.status === "Present").length;
  const late           = attendance.filter(r => r.status === "Late").length;
  const attendanceRate = total > 0 ? Math.round(((present + late) / total) * 100) : 0;

  const reportsSubmitted = attendance.filter(r => getReport(Number(empId), r.date) !== null).length;
  const reportRate       = total > 0 ? Math.round((reportsSubmitted / total) * 100) : 0;

  const totalHours = attendance.reduce((s, r) => s + calcDuration(r.timeArrival, r.endingTime), 0);

  const usedLeaveDays  = leaves.filter(l => l.status === "Approved").reduce((s, l) => s + (l.totalDays ?? 0), 0);
  const pendingLeaves  = leaves.filter(l => l.status === "Pending").length;
  const leaveBalance   = Math.max(0, 30 - usedLeaveDays);

  const overallScore = Math.min(10,
    (attendanceRate * 0.4 + reportRate * 0.35 + Math.min(100, attendanceRate) * 0.25) / 10
  ).toFixed(1);

  // ── Weekly chart ───────────────────────────────────────────────────────────
  const weeklyData = (() => {
    const recent = attendance.slice(0, 10).reverse();
    return recent.map(r => ({
      date: new Date(r.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }),
      hours: Math.round(calcDuration(r.timeArrival, r.endingTime) * 10) / 10,
      present: r.status === "Present" || r.status === "Late" ? 100 : 0,
    }));
  })();

  // ── Today check-in status ──────────────────────────────────────────────────
  const checkedInToday  = !!todayRecord?.timeArrival;
  const checkedOutToday = !!todayRecord?.endingTime;
  const reportToday     = getReport(Number(empId), today);

  // ── Notification-style items ───────────────────────────────────────────────
  const notifications = [
    ...(pendingLeaves > 0 ? [{
      title: `${pendingLeaves} Pending Leave Request${pendingLeaves > 1 ? "s" : ""}`,
      message: "Awaiting HR approval",
      type: "warning" as const,
    }] : []),
    ...(!checkedInToday ? [{
      title: "Not Yet Checked In",
      message: "Don't forget to check in today",
      type: "info" as const,
    }] : []),
    ...(checkedInToday && !checkedOutToday && !reportToday ? [{
      title: "Daily Report Required",
      message: "Submit your report before checking out",
      type: "warning" as const,
    }] : []),
    ...(leaves.filter(l => l.status === "Approved").slice(-1).map(l => ({
      title: "Leave Approved ✓",
      message: `${l.leaveType} leave (${l.startDate} → ${l.endDate})`,
      type: "success" as const,
    }))),
    ...(leaves.filter(l => l.status === "Rejected").slice(-1).map(l => ({
      title: "Leave Request Declined",
      message: `${l.leaveType} leave was rejected by HR`,
      type: "error" as const,
    }))),
  ].slice(0, 4);

  const notifStyle = (type: string) => ({
    success: "bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/30",
    warning: "bg-amber-50 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/30",
    info:    "bg-blue-50 border-blue-100 dark:bg-blue-950/20 dark:border-blue-900/30",
    error:   "bg-red-50 border-red-100 dark:bg-red-950/20 dark:border-red-900/30",
  }[type] ?? "bg-muted border-border");

  const notifIcon = (type: string) => ({
    success: <CheckCircle className="w-4 h-4 text-emerald-600" />,
    warning: <AlertCircle className="w-4 h-4 text-amber-600" />,
    info:    <Bell className="w-4 h-4 text-blue-600" />,
    error:   <XCircle className="w-4 h-4 text-red-500" />,
  }[type] ?? <Bell className="w-4 h-4" />);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-72">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground text-sm">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Welcome Banner ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-primary p-6 text-primary-foreground">
        <div className="relative z-10 flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Welcome back, {user?.name?.split(" ")[0]}!</h1>
              <p className="text-primary-foreground/75 text-sm mt-0.5">
                {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
              </p>
            </div>
          </div>

          {/* Today quick status */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium ${
              checkedInToday ? "bg-emerald-500/80 text-white" : "bg-white/20 text-white"
            }`}>
              {checkedInToday ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {checkedInToday ? `In ${fmt(todayRecord?.timeArrival)}` : "Not checked in"}
            </div>
            {checkedOutToday && (
              <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium bg-purple-500/80 text-white">
                <CheckCircle className="w-3 h-3" />
                Out {fmt(todayRecord?.endingTime)}
              </div>
            )}
            {reportToday && (
              <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium bg-indigo-500/80 text-white">
                <FileText className="w-3 h-3" /> Report filed
              </div>
            )}
          </div>
        </div>
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5" />
        <div className="absolute -right-4 top-10 w-24 h-24 rounded-full bg-white/5" />
      </div>

      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: "Attendance Rate", value: `${attendanceRate}%`,
            icon: <CalendarCheck className="w-5 h-5" />,
            sub: `${present + late}/${total} days`,
            color: "from-emerald-500 to-teal-500",
            onClick: () => navigate("/my-reports"),
          },
          {
            title: "Leave Balance", value: `${leaveBalance}d`,
            icon: <Calendar className="w-5 h-5" />,
            sub: `${usedLeaveDays}/30 used`,
            color: "from-amber-500 to-orange-500",
            onClick: () => navigate("/my-leaves"),
          },
          {
            title: "Performance", value: `${overallScore}/10`,
            icon: <Star className="w-5 h-5" />,
            sub: "Based on attendance & reports",
            color: "from-violet-500 to-purple-500",
            onClick: () => navigate("/my-performance"),
          },
          {
            title: "Reports Filed", value: reportsSubmitted,
            icon: <FileText className="w-5 h-5" />,
            sub: `${reportRate}% completion rate`,
            color: "from-blue-500 to-indigo-500",
            onClick: () => navigate("/my-reports"),
          },
        ].map(card => (
          <div
            key={card.title}
            onClick={card.onClick}
            className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm cursor-pointer hover:shadow-md transition-shadow group"
          >
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${card.color} opacity-10 rounded-bl-[50px] transition-all group-hover:opacity-20`} />
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-lg mb-3`}>
              {card.icon}
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{card.title}</p>
            <p className="text-2xl font-black text-foreground mt-0.5">{card.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{card.sub}</p>
            <ArrowRight className="absolute bottom-4 right-4 w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
          </div>
        ))}
      </div>

      {/* ── Charts & Notifications ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Weekly hours area chart */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" /> Recent Work Hours
              </span>
              <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => navigate("/my-reports")}>
                View all <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {weeklyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                  <Tooltip
                    formatter={(v) => [`${v}h`, "Hours"]}
                    contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", fontSize: "12px" }}
                  />
                  <Area type="monotone" dataKey="hours" stroke="hsl(var(--primary))" fill="url(#hoursGrad)" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center text-sm text-muted-foreground">
                No attendance data yet
              </div>
            )}
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" /> Smart Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {notifications.length > 0 ? notifications.map((n, i) => (
              <div key={i} className={`p-3.5 rounded-xl border ${notifStyle(n.type)}`}>
                <div className="flex items-start gap-2.5">
                  {notifIcon(n.type)}
                  <div>
                    <p className="text-sm font-semibold text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  </div>
                </div>
              </div>
            )) : (
              <div className="py-8 text-center">
                <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-medium text-foreground">All clear!</p>
                <p className="text-xs text-muted-foreground mt-0.5">No pending actions</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* ── Attendance + Leave summaries ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Recent attendance */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <CalendarCheck className="w-4 h-4 text-primary" /> Recent Attendance
              </span>
              <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => navigate("/my-attendance")}>
                Check in <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {attendance.slice(0, 5).map((r, i) => {
                const hasReport = !!getReport(Number(empId), r.date);
                return (
                  <div key={r.id ?? i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="text-sm font-medium">{new Date(r.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</p>
                      <p className="text-xs text-muted-foreground">{fmt(r.timeArrival)} → {fmt(r.endingTime)}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {hasReport && (
                        <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <FileText className="w-3 h-3" /> Report
                        </span>
                      )}
                      <Badge className={`border-0 text-xs ${
                        r.status === "Present"     ? "bg-emerald-100 text-emerald-700" :
                        r.status === "Late"        ? "bg-amber-100 text-amber-700" :
                        r.status === "Early Leave" ? "bg-blue-100 text-blue-700" :
                        "bg-red-100 text-red-700"
                      }`}>{r.status}</Badge>
                    </div>
                  </div>
                );
              })}
              {attendance.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-6">No attendance records yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent leaves */}
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" /> Leave Requests
              </span>
              <Button variant="ghost" size="sm" className="text-xs h-7" onClick={() => navigate("/my-leaves")}>
                Apply <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {leaves.slice(0, 5).map(l => (
                <div key={l.leaveId} className="flex items-center justify-between p-3.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium">{l.leaveType} Leave</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {l.startDate} → {l.endDate}
                      <span className="ml-1 opacity-70">({l.totalDays} days)</span>
                    </p>
                  </div>
                  <Badge className={
                    l.status === "Approved" ? "bg-emerald-100 text-emerald-700 border-0" :
                    l.status === "Pending"  ? "bg-amber-100 text-amber-700 border-0" :
                    "bg-red-100 text-red-600 border-0"
                  }>
                    {l.status}
                  </Badge>
                </div>
              ))}
              {leaves.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Briefcase className="w-7 h-7 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No leave requests yet</p>
                </div>
              )}
            </div>

            {/* Balance bar */}
            <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-100">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-amber-800">Leave Balance</span>
                <span className="font-bold text-amber-700">{leaveBalance} / 30 days remaining</span>
              </div>
              <div className="h-2 bg-amber-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full transition-all"
                  style={{ width: `${(usedLeaveDays / 30) * 100}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Performance mini-card ── */}
      <Card
        className="border-border/50 cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => navigate("/my-performance")}
      >
        <CardContent className="p-5">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Performance Overview</p>
                <p className="text-sm text-muted-foreground">Click to view your full performance report</p>
              </div>
            </div>
            <div className="flex items-center gap-6 flex-wrap">
              {[
                { label: "Score",       value: `${overallScore}/10` },
                { label: "Attendance",  value: `${attendanceRate}%` },
                { label: "Reports",     value: `${reportRate}%` },
                { label: "Total Hours", value: `${totalHours.toFixed(0)}h` },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-lg font-black text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              ))}
              <ArrowRight className="w-5 h-5 text-muted-foreground/50" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MyDashboard;