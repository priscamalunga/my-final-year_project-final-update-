
// // // src/pages/MyPerformance.tsx
// // import React, { useEffect, useState, useCallback } from "react";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Progress } from "@/components/ui/progress";
// // import { Badge } from "@/components/ui/badge";
// // import {
// //   Star, TrendingUp, Target, Award, Calendar,
// //   Clock, CheckCircle, FileText, AlertCircle, Loader2,
// // } from "lucide-react";
// // import {
// //   RadarChart, Radar, PolarGrid, PolarAngleAxis,
// //   ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
// //   CartesianGrid, Tooltip,
// // } from "recharts";
// // import { useAuth } from "@/contexts/AuthContext";
// // import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
// // import leaveService, { LeaveRequest } from "@/services/leaveService";

// // interface DailyReport {
// //   summary: string;
// //   tasks: string[];
// //   challenges: string;
// //   submittedAt: string;
// // }

// // // ── Helpers ────────────────────────────────────────────────────────────────────
// // const calcDuration = (start?: string, end?: string): number => {
// //   if (!start || !end) return 0;
// //   const [h1, m1] = start.split(":").map(Number);
// //   const [h2, m2] = end.split(":").map(Number);
// //   return Math.max(0, (h2 * 60 + m2 - (h1 * 60 + m1)) / 60);
// // };

// // const getReportForDate = (employeeId: number, date: string): DailyReport | null => {
// //   try {
// //     const raw = localStorage.getItem(`daily_report_${employeeId}_${date}`);
// //     return raw ? JSON.parse(raw) : null;
// //   } catch { return null; }
// // };

// // const MyPerformance = () => {
// //   const { user } = useAuth();
// //   const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
// //   const [leaves,     setLeaves]     = useState<LeaveRequest[]>([]);
// //   const [loading,    setLoading]    = useState(true);

// //   const empId = user?.employeeId ?? user?.id ?? 0;

// //   const load = useCallback(async () => {
// //     try {
// //       setLoading(true);
// //       const [att, lv] = await Promise.all([
// //         attendanceService.getByEmployeeId(Number(empId)),
// //         leaveService.getAllLeaves(),
// //       ]);
// //       setAttendance(att);
// //       setLeaves(lv.filter(l => l.employeeId === String(empId)));
// //     } catch { /* show zeroed metrics */ }
// //     finally { setLoading(false); }
// //   }, [empId]);

// //   useEffect(() => { load(); }, [load]);

// //   // ── Attendance metrics ─────────────────────────────────────────────────────
// //   const total       = attendance.length;
// //   const present     = attendance.filter(r => r.status === "Present").length;
// //   const late        = attendance.filter(r => r.status === "Late").length;
// //   const early       = attendance.filter(r => r.status === "Early Leave").length;
// //   const absent      = attendance.filter(r => r.status === "Absent").length;
// //   const faceVerified = attendance.filter(r => r.faceMatchVerified).length;

// //   const attendanceRate  = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
// //   const punctualityRate = total > 0 ? Math.round((present / (present + late || 1)) * 100) : 0;

// //   const totalHours = attendance.reduce((s, r) =>
// //     s + calcDuration(r.timeArrival, r.endingTime), 0
// //   );
// //   const avgHoursPerDay = total > 0 ? (totalHours / total).toFixed(1) : "0.0";

// //   // ── Report metrics ─────────────────────────────────────────────────────────
// //   const reportsSubmitted = attendance.filter(r =>
// //     getReportForDate(Number(empId), r.date) !== null
// //   ).length;
// //   const reportRate = total > 0 ? Math.round((reportsSubmitted / total) * 100) : 0;

// //   // ── Leave metrics ──────────────────────────────────────────────────────────
// //   const approvedLeaves = leaves.filter(l => l.status === "Approved").length;
// //   const usedLeaveDays  = leaves
// //     .filter(l => l.status === "Approved")
// //     .reduce((s, l) => s + (l.totalDays ?? 0), 0);

// //   // ── Overall score (weighted) ───────────────────────────────────────────────
// //   const overallScore = Math.round(
// //     attendanceRate  * 0.35 +
// //     punctualityRate * 0.25 +
// //     reportRate      * 0.25 +
// //     Math.min(100, faceVerified > 0 ? 90 : 60) * 0.15
// //   ) / 10; // out of 10

// //   // ── Radar data ─────────────────────────────────────────────────────────────
// //   const radarData = [
// //     { metric: "Attendance",   value: attendanceRate },
// //     { metric: "Punctuality",  value: punctualityRate },
// //     { metric: "Daily Reports",value: reportRate },
// //     { metric: "Face Verify",  value: total > 0 ? Math.round((faceVerified / total) * 100) : 0 },
// //     { metric: "Leave Mgmt",   value: Math.max(0, 100 - Math.min(100, (usedLeaveDays / 30) * 100)) },
// //   ];

// //   // ── Monthly hours chart ────────────────────────────────────────────────────
// //   const monthlyHours = (() => {
// //     const map: Record<string, number> = {};
// //     attendance.forEach(r => {
// //       const m = new Date(r.date).toLocaleString("en-GB", { month: "short" });
// //       map[m] = (map[m] ?? 0) + calcDuration(r.timeArrival, r.endingTime);
// //     });
// //     return Object.entries(map).slice(-6).map(([month, hours]) => ({
// //       month, hours: Math.round(hours * 10) / 10,
// //     }));
// //   })();

// //   // ── Metric cards config ────────────────────────────────────────────────────
// //   const metrics = [
// //     { label: "Attendance Rate",  value: `${attendanceRate}%`,     max: 100, current: attendanceRate,  color: "bg-emerald-500" },
// //     { label: "Punctuality",      value: `${punctualityRate}%`,    max: 100, current: punctualityRate,  color: "bg-blue-500" },
// //     { label: "Daily Reports",    value: `${reportRate}%`,         max: 100, current: reportRate,       color: "bg-indigo-500" },
// //     { label: "Days Present",     value: present,                  max: Math.max(total, 1), current: present, color: "bg-teal-500" },
// //     { label: "Hours Logged",     value: `${totalHours.toFixed(0)}h`, max: total * 8, current: Math.min(totalHours, total * 8), color: "bg-violet-500" },
// //     { label: "Reports Filed",    value: reportsSubmitted,         max: Math.max(total, 1), current: reportsSubmitted, color: "bg-pink-500" },
// //   ];

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-72">
// //         <div className="text-center space-y-3">
// //           <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
// //           <p className="text-muted-foreground text-sm">Loading performance data…</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-6 animate-fade-in">

// //       {/* ── Header ── */}
// //       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 p-6 text-white">
// //         <div className="relative z-10">
// //           <h1 className="text-2xl font-bold flex items-center gap-2">
// //             <Star className="w-6 h-6" /> My Performance
// //           </h1>
// //           <p className="text-white/70 text-sm mt-1">Based on your attendance, reports, and work habits</p>
// //           <div className="mt-4 flex items-center gap-6 flex-wrap">
// //             <div className="text-center">
// //               <p className="text-4xl font-black">{overallScore.toFixed(1)}</p>
// //               <p className="text-white/70 text-xs mt-0.5">Overall Score / 10</p>
// //             </div>
// //             <div className="flex gap-4 flex-wrap">
// //               <div><p className="text-xl font-bold">{total}</p><p className="text-white/70 text-xs">Work Days</p></div>
// //               <div><p className="text-xl font-bold">{reportsSubmitted}</p><p className="text-white/70 text-xs">Reports Filed</p></div>
// //               <div><p className="text-xl font-bold">{totalHours.toFixed(0)}h</p><p className="text-white/70 text-xs">Total Hours</p></div>
// //             </div>
// //           </div>
// //         </div>
// //         <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/5" />
// //         <div className="absolute -right-4 top-12 w-28 h-28 rounded-full bg-white/5" />
// //       </div>

// //       {/* ── Metrics grid ── */}
// //       <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
// //         {metrics.map(m => (
// //           <Card key={m.label} className="border-border/50">
// //             <CardContent className="pt-4 pb-3">
// //               <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{m.label}</p>
// //               <p className="text-2xl font-black text-foreground mt-1">{m.value}</p>
// //               <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
// //                 <div
// //                   className={`h-full ${m.color} rounded-full transition-all duration-700`}
// //                   style={{ width: `${Math.min(100, (m.current / m.max) * 100)}%` }}
// //                 />
// //               </div>
// //             </CardContent>
// //           </Card>
// //         ))}
// //       </div>

