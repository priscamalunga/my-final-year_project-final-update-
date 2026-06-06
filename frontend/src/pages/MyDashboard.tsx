// // src/pages/MyDashboard.tsx — Employee dashboard (matches HR dashboard layout)
// import React, { useState, useEffect, useCallback } from "react";
// import { useAuth } from "@/contexts/AuthContext";
// import { Badge } from "@/components/ui/badge";
// import {
//   CalendarCheck, FileText, Clock,
//   Star, CheckCircle, Loader2,
// } from "lucide-react";
// import {
//   AreaChart, Area, XAxis, YAxis, CartesianGrid,
//   Tooltip, ResponsiveContainer,
// } from "recharts";
// import { Link, useNavigate } from "react-router-dom";
// import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
// import leaveService, { LeaveRequest } from "@/services/leaveService";
// import {
//   dashboardPage,
//   PRIMARY,
//   CHART_HEIGHT,
//   PageHeader,
//   KpiCard,
//   ChartCard,
//   cardPadSm,
// } from "@/components/dashboard/dashboardUi";

// interface DailyReport {
//   summary: string;
//   tasks: string[];
//   challenges: string;
//   submittedAt: string;
// }

// const calcDuration = (start?: string, end?: string): number => {
//   if (!start || !end) return 0;
//   const [h1, m1] = start.split(":").map(Number);
//   const [h2, m2] = end.split(":").map(Number);
//   return Math.max(0, (h2 * 60 + m2 - (h1 * 60 + m1)) / 60);
// };

// const getReport = (empId: number, date: string): DailyReport | null => {
//   try {
//     return JSON.parse(localStorage.getItem(`daily_report_${empId}_${date}`) || "null");
//   } catch {
//     return null;
//   }
// };

// const fmt = (t?: string) => (t ? t.substring(0, 5) : "—");

// const MyDashboard: React.FC = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
//   const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
//   const [todayRecord, setTodayRecord] = useState<AttendanceRecord | null>(null);
//   const [loading, setLoading] = useState(true);

//   const empId = user?.employeeId ?? user?.id ?? 0;
//   const today = new Date().toISOString().split("T")[0];

//   const load = useCallback(async () => {
//     if (!empId) return;
//     try {
//       setLoading(true);
//       const [att, lv, todayRes] = await Promise.all([
//         attendanceService.getByEmployeeId(Number(empId)),
//         leaveService.getAllLeaves(),
//         attendanceService.getTodayAttendance(Number(empId)),
//       ]);
//       setAttendance([...att].sort((a, b) => b.date.localeCompare(a.date)));
//       setLeaves(lv.filter(l => l.employeeId === String(empId)));
//       setTodayRecord(todayRes.exists ? todayRes.attendance : null);
//     } catch {
//       /* graceful */
//     } finally {
//       setLoading(false);
//     }
//   }, [empId]);

//   useEffect(() => {
//     load();
//   }, [load]);

//   const total = attendance.length;
//   const present = attendance.filter(r => r.status === "Present").length;
//   const late = attendance.filter(r => r.status === "Late").length;
//   const attendanceRate = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
//   const reportsSubmitted = attendance.filter(r => getReport(Number(empId), r.date) !== null).length;
//   const reportRate = total > 0 ? Math.round((reportsSubmitted / total) * 100) : 0;
//   const usedLeaveDays = leaves.filter(l => l.status === "Approved").reduce((s, l) => s + (l.totalDays ?? 0), 0);
//   const pendingLeaves = leaves.filter(l => l.status === "Pending").length;
//   const leaveBalance = Math.max(0, 30 - usedLeaveDays);
//   const overallScore = Math.min(
//     10,
//     (attendanceRate * 0.4 + reportRate * 0.35 + Math.min(100, attendanceRate) * 0.25) / 10,
//   ).toFixed(1);

//   const weeklyHoursData = (() => {
//     const recent = attendance.slice(0, 7).reverse();
//     return recent.map(r => ({
//       day: new Date(r.date).toLocaleDateString("en-GB", { weekday: "short" }),
//       hours: Math.round(calcDuration(r.timeArrival, r.endingTime) * 10) / 10,
//     }));
//   })();