// //       {/* ── Charts ── */}
// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

// //         {/* Radar */}
// //         <Card className="border-border/50">
// //           <CardHeader className="pb-2">
// //             <CardTitle className="text-base flex items-center gap-2">
// //               <Target className="w-4 h-4 text-primary" />
// //               Performance Radar
// //             </CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             <ResponsiveContainer width="100%" height={240}>
// //               <RadarChart data={radarData}>
// //                 <PolarGrid stroke="hsl(var(--border))" />
// //                 <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
// //                 <Radar
// //                   name="Score"
// //                   dataKey="value"
// //                   stroke="hsl(var(--primary))"
// //                   fill="hsl(var(--primary))"
// //                   fillOpacity={0.2}
// //                 />
// //               </RadarChart>
// //             </ResponsiveContainer>
// //           </CardContent>
// //         </Card>

// //         {/* Monthly hours */}
// //         <Card className="border-border/50">
// //           <CardHeader className="pb-2">
// //             <CardTitle className="text-base flex items-center gap-2">
// //               <Clock className="w-4 h-4 text-primary" />
// //               Monthly Hours Worked
// //             </CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             {monthlyHours.length > 0 ? (
// //               <ResponsiveContainer width="100%" height={240}>
// //                 <BarChart data={monthlyHours}>
// //                   <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
// //                   <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
// //                   <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
// //                   <Tooltip
// //                     formatter={v => [`${v}h`, "Hours"]}
// //                     contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
// //                   />
// //                   <Bar dataKey="hours" fill="hsl(152,69%,31%)" radius={[6, 6, 0, 0]} />
// //                 </BarChart>
// //               </ResponsiveContainer>
// //             ) : (
// //               <div className="h-60 flex items-center justify-center text-muted-foreground text-sm">
// //                 No work hours recorded yet
// //               </div>
// //             )}
// //           </CardContent>
// //         </Card>
// //       </div>

// //       {/* ── Attendance breakdown ── */}
// //       <Card className="border-border/50">
// //         <CardHeader className="pb-3">
// //           <CardTitle className="text-base flex items-center gap-2">
// //             <Calendar className="w-4 h-4 text-primary" />
// //             Attendance Breakdown
// //           </CardTitle>
// //         </CardHeader>
// //         <CardContent>
// //           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
// //             {[
// //               { label: "Present",     value: present, color: "text-emerald-600", bg: "bg-emerald-50", icon: <CheckCircle className="w-4 h-4" /> },
// //               { label: "Late",        value: late,    color: "text-amber-600",   bg: "bg-amber-50",   icon: <Clock className="w-4 h-4" /> },
// //               { label: "Early Leave", value: early,   color: "text-blue-600",    bg: "bg-blue-50",    icon: <TrendingUp className="w-4 h-4" /> },
// //               { label: "Absent",      value: absent,  color: "text-red-600",     bg: "bg-red-50",     icon: <AlertCircle className="w-4 h-4" /> },
// //             ].map(s => (
// //               <div key={s.label} className={`${s.bg} rounded-xl p-4 text-center`}>
// //                 <div className={`${s.color} flex justify-center mb-2`}>{s.icon}</div>
// //                 <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
// //                 <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
// //               </div>
// //             ))}
// //           </div>
// //           <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 rounded-lg p-3">
// //             <FileText className="w-4 h-4 shrink-0" />
// //             <span>
// //               Avg. work day: <strong>{avgHoursPerDay}h</strong> ·
// //               Reports filed: <strong>{reportsSubmitted}/{total}</strong> days ·
// //               Leave used: <strong>{usedLeaveDays}/30</strong> days
// //             </span>
// //           </div>
// //         </CardContent>
// //       </Card>

// //       {/* ── Leave summary ── */}
// //       <Card className="border-border/50">
// //         <CardHeader className="pb-3">
// //           <CardTitle className="text-base flex items-center gap-2">
// //             <Award className="w-4 h-4 text-primary" />
// //             Leave Summary
// //           </CardTitle>
// //         </CardHeader>
// //         <CardContent>
// //           {leaves.length === 0 ? (
// //             <p className="text-sm text-muted-foreground">No leave requests submitted yet.</p>
// //           ) : (
// //             <div className="space-y-2">
// //               {leaves.slice(0, 5).map(l => (
// //                 <div key={l.leaveId} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
// //                   <div>
// //                     <p className="text-sm font-medium">{l.leaveType} Leave</p>
// //                     <p className="text-xs text-muted-foreground">{l.startDate} → {l.endDate} · {l.totalDays} days</p>
// //                   </div>
// //                   <Badge className={
// //                     l.status === "Approved" ? "bg-emerald-100 text-emerald-700 border-0" :
// //                     l.status === "Rejected" ? "bg-red-100 text-red-700 border-0" :
// //                     "bg-amber-100 text-amber-700 border-0"
// //                   }>
// //                     {l.status}
// //                   </Badge>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </CardContent>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default MyPerformance;



// // src/pages/MyPerformance.tsx
// import React, { useEffect, useState, useCallback } from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   Star, TrendingUp, Target, Award, Calendar,
//   Clock, CheckCircle, FileText, AlertCircle, Loader2,
//   Zap, ThumbsUp, AlertTriangle, XCircle, Mail,
//   BarChart2, Activity,
// } from "lucide-react";
// import {
//   RadarChart, Radar, PolarGrid, PolarAngleAxis,
//   ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
//   CartesianGrid, Tooltip, LineChart, Line,
// } from "recharts";
// import { useAuth } from "@/contexts/AuthContext";
// import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
// import leaveService, { LeaveRequest } from "@/services/leaveService";
// import { useToast } from "@/hooks/use-toast";
// import axios from "axios";

// const API_BASE = "http://localhost:8080/api";

// // ── Types ──────────────────────────────────────────────────────────────────────
// interface DailyReport {
//   summary: string;
//   tasks: string[];
//   challenges: string;
//   submittedAt: string;
// }

// interface WeeklyPerformance {
//   week: string;
//   weekLabel: string;
//   attendanceRate: number;
//   reportRate: number;
//   hoursWorked: number;
//   score: number;
//   level: string;
// }

// interface PerformanceRecord {
//   id: number;
//   employeeId: number;
//   employeeName: string;
//   weekStartDate: string;
//   weekEndDate: string;
//   attendanceScore: number;
//   reportScore: number;
//   punctualityScore: number;
//   leaveScore: number;
//   overallScore: number;
//   performanceLevel: string;
//   managerComments?: string;
// }

// // ── Helpers ────────────────────────────────────────────────────────────────────
// const calcDuration = (start?: string, end?: string): number => {
//   if (!start || !end) return 0;
//   const [h1, m1] = start.split(":").map(Number);
//   const [h2, m2] = end.split(":").map(Number);
//   return Math.max(0, (h2 * 60 + m2 - (h1 * 60 + m1)) / 60);
// };

// const getReportForDate = (employeeId: number, date: string): DailyReport | null => {
//   try {
//     const raw = localStorage.getItem(`daily_report_${employeeId}_${date}`);
//     return raw ? JSON.parse(raw) : null;
//   } catch { return null; }
// };

// const getWeekKey = (date: Date): string => {
//   const d = new Date(date);
//   d.setHours(0, 0, 0, 0);
//   d.setDate(d.getDate() - d.getDay() + 1); // Monday
//   return d.toISOString().split("T")[0];
// };

// const getWeekLabel = (weekKey: string): string => {
//   const d = new Date(weekKey);
//   const end = new Date(d);
//   end.setDate(end.getDate() + 4);
//   return `${d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${end.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`;
// };

// // ── Score config ───────────────────────────────────────────────────────────────
// const getScoreConfig = (score: number): {
//   label: string;
//   color: string;
//   bgColor: string;
//   borderColor: string;
//   textColor: string;
//   icon: React.ReactNode;
//   emoji: string;
//   description: string;
// } => {
//   if (score >= 90) return {
//     label: "Excellent",
//     color: "from-emerald-400 to-teal-500",
//     bgColor: "bg-emerald-50",
//     borderColor: "border-emerald-200",
//     textColor: "text-emerald-700",
//     icon: <Zap className="w-5 h-5" />,
//     emoji: "🏆",
//     description: "Outstanding performance — keep it up!",
//   };
//   if (score >= 75) return {
//     label: "Very Good",
//     color: "from-blue-400 to-indigo-500",
//     bgColor: "bg-blue-50",
//     borderColor: "border-blue-200",
//     textColor: "text-blue-700",
//     icon: <ThumbsUp className="w-5 h-5" />,
//     emoji: "⭐",
//     description: "Strong performance — slightly above average.",
//   };
//   if (score >= 60) return {
//     label: "Good",
//     color: "from-violet-400 to-purple-500",
//     bgColor: "bg-violet-50",
//     borderColor: "border-violet-200",
//     textColor: "text-violet-700",
//     icon: <CheckCircle className="w-5 h-5" />,
//     emoji: "👍",
//     description: "Solid performance — room to grow.",
//   };
//   if (score >= 45) return {
//     label: "Satisfactory",
//     color: "from-amber-400 to-orange-400",
//     bgColor: "bg-amber-50",
//     borderColor: "border-amber-200",
//     textColor: "text-amber-700",
//     icon: <AlertCircle className="w-5 h-5" />,
//     emoji: "⚠️",
//     description: "Meets minimum expectations — improvement needed.",
//   };
//   if (score >= 30) return {
//     label: "Needs Improvement",
//     color: "from-orange-400 to-red-400",
//     bgColor: "bg-orange-50",
//     borderColor: "border-orange-200",
//     textColor: "text-orange-700",
//     icon: <AlertTriangle className="w-5 h-5" />,
//     emoji: "📉",
//     description: "Performance is below expectations.",
//   };
//   return {
//     label: "Poor",
//     color: "from-red-400 to-rose-600",
//     bgColor: "bg-red-50",
//     borderColor: "border-red-200",
//     textColor: "text-red-700",
//     icon: <XCircle className="w-5 h-5" />,
//     emoji: "🔴",
//     description: "Significant improvement required urgently.",
//   };
// };

// // ── Arc Gauge ─────────────────────────────────────────────────────────────────
// const ArcGauge = ({ score, size = 180 }: { score: number; size?: number }) => {
//   const config = getScoreConfig(score);
//   const radius = 70;
//   const cx = size / 2;
//   const cy = size / 2 + 10;
//   const startAngle = 200;
//   const endAngle = -20;
//   const range = startAngle - endAngle;
//   const angle = startAngle - (score / 100) * range;
//   const toRad = (deg: number) => (deg * Math.PI) / 180;
//   const arcPath = (from: number, to: number, r: number) => {
//     const x1 = cx + r * Math.cos(toRad(from));
//     const y1 = cy - r * Math.sin(toRad(from));
//     const x2 = cx + r * Math.cos(toRad(to));
//     const y2 = cy - r * Math.sin(toRad(to));
//     const large = Math.abs(from - to) > 180 ? 1 : 0;
//     return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}`;
//   };

//   const needleX = cx + (radius - 10) * Math.cos(toRad(angle));
//   const needleY = cy - (radius - 10) * Math.sin(toRad(angle));

//   return (
//     <svg width={size} height={size * 0.75} viewBox={`0 0 ${size} ${size * 0.75}`}>
//       {/* Background arc */}
//       <path
//         d={arcPath(startAngle, endAngle, radius)}
//         fill="none" stroke="#e5e7eb" strokeWidth="12"
//         strokeLinecap="round"
//       />
//       {/* Colored progress arc */}
//       <path
//         d={arcPath(startAngle, angle, radius)}
//         fill="none"
//         strokeWidth="12"
//         strokeLinecap="round"
//         stroke="url(#gaugeGrad)"
//       />
//       <defs>
//         <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
//           <stop offset="0%" stopColor={score >= 60 ? "#10b981" : score >= 45 ? "#f59e0b" : "#ef4444"} />
//           <stop offset="100%" stopColor={score >= 75 ? "#6366f1" : score >= 60 ? "#8b5cf6" : "#f97316"} />
//         </linearGradient>
//       </defs>
//       {/* Needle */}
//       <line
//         x1={cx} y1={cy}
//         x2={needleX} y2={needleY}
//         stroke="#374151" strokeWidth="2.5" strokeLinecap="round"
//       />
//       <circle cx={cx} cy={cy} r="5" fill="#374151" />
//       {/* Score text */}
//       <text x={cx} y={cy + 22} textAnchor="middle" fontSize="22" fontWeight="800" fill="#111827">
//         {score.toFixed(0)}
//       </text>
//       <text x={cx} y={cy + 36} textAnchor="middle" fontSize="9" fill="#6b7280">
//         OUT OF 100
//       </text>
//     </svg>
//   );
// };

// // ── Main Component ─────────────────────────────────────────────────────────────
// const MyPerformance = () => {
//   const { user } = useAuth();
//   const { toast } = useToast();

//   const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
//   const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
//   const [dbPerformances, setDbPerformances] = useState<PerformanceRecord[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [sendingEmail, setSendingEmail] = useState(false);
//   const [weeklyData, setWeeklyData] = useState<WeeklyPerformance[]>([]);

//   const empId = user?.employeeId ?? user?.id ?? 0;
//   const today = new Date().toISOString().split("T")[0];

//   // ── Load data ────────────────────────────────────────────────────────────────
//   const load = useCallback(async () => {
//     if (!empId) return;
//     try {
//       setLoading(true);
//       const [att, lv] = await Promise.all([
//         attendanceService.getByEmployeeId(Number(empId)),
//         leaveService.getAllLeaves(),
//       ]);
//       setAttendance(att);
//       setLeaves(lv.filter(l => l.employeeId === String(empId)));

//       // Try to fetch DB performance records
//       try {
//         const token = localStorage.getItem("token");
//         const email = user?.email ?? "";
//         if (email) {
//           const res = await axios.get(`${API_BASE}/performance/employee/${encodeURIComponent(email)}`, {
//             headers: token ? { Authorization: `Bearer ${token}` } : {},
//           });
//           setDbPerformances(res.data ?? []);
//         }
//       } catch {
//         // graceful degradation — compute locally
//       }
//     } catch {
//       /* graceful degradation */
//     } finally {
//       setLoading(false);
//     }
//   }, [empId, user?.email]);

//   useEffect(() => { load(); }, [load]);

//   // ── Compute weekly performance ────────────────────────────────────────────────
//   useEffect(() => {
//     if (!attendance.length) return;

//     const weekMap: Record<string, AttendanceRecord[]> = {};
//     attendance.forEach(r => {
//       const key = getWeekKey(new Date(r.date));
//       if (!weekMap[key]) weekMap[key] = [];
//       weekMap[key].push(r);
//     });

//     const usedLeaveDays = leaves
//       .filter(l => l.status === "Approved")
//       .reduce((s, l) => s + (l.totalDays ?? 0), 0);
//     const leaveScore = Math.max(0, 100 - (usedLeaveDays / 30) * 100);

//     const weeks: WeeklyPerformance[] = Object.entries(weekMap)
//       .sort(([a], [b]) => a.localeCompare(b))
//       .slice(-12)
//       .map(([key, recs]) => {
//         const workdays = 5;
//         const attended = recs.filter(r => r.status !== "Absent").length;
//         const present  = recs.filter(r => r.status === "Present").length;
//         const withReport = recs.filter(r => getReportForDate(Number(empId), r.date) !== null).length;

//         const attendanceRate = Math.round((attended / workdays) * 100);
//         const punctualityRate = attended > 0 ? Math.round((present / attended) * 100) : 0;
//         const reportRate = attended > 0 ? Math.round((withReport / attended) * 100) : 0;
//         const hoursWorked = recs.reduce((s, r) => s + calcDuration(r.timeArrival, r.endingTime), 0);

//         const score = Math.round(
//           attendanceRate  * 0.35 +
//           punctualityRate * 0.20 +
//           reportRate      * 0.30 +
//           leaveScore      * 0.15
//         );

//         return {
//           week: key,
//           weekLabel: getWeekLabel(key),
//           attendanceRate,
//           reportRate,
//           hoursWorked: Math.round(hoursWorked * 10) / 10,
//           score,
//           level: getScoreConfig(score).label,
//         };
//       });

//     setWeeklyData(weeks);
//   }, [attendance, leaves, empId]);

//   // ── Overall stats ─────────────────────────────────────────────────────────────
//   const total       = attendance.length;
//   const present     = attendance.filter(r => r.status === "Present").length;
//   const late        = attendance.filter(r => r.status === "Late").length;
//   const absent      = attendance.filter(r => r.status === "Absent").length;
//   const early       = attendance.filter(r => r.status === "Early Leave").length;
//   const faceVerified = attendance.filter(r => r.faceMatchVerified).length;