//   const leaveByType = (() => {
//     const map: Record<string, number> = {};
//     leaves.filter(l => l.status === "Approved").forEach(l => {
//       const t = l.leaveType || "Other";
//       map[t] = (map[t] || 0) + 1;
//     });
//     return Object.entries(map).map(([type, count]) => ({ type, count, color: PRIMARY }));
//   })();

//   const checkedInToday = !!todayRecord?.timeArrival;
//   const checkedOutToday = !!todayRecord?.endingTime;
//   const reportToday = getReport(Number(empId), today);

//   const notifications = [
//     ...(pendingLeaves > 0
//       ? [{ name: "Leave request", action: `${pendingLeaves} pending approval`, time: "Pending", type: "leave" as const }]
//       : []),
//     ...(!checkedInToday
//       ? [{ name: "Attendance", action: "Not checked in today", time: "Today", type: "attendance" as const }]
//       : []),
//     ...(checkedInToday && !checkedOutToday && !reportToday
//       ? [{ name: "Daily report", action: "Submit before check-out", time: "Required", type: "attendance" as const }]
//       : []),
//     ...attendance.slice(0, 3).map(r => ({
//       name: new Date(r.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
//       action: `${fmt(r.timeArrival)} → ${fmt(r.endingTime)} · ${r.status}`,
//       time: getReport(Number(empId), r.date) ? "Report filed" : "No report",
//       type: "employee" as const,
//     })),
//   ].slice(0, 5);

//   const firstName = user?.name?.split(" ")[0] || "there";
//   const todayLabel = new Date().toLocaleDateString("en-US", {
//     weekday: "long",
//     month: "long",
//     day: "numeric",
//     year: "numeric",
//   });

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-72">
//         <div className="text-center space-y-3">
//           <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
//           <p className="text-muted-foreground text-sm">Loading your dashboard…</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={dashboardPage}>
//       <PageHeader
//         title="My Dashboard"
//         subtitle={`Welcome back, ${firstName} · ${todayLabel}`}
//         action={
//           <Link
//             to="/my-attendance"
//             className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold shadow-sm"
//             style={{ background: PRIMARY }}
//           >
//             <CalendarCheck className="w-3.5 h-3.5" /> Check In
//           </Link>
//         }
//       />

//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0">
//         <KpiCard label="Attendance Rate" value={`${attendanceRate}%`} hint={`${present + late}/${total} days`} icon={<CalendarCheck className="w-4 h-4" />} onClick={() => navigate("/my-reports")} />
//         <KpiCard label="Leave Balance" value={`${leaveBalance}d`} hint={`${usedLeaveDays}/30 used`} icon={<Clock className="w-4 h-4" />} color="#f59f00" onClick={() => navigate("/my-leaves")} />
//         <KpiCard label="Performance" value={`${overallScore}/10`} hint="Attendance & reports" icon={<Star className="w-4 h-4" />} color="#4c6ef5" onClick={() => navigate("/my-performance")} />
//         <KpiCard label="Reports Filed" value={String(reportsSubmitted)} hint={`${reportRate}% done`} icon={<FileText className="w-4 h-4" />} color="#0ca678" onClick={() => navigate("/my-reports")} />
//       </div>

//       <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3">
//         <ChartCard className="lg:col-span-8" eyebrow="Recent" title="Work Hours" linkTo="/my-reports" linkLabel="View All">
//           {weeklyHoursData.length > 0 ? (
//             <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
//               <AreaChart data={weeklyHoursData}>
//                 <defs>
//                   <linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="5%" stopColor={PRIMARY} stopOpacity={0.2} />
//                     <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
//                   </linearGradient>
//                 </defs>
//                 <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
//                 <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
//                 <YAxis tick={{ fontSize: 10 }} width={28} axisLine={false} tickLine={false} />
//                 <Tooltip formatter={(v: number) => [`${v}h`, "Hours"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
//                 <Area type="monotone" dataKey="hours" stroke={PRIMARY} strokeWidth={2} fill="url(#hoursGrad)" dot={false} />
//               </AreaChart>
//             </ResponsiveContainer>
//           ) : (
//             <div className="h-full flex items-center justify-center text-xs text-muted-foreground">No data yet</div>
//           )}
//         </ChartCard>