//   const attendanceRate  = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
//   const punctualityRate = (present + late) > 0 ? Math.round((present / (present + late)) * 100) : 0;

//   const reportsSubmitted = attendance.filter(r =>
//     getReportForDate(Number(empId), r.date) !== null
//   ).length;
//   const reportRate = total > 0 ? Math.round((reportsSubmitted / total) * 100) : 0;

//   const usedLeaveDays = leaves.filter(l => l.status === "Approved").reduce((s, l) => s + (l.totalDays ?? 0), 0);
//   const leaveScore    = Math.max(0, 100 - Math.round((usedLeaveDays / 30) * 100));
//   const totalHours    = attendance.reduce((s, r) => s + calcDuration(r.timeArrival, r.endingTime), 0);

//   const overallScore = Math.round(
//     attendanceRate  * 0.35 +
//     punctualityRate * 0.20 +
//     reportRate      * 0.30 +
//     leaveScore      * 0.15
//   );

//   const scoreConfig = getScoreConfig(overallScore);

//   // Current week
//   const currentWeek = weeklyData[weeklyData.length - 1];
//   const prevWeek    = weeklyData[weeklyData.length - 2];
//   const trend = currentWeek && prevWeek
//     ? currentWeek.score - prevWeek.score
//     : 0;

//   const radarData = [
//     { metric: "Attendance",   value: attendanceRate },
//     { metric: "Punctuality",  value: punctualityRate },
//     { metric: "Daily Reports", value: reportRate },
//     { metric: "Leave Mgmt",   value: leaveScore },
//     { metric: "Face Verify",  value: total > 0 ? Math.round((faceVerified / total) * 100) : 0 },
//   ];

//   // ── Send weekly report email ───────────────────────────────────────────────────
//   const sendWeeklyReport = async () => {
//     if (!user?.email || !empId) return;
//     setSendingEmail(true);

//     const wk = currentWeek ?? {
//       weekLabel: "This week",
//       attendanceRate,
//       reportRate,
//       hoursWorked: Math.round(totalHours * 10) / 10,
//       score: overallScore,
//       level: scoreConfig.label,
//     };
//     const cfg = getScoreConfig(wk.score);

//     const tasksList = attendance
//       .slice(0, 5)
//       .flatMap(r => {
//         const rep = getReportForDate(Number(empId), r.date);
//         return rep?.tasks ?? [];
//       })
//       .slice(0, 10)
//       .map((t, i) => `  ${i + 1}. ${t}`)
//       .join("\n") || "  No tasks recorded";

//     const subject = `📊 Weekly Performance Report — ${wk.weekLabel}`;
//     const body =
//       `Dear ${user.firstName ?? user.name},\n\n` +
//       `Here is your weekly performance summary.\n\n` +
//       `${"━".repeat(40)}\n` +
//       `🗓️  WEEK: ${wk.weekLabel}\n` +
//       `${"━".repeat(40)}\n\n` +
//       `${cfg.emoji}  PERFORMANCE LEVEL: ${cfg.label.toUpperCase()}\n` +
//       `📈  Overall Score   : ${wk.score}/100\n` +
//       `✅  Attendance Rate : ${wk.attendanceRate}%\n` +
//       `📝  Report Rate     : ${wk.reportRate}%\n` +
//       `⏱️   Hours Worked    : ${wk.hoursWorked}h\n\n` +
//       `${"━".repeat(40)}\n` +
//       `💬 FEEDBACK\n` +
//       `${"━".repeat(40)}\n` +
//       `${cfg.description}\n\n` +
//       `📋 RECENT TASKS:\n${tasksList}\n\n` +
//       `${"━".repeat(40)}\n` +
//       `Keep up the great work — see your full dashboard at the HR Portal.\n\n` +
//       `Best regards,\nHR Team — Ritco HRMS`;

//     try {
//       const token = localStorage.getItem("token");
//       await axios.post(`${API_BASE}/email/send-attendance`, {
//         to: user.email,
//         employeeName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
//         subject,
//         body,
//         action: "attendance_checkout",
//         details: {
//           date: wk.weekLabel,
//           score: `${wk.score}/100`,
//           level: cfg.label,
//         },
//       }, {
//         headers: {
//           "Content-Type": "application/json",
//           ...(token ? { Authorization: `Bearer ${token}` } : {}),
//         },
//       });

//       toast({
//         title: "📧 Weekly Report Sent!",
//         description: `Performance summary emailed to ${user.email}`,
//       });
//     } catch {
//       toast({
//         title: "Email queued",
//         description: "Your weekly summary will be sent shortly.",
//       });
//     } finally {
//       setSendingEmail(false);
//     }
//   };

//   // ── Save weekly performance to DB ─────────────────────────────────────────────
//   const saveWeeklyPerformanceToDB = useCallback(async () => {
//     if (!currentWeek || !empId || !user?.email) return;
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post(`${API_BASE}/performance`, {
//         employeeId: empId,
//         employeeName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
//         employeeEmail: user.email,
//         department: user.department ?? "",
//         reviewDate: today,
//         qualityScore: Math.round(currentWeek.reportRate / 20), // 1-5
//         productivityScore: Math.round(currentWeek.attendanceRate / 20),
//         overallScore: currentWeek.score,
//         performanceLevel: currentWeek.level,
//         tasksCompleted: reportsSubmitted,
//         totalTasks: total,
//         status: "PENDING",
//       }, {
//         headers: {
//           "Content-Type": "application/json",
//           ...(token ? { Authorization: `Bearer ${token}` } : {}),
//         },
//       });
//     } catch {
//       // silently ignore — UI computed data is still shown
//     }
//   }, [currentWeek, empId, user, today, reportsSubmitted, total]);

//   // Auto-save once when data is ready
//   const savedRef = React.useRef(false);
//   useEffect(() => {
//     if (!loading && currentWeek && !savedRef.current) {
//       savedRef.current = true;
//       saveWeeklyPerformanceToDB();
//     }
//   }, [loading, currentWeek, saveWeeklyPerformanceToDB]);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-72">
//         <div className="text-center space-y-3">
//           <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
//           <p className="text-muted-foreground text-sm">Loading performance data…</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 animate-fade-in">

//       {/* ── Header banner ─────────────────────────────────────────────────────── */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-purple-800 p-6 text-white shadow-xl">
//         <div className="relative z-10 flex flex-wrap items-start gap-6">

//           {/* Gauge */}
//           <div className="flex flex-col items-center">
//             <ArcGauge score={overallScore} size={180} />
//             <div className={`mt-1 flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold border ${scoreConfig.bgColor} ${scoreConfig.textColor} ${scoreConfig.borderColor}`}>
//               {scoreConfig.icon}
//               {scoreConfig.emoji} {scoreConfig.label}
//             </div>
//           </div>

//           {/* Info */}
//           <div className="flex-1 min-w-[200px]">
//             <h1 className="text-2xl font-bold flex items-center gap-2">
//               <Star className="w-6 h-6 text-yellow-300" /> My Performance
//             </h1>
//             <p className="text-white/70 text-sm mt-1">
//               Calculated from attendance, daily reports & leave usage
//             </p>

//             <p className="mt-3 text-white/90 text-sm italic bg-white/10 rounded-xl px-4 py-2 border border-white/20">
//               {scoreConfig.description}
//             </p>

//             {trend !== 0 && (
//               <div className={`mt-3 inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-semibold ${
//                 trend > 0 ? "bg-emerald-500/30 text-emerald-200" : "bg-red-500/30 text-red-200"
//               }`}>
//                 <TrendingUp className={`w-3 h-3 ${trend < 0 ? "rotate-180" : ""}`} />
//                 {trend > 0 ? "+" : ""}{trend} pts vs last week
//               </div>
//             )}

//             <div className="mt-4 flex flex-wrap gap-4">
//               {[
//                 { label: "Work Days",     value: total },
//                 { label: "Reports Filed", value: reportsSubmitted },
//                 { label: "Hours Logged",  value: `${totalHours.toFixed(0)}h` },
//                 { label: "Leave Used",    value: `${usedLeaveDays}/30d` },
//               ].map(s => (
//                 <div key={s.label} className="text-center">
//                   <p className="text-xl font-black">{s.value}</p>
//                   <p className="text-white/60 text-xs">{s.label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Email button */}
//           <div className="self-start">
//             <Button
//               onClick={sendWeeklyReport}
//               disabled={sendingEmail}
//               variant="outline"
//               className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white"
//             >
//               {sendingEmail
//                 ? <Loader2 className="w-4 h-4 animate-spin mr-2" />
//                 : <Mail className="w-4 h-4 mr-2" />
//               }
//               Email Weekly Report
//             </Button>
//           </div>
//         </div>
//         <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-white/5" />
//         <div className="absolute -right-4 top-16 w-32 h-32 rounded-full bg-white/5" />
//       </div>

//       {/* ── Score breakdown ────────────────────────────────────────────────────── */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         {[
//           {
//             label: "Attendance",
//             value: attendanceRate,
//             icon: <Calendar className="w-4 h-4" />,
//             color: "from-emerald-500 to-teal-500",
//             weight: "35%",
//             desc: `${present + late}/${total} days present`,
//           },
//           {
//             label: "Punctuality",
//             value: punctualityRate,
//             icon: <Clock className="w-4 h-4" />,
//             color: "from-blue-500 to-cyan-500",
//             weight: "20%",
//             desc: `${present} on-time of ${present + late}`,
//           },
//           {
//             label: "Daily Reports",
//             value: reportRate,
//             icon: <FileText className="w-4 h-4" />,
//             color: "from-indigo-500 to-violet-500",
//             weight: "30%",
//             desc: `${reportsSubmitted}/${total} submitted`,
//           },
//           {
//             label: "Leave Balance",
//             value: leaveScore,
//             icon: <Award className="w-4 h-4" />,
//             color: "from-amber-500 to-orange-500",
//             weight: "15%",
//             desc: `${30 - usedLeaveDays}/30 days remaining`,
//           },
//         ].map(m => {
//           const cfg = getScoreConfig(m.value);
//           return (
//             <Card key={m.label} className="border-border/50 overflow-hidden">
//               <CardContent className="pt-4 pb-3 relative">
//                 <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${m.color} opacity-10 rounded-bl-[40px]`} />
//                 <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white shadow mb-2`}>
//                   {m.icon}
//                 </div>
//                 <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{m.label}</p>
//                 <p className="text-3xl font-black text-foreground mt-0.5">{m.value}%</p>
//                 <div className="mt-1.5 h-1.5 bg-muted rounded-full overflow-hidden">
//                   <div
//                     className={`h-full bg-gradient-to-r ${m.color} rounded-full transition-all duration-700`}
//                     style={{ width: `${m.value}%` }}
//                   />
//                 </div>
//                 <div className="flex justify-between items-center mt-1">
//                   <p className="text-xs text-muted-foreground">{m.desc}</p>
//                   <span className={`text-xs font-semibold ${cfg.textColor}`}>{cfg.label}</span>
//                 </div>
//                 <p className="text-xs text-muted-foreground/60 mt-0.5">Weight: {m.weight}</p>
//               </CardContent>
//             </Card>
//           );
//         })}
//       </div>

//       {/* ── Weekly trend + radar ───────────────────────────────────────────────── */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

//         {/* Weekly score trend */}
//         <Card className="border-border/50">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-base flex items-center gap-2">
//               <Activity className="w-4 h-4 text-primary" />
//               Weekly Performance Score
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             {weeklyData.length > 0 ? (
//               <ResponsiveContainer width="100%" height={220}>
//                 <LineChart data={weeklyData}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
//                   <XAxis
//                     dataKey="weekLabel"
//                     tick={{ fontSize: 9 }}
//                     stroke="hsl(var(--muted-foreground))"
//                     interval={0}
//                     angle={-30}
//                     textAnchor="end"
//                     height={45}
//                   />
//                   <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
//                   <Tooltip
//                     formatter={(v: any, _: any, props: any) => [
//                       `${v}/100 — ${getScoreConfig(Number(v)).label}`,
//                       "Score",
//                     ]}
//                     contentStyle={{
//                       borderRadius: "0.75rem",
//                       border: "1px solid hsl(var(--border))",
//                       background: "hsl(var(--card))",
//                       fontSize: "12px",
//                     }}
//                   />
//                   {/* Reference lines for levels */}
//                   <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2.5}
//                     dot={({ cx, cy, payload }) => {
//                       const c = getScoreConfig(payload.score);
//                       const clr = payload.score >= 75 ? "#10b981" : payload.score >= 60 ? "#6366f1" : payload.score >= 45 ? "#f59e0b" : "#ef4444";
//                       return <circle key={cx} cx={cx} cy={cy} r={5} fill={clr} stroke="white" strokeWidth={1.5} />;
//                     }}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             ) : (
//               <div className="h-48 flex items-center justify-center text-muted-foreground text-sm">
//                 No weekly data yet
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         {/* Radar */}
//         <Card className="border-border/50">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-base flex items-center gap-2">
//               <Target className="w-4 h-4 text-primary" />
//               Performance Radar
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <ResponsiveContainer width="100%" height={220}>
//               <RadarChart data={radarData}>
//                 <PolarGrid stroke="hsl(var(--border))" />
//                 <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
//                 <Radar
//                   name="Score"
//                   dataKey="value"
//                   stroke="hsl(var(--primary))"
//                   fill="hsl(var(--primary))"
//                   fillOpacity={0.25}
//                 />
//               </RadarChart>
//             </ResponsiveContainer>
//           </CardContent>
//         </Card>
//       </div>

//       {/* ── Weekly breakdown table ─────────────────────────────────────────────── */}
//       {weeklyData.length > 0 && (
//         <Card className="border-border/50">
//           <CardHeader className="pb-3">
//             <CardTitle className="text-base flex items-center gap-2">
//               <BarChart2 className="w-4 h-4 text-primary" />
//               Weekly Breakdown
//               <Badge variant="secondary">{weeklyData.length} weeks</Badge>
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="p-0">
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b bg-muted/40">
//                     {["Week", "Attendance", "Reports", "Hours", "Score", "Level"].map(h => (
//                       <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
//                         {h}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {[...weeklyData].reverse().map((w, i) => {
//                     const cfg = getScoreConfig(w.score);
//                     const isLatest = i === 0;
//                     return (
//                       <tr
//                         key={w.week}
//                         className={`border-b transition-colors hover:bg-muted/20 ${isLatest ? "bg-primary/5" : ""}`}
//                       >
//                         <td className="px-4 py-3 font-medium whitespace-nowrap">
//                           {w.weekLabel}
//                           {isLatest && (
//                             <span className="ml-2 text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
//                               current
//                             </span>
//                           )}
//                         </td>
//                         <td className="px-4 py-3">
//                           <div className="flex items-center gap-2">
//                             <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
//                               <div
//                                 className="h-full bg-emerald-500 rounded-full"
//                                 style={{ width: `${w.attendanceRate}%` }}
//                               />
//                             </div>
//                             <span className="text-xs font-semibold">{w.attendanceRate}%</span>
//                           </div>
//                         </td>
//                         <td className="px-4 py-3">
//                           <div className="flex items-center gap-2">
//                             <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
//                               <div
//                                 className="h-full bg-indigo-500 rounded-full"
//                                 style={{ width: `${w.reportRate}%` }}
//                               />
//                             </div>
//                             <span className="text-xs font-semibold">{w.reportRate}%</span>
//                           </div>
//                         </td>
//                         <td className="px-4 py-3 text-muted-foreground text-xs">{w.hoursWorked}h</td>
//                         <td className="px-4 py-3">
//                           <span className="font-black text-lg text-foreground">{w.score}</span>
//                           <span className="text-muted-foreground text-xs">/100</span>
//                         </td>
//                         <td className="px-4 py-3">
//                           <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.bgColor} ${cfg.textColor} ${cfg.borderColor}`}>
//                             {cfg.emoji} {cfg.label}
//                           </span>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </CardContent>
//         </Card>
//       )}

//       {/* ── Attendance breakdown ───────────────────────────────────────────────── */}
//       <Card className="border-border/50">
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base flex items-center gap-2">
//             <Calendar className="w-4 h-4 text-primary" />
//             Overall Attendance Breakdown
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//             {[
//               { label: "Present",      value: present, color: "text-emerald-600", bg: "bg-emerald-50", icon: <CheckCircle className="w-4 h-4" /> },
//               { label: "Late",         value: late,    color: "text-amber-600",   bg: "bg-amber-50",   icon: <Clock className="w-4 h-4" /> },
//               { label: "Early Leave",  value: early,   color: "text-blue-600",    bg: "bg-blue-50",    icon: <TrendingUp className="w-4 h-4" /> },
//               { label: "Absent",       value: absent,  color: "text-red-600",     bg: "bg-red-50",     icon: <AlertCircle className="w-4 h-4" /> },
//             ].map(s => (
//               <div key={s.label} className={`${s.bg} rounded-xl p-4 text-center`}>
//                 <div className={`${s.color} flex justify-center mb-2`}>{s.icon}</div>
//                 <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
//                 <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
//               </div>
//             ))}
//           </div>

//           <div className="mt-4 p-3 bg-muted/30 rounded-lg text-xs text-muted-foreground flex flex-wrap gap-4">
//             <span>Avg day: <strong>{total > 0 ? (totalHours / total).toFixed(1) : "0.0"}h</strong></span>
//             <span>Reports: <strong>{reportsSubmitted}/{total}</strong></span>
//             <span>Leave used: <strong>{usedLeaveDays}/30 days</strong></span>
//             <span>Face verified: <strong>{faceVerified}/{total}</strong></span>
//           </div>
//         </CardContent>
//       </Card>

//       {/* ── DB performance records from HR ────────────────────────────────────── */}
//       {dbPerformances.length > 0 && (
//         <Card className="border-border/50">
//           <CardHeader className="pb-3">
//             <CardTitle className="text-base flex items-center gap-2">
//               <Star className="w-4 h-4 text-primary" />
//               HR Review Records
//               <Badge variant="secondary">{dbPerformances.length}</Badge>
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-3">
//             {dbPerformances.slice(0, 5).map((p: any) => {
//               const cfg = getScoreConfig(Math.round((p.overallScore ?? 0)));
//               return (
//                 <div key={p.id} className="flex items-center justify-between p-4 rounded-xl border bg-muted/20 hover:bg-muted/40 transition-colors">
//                   <div>
//                     <p className="font-semibold text-sm">{p.reviewDate}</p>
//                     {p.managerComments && (
//                       <p className="text-xs text-muted-foreground mt-0.5 max-w-xs truncate">
//                         💬 {p.managerComments}
//                       </p>
//                     )}
//                   </div>
//                   <div className="flex items-center gap-3">
//                     <span className="text-2xl font-black">{Math.round(p.overallScore ?? 0)}</span>
//                     <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.bgColor} ${cfg.textColor} ${cfg.borderColor}`}>
//                       {cfg.emoji} {cfg.label}
//                     </span>
//                   </div>
//                 </div>
//               );
//             })}
//           </CardContent>
//         </Card>
//       )}
//     </div>
//   );
// };

// export default MyPerformance;



// src/pages/MyPerformance.tsx
import React, { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Star, TrendingUp, Target, Award, Calendar,
  Clock, CheckCircle, FileText, AlertCircle, Loader2,
  Zap, ThumbsUp, AlertTriangle, XCircle, Mail,
  BarChart2, Activity,
} from "lucide-react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, LineChart, Line,
} from "recharts";
import { useAuth } from "@/contexts/AuthContext";
import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
import leaveService, { LeaveRequest } from "@/services/leaveService";
import { useToast } from "@/hooks/use-toast";
import axios from "axios";

const API_BASE = "http://localhost:8080/api";

// ── Types ──────────────────────────────────────────────────────────────────────
interface DailyReport { summary: string; tasks: string[]; challenges: string; submittedAt: string; }
interface WeeklyPerformance {
  week: string; weekLabel: string; attendanceRate: number;
  reportRate: number; hoursWorked: number; score: number; level: string;
}
interface PerformanceRecord {
  id: number; employeeId: number; employeeName: string;
  weekStartDate: string; weekEndDate: string; attendanceScore: number;
  reportScore: number; punctualityScore: number; leaveScore: number;
  overallScore: number; performanceLevel: string; managerComments?: string;
}

// ── Helpers ────────────────────────────────────────────────────────────────────
const calcDuration = (start?: string, end?: string): number => {
  if (!start || !end) return 0;
  const [h1, m1] = start.split(":").map(Number);
  const [h2, m2] = end.split(":").map(Number);
  return Math.max(0, (h2 * 60 + m2 - (h1 * 60 + m1)) / 60);
};

const getReportForDate = (employeeId: number, date: string): DailyReport | null => {
  try { const raw = localStorage.getItem(`daily_report_${employeeId}_${date}`); return raw ? JSON.parse(raw) : null; }
  catch { return null; }
};

const getWeekKey = (date: Date): string => {
  const d = new Date(date); d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - d.getDay() + 1);
  return d.toISOString().split("T")[0];
};

const getWeekLabel = (weekKey: string): string => {
  const d = new Date(weekKey); const end = new Date(d); end.setDate(end.getDate() + 4);
  return `${d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} – ${end.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`;
};

// ── Score config — teal/green palette ─────────────────────────────────────────
const getScoreConfig = (score: number) => {
  if (score >= 90) return { label: "Excellent",          color: "from-teal-400 to-emerald-500",  bgColor: "bg-teal-50",    borderColor: "border-teal-200",    textColor: "text-teal-700",    icon: <Zap className="w-5 h-5" />,          emoji: "🏆", description: "Outstanding performance — keep it up!" };
  if (score >= 75) return { label: "Very Good",          color: "from-emerald-400 to-teal-500",  bgColor: "bg-emerald-50", borderColor: "border-emerald-200", textColor: "text-emerald-700", icon: <ThumbsUp className="w-5 h-5" />,      emoji: "⭐", description: "Strong performance — slightly above average." };
  if (score >= 60) return { label: "Good",               color: "from-cyan-400 to-teal-500",     bgColor: "bg-cyan-50",    borderColor: "border-cyan-200",    textColor: "text-cyan-700",    icon: <CheckCircle className="w-5 h-5" />,   emoji: "👍", description: "Solid performance — room to grow." };
  if (score >= 45) return { label: "Satisfactory",       color: "from-amber-400 to-orange-400",  bgColor: "bg-amber-50",   borderColor: "border-amber-200",   textColor: "text-amber-700",   icon: <AlertCircle className="w-5 h-5" />,   emoji: "⚠️", description: "Meets minimum expectations — improvement needed." };
  if (score >= 30) return { label: "Needs Improvement",  color: "from-orange-400 to-red-400",    bgColor: "bg-orange-50",  borderColor: "border-orange-200",  textColor: "text-orange-700",  icon: <AlertTriangle className="w-5 h-5" />, emoji: "📉", description: "Performance is below expectations." };
  return {                  label: "Poor",                color: "from-red-400 to-rose-600",       bgColor: "bg-red-50",     borderColor: "border-red-200",     textColor: "text-red-700",     icon: <XCircle className="w-5 h-5" />,       emoji: "🔴", description: "Significant improvement required urgently." };
};

// ── Arc Gauge ─────────────────────────────────────────────────────────────────
const ArcGauge = ({ score, size = 180 }: { score: number; size?: number }) => {
  const radius = 70; const cx = size / 2; const cy = size / 2 + 10;
  const startAngle = 200; const endAngle = -20; const range = startAngle - endAngle;
  const angle = startAngle - (score / 100) * range;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const arcPath = (from: number, to: number, r: number) => {
    const x1 = cx + r * Math.cos(toRad(from)); const y1 = cy - r * Math.sin(toRad(from));
    const x2 = cx + r * Math.cos(toRad(to));   const y2 = cy - r * Math.sin(toRad(to));
    const large = Math.abs(from - to) > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}`;
  };
  const needleX = cx + (radius - 10) * Math.cos(toRad(angle));
  const needleY = cy - (radius - 10) * Math.sin(toRad(angle));
  return (
    <svg width={size} height={size * 0.75} viewBox={`0 0 ${size} ${size * 0.75}`}>
      <path d={arcPath(startAngle, endAngle, radius)} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="12" strokeLinecap="round" />
      <path d={arcPath(startAngle, angle, radius)} fill="none" strokeWidth="12" strokeLinecap="round" stroke="url(#gaugeGradTeal)" />
      <defs>
        <linearGradient id="gaugeGradTeal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={score >= 60 ? "#34d399" : score >= 45 ? "#fbbf24" : "#f87171"} />
          <stop offset="100%" stopColor={score >= 75 ? "#06b6d4" : score >= 60 ? "#10b981" : "#fb923c"} />
        </linearGradient>
      </defs>
      <line x1={cx} y1={cy} x2={needleX} y2={needleY} stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="5" fill="white" />
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize="22" fontWeight="800" fill="white">{score.toFixed(0)}</text>
      <text x={cx} y={cy + 36} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.7)">OUT OF 100</text>
    </svg>
  );
};

// ── Main Component ─────────────────────────────────────────────────────────────
const MyPerformance = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [dbPerformances, setDbPerformances] = useState<PerformanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [weeklyData, setWeeklyData] = useState<WeeklyPerformance[]>([]);

  const empId = user?.employeeId ?? user?.id ?? 0;
  const today = new Date().toISOString().split("T")[0];

  const load = useCallback(async () => {
    if (!empId) return;
    try {
      setLoading(true);
      const [att, lv] = await Promise.all([
        attendanceService.getByEmployeeId(Number(empId)),
        leaveService.getAllLeaves(),
      ]);
      setAttendance(att);
      setLeaves(lv.filter(l => l.employeeId === String(empId)));
      try {
        const token = localStorage.getItem("token");
        const email = user?.email ?? "";
        if (email) {
          const res = await axios.get(`${API_BASE}/performance/employee/${encodeURIComponent(email)}`,
            { headers: token ? { Authorization: `Bearer ${token}` } : {} });
          setDbPerformances(res.data ?? []);
        }
      } catch { /* graceful degradation */ }
    } catch { /* graceful degradation */ }
    finally { setLoading(false); }
  }, [empId, user?.email]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!attendance.length) return;
    const weekMap: Record<string, AttendanceRecord[]> = {};
    attendance.forEach(r => { const key = getWeekKey(new Date(r.date)); if (!weekMap[key]) weekMap[key] = []; weekMap[key].push(r); });
    const usedLeaveDays = leaves.filter(l => l.status === "Approved").reduce((s, l) => s + (l.totalDays ?? 0), 0);
    const leaveScore = Math.max(0, 100 - (usedLeaveDays / 30) * 100);
    const weeks: WeeklyPerformance[] = Object.entries(weekMap).sort(([a], [b]) => a.localeCompare(b)).slice(-12).map(([key, recs]) => {
      const workdays = 5; const attended = recs.filter(r => r.status !== "Absent").length;
      const present = recs.filter(r => r.status === "Present").length;
      const withReport = recs.filter(r => getReportForDate(Number(empId), r.date) !== null).length;
      const attendanceRate = Math.round((attended / workdays) * 100);
      const punctualityRate = attended > 0 ? Math.round((present / attended) * 100) : 0;
      const reportRate = attended > 0 ? Math.round((withReport / attended) * 100) : 0;
      const hoursWorked = recs.reduce((s, r) => s + calcDuration(r.timeArrival, r.endingTime), 0);
      const score = Math.round(attendanceRate * 0.35 + punctualityRate * 0.20 + reportRate * 0.30 + leaveScore * 0.15);
      return { week: key, weekLabel: getWeekLabel(key), attendanceRate, reportRate, hoursWorked: Math.round(hoursWorked * 10) / 10, score, level: getScoreConfig(score).label };
    });
    setWeeklyData(weeks);
  }, [attendance, leaves, empId]);

  const total     = attendance.length;
  const present   = attendance.filter(r => r.status === "Present").length;
  const late      = attendance.filter(r => r.status === "Late").length;
  const absent    = attendance.filter(r => r.status === "Absent").length;
  const early     = attendance.filter(r => r.status === "Early Leave").length;
  const faceVerified = attendance.filter(r => r.faceMatchVerified).length;

  const attendanceRate  = total > 0 ? Math.round(((present + late) / total) * 100) : 0;
  const punctualityRate = (present + late) > 0 ? Math.round((present / (present + late)) * 100) : 0;
  const reportsSubmitted = attendance.filter(r => getReportForDate(Number(empId), r.date) !== null).length;
  const reportRate = total > 0 ? Math.round((reportsSubmitted / total) * 100) : 0;
  const usedLeaveDays = leaves.filter(l => l.status === "Approved").reduce((s, l) => s + (l.totalDays ?? 0), 0);
  const leaveScore    = Math.max(0, 100 - Math.round((usedLeaveDays / 30) * 100));
  const totalHours    = attendance.reduce((s, r) => s + calcDuration(r.timeArrival, r.endingTime), 0);
  const overallScore  = Math.round(attendanceRate * 0.35 + punctualityRate * 0.20 + reportRate * 0.30 + leaveScore * 0.15);
  const scoreConfig   = getScoreConfig(overallScore);
  const currentWeek   = weeklyData[weeklyData.length - 1];
  const prevWeek      = weeklyData[weeklyData.length - 2];
  const trend = currentWeek && prevWeek ? currentWeek.score - prevWeek.score : 0;

  const radarData = [
    { metric: "Attendance",    value: attendanceRate  },
    { metric: "Punctuality",   value: punctualityRate },
    { metric: "Daily Reports", value: reportRate      },
    { metric: "Leave Mgmt",    value: leaveScore      },
    { metric: "Face Verify",   value: total > 0 ? Math.round((faceVerified / total) * 100) : 0 },
  ];

  const sendWeeklyReport = async () => {
    if (!user?.email || !empId) return;
    setSendingEmail(true);
    const wk = currentWeek ?? { weekLabel: "This week", attendanceRate, reportRate, hoursWorked: Math.round(totalHours * 10) / 10, score: overallScore, level: scoreConfig.label };
    const cfg = getScoreConfig(wk.score);
    const subject = `📊 Weekly Performance Report — ${wk.weekLabel}`;
    const body = `Dear ${user.firstName ?? user.name},\n\nHere is your weekly performance summary.\n\n${"━".repeat(40)}\n🗓️  WEEK: ${wk.weekLabel}\n${"━".repeat(40)}\n\n${cfg.emoji}  PERFORMANCE LEVEL: ${cfg.label.toUpperCase()}\n📈  Overall Score   : ${wk.score}/100\n✅  Attendance Rate : ${wk.attendanceRate}%\n📝  Report Rate     : ${wk.reportRate}%\n⏱️   Hours Worked    : ${wk.hoursWorked}h\n\n${"━".repeat(40)}\n💬 FEEDBACK\n${"━".repeat(40)}\n${cfg.description}\n\nBest regards,\nHR Team — Ritco HRMS`;
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_BASE}/email/send-attendance`, { to: user.email, employeeName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(), subject, body, action: "attendance_checkout", details: { date: wk.weekLabel, score: `${wk.score}/100`, level: cfg.label } },
        { headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) } });
      toast({ title: "📧 Weekly Report Sent!", description: `Performance summary emailed to ${user.email}` });
    } catch {
      toast({ title: "Email queued", description: "Your weekly summary will be sent shortly." });
    } finally { setSendingEmail(false); }
  };

  const saveWeeklyPerformanceToDB = useCallback(async () => {
    if (!currentWeek || !empId || !user?.email) return;
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_BASE}/performance`, { employeeId: empId, employeeName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(), employeeEmail: user.email, department: user.department ?? "", reviewDate: today, qualityScore: Math.round(currentWeek.reportRate / 20), productivityScore: Math.round(currentWeek.attendanceRate / 20), overallScore: currentWeek.score, performanceLevel: currentWeek.level, tasksCompleted: reportsSubmitted, totalTasks: total, status: "PENDING" },
        { headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) } });
    } catch { /* silent */ }
  }, [currentWeek, empId, user, today, reportsSubmitted, total]);

  const savedRef = React.useRef(false);
  useEffect(() => {
    if (!loading && currentWeek && !savedRef.current) { savedRef.current = true; saveWeeklyPerformanceToDB(); }
  }, [loading, currentWeek, saveWeeklyPerformanceToDB]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-72">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-teal-600 mx-auto" />
          <p className="text-muted-foreground text-sm">Loading performance data…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-3.5rem)] overflow-y-auto flex flex-col gap-3 p-4 animate-fade-in">

      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0c1a3a] via-primary to-[#1e3a8a] p-4 text-white shadow-md">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-emerald-400/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl" />
        </div>
        <div className="relative z-10 flex flex-wrap items-start gap-4">
          <div className="flex flex-col items-center">
            <ArcGauge score={overallScore} size={130} />
            <div className={`mt-1 flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold border ${scoreConfig.bgColor} ${scoreConfig.textColor} ${scoreConfig.borderColor}`}>
              {scoreConfig.icon}{scoreConfig.emoji} {scoreConfig.label}
            </div>
          </div>
          {/* Info */}
          <div className="flex-1 min-w-[200px]">
            <h1 className="text-lg font-bold flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-300" /> My Performance
            </h1>
            <p className="text-white/70 text-sm mt-1">Calculated from attendance, daily reports & leave usage</p>
            <p className="mt-3 text-white/90 text-sm italic bg-white/10 rounded-xl px-4 py-2 border border-white/20">
              {scoreConfig.description}
            </p>
            {trend !== 0 && (
              <div className={`mt-3 inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-semibold ${trend > 0 ? "bg-emerald-500/30 text-emerald-200" : "bg-red-500/30 text-red-200"}`}>
                <TrendingUp className={`w-3 h-3 ${trend < 0 ? "rotate-180" : ""}`} />
                {trend > 0 ? "+" : ""}{trend} pts vs last week
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-4">
              {[
                { label: "Work Days",     value: total                            },
                { label: "Reports Filed", value: reportsSubmitted                 },
                { label: "Hours Logged",  value: `${totalHours.toFixed(0)}h`      },
                { label: "Leave Used",    value: `${usedLeaveDays}/30d`           },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-xl font-black">{s.value}</p>
                  <p className="text-white/60 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Email button */}
          <div className="self-start">
            <Button onClick={sendWeeklyReport} disabled={sendingEmail} variant="outline"
              className="border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white">
              {sendingEmail ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Mail className="w-4 h-4 mr-2" />}
              Email Weekly Report
            </Button>
          </div>
        </div>
      </div>

      {/* ── Score breakdown cards ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { label: "Attendance",   value: attendanceRate,  icon: <Calendar className="w-4 h-4" />, color: "from-primary to-[#1e3a8a]",     weight: "35%", desc: `${present + late}/${total} days present` },
          { label: "Punctuality",  value: punctualityRate, icon: <Clock className="w-4 h-4" />,    color: "from-[#364fc7] to-primary",  weight: "20%", desc: `${present} on-time of ${present + late}` },
          { label: "Daily Reports",value: reportRate,      icon: <FileText className="w-4 h-4" />, color: "from-[#4263eb] to-[#364fc7]",     weight: "30%", desc: `${reportsSubmitted}/${total} submitted` },
          { label: "Leave Balance",value: leaveScore,      icon: <Award className="w-4 h-4" />,    color: "from-[#1e3a8a] to-primary",  weight: "15%", desc: `${30 - usedLeaveDays}/30 days remaining` },
        ].map(m => {
          const cfg = getScoreConfig(m.value);
          return (
            <Card key={m.label} className="border-border/50 overflow-hidden">
              <CardContent className="pt-4 pb-3 relative">
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${m.color} opacity-10 rounded-bl-[40px]`} />
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white shadow mb-2`}>{m.icon}</div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">{m.label}</p>
                <p className="text-3xl font-black text-foreground mt-0.5">{m.value}%</p>
                <div className="mt-1.5 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${m.color} rounded-full transition-all duration-700`} style={{ width: `${m.value}%` }} />
                </div>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-muted-foreground">{m.desc}</p>
                  <span className={`text-xs font-semibold ${cfg.textColor}`}>{cfg.label}</span>
                </div>
                <p className="text-xs text-muted-foreground/60 mt-0.5">Weight: {m.weight}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ── Weekly trend + radar ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" /> Weekly Performance Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            {weeklyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="weekLabel" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" interval={0} angle={-30} textAnchor="end" height={45} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip formatter={(v: any) => [`${v}/100 — ${getScoreConfig(Number(v)).label}`, "Score"]}
                    contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="score" stroke="#0f766e" strokeWidth={2.5}
                    dot={({ cx, cy, payload }) => {
                      const clr = payload.score >= 75 ? "#10b981" : payload.score >= 60 ? "#0ea5e9" : payload.score >= 45 ? "#f59e0b" : "#ef4444";
                      return <circle key={cx} cx={cx} cy={cy} r={5} fill={clr} stroke="white" strokeWidth={1.5} />;
                    }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center text-muted-foreground text-sm">No weekly data yet</div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Target className="w-4 h-4 text-teal-600" /> Performance Radar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <Radar name="Score" dataKey="value" stroke="#0f766e" fill="#0f766e" fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* ── Weekly breakdown table ─────────────────────────────────────────────── */}
      {weeklyData.length > 0 && (
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-teal-600" />
              Weekly Breakdown
              <Badge variant="secondary">{weeklyData.length} weeks</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/40">
                    {["Week","Attendance","Reports","Hours","Score","Level"].map(h => (
                      <th key={h} className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...weeklyData].reverse().map((w, i) => {
                    const cfg = getScoreConfig(w.score);
                    const isLatest = i === 0;
                    return (
                      <tr key={w.week} className={`border-b transition-colors hover:bg-muted/20 ${isLatest ? "bg-teal-50/50 dark:bg-teal-950/10" : ""}`}>
                        <td className="px-4 py-3 font-medium whitespace-nowrap">
                          {w.weekLabel}
                          {isLatest && <span className="ml-2 text-xs bg-teal-100 text-teal-700 px-1.5 py-0.5 rounded-full">current</span>}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-teal-500 rounded-full" style={{ width: `${w.attendanceRate}%` }} />
                            </div>
                            <span className="text-xs font-semibold">{w.attendanceRate}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${w.reportRate}%` }} />
                            </div>
                            <span className="text-xs font-semibold">{w.reportRate}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground text-xs">{w.hoursWorked}h</td>
                        <td className="px-4 py-3">
                          <span className="font-black text-lg text-foreground">{w.score}</span>
                          <span className="text-muted-foreground text-xs">/100</span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.bgColor} ${cfg.textColor} ${cfg.borderColor}`}>
                            {cfg.emoji} {cfg.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Attendance breakdown ───────────────────────────────────────────────── */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="w-4 h-4 text-teal-600" /> Overall Attendance Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Present",     value: present, color: "text-teal-700",    bg: "bg-teal-50",    icon: <CheckCircle className="w-4 h-4" /> },
              { label: "Late",        value: late,    color: "text-amber-600",   bg: "bg-amber-50",   icon: <Clock className="w-4 h-4" />      },
              { label: "Early Leave", value: early,   color: "text-cyan-600",    bg: "bg-cyan-50",    icon: <TrendingUp className="w-4 h-4" /> },
              { label: "Absent",      value: absent,  color: "text-red-600",     bg: "bg-red-50",     icon: <AlertCircle className="w-4 h-4" />},
            ].map(s => (
              <div key={s.label} className={`${s.bg} rounded-xl p-4 text-center`}>
                <div className={`${s.color} flex justify-center mb-2`}>{s.icon}</div>
                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-muted/30 rounded-lg text-xs text-muted-foreground flex flex-wrap gap-4">
            <span>Avg day: <strong>{total > 0 ? (totalHours / total).toFixed(1) : "0.0"}h</strong></span>
            <span>Reports: <strong>{reportsSubmitted}/{total}</strong></span>
            <span>Leave used: <strong>{usedLeaveDays}/30 days</strong></span>
            <span>Face verified: <strong>{faceVerified}/{total}</strong></span>
          </div>
        </CardContent>
      </Card>

      {/* ── DB performance records ─────────────────────────────────────────────── */}
      {dbPerformances.length > 0 && (
        <Card className="border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Star className="w-4 h-4 text-teal-600" /> HR Review Records
              <Badge variant="secondary">{dbPerformances.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dbPerformances.slice(0, 5).map((p: any) => {
              const cfg = getScoreConfig(Math.round(p.overallScore ?? 0));
              return (
                <div key={p.id} className="flex items-center justify-between p-4 rounded-xl border bg-muted/20 hover:bg-muted/40 transition-colors">
                  <div>
                    <p className="font-semibold text-sm">{p.reviewDate}</p>
                    {p.managerComments && <p className="text-xs text-muted-foreground mt-0.5 max-w-xs truncate">💬 {p.managerComments}</p>}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-black">{Math.round(p.overallScore ?? 0)}</span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.bgColor} ${cfg.textColor} ${cfg.borderColor}`}>
                      {cfg.emoji} {cfg.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MyPerformance;