//         <ChartCard className="lg:col-span-4" eyebrow="Today" title="Status" linkTo="/my-attendance" linkLabel="Open">
//           <div className="space-y-2">
//             {[
//               { label: "Check-in", ok: checkedInToday, val: fmt(todayRecord?.timeArrival) },
//               { label: "Check-out", ok: checkedOutToday, val: fmt(todayRecord?.endingTime) },
//               { label: "Report", ok: !!reportToday, val: reportToday ? "Done" : "Missing" },
//             ].map(row => (
//               <div key={row.label} className="flex items-center justify-between py-1.5 px-2 rounded-lg bg-muted/40 text-[11px]">
//                 <span className="font-medium">{row.label}</span>
//                 <Badge className={`border-0 text-[10px] h-5 ${row.ok ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
//                   {row.ok ? row.val : "Pending"}
//                 </Badge>
//               </div>
//             ))}
//           </div>
//         </ChartCard>

//         <ChartCard className="lg:col-span-5" eyebrow="History" title="Recent Attendance" linkTo="/my-attendance">
//           <div className="space-y-1.5 overflow-y-auto max-h-[140px]">
//             {attendance.slice(0, 5).map((r, i) => (
//               <div key={r.id ?? i} className="flex items-center justify-between py-1.5 px-2 rounded-lg border border-border/50 text-[11px]">
//                 <div>
//                   <p className="font-semibold">{new Date(r.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</p>
//                   <p className="text-muted-foreground">{fmt(r.timeArrival)} → {fmt(r.endingTime)}</p>
//                 </div>
//                 <Badge className="border-0 text-[10px] h-5 bg-primary/10 text-primary">{r.status}</Badge>
//               </div>
//             ))}
//             {attendance.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">No records</p>}
//           </div>
//         </ChartCard>

//         <ChartCard className="lg:col-span-4" eyebrow="Approved" title="Leave by Type" linkTo="/my-leaves">
//           <div className="space-y-2">
//             {leaveByType.length > 0 ? leaveByType.map(l => {
//               const max = Math.max(...leaveByType.map(x => x.count));
//               return (
//                 <div key={l.type}>
//                   <div className="flex justify-between text-[11px] mb-0.5">
//                     <span>{l.type}</span>
//                     <span className="font-semibold text-primary">{l.count}</span>
//                   </div>
//                   <div className="h-1.5 bg-muted rounded-full overflow-hidden">
//                     <div className="h-full rounded-full bg-primary" style={{ width: `${(l.count / max) * 100}%` }} />
//                   </div>
//                 </div>
//               );
//             }) : <p className="text-xs text-muted-foreground">No approved leave</p>}
//             <div className={`${cardPadSm} text-center mt-1`}>
//               <p className="text-lg font-bold">{leaveBalance}</p>
//               <p className="text-[10px] text-muted-foreground">days left</p>
//             </div>
//           </div>
//         </ChartCard>

//         <ChartCard className="lg:col-span-3" eyebrow="Live" title="Alerts">
//           {notifications.length > 0 ? (
//             <div className="space-y-2 overflow-y-auto max-h-[140px]">
//               {notifications.map((a, i) => (
//                 <div key={i} className="flex gap-2 text-[11px]">
//                   <div className="w-1.5 h-1.5 rounded-full mt-1 shrink-0 bg-primary" />
//                   <div className="min-w-0">
//                     <p className="font-semibold truncate">{a.name}</p>
//                     <p className="text-muted-foreground truncate">{a.action}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-4">
//               <CheckCircle className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
//               <p className="text-xs text-muted-foreground">All clear</p>
//             </div>
//           )}
//         </ChartCard>
//       </div>
//     </div>
//   );
// };

// export default MyDashboard;



// src/pages/MyDashboard.tsx — Employee dashboard (matches HR dashboard layout)
import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import {
  CalendarCheck, FileText, Clock,
  Star, CheckCircle, Loader2,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { Link, useNavigate } from "react-router-dom";
import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
import leaveService, { LeaveRequest } from "@/services/leaveService";
import {
  dashboardPage,
  PRIMARY,
  CHART_HEIGHT,
  PageHeader,
  KpiCard,
  ChartCard,
  cardPadSm,
} from "@/components/dashboard/dashboardUi";

interface DailyReport {
  summary: string;
  tasks: string[];
  challenges: string;
  submittedAt: string;
}

const calcDuration = (start?: string, end?: string): number => {
  if (!start || !end) return 0;
  const [h1, m1] = start.split(":").map(Number);
  const [h2, m2] = end.split(":").map(Number);
  return Math.max(0, (h2 * 60 + m2 - (h1 * 60 + m1)) / 60);
};

const getReport = (empId: number, date: string): DailyReport | null => {
  try {
    return JSON.parse(localStorage.getItem(`daily_report_${empId}_${date}`) || "null");
  } catch {
    return null;
  }
};

const fmt = (t?: string) => (t ? t.substring(0, 5) : "—");

const MyDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [todayRecord, setTodayRecord] = useState<AttendanceRecord | null>(null);
  const [loading, setLoading] = useState(true);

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
    } catch {
      /* graceful */
    } finally {
      setLoading(false);
    }
  }, [empId]);

  useEffect(() => {
    load();
  }, [load]);

  const total = attendance.length;
  const present = attendance.filter(r => r.status === "Present").length;
  const late = attendance.filter(r => r.status === "Late").length;
  const attendanceRate = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
  const reportsSubmitted = attendance.filter(r => getReport(Number(empId), r.date) !== null).length;
  const reportRate = total > 0 ? Math.round((reportsSubmitted / total) * 100) : 0;
  
  // ✅ FIX: Only count Annual Leave days towards the 30-day allowance
  const usedLeaveDays = leaves
    .filter(l => l.status === "Approved" && l.leaveType === "Annual")
    .reduce((s, l) => s + (l.totalDays ?? 0), 0);
  
  const pendingLeaves = leaves.filter(l => l.status === "Pending").length;
  const leaveBalance = Math.max(0, 30 - usedLeaveDays);
  
  const overallScore = Math.min(
    10,
    (attendanceRate * 0.4 + reportRate * 0.35 + Math.min(100, attendanceRate) * 0.25) / 10,
  ).toFixed(1);

  const weeklyHoursData = (() => {
    const recent = attendance.slice(0, 7).reverse();
    return recent.map(r => ({
      day: new Date(r.date).toLocaleDateString("en-GB", { weekday: "short" }),
      hours: Math.round(calcDuration(r.timeArrival, r.endingTime) * 10) / 10,
    }));
  })();

  const leaveByType = (() => {
    const map: Record<string, number> = {};
    leaves.filter(l => l.status === "Approved").forEach(l => {
      const t = l.leaveType || "Other";
      map[t] = (map[t] || 0) + 1;
    });
    return Object.entries(map).map(([type, count]) => ({ type, count, color: PRIMARY }));
  })();

  const checkedInToday = !!todayRecord?.timeArrival;
  const checkedOutToday = !!todayRecord?.endingTime;
  const reportToday = getReport(Number(empId), today);

  const notifications = [
    ...(pendingLeaves > 0
      ? [{ name: "Leave request", action: `${pendingLeaves} pending approval`, time: "Pending", type: "leave" as const }]
      : []),
    ...(!checkedInToday
      ? [{ name: "Attendance", action: "Not checked in today", time: "Today", type: "attendance" as const }]
      : []),
    ...(checkedInToday && !checkedOutToday && !reportToday
      ? [{ name: "Daily report", action: "Submit before check-out", time: "Required", type: "attendance" as const }]
      : []),
    ...attendance.slice(0, 3).map(r => ({
      name: new Date(r.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
      action: `${fmt(r.timeArrival)} → ${fmt(r.endingTime)} · ${r.status}`,
      time: getReport(Number(empId), r.date) ? "Report filed" : "No report",
      type: "employee" as const,
    })),
  ].slice(0, 5);

  const firstName = user?.name?.split(" ")[0] || "there";
  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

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
    <div className={dashboardPage}>
      <PageHeader
        title="My Dashboard"
        subtitle={`Welcome back, ${firstName} · ${todayLabel}`}
        action={
          <Link
            to="/my-attendance"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold shadow-sm"
            style={{ background: PRIMARY }}
          >
            <CalendarCheck className="w-3.5 h-3.5" /> Check In
          </Link>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0">
        <KpiCard label="Attendance Rate" value={`${attendanceRate}%`} hint={`${present + late}/${total} days`} icon={<CalendarCheck className="w-4 h-4" />} onClick={() => navigate("/my-reports")} />
        <KpiCard label="Leave Balance" value={`${leaveBalance}d`} hint={`${usedLeaveDays}/30 Annual Leave used`} icon={<Clock className="w-4 h-4" />} color="#f59f00" onClick={() => navigate("/my-leaves")} />
        <KpiCard label="Performance" value={`${overallScore}/10`} hint="Attendance & reports" icon={<Star className="w-4 h-4" />} color="#4c6ef5" onClick={() => navigate("/my-performance")} />
        <KpiCard label="Reports Filed" value={String(reportsSubmitted)} hint={`${reportRate}% done`} icon={<FileText className="w-4 h-4" />} color="#0ca678" onClick={() => navigate("/my-reports")} />
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3">
        <ChartCard className="lg:col-span-8" eyebrow="Recent" title="Work Hours" linkTo="/my-reports" linkLabel="View All">
          {weeklyHoursData.length > 0 ? (
            <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
              <AreaChart data={weeklyHoursData}>
                <defs>
                  <linearGradient id="hoursGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={PRIMARY} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10 }} width={28} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v: number) => [`${v}h`, "Hours"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                <Area type="monotone" dataKey="hours" stroke={PRIMARY} strokeWidth={2} fill="url(#hoursGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-xs text-muted-foreground">No data yet</div>
          )}
        </ChartCard>

        <ChartCard className="lg:col-span-4" eyebrow="Today" title="Status" linkTo="/my-attendance" linkLabel="Open">
          <div className="space-y-2">
            {[
              { label: "Check-in", ok: checkedInToday, val: fmt(todayRecord?.timeArrival) },
              { label: "Check-out", ok: checkedOutToday, val: fmt(todayRecord?.endingTime) },
              { label: "Report", ok: !!reportToday, val: reportToday ? "Done" : "Missing" },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between py-1.5 px-2 rounded-lg bg-muted/40 text-[11px]">
                <span className="font-medium">{row.label}</span>
                <Badge className={`border-0 text-[10px] h-5 ${row.ok ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                  {row.ok ? row.val : "Pending"}
                </Badge>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard className="lg:col-span-5" eyebrow="History" title="Recent Attendance" linkTo="/my-attendance">
          <div className="space-y-1.5 overflow-y-auto max-h-[140px]">
            {attendance.slice(0, 5).map((r, i) => (
              <div key={r.id ?? i} className="flex items-center justify-between py-1.5 px-2 rounded-lg border border-border/50 text-[11px]">
                <div>
                  <p className="font-semibold">{new Date(r.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</p>
                  <p className="text-muted-foreground">{fmt(r.timeArrival)} → {fmt(r.endingTime)}</p>
                </div>
                <Badge className="border-0 text-[10px] h-5 bg-primary/10 text-primary">{r.status}</Badge>
              </div>
            ))}
            {attendance.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">No records</p>}
          </div>
        </ChartCard>

        <ChartCard className="lg:col-span-4" eyebrow="Approved" title="Leave by Type" linkTo="/my-leaves">
          <div className="space-y-2">
            {leaveByType.length > 0 ? leaveByType.map(l => {
              const max = Math.max(...leaveByType.map(x => x.count));
              return (
                <div key={l.type}>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span>{l.type}</span>
                    <span className="font-semibold text-primary">{l.count}</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(l.count / max) * 100}%` }} />
                  </div>
                </div>
              );
            }) : <p className="text-xs text-muted-foreground">No approved leave</p>}
            <div className={`${cardPadSm} text-center mt-1`}>
              <p className="text-lg font-bold">{leaveBalance}</p>
              <p className="text-[10px] text-muted-foreground">Annual Leave days left</p>
            </div>
          </div>
        </ChartCard>

        <ChartCard className="lg:col-span-3" eyebrow="Live" title="Alerts">
          {notifications.length > 0 ? (
            <div className="space-y-2 overflow-y-auto max-h-[140px]">
              {notifications.map((a, i) => (
                <div key={i} className="flex gap-2 text-[11px]">
                  <div className="w-1.5 h-1.5 rounded-full mt-1 shrink-0 bg-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{a.name}</p>
                    <p className="text-muted-foreground truncate">{a.action}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <CheckCircle className="w-6 h-6 text-emerald-500 mx-auto mb-1" />
              <p className="text-xs text-muted-foreground">All clear</p>
            </div>
          )}
        </ChartCard>
      </div>
    </div>
  );
};

export default MyDashboard;