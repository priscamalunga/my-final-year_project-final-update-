
// // // src/pages/Attendance.tsx
// // import React, { useState, useEffect, useCallback, useMemo } from "react";
// // import {
// //   Camera, MapPin, CheckCircle, XCircle, Search, Filter,
// //   CalendarCheck, Clock, ChevronDown, AlertTriangle,
// //   Eye, RefreshCw, FileText, History, CalendarDays,
// //   TrendingUp, Users, ChevronLeft, ChevronRight,
// // } from "lucide-react";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Badge } from "@/components/ui/badge";
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// // import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
// // import { useAuth } from "@/contexts/AuthContext";
// // import employeeService, { Employee } from "@/services/employeeService";
// // import attendanceService from "@/services/attendanceService";
// // import { AttendanceRecord } from "@/services/attendanceService";
// // import { attendanceStore, LiveAttendanceRecord } from "@/store/AttendanceStore";

// // // ─── Types ────────────────────────────────────────────────────────────────────
// // type TabType = "today" | "history";

// // // ─── Status Styles ────────────────────────────────────────────────────────────
// // const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
// //   Present:              { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", icon: <CheckCircle className="w-3 h-3" /> },
// //   Late:                 { bg: "bg-amber-100 dark:bg-amber-900/30",     text: "text-amber-700 dark:text-amber-400",     icon: <Clock className="w-3 h-3" /> },
// //   "Early Leave":        { bg: "bg-blue-100 dark:bg-blue-900/30",       text: "text-blue-700 dark:text-blue-400",       icon: <Clock className="w-3 h-3" /> },
// //   Absent:               { bg: "bg-red-100 dark:bg-red-900/30",         text: "text-red-700 dark:text-red-400",         icon: <XCircle className="w-3 h-3" /> },
// //   "Verification Failed":{ bg: "bg-red-100 dark:bg-red-900/30",         text: "text-red-700 dark:text-red-400",         icon: <AlertTriangle className="w-3 h-3" /> },
// // };

// // const MONTHS = [
// //   "January","February","March","April","May","June",
// //   "July","August","September","October","November","December",
// // ];

// // const formatTime = (time?: string) => time?.substring(0, 5) || "—";

// // const calculateDuration = (start?: string, end?: string): string => {
// //   if (!start || !end) return "—";
// //   const [h1, m1] = start.split(":").map(Number);
// //   const [h2, m2] = end.split(":").map(Number);
// //   const minutes = (h2 * 60 + m2) - (h1 * 60 + m1);
// //   if (minutes <= 0) return "—";
// //   return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
// // };

// // // ─── Verification Pills ───────────────────────────────────────────────────────
// // const VerificationPills = ({ face, location }: { face?: boolean; location?: boolean }) => (
// //   <div className="flex gap-1">
// //     <Badge variant="outline" className={`text-xs ${face ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400" : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400"}`}>
// //       <Camera className="w-3 h-3 mr-1" /> Face
// //     </Badge>
// //     <Badge variant="outline" className={`text-xs ${location ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400" : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400"}`}>
// //       <MapPin className="w-3 h-3 mr-1" /> GPS
// //     </Badge>
// //   </div>
// // );

// // // ─── Daily Report Modal (HR View) ─────────────────────────────────────────────
// // const DailyReportModal = ({ record, onClose }: { record: LiveAttendanceRecord | null; onClose: () => void }) => {
// //   if (!record) return null;
// //   const reportKey = `daily_report_${record.employeeId}_${record.date}`;
// //   const savedReport = localStorage.getItem(reportKey);
// //   let report: { summary: string; tasks: string[]; challenges: string; submittedAt: string } | null = null;
// //   try { report = savedReport ? JSON.parse(savedReport) : null; } catch { report = null; }

// //   return (
// //     <Dialog open onOpenChange={onClose}>
// //       <DialogContent className="max-w-lg">
// //         <DialogHeader>
// //           <DialogTitle className="flex items-center gap-2">
// //             <FileText className="w-5 h-5 text-blue-600" />
// //             Daily Report — {record.firstName} {record.lastName}
// //           </DialogTitle>
// //           <DialogDescription>{record.date}</DialogDescription>
// //         </DialogHeader>
// //         {report ? (
// //           <div className="space-y-4">
// //             <div className="flex items-center justify-between text-xs text-muted-foreground border-b pb-2">
// //               <span>Submitted at {report.submittedAt}</span>
// //               <Badge className="bg-green-100 text-green-700 border-0">Submitted</Badge>
// //             </div>
// //             <div>
// //               <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Summary</p>
// //               <p className="text-sm bg-muted/40 rounded-lg p-3">{report.summary}</p>
// //             </div>
// //             {report.tasks && report.tasks.length > 0 && (
// //               <div>
// //                 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Tasks Completed</p>
// //                 <ul className="space-y-1">
// //                   {report.tasks.map((task, i) => (
// //                     <li key={i} className="flex items-start gap-2 text-sm">
// //                       <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
// //                       <span>{task}</span>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               </div>
// //             )}
// //             {report.challenges && (
// //               <div>
// //                 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Challenges / Notes</p>
// //                 <p className="text-sm bg-amber-50 border border-amber-100 rounded-lg p-3 text-amber-800">{report.challenges}</p>
// //               </div>
// //             )}
// //           </div>
// //         ) : (
// //           <div className="text-center py-10">
// //             <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
// //             <p className="text-muted-foreground font-medium">No report submitted yet</p>
// //             <p className="text-sm text-muted-foreground mt-1">The employee has not submitted their daily report.</p>
// //           </div>
// //         )}
// //       </DialogContent>
// //     </Dialog>
// //   );
// // };

// // // ─── Detail Modal ─────────────────────────────────────────────────────────────
// // const DetailModal = ({
// //   record, onClose, onViewReport,
// // }: {
// //   record: LiveAttendanceRecord | null;
// //   onClose: () => void;
// //   onViewReport: (record: LiveAttendanceRecord) => void;
// // }) => {
// //   if (!record) return null;
// //   const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
// //   const reportKey = `daily_report_${record.employeeId}_${record.date}`;
// //   const hasReport = !!localStorage.getItem(reportKey);

// //   return (
// //     <Dialog open onOpenChange={onClose}>
// //       <DialogContent className="max-w-md">
// //         <DialogHeader>
// //           <DialogTitle>Attendance Details</DialogTitle>
// //           <DialogDescription>Complete attendance information</DialogDescription>
// //         </DialogHeader>
// //         <div className="space-y-4">
// //           <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
// //             <Avatar className="w-14 h-14 border-2 border-primary/20">
// //               <AvatarFallback className="bg-primary/10 text-primary text-lg">
// //                 {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
// //               </AvatarFallback>
// //             </Avatar>
// //             <div>
// //               <p className="font-semibold text-lg">{record.firstName} {record.lastName}</p>
// //               <p className="text-sm text-muted-foreground">ID: {record.employeeId}</p>
// //               <Badge className={`${config.bg} ${config.text} border-0 mt-1`}>
// //                 {config.icon} <span className="ml-1">{record.status}</span>
// //               </Badge>
// //             </div>
// //           </div>
// //           <div className="grid grid-cols-2 gap-4 text-sm">
// //             <div><p className="text-muted-foreground text-xs">Date</p><p className="font-medium">{record.date}</p></div>
// //             <div><p className="text-muted-foreground text-xs">Duration</p><p className="font-medium">{calculateDuration(record.timeArrival, record.endingTime)}</p></div>
// //             <div><p className="text-muted-foreground text-xs">Check In</p><p className="font-medium text-emerald-600">{formatTime(record.timeArrival)}</p></div>
// //             <div><p className="text-muted-foreground text-xs">Check Out</p><p className="font-medium text-amber-600">{formatTime(record.endingTime)}</p></div>
// //             <div><p className="text-muted-foreground text-xs">Face Verified</p><p className="font-medium">{record.faceMatchVerified ? "Yes" : "No"}</p></div>
// //             <div><p className="text-muted-foreground text-xs">GPS Verified</p><p className="font-medium">{record.locationVerified ? "Yes" : "No"}</p></div>
// //             {record.verificationConfidence != null && (
// //               <div className="col-span-2">
// //                 <p className="text-muted-foreground text-xs">Confidence Score</p>
// //                 <p className="font-medium">{`${(record.verificationConfidence * 100).toFixed(0)}%`}</p>
// //               </div>
// //             )}
// //             {record.arrivalLatitude && (
// //               <div className="col-span-2">
// //                 <p className="text-muted-foreground text-xs">Check-in Location</p>
// //                 <p className="font-medium text-xs font-mono">{record.arrivalLatitude.toFixed(6)}, {record.arrivalLongitude?.toFixed(6)}</p>
// //               </div>
// //             )}
// //           </div>
// //           <div className="pt-2 border-t">
// //             <Button
// //               variant={hasReport ? "default" : "outline"}
// //               className="w-full"
// //               onClick={() => { onClose(); onViewReport(record); }}
// //             >
// //               <FileText className="w-4 h-4 mr-2" />
// //               {hasReport ? "View Daily Report" : "No Report Yet"}
// //             </Button>
// //           </div>
// //         </div>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // };

// // // ─── Stats Card ───────────────────────────────────────────────────────────────
// // const StatsCard = ({ title, value, sub, color, icon }: {
// //   title: string; value: number | string; sub?: string; color: string; icon: React.ReactNode;
// // }) => (
// //   <Card>
// //     <CardContent className="pt-6">
// //       <div className="flex justify-between items-start">
// //         <div>
// //           <p className="text-sm text-muted-foreground">{title}</p>
// //           <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
// //           {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
// //         </div>
// //         {icon}
// //       </div>
// //     </CardContent>
// //   </Card>
// // );

// // // ─── History Tab ─────────────────────────────────────────────────────────────
// // const HistoryTab = () => {
// //   const currentYear  = new Date().getFullYear();

// //   const [allRecords, setAllRecords]           = useState<LiveAttendanceRecord[]>([]);
// //   const [historyLoading, setHistoryLoading]   = useState(true);
// //   const [historyError, setHistoryError]       = useState<string | null>(null);
// //   const [selectedYear, setSelectedYear]       = useState(currentYear);
// //   const [selectedMonth, setSelectedMonth]     = useState<number | "all">("all");
// //   const [historySearch, setHistorySearch]     = useState("");
// //   const [historyStatus, setHistoryStatus]     = useState("all");
// //   const [historyPage, setHistoryPage]         = useState(1);
// //   const [selectedRecord, setSelectedRecord]   = useState<LiveAttendanceRecord | null>(null);
// //   const [reportRecord, setReportRecord]       = useState<LiveAttendanceRecord | null>(null);
// //   const PAGE_SIZE = 15;

// //   // Years available: current year back to 3 years ago
// //   const yearOptions = Array.from({ length: 4 }, (_, i) => currentYear - i);

// //   // ── Load ALL attendance records via attendanceService ─────────────────────
// //   useEffect(() => {
// //     const load = async () => {
// //       setHistoryLoading(true);
// //       setHistoryError(null);
// //       try {
// //         const data = await attendanceService.getAll();
// //         // Cast to LiveAttendanceRecord — the shapes are identical
// //         setAllRecords(data as unknown as LiveAttendanceRecord[]);
// //       } catch (err) {
// //         setHistoryError(err instanceof Error ? err.message : "Failed to load attendance history");
// //       } finally {
// //         setHistoryLoading(false);
// //       }
// //     };
// //     load();
// //   }, []);

// //   // Filter records
// //   const filtered = useMemo(() => {
// //     return allRecords.filter(r => {
// //       if (!r.date) return false;
// //       const d = new Date(r.date);
// //       const yearMatch   = d.getFullYear() === selectedYear;
// //       const monthMatch  = selectedMonth === "all" || d.getMonth() === selectedMonth;
// //       const nameMatch   = `${r.firstName} ${r.lastName}`.toLowerCase().includes(historySearch.toLowerCase());
// //       const statusMatch = historyStatus === "all" || r.status === historyStatus;
// //       return yearMatch && monthMatch && nameMatch && statusMatch;
// //     });
// //   }, [allRecords, selectedYear, selectedMonth, historySearch, historyStatus]);

// //   // Reset to page 1 on filter change
// //   useEffect(() => { setHistoryPage(1); }, [selectedYear, selectedMonth, historySearch, historyStatus]);

// //   const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
// //   const paged      = filtered.slice((historyPage - 1) * PAGE_SIZE, historyPage * PAGE_SIZE);

// //   // Summary stats for filtered set
// //   const stats = useMemo(() => {
// //     const present    = filtered.filter(r => r.status === "Present").length;
// //     const late       = filtered.filter(r => r.status === "Late").length;
// //     const earlyLeave = filtered.filter(r => r.status === "Early Leave").length;
// //     const flagged    = filtered.filter(r => !r.faceMatchVerified || !r.locationVerified).length;
// //     const rate       = filtered.length > 0 ? Math.round((present / filtered.length) * 100) : 0;
// //     const uniqueEmps = new Set(filtered.map(r => r.employeeId)).size;
// //     return { present, late, earlyLeave, flagged, rate, total: filtered.length, uniqueEmps };
// //   }, [filtered]);

// //   // Per-employee summary breakdown
// //   const byEmployee = useMemo(() => {
// //     const map = new Map<string, { name: string; id: string | number; present: number; late: number; earlyLeave: number; absent: number; total: number }>();
// //     filtered.forEach(r => {
// //       const key = String(r.employeeId);
// //       if (!map.has(key)) {
// //         map.set(key, { name: `${r.firstName} ${r.lastName}`, id: r.employeeId, present: 0, late: 0, earlyLeave: 0, absent: 0, total: 0 });
// //       }
// //       const entry = map.get(key)!;
// //       entry.total++;
// //       if (r.status === "Present")           entry.present++;
// //       else if (r.status === "Late")         entry.late++;
// //       else if (r.status === "Early Leave")  entry.earlyLeave++;
// //       else                                  entry.absent++;
// //     });
// //     return Array.from(map.values()).sort((a, b) => b.total - a.total);
// //   }, [filtered]);

// //   const hasReport = (record: LiveAttendanceRecord) =>
// //     !!localStorage.getItem(`daily_report_${record.employeeId}_${record.date}`);

// //   if (historyLoading) {
// //     return (
// //       <div className="flex items-center justify-center h-64">
// //         <div className="text-center space-y-3">
// //           <History className="w-10 h-10 animate-spin text-primary mx-auto" />
// //           <p className="text-muted-foreground">Loading attendance history...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-6">

// //       {historyError && (
// //         <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-4 text-red-700 text-sm flex items-center gap-2">
// //           <AlertTriangle size={16} /> {historyError}
// //         </div>
// //       )}

// //       {/* Period Selector */}
// //       <Card>
// //         <CardHeader className="pb-3">
// //           <CardTitle className="text-base flex items-center gap-2">
// //             <CalendarDays className="w-4 h-4 text-primary" />
// //             Filter Period
// //           </CardTitle>
// //         </CardHeader>
// //         <CardContent>
// //           <div className="flex flex-wrap gap-3">
// //             <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
// //               <SelectTrigger className="w-32">
// //                 <SelectValue />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 {yearOptions.map(y => (
// //                   <SelectItem key={y} value={String(y)}>{y}</SelectItem>
// //                 ))}
// //               </SelectContent>
// //             </Select>

// //             <Select value={String(selectedMonth)} onValueChange={v => setSelectedMonth(v === "all" ? "all" : Number(v))}>
// //               <SelectTrigger className="w-40">
// //                 <SelectValue />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="all">All Months</SelectItem>
// //                 {MONTHS.map((m, i) => (
// //                   <SelectItem key={i} value={String(i)}>{m}</SelectItem>
// //                 ))}
// //               </SelectContent>
// //             </Select>

// //             <Select value={historyStatus} onValueChange={setHistoryStatus}>
// //               <SelectTrigger className="w-44">
// //                 <Filter className="w-4 h-4 mr-2" />
// //                 <SelectValue placeholder="All Statuses" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="all">All Statuses</SelectItem>
// //                 <SelectItem value="Present">Present</SelectItem>
// //                 <SelectItem value="Late">Late</SelectItem>
// //                 <SelectItem value="Early Leave">Early Leave</SelectItem>
// //                 <SelectItem value="Verification Failed">Verification Failed</SelectItem>
// //               </SelectContent>
// //             </Select>

// //             <div className="relative flex-1 min-w-[200px]">
// //               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //               <Input
// //                 placeholder="Search by employee name..."
// //                 value={historySearch}
// //                 onChange={e => setHistorySearch(e.target.value)}
// //                 className="pl-9"
// //               />
// //             </div>
// //           </div>
// //         </CardContent>
// //       </Card>

// //       {/* Summary Stats */}
// //       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
// //         <Card>
// //           <CardContent className="pt-5">
// //             <div className="flex justify-between items-start">
// //               <div>
// //                 <p className="text-xs text-muted-foreground">Total Records</p>
// //                 <p className="text-2xl font-bold text-primary">{stats.total}</p>
// //                 <p className="text-xs text-muted-foreground mt-0.5">{stats.uniqueEmps} employees</p>
// //               </div>
// //               <Users className="w-7 h-7 text-primary/40" />
// //             </div>
// //           </CardContent>
// //         </Card>
// //         <Card>
// //           <CardContent className="pt-5">
// //             <div className="flex justify-between items-start">
// //               <div>
// //                 <p className="text-xs text-muted-foreground">Present</p>
// //                 <p className="text-2xl font-bold text-emerald-600">{stats.present}</p>
// //                 <p className="text-xs text-muted-foreground mt-0.5">{stats.rate}% rate</p>
// //               </div>
// //               <CheckCircle className="w-7 h-7 text-emerald-400" />
// //             </div>
// //           </CardContent>
// //         </Card>
// //         <Card>
// //           <CardContent className="pt-5">
// //             <div className="flex justify-between items-start">
// //               <div>
// //                 <p className="text-xs text-muted-foreground">Late Arrivals</p>
// //                 <p className="text-2xl font-bold text-amber-600">{stats.late}</p>
// //                 <p className="text-xs text-muted-foreground mt-0.5">After 09:00</p>
// //               </div>
// //               <Clock className="w-7 h-7 text-amber-400" />
// //             </div>
// //           </CardContent>
// //         </Card>
// //         <Card>
// //           <CardContent className="pt-5">
// //             <div className="flex justify-between items-start">
// //               <div>
// //                 <p className="text-xs text-muted-foreground">Flagged</p>
// //                 <p className="text-2xl font-bold text-red-600">{stats.flagged}</p>
// //                 <p className="text-xs text-muted-foreground mt-0.5">Verify issues</p>
// //               </div>
// //               <AlertTriangle className="w-7 h-7 text-red-400" />
// //             </div>
// //           </CardContent>
// //         </Card>
// //       </div>

// //       {/* Employee Summary Breakdown */}
// //       {byEmployee.length > 0 && (
// //         <Card>
// //           <CardHeader className="pb-3">
// //             <CardTitle className="text-base flex items-center gap-2">
// //               <TrendingUp className="w-4 h-4 text-primary" />
// //               Employee Summary
// //               <Badge variant="secondary">{byEmployee.length} employees</Badge>
// //             </CardTitle>
// //           </CardHeader>
// //           <CardContent className="p-0">
// //             <div className="overflow-x-auto">
// //               <Table>
// //                 <TableHeader>
// //                   <TableRow className="bg-muted/50">
// //                     <TableHead>Employee</TableHead>
// //                     <TableHead className="text-center text-emerald-600">Present</TableHead>
// //                     <TableHead className="text-center text-amber-600">Late</TableHead>
// //                     <TableHead className="text-center text-blue-600">Early Leave</TableHead>
// //                     <TableHead className="text-center text-red-600">Absent / Other</TableHead>
// //                     <TableHead className="text-center">Total Days</TableHead>
// //                     <TableHead className="text-center">Attendance Rate</TableHead>
// //                   </TableRow>
// //                 </TableHeader>
// //                 <TableBody>
// //                   {byEmployee.map(emp => {
// //                     const rate = emp.total > 0 ? Math.round((emp.present / emp.total) * 100) : 0;
// //                     return (
// //                       <TableRow key={emp.id}>
// //                         <TableCell>
// //                           <div className="flex items-center gap-2">
// //                             <Avatar className="w-7 h-7">
// //                               <AvatarFallback className="bg-primary/10 text-primary text-xs">
// //                                 {emp.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
// //                               </AvatarFallback>
// //                             </Avatar>
// //                             <span className="font-medium text-sm">{emp.name}</span>
// //                           </div>
// //                         </TableCell>
// //                         <TableCell className="text-center font-semibold text-emerald-600">{emp.present}</TableCell>
// //                         <TableCell className="text-center font-semibold text-amber-600">{emp.late}</TableCell>
// //                         <TableCell className="text-center font-semibold text-blue-600">{emp.earlyLeave}</TableCell>
// //                         <TableCell className="text-center font-semibold text-red-600">{emp.absent}</TableCell>
// //                         <TableCell className="text-center font-medium">{emp.total}</TableCell>
// //                         <TableCell className="text-center">
// //                           <div className="flex items-center justify-center gap-2">
// //                             <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
// //                               <div
// //                                 className={`h-full rounded-full ${rate >= 80 ? "bg-emerald-500" : rate >= 60 ? "bg-amber-500" : "bg-red-500"}`}
// //                                 style={{ width: `${rate}%` }}
// //                               />
// //                             </div>
// //                             <span className={`text-xs font-semibold ${rate >= 80 ? "text-emerald-600" : rate >= 60 ? "text-amber-600" : "text-red-600"}`}>
// //                               {rate}%
// //                             </span>
// //                           </div>
// //                         </TableCell>
// //                       </TableRow>
// //                     );
// //                   })}
// //                 </TableBody>
// //               </Table>
// //             </div>
// //           </CardContent>
// //         </Card>
// //       )}

// //       {/* Full Record Table */}
// //       <Card>
// //         <CardHeader className="pb-3">
// //           <div className="flex items-center justify-between">
// //             <CardTitle className="text-base flex items-center gap-2">
// //               <History className="w-4 h-4 text-primary" />
// //               All Records
// //             </CardTitle>
// //             <span className="text-xs text-muted-foreground">{filtered.length} records found</span>
// //           </div>
// //         </CardHeader>
// //         <CardContent className="p-0">
// //           <div className="overflow-x-auto">
// //             <Table>
// //               <TableHeader>
// //                 <TableRow className="bg-muted/50">
// //                   <TableHead>Employee</TableHead>
// //                   <TableHead>Date</TableHead>
// //                   <TableHead>Check In</TableHead>
// //                   <TableHead>Check Out</TableHead>
// //                   <TableHead>Duration</TableHead>
// //                   <TableHead>Verification</TableHead>
// //                   <TableHead>Status</TableHead>
// //                   <TableHead>Report</TableHead>
// //                   <TableHead className="text-right">Details</TableHead>
// //                 </TableRow>
// //               </TableHeader>
// //               <TableBody>
// //                 {paged.length > 0 ? (
// //                   paged.map(record => {
// //                     const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
// //                     const reportExists = hasReport(record);
// //                     return (
// //                       <TableRow key={record.id} className="hover:bg-muted/30">
// //                         <TableCell>
// //                           <div className="flex items-center gap-2">
// //                             <Avatar className="w-7 h-7">
// //                               <AvatarFallback className="bg-primary/10 text-primary text-xs">
// //                                 {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
// //                               </AvatarFallback>
// //                             </Avatar>
// //                             <div>
// //                               <p className="font-medium text-sm">{record.firstName} {record.lastName}</p>
// //                               <p className="text-xs text-muted-foreground">ID: {record.employeeId}</p>
// //                             </div>
// //                           </div>
// //                         </TableCell>
// //                         <TableCell className="text-sm font-medium">
// //                           {record.date
// //                             ? new Date(record.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
// //                             : "—"}
// //                         </TableCell>
// //                         <TableCell className="text-emerald-600 font-medium">{formatTime(record.timeArrival)}</TableCell>
// //                         <TableCell className="text-amber-600">{formatTime(record.endingTime)}</TableCell>
// //                         <TableCell className="text-muted-foreground">{calculateDuration(record.timeArrival, record.endingTime)}</TableCell>
// //                         <TableCell><VerificationPills face={record.faceMatchVerified} location={record.locationVerified} /></TableCell>
// //                         <TableCell>
// //                           <Badge className={`${config.bg} ${config.text} border-0`}>
// //                             {config.icon} <span className="ml-1">{record.status}</span>
// //                           </Badge>
// //                         </TableCell>
// //                         <TableCell>
// //                           <Button
// //                             variant="ghost"
// //                             size="sm"
// //                             onClick={() => setReportRecord(record)}
// //                             className={reportExists ? "text-blue-600 hover:text-blue-700" : "text-muted-foreground"}
// //                           >
// //                             <FileText className="w-4 h-4 mr-1" />
// //                             {reportExists ? "View" : "None"}
// //                           </Button>
// //                         </TableCell>
// //                         <TableCell className="text-right">
// //                           <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>
// //                             <Eye className="w-4 h-4" />
// //                           </Button>
// //                         </TableCell>
// //                       </TableRow>
// //                     );
// //                   })
// //                 ) : (
// //                   <TableRow>
// //                     <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
// //                       <History className="w-10 h-10 mx-auto mb-3 opacity-30" />
// //                       No records found for the selected filters
// //                     </TableCell>
// //                   </TableRow>
// //                 )}
// //               </TableBody>
// //             </Table>
// //           </div>

// //           {/* Pagination */}
// //           {totalPages > 1 && (
// //             <div className="p-4 border-t flex items-center justify-between">
// //               <span className="text-sm text-muted-foreground">
// //                 Page {historyPage} of {totalPages} · {filtered.length} total records
// //               </span>
// //               <div className="flex items-center gap-2">
// //                 <Button
// //                   variant="outline"
// //                   size="sm"
// //                   onClick={() => setHistoryPage(p => Math.max(1, p - 1))}
// //                   disabled={historyPage === 1}
// //                 >
// //                   <ChevronLeft className="w-4 h-4 mr-1" />
// //                   Prev
// //                 </Button>
// //                 <Button
// //                   variant="outline"
// //                   size="sm"
// //                   onClick={() => setHistoryPage(p => Math.min(totalPages, p + 1))}
// //                   disabled={historyPage === totalPages}
// //                 >
// //                   Next
// //                   <ChevronRight className="w-4 h-4 ml-1" />
// //                 </Button>
// //               </div>
// //             </div>
// //           )}
// //         </CardContent>
// //       </Card>

// //       {/* Modals */}
// //       <DetailModal
// //         record={selectedRecord}
// //         onClose={() => setSelectedRecord(null)}
// //         onViewReport={r => setReportRecord(r)}
// //       />
// //       <DailyReportModal
// //         record={reportRecord}
// //         onClose={() => setReportRecord(null)}
// //       />
// //     </div>
// //   );
// // };

// // // ─── Main Component ───────────────────────────────────────────────────────────
// // const Attendance = () => {
// //   const { user } = useAuth();
// //   const [activeTab, setActiveTab] = useState<TabType>("today");

// //   // ── Today tab state ──
// //   const [records, setRecords]               = useState<LiveAttendanceRecord[]>([]);
// //   const [employees, setEmployees]           = useState<Employee[]>([]);
// //   const [loading, setLoading]               = useState(true);
// //   const [error, setError]                   = useState<string | null>(null);
// //   const [search, setSearch]                 = useState("");
// //   const [statusFilter, setStatusFilter]     = useState("all");
// //   const [displayedItems, setDisplayedItems] = useState(10);
// //   const [selectedRecord, setSelectedRecord] = useState<LiveAttendanceRecord | null>(null);
// //   const [reportRecord, setReportRecord]     = useState<LiveAttendanceRecord | null>(null);
// //   const [lastUpdate, setLastUpdate]         = useState(new Date());
// //   const [isRefreshing, setIsRefreshing]     = useState(false);

// //   useEffect(() => {
// //     const loadData = async () => {
// //       try {
// //         setLoading(true);
// //         await attendanceStore.refresh();
// //         setRecords(attendanceStore.getTodayRecords());
// //         const empList = await employeeService.getAllEmployees();
// //         setEmployees(empList);
// //         setLastUpdate(new Date());
// //       } catch (err) {
// //         setError(err instanceof Error ? err.message : "Failed to load data");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     loadData();

// //     const unsubscribe = attendanceStore.subscribe((newRecords) => {
// //       const today = new Date().toISOString().split("T")[0];
// //       setRecords(newRecords.filter(r => r.date === today));
// //       setLastUpdate(new Date());
// //     });
// //     return () => unsubscribe();
// //   }, []);

// //   useEffect(() => {
// //     const handleAttendanceUpdate = () => {
// //       attendanceStore.refresh().then(() => {
// //         setRecords(attendanceStore.getTodayRecords());
// //         setLastUpdate(new Date());
// //       });
// //     };
// //     window.addEventListener("attendance-updated", handleAttendanceUpdate);
// //     return () => window.removeEventListener("attendance-updated", handleAttendanceUpdate);
// //   }, []);

// //   const handleRefresh = useCallback(async () => {
// //     setIsRefreshing(true);
// //     try {
// //       await attendanceStore.refresh();
// //       setRecords(attendanceStore.getTodayRecords());
// //       setLastUpdate(new Date());
// //     } finally {
// //       setIsRefreshing(false);
// //     }
// //   }, []);

// //   const filtered = records.filter(record => {
// //     const nameMatch   = `${record.firstName} ${record.lastName}`.toLowerCase().includes(search.toLowerCase());
// //     const statusMatch = statusFilter === "all" || record.status === statusFilter;
// //     return nameMatch && statusMatch;
// //   });

// //   const total          = records.length;
// //   const present        = records.filter(r => r.status === "Present").length;
// //   const late           = records.filter(r => r.status === "Late").length;
// //   const earlyLeave     = records.filter(r => r.status === "Early Leave").length;
// //   const flagged        = records.filter(r => !r.faceMatchVerified || !r.locationVerified).length;
// //   const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

// //   const checkedInIds = new Set(records.map(r => r.employeeId));
// //   const notCheckedIn = employees.filter(e => !checkedInIds.has(e.employeeId));

// //   const hasReport = (record: LiveAttendanceRecord) =>
// //     !!localStorage.getItem(`daily_report_${record.employeeId}_${record.date}`);

// //   if (loading) {
// //     return (
// //       <div className="flex items-center justify-center h-96">
// //         <div className="text-center space-y-3">
// //           <CalendarCheck className="w-10 h-10 animate-spin text-primary mx-auto" />
// //           <p className="text-muted-foreground">Loading attendance records...</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-6 p-6">

// //       {/* Header */}
// //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// //         <div>
// //           <h1 className="text-3xl font-bold tracking-tight">Attendance Management</h1>
// //           <p className="text-muted-foreground">
// //             {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
// //           </p>
// //         </div>
// //         {activeTab === "today" && (
// //           <div className="flex items-center gap-3">
// //             <p className="text-xs text-muted-foreground">Updated: {lastUpdate.toLocaleTimeString()}</p>
// //             <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
// //               <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
// //               Refresh
// //             </Button>
// //           </div>
// //         )}
// //       </div>

// //       {/* ── Tab Switcher ── */}
// //       <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
// //         <button
// //           onClick={() => setActiveTab("today")}
// //           className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
// //             activeTab === "today"
// //               ? "bg-background shadow-sm text-foreground"
// //               : "text-muted-foreground hover:text-foreground"
// //           }`}
// //         >
// //           <CalendarCheck className="w-4 h-4" />
// //           Today
// //         </button>
// //         <button
// //           onClick={() => setActiveTab("history")}
// //           className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
// //             activeTab === "history"
// //               ? "bg-background shadow-sm text-foreground"
// //               : "text-muted-foreground hover:text-foreground"
// //           }`}
// //         >
// //           <History className="w-4 h-4" />
// //           History
// //         </button>
// //       </div>

// //       {/* ─── TODAY TAB ─────────────────────────────────────────────────────── */}
// //       {activeTab === "today" && (
// //         <>
// //           {error && (
// //             <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-4 text-red-700 text-sm flex items-center gap-2">
// //               <AlertTriangle size={16} /> {error}
// //             </div>
// //           )}

// //           {/* Stats Grid */}
// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
// //             <StatsCard title="Present Today"  value={present}    sub={`${attendanceRate}% rate`} color="emerald" icon={<CheckCircle   className="w-8 h-8 text-emerald-500" />} />
// //             <StatsCard title="Late Arrivals"  value={late}       sub="After 09:00"               color="amber"   icon={<Clock         className="w-8 h-8 text-amber-500"   />} />
// //             <StatsCard title="Early Leave"    value={earlyLeave} sub="Before 17:00"              color="blue"    icon={<Clock         className="w-8 h-8 text-blue-500"    />} />
// //             <StatsCard title="Flagged"        value={flagged}    sub="Verification issues"        color="red"     icon={<AlertTriangle className="w-8 h-8 text-red-500"     />} />
// //           </div>

// //           {/* Not Checked In */}
// //           {notCheckedIn.length > 0 && (
// //             <Card>
// //               <CardHeader className="pb-3">
// //                 <div className="flex items-center gap-2">
// //                   <Clock className="w-4 h-4 text-muted-foreground" />
// //                   <CardTitle className="text-base">Not Checked In Today</CardTitle>
// //                   <Badge variant="secondary">{notCheckedIn.length} employees</Badge>
// //                 </div>
// //               </CardHeader>
// //               <CardContent>
// //                 <div className="flex flex-wrap gap-2">
// //                   {notCheckedIn.slice(0, 12).map(emp => (
// //                     <div key={emp.employeeId} className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full text-sm">
// //                       <Avatar className="w-6 h-6">
// //                         <AvatarFallback className="text-xs bg-primary/10">
// //                           {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
// //                         </AvatarFallback>
// //                       </Avatar>
// //                       <span>{emp.firstName} {emp.lastName}</span>
// //                     </div>
// //                   ))}
// //                   {notCheckedIn.length > 12 && (
// //                     <span className="px-3 py-1.5 text-muted-foreground">+{notCheckedIn.length - 12} more</span>
// //                   )}
// //                 </div>
// //               </CardContent>
// //             </Card>
// //           )}

// //           {/* Filters */}
// //           <Card>
// //             <CardHeader className="pb-3">
// //               <div className="flex flex-col sm:flex-row gap-3">
// //                 <div className="relative flex-1">
// //                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// //                   <Input
// //                     placeholder="Search by name..."
// //                     value={search}
// //                     onChange={e => setSearch(e.target.value)}
// //                     className="pl-9"
// //                   />
// //                 </div>
// //                 <Select value={statusFilter} onValueChange={setStatusFilter}>
// //                   <SelectTrigger className="w-full sm:w-40">
// //                     <Filter className="w-4 h-4 mr-2" />
// //                     <SelectValue placeholder="Status" />
// //                   </SelectTrigger>
// //                   <SelectContent>
// //                     <SelectItem value="all">All Statuses</SelectItem>
// //                     <SelectItem value="Present">Present</SelectItem>
// //                     <SelectItem value="Late">Late</SelectItem>
// //                     <SelectItem value="Early Leave">Early Leave</SelectItem>
// //                     <SelectItem value="Verification Failed">Verification Failed</SelectItem>
// //                   </SelectContent>
// //                 </Select>
// //               </div>
// //             </CardHeader>
// //           </Card>

// //           {/* Attendance Table */}
// //           <Card>
// //             <CardContent className="p-0">
// //               <div className="overflow-x-auto">
// //                 <Table>
// //                   <TableHeader>
// //                     <TableRow className="bg-muted/50">
// //                       <TableHead>Employee</TableHead>
// //                       <TableHead>Check In</TableHead>
// //                       <TableHead>Check Out</TableHead>
// //                       <TableHead>Duration</TableHead>
// //                       <TableHead>Verification</TableHead>
// //                       <TableHead>Status</TableHead>
// //                       <TableHead>Report</TableHead>
// //                       <TableHead className="text-right">Actions</TableHead>
// //                     </TableRow>
// //                   </TableHeader>
// //                   <TableBody>
// //                     {filtered.length > 0 ? (
// //                       filtered.slice(0, displayedItems).map(record => {
// //                         const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
// //                         const reportExists = hasReport(record);
// //                         return (
// //                           <TableRow key={record.id} className="hover:bg-muted/30">
// //                             <TableCell>
// //                               <div className="flex items-center gap-3">
// //                                 <Avatar className="w-8 h-8">
// //                                   <AvatarFallback className="bg-primary/10 text-primary text-xs">
// //                                     {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
// //                                   </AvatarFallback>
// //                                 </Avatar>
// //                                 <div>
// //                                   <p className="font-medium text-sm">{record.firstName} {record.lastName}</p>
// //                                   <p className="text-xs text-muted-foreground">ID: {record.employeeId}</p>
// //                                 </div>
// //                               </div>
// //                             </TableCell>
// //                             <TableCell className="text-emerald-600 font-medium">{formatTime(record.timeArrival)}</TableCell>
// //                             <TableCell className="text-amber-600">{formatTime(record.endingTime)}</TableCell>
// //                             <TableCell className="text-muted-foreground">{calculateDuration(record.timeArrival, record.endingTime)}</TableCell>
// //                             <TableCell><VerificationPills face={record.faceMatchVerified} location={record.locationVerified} /></TableCell>
// //                             <TableCell>
// //                               <Badge className={`${config.bg} ${config.text} border-0`}>
// //                                 {config.icon} <span className="ml-1">{record.status}</span>
// //                               </Badge>
// //                             </TableCell>
// //                             <TableCell>
// //                               <Button
// //                                 variant="ghost"
// //                                 size="sm"
// //                                 onClick={() => setReportRecord(record)}
// //                                 className={reportExists ? "text-blue-600 hover:text-blue-700" : "text-muted-foreground"}
// //                               >
// //                                 <FileText className="w-4 h-4 mr-1" />
// //                                 {reportExists ? "View" : "None"}
// //                               </Button>
// //                             </TableCell>
// //                             <TableCell className="text-right">
// //                               <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>
// //                                 <Eye className="w-4 h-4" />
// //                               </Button>
// //                             </TableCell>
// //                           </TableRow>
// //                         );
// //                       })
// //                     ) : (
// //                       <TableRow>
// //                         <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
// //                           <CalendarCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
// //                           {search ? "No records match your search" : "No attendance records for today"}
// //                         </TableCell>
// //                       </TableRow>
// //                     )}
// //                   </TableBody>
// //                 </Table>
// //               </div>

// //               {displayedItems < filtered.length && (
// //                 <div className="p-4 border-t text-center">
// //                   <Button variant="outline" onClick={() => setDisplayedItems(prev => prev + 10)}>
// //                     <ChevronDown className="w-4 h-4 mr-2" />
// //                     Load More ({filtered.length - displayedItems} remaining)
// //                   </Button>
// //                 </div>
// //               )}
// //             </CardContent>
// //           </Card>

// //           {/* Modals */}
// //           <DetailModal
// //             record={selectedRecord}
// //             onClose={() => setSelectedRecord(null)}
// //             onViewReport={r => setReportRecord(r)}
// //           />
// //           <DailyReportModal
// //             record={reportRecord}
// //             onClose={() => setReportRecord(null)}
// //           />
// //         </>
// //       )}

// //       {/* ─── HISTORY TAB ───────────────────────────────────────────────────── */}
// //       {activeTab === "history" && <HistoryTab />}
// //     </div>
// //   );
// // };

// // export default Attendance;



// // src/pages/Attendance.tsx
// import React, { useState, useEffect, useCallback, useMemo } from "react";
// import {
//   Camera, MapPin, CheckCircle, XCircle, Search, Filter,
//   CalendarCheck, Clock, ChevronDown, AlertTriangle,
//   Eye, RefreshCw, FileText, History, CalendarDays,
//   TrendingUp, Users, ChevronLeft, ChevronRight,
//   Calendar, Download,
// } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Calendar as CalendarComponent } from "@/components/ui/calendar";
// import { useAuth } from "@/contexts/AuthContext";
// import employeeService, { Employee } from "@/services/employeeService";
// import attendanceService from "@/services/attendanceService";
// import { AttendanceRecord } from "@/services/attendanceService";
// import { attendanceStore, LiveAttendanceRecord } from "@/store/AttendanceStore";
// import { format } from "date-fns";

// // ─── Types ────────────────────────────────────────────────────────────────────
// type TabType = "today" | "history";

// // ─── Status Styles ────────────────────────────────────────────────────────────
// const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
//   Present:              { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", icon: <CheckCircle className="w-3 h-3" /> },
//   Late:                 { bg: "bg-amber-100 dark:bg-amber-900/30",     text: "text-amber-700 dark:text-amber-400",     icon: <Clock className="w-3 h-3" /> },
//   "Early Leave":        { bg: "bg-blue-100 dark:bg-blue-900/30",       text: "text-blue-700 dark:text-blue-400",       icon: <Clock className="w-3 h-3" /> },
//   Absent:               { bg: "bg-red-100 dark:bg-red-900/30",         text: "text-red-700 dark:text-red-400",         icon: <XCircle className="w-3 h-3" /> },
//   "Verification Failed":{ bg: "bg-red-100 dark:bg-red-900/30",         text: "text-red-700 dark:text-red-400",         icon: <AlertTriangle className="w-3 h-3" /> },
// };

// const MONTHS = [
//   "January","February","March","April","May","June",
//   "July","August","September","October","November","December",
// ];

// const formatTime = (time?: string) => time?.substring(0, 5) || "—";

// const calculateDuration = (start?: string, end?: string): string => {
//   if (!start || !end) return "—";
//   const [h1, m1] = start.split(":").map(Number);
//   const [h2, m2] = end.split(":").map(Number);
//   const minutes = (h2 * 60 + m2) - (h1 * 60 + m1);
//   if (minutes <= 0) return "—";
//   return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
// };

// // ─── Verification Pills ───────────────────────────────────────────────────────
// const VerificationPills = ({ face, location }: { face?: boolean; location?: boolean }) => (
//   <div className="flex gap-1">
//     <Badge variant="outline" className={`text-xs ${face ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400" : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400"}`}>
//       <Camera className="w-3 h-3 mr-1" /> Face
//     </Badge>
//     <Badge variant="outline" className={`text-xs ${location ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400" : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400"}`}>
//       <MapPin className="w-3 h-3 mr-1" /> GPS
//     </Badge>
//   </div>
// );

// // ─── Daily Report Modal (HR View) ─────────────────────────────────────────────
// const DailyReportModal = ({ record, onClose }: { record: LiveAttendanceRecord | null; onClose: () => void }) => {
//   if (!record) return null;
//   const reportKey = `daily_report_${record.employeeId}_${record.date}`;
//   const savedReport = localStorage.getItem(reportKey);
//   let report: { summary: string; tasks: string[]; challenges: string; submittedAt: string } | null = null;
//   try { report = savedReport ? JSON.parse(savedReport) : null; } catch { report = null; }

//   return (
//     <Dialog open onOpenChange={onClose}>
//       <DialogContent className="max-w-lg">
//         <DialogHeader>
//           <DialogTitle className="flex items-center gap-2">
//             <FileText className="w-5 h-5 text-teal-600" />
//             Daily Report — {record.firstName} {record.lastName}
//           </DialogTitle>
//           <DialogDescription>{record.date}</DialogDescription>
//         </DialogHeader>
//         {report ? (
//           <div className="space-y-4">
//             <div className="flex items-center justify-between text-xs text-muted-foreground border-b pb-2">
//               <span>Submitted at {report.submittedAt}</span>
//               <Badge className="bg-green-100 text-green-700 border-0">Submitted</Badge>
//             </div>
//             <div>
//               <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Summary</p>
//               <p className="text-sm bg-muted/40 rounded-lg p-3">{report.summary}</p>
//             </div>
//             {report.tasks && report.tasks.length > 0 && (
//               <div>
//                 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Tasks Completed</p>
//                 <ul className="space-y-1">
//                   {report.tasks.map((task, i) => (
//                     <li key={i} className="flex items-start gap-2 text-sm">
//                       <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
//                       <span>{task}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}
//             {report.challenges && (
//               <div>
//                 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Challenges / Notes</p>
//                 <p className="text-sm bg-amber-50 border border-amber-100 rounded-lg p-3 text-amber-800">{report.challenges}</p>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="text-center py-10">
//             <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
//             <p className="text-muted-foreground font-medium">No report submitted yet</p>
//             <p className="text-sm text-muted-foreground mt-1">The employee has not submitted their daily report.</p>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Detail Modal ─────────────────────────────────────────────────────────────
// const DetailModal = ({
//   record, onClose, onViewReport,
// }: {
//   record: LiveAttendanceRecord | null;
//   onClose: () => void;
//   onViewReport: (record: LiveAttendanceRecord) => void;
// }) => {
//   if (!record) return null;
//   const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
//   const reportKey = `daily_report_${record.employeeId}_${record.date}`;
//   const hasReport = !!localStorage.getItem(reportKey);

//   return (
//     <Dialog open onOpenChange={onClose}>
//       <DialogContent className="max-w-md">
//         <DialogHeader>
//           <DialogTitle>Attendance Details</DialogTitle>
//           <DialogDescription>Complete attendance information</DialogDescription>
//         </DialogHeader>
//         <div className="space-y-4">
//           <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
//             <Avatar className="w-14 h-14 border-2 border-primary/20">
//               <AvatarFallback className="bg-primary/10 text-primary text-lg">
//                 {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
//               </AvatarFallback>
//             </Avatar>
//             <div>
//               <p className="font-semibold text-lg">{record.firstName} {record.lastName}</p>
//               <p className="text-sm text-muted-foreground">ID: {record.employeeId}</p>
//               <Badge className={`${config.bg} ${config.text} border-0 mt-1`}>
//                 {config.icon} <span className="ml-1">{record.status}</span>
//               </Badge>
//             </div>
//           </div>
//           <div className="grid grid-cols-2 gap-4 text-sm">
//             <div><p className="text-muted-foreground text-xs">Date</p><p className="font-medium">{record.date}</p></div>
//             <div><p className="text-muted-foreground text-xs">Duration</p><p className="font-medium">{calculateDuration(record.timeArrival, record.endingTime)}</p></div>
//             <div><p className="text-muted-foreground text-xs">Check In</p><p className="font-medium text-emerald-600">{formatTime(record.timeArrival)}</p></div>
//             <div><p className="text-muted-foreground text-xs">Check Out</p><p className="font-medium text-amber-600">{formatTime(record.endingTime)}</p></div>
//             <div><p className="text-muted-foreground text-xs">Face Verified</p><p className="font-medium">{record.faceMatchVerified ? "Yes" : "No"}</p></div>
//             <div><p className="text-muted-foreground text-xs">GPS Verified</p><p className="font-medium">{record.locationVerified ? "Yes" : "No"}</p></div>
//             {record.verificationConfidence != null && (
//               <div className="col-span-2">
//                 <p className="text-muted-foreground text-xs">Confidence Score</p>
//                 <p className="font-medium">{`${(record.verificationConfidence * 100).toFixed(0)}%`}</p>
//               </div>
//             )}
//             {record.arrivalLatitude && (
//               <div className="col-span-2">
//                 <p className="text-muted-foreground text-xs">Check-in Location</p>
//                 <p className="font-medium text-xs font-mono">{record.arrivalLatitude.toFixed(6)}, {record.arrivalLongitude?.toFixed(6)}</p>
//               </div>
//             )}
//           </div>
//           <div className="pt-2 border-t">
//             <Button
//               variant={hasReport ? "default" : "outline"}
//               className="w-full bg-teal-600 hover:bg-teal-500"
//               onClick={() => { onClose(); onViewReport(record); }}
//             >
//               <FileText className="w-4 h-4 mr-2" />
//               {hasReport ? "View Daily Report" : "No Report Yet"}
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Stats Card ───────────────────────────────────────────────────────────────
// const StatsCard = ({ title, value, sub, color, icon }: {
//   title: string; value: number | string; sub?: string; color: string; icon: React.ReactNode;
// }) => (
//   <Card className="border-border/40 shadow-sm">
//     <CardContent className="pt-6">
//       <div className="flex justify-between items-start">
//         <div>
//           <p className="text-sm text-muted-foreground">{title}</p>
//           <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
//           {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
//         </div>
//         {icon}
//       </div>
//     </CardContent>
//   </Card>
// );

// // ─── History Tab (with Date Range Filtering & Pagination) ─────────────────────
// const HistoryTab = () => {
//   const currentYear  = new Date().getFullYear();

//   const [allRecords, setAllRecords]           = useState<LiveAttendanceRecord[]>([]);
//   const [historyLoading, setHistoryLoading]   = useState(true);
//   const [historyError, setHistoryError]       = useState<string | null>(null);
  
//   // Date Range Filtering
//   const [dateRange, setDateRange] = useState<"month" | "custom" | "year">("month");
//   const [selectedYear, setSelectedYear]       = useState(currentYear);
//   const [selectedMonth, setSelectedMonth]     = useState<number | "all">(new Date().getMonth());
//   const [customStartDate, setCustomStartDate] = useState<Date | undefined>(new Date(new Date().setDate(1)));
//   const [customEndDate, setCustomEndDate]     = useState<Date | undefined>(new Date());
  
//   const [historySearch, setHistorySearch]     = useState("");
//   const [historyStatus, setHistoryStatus]     = useState("all");
//   const [historyPage, setHistoryPage]         = useState(1);
//   const [selectedRecord, setSelectedRecord]   = useState<LiveAttendanceRecord | null>(null);
//   const [reportRecord, setReportRecord]       = useState<LiveAttendanceRecord | null>(null);
//   const PAGE_SIZE = 10; // Pagination: 10 records per page

//   const yearOptions = Array.from({ length: 4 }, (_, i) => currentYear - i);

//   // Load ALL attendance records
//   useEffect(() => {
//     const load = async () => {
//       setHistoryLoading(true);
//       setHistoryError(null);
//       try {
//         const data = await attendanceService.getAll();
//         setAllRecords(data as unknown as LiveAttendanceRecord[]);
//       } catch (err) {
//         setHistoryError(err instanceof Error ? err.message : "Failed to load attendance history");
//       } finally {
//         setHistoryLoading(false);
//       }
//     };
//     load();
//   }, []);

//   // Filter records with date range support
//   const filtered = useMemo(() => {
//     return allRecords.filter(r => {
//       if (!r.date) return false;
//       const d = new Date(r.date);
      
//       // Date range filtering
//       let dateMatch = true;
//       if (dateRange === "year") {
//         dateMatch = d.getFullYear() === selectedYear;
//       } else if (dateRange === "month" && selectedMonth !== "all") {
//         dateMatch = d.getFullYear() === selectedYear && d.getMonth() === selectedMonth;
//       } else if (dateRange === "month" && selectedMonth === "all") {
//         dateMatch = d.getFullYear() === selectedYear;
//       } else if (dateRange === "custom" && customStartDate && customEndDate) {
//         const start = new Date(customStartDate);
//         start.setHours(0, 0, 0, 0);
//         const end = new Date(customEndDate);
//         end.setHours(23, 59, 59, 999);
//         dateMatch = d >= start && d <= end;
//       }
      
//       const nameMatch   = `${r.firstName} ${r.lastName}`.toLowerCase().includes(historySearch.toLowerCase());
//       const statusMatch = historyStatus === "all" || r.status === historyStatus;
//       return dateMatch && nameMatch && statusMatch;
//     });
//   }, [allRecords, dateRange, selectedYear, selectedMonth, customStartDate, customEndDate, historySearch, historyStatus]);

//   // Reset page on filter change
//   useEffect(() => { setHistoryPage(1); }, [dateRange, selectedYear, selectedMonth, customStartDate, customEndDate, historySearch, historyStatus]);

//   const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
//   const paged = filtered.slice((historyPage - 1) * PAGE_SIZE, historyPage * PAGE_SIZE);

//   const stats = useMemo(() => {
//     const present    = filtered.filter(r => r.status === "Present").length;
//     const late       = filtered.filter(r => r.status === "Late").length;
//     const earlyLeave = filtered.filter(r => r.status === "Early Leave").length;
//     const flagged    = filtered.filter(r => !r.faceMatchVerified || !r.locationVerified).length;
//     const rate       = filtered.length > 0 ? Math.round((present / filtered.length) * 100) : 0;
//     const uniqueEmps = new Set(filtered.map(r => r.employeeId)).size;
//     return { present, late, earlyLeave, flagged, rate, total: filtered.length, uniqueEmps };
//   }, [filtered]);

//   const byEmployee = useMemo(() => {
//     const map = new Map<string, { name: string; id: string | number; present: number; late: number; earlyLeave: number; absent: number; total: number }>();
//     filtered.forEach(r => {
//       const key = String(r.employeeId);
//       if (!map.has(key)) {
//         map.set(key, { name: `${r.firstName} ${r.lastName}`, id: r.employeeId, present: 0, late: 0, earlyLeave: 0, absent: 0, total: 0 });
//       }
//       const entry = map.get(key)!;
//       entry.total++;
//       if (r.status === "Present")           entry.present++;
//       else if (r.status === "Late")         entry.late++;
//       else if (r.status === "Early Leave")  entry.earlyLeave++;
//       else                                  entry.absent++;
//     });
//     return Array.from(map.values()).sort((a, b) => b.total - a.total);
//   }, [filtered]);

//   const hasReport = (record: LiveAttendanceRecord) =>
//     !!localStorage.getItem(`daily_report_${record.employeeId}_${record.date}`);

//   const handleExport = () => {
//     // Export filtered data as CSV
//     const headers = ["Employee", "Date", "Check In", "Check Out", "Duration", "Status", "Face Verified", "GPS Verified"];
//     const rows = filtered.map(r => [
//       `${r.firstName} ${r.lastName}`,
//       r.date,
//       formatTime(r.timeArrival),
//       formatTime(r.endingTime),
//       calculateDuration(r.timeArrival, r.endingTime),
//       r.status,
//       r.faceMatchVerified ? "Yes" : "No",
//       r.locationVerified ? "Yes" : "No",
//     ]);
//     const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `attendance_history_${new Date().toISOString().split("T")[0]}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   if (historyLoading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <div className="text-center space-y-3">
//           <History className="w-10 h-10 animate-spin text-teal-600 mx-auto" />
//           <p className="text-muted-foreground">Loading attendance history...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">

//       {historyError && (
//         <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-4 text-red-700 text-sm flex items-center gap-2">
//           <AlertTriangle size={16} /> {historyError}
//         </div>
//       )}

//       {/* Period Selector with Date Range */}
//       <Card className="border-border/40 shadow-sm">
//         <CardHeader className="pb-3">
//           <CardTitle className="text-base flex items-center gap-2">
//             <CalendarDays className="w-4 h-4 text-teal-600" />
//             Filter Period
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-4">
//             <div className="flex flex-wrap gap-3">
//               <Button
//                 variant={dateRange === "month" ? "default" : "outline"}
//                 size="sm"
//                 onClick={() => setDateRange("month")}
//                 className={dateRange === "month" ? "bg-teal-600 hover:bg-teal-500" : ""}
//               >
//                 Month
//               </Button>
//               <Button
//                 variant={dateRange === "year" ? "default" : "outline"}
//                 size="sm"
//                 onClick={() => setDateRange("year")}
//                 className={dateRange === "year" ? "bg-teal-600 hover:bg-teal-500" : ""}
//               >
//                 Year
//               </Button>
//               <Button
//                 variant={dateRange === "custom" ? "default" : "outline"}
//                 size="sm"
//                 onClick={() => setDateRange("custom")}
//                 className={dateRange === "custom" ? "bg-teal-600 hover:bg-teal-500" : ""}
//               >
//                 Custom Range
//               </Button>
//             </div>

//             {dateRange === "month" && (
//               <div className="flex flex-wrap gap-3">
//                 <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
//                   <SelectTrigger className="w-32">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {yearOptions.map(y => (
//                       <SelectItem key={y} value={String(y)}>{y}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//                 <Select value={String(selectedMonth)} onValueChange={v => setSelectedMonth(v === "all" ? "all" : Number(v))}>
//                   <SelectTrigger className="w-40">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Months</SelectItem>
//                     {MONTHS.map((m, i) => (
//                       <SelectItem key={i} value={String(i)}>{m}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             )}

//             {dateRange === "year" && (
//               <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
//                 <SelectTrigger className="w-32">
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {yearOptions.map(y => (
//                     <SelectItem key={y} value={String(y)}>{y}</SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//             )}

//             {dateRange === "custom" && (
//               <div className="flex flex-wrap gap-3 items-center">
//                 <Popover>
//                   <PopoverTrigger asChild>
//                     <Button variant="outline" className="w-48">
//                       <Calendar className="w-4 h-4 mr-2" />
//                       {customStartDate ? format(customStartDate, "PPP") : "Start Date"}
//                     </Button>
//                   </PopoverTrigger>
//                   <PopoverContent className="w-auto p-0">
//                     <CalendarComponent
//                       mode="single"
//                       selected={customStartDate}
//                       onSelect={setCustomStartDate}
//                       initialFocus
//                     />
//                   </PopoverContent>
//                 </Popover>
//                 <span>→</span>
//                 <Popover>
//                   <PopoverTrigger asChild>
//                     <Button variant="outline" className="w-48">
//                       <Calendar className="w-4 h-4 mr-2" />
//                       {customEndDate ? format(customEndDate, "PPP") : "End Date"}
//                     </Button>
//                   </PopoverTrigger>
//                   <PopoverContent className="w-auto p-0">
//                     <CalendarComponent
//                       mode="single"
//                       selected={customEndDate}
//                       onSelect={setCustomEndDate}
//                       initialFocus
//                     />
//                   </PopoverContent>
//                 </Popover>
//               </div>
//             )}

//             <div className="flex flex-wrap gap-3">
//               <Select value={historyStatus} onValueChange={setHistoryStatus}>
//                 <SelectTrigger className="w-44">
//                   <Filter className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="All Statuses" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Statuses</SelectItem>
//                   <SelectItem value="Present">Present</SelectItem>
//                   <SelectItem value="Late">Late</SelectItem>
//                   <SelectItem value="Early Leave">Early Leave</SelectItem>
//                   <SelectItem value="Verification Failed">Verification Failed</SelectItem>
//                 </SelectContent>
//               </Select>

//               <div className="relative flex-1 min-w-[200px]">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                 <Input
//                   placeholder="Search by employee name..."
//                   value={historySearch}
//                   onChange={e => setHistorySearch(e.target.value)}
//                   className="pl-9"
//                 />
//               </div>

//               <Button variant="outline" onClick={handleExport} className="gap-2">
//                 <Download className="w-4 h-4" />
//                 Export CSV
//               </Button>
//             </div>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Summary Stats */}
//       <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//         <Card className="border-border/40 shadow-sm">
//           <CardContent className="pt-5">
//             <div className="flex justify-between items-start">
//               <div>
//                 <p className="text-xs text-muted-foreground">Total Records</p>
//                 <p className="text-2xl font-bold text-teal-600">{stats.total}</p>
//                 <p className="text-xs text-muted-foreground mt-0.5">{stats.uniqueEmps} employees</p>
//               </div>
//               <Users className="w-7 h-7 text-teal-400" />
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="border-border/40 shadow-sm">
//           <CardContent className="pt-5">
//             <div className="flex justify-between items-start">
//               <div>
//                 <p className="text-xs text-muted-foreground">Present</p>
//                 <p className="text-2xl font-bold text-emerald-600">{stats.present}</p>
//                 <p className="text-xs text-muted-foreground mt-0.5">{stats.rate}% rate</p>
//               </div>
//               <CheckCircle className="w-7 h-7 text-emerald-400" />
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="border-border/40 shadow-sm">
//           <CardContent className="pt-5">
//             <div className="flex justify-between items-start">
//               <div>
//                 <p className="text-xs text-muted-foreground">Late Arrivals</p>
//                 <p className="text-2xl font-bold text-amber-600">{stats.late}</p>
//                 <p className="text-xs text-muted-foreground mt-0.5">After 09:00</p>
//               </div>
//               <Clock className="w-7 h-7 text-amber-400" />
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="border-border/40 shadow-sm">
//           <CardContent className="pt-5">
//             <div className="flex justify-between items-start">
//               <div>
//                 <p className="text-xs text-muted-foreground">Flagged</p>
//                 <p className="text-2xl font-bold text-red-600">{stats.flagged}</p>
//                 <p className="text-xs text-muted-foreground mt-0.5">Verify issues</p>
//               </div>
//               <AlertTriangle className="w-7 h-7 text-red-400" />
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Employee Summary Breakdown */}
//       {byEmployee.length > 0 && (
//         <Card className="border-border/40 shadow-sm">
//           <CardHeader className="pb-3">
//             <CardTitle className="text-base flex items-center gap-2">
//               <TrendingUp className="w-4 h-4 text-teal-600" />
//               Employee Summary
//               <Badge variant="secondary">{byEmployee.length} employees</Badge>
//             </CardTitle>
//           </CardHeader>
//           <CardContent className="p-0">
//             <div className="overflow-x-auto">
//               <Table>
//                 <TableHeader>
//                   <TableRow className="bg-muted/50">
//                     <TableHead>Employee</TableHead>
//                     <TableHead className="text-center text-emerald-600">Present</TableHead>
//                     <TableHead className="text-center text-amber-600">Late</TableHead>
//                     <TableHead className="text-center text-blue-600">Early Leave</TableHead>
//                     <TableHead className="text-center text-red-600">Absent / Other</TableHead>
//                     <TableHead className="text-center">Total Days</TableHead>
//                     <TableHead className="text-center">Attendance Rate</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {byEmployee.map(emp => {
//                     const rate = emp.total > 0 ? Math.round((emp.present / emp.total) * 100) : 0;
//                     return (
//                       <TableRow key={emp.id}>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <Avatar className="w-7 h-7">
//                               <AvatarFallback className="bg-teal-100 text-teal-700 text-xs">
//                                 {emp.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
//                               </AvatarFallback>
//                             </Avatar>
//                             <span className="font-medium text-sm">{emp.name}</span>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-center font-semibold text-emerald-600">{emp.present}</TableCell>
//                         <TableCell className="text-center font-semibold text-amber-600">{emp.late}</TableCell>
//                         <TableCell className="text-center font-semibold text-blue-600">{emp.earlyLeave}</TableCell>
//                         <TableCell className="text-center font-semibold text-red-600">{emp.absent}</TableCell>
//                         <TableCell className="text-center font-medium">{emp.total}</TableCell>
//                         <TableCell className="text-center">
//                           <div className="flex items-center justify-center gap-2">
//                             <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
//                               <div
//                                 className={`h-full rounded-full ${rate >= 80 ? "bg-emerald-500" : rate >= 60 ? "bg-amber-500" : "bg-red-500"}`}
//                                 style={{ width: `${rate}%` }}
//                               />
//                             </div>
//                             <span className={`text-xs font-semibold ${rate >= 80 ? "text-emerald-600" : rate >= 60 ? "text-amber-600" : "text-red-600"}`}>
//                               {rate}%
//                             </span>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })}
//                 </TableBody>
//               </Table>
//             </div>
//           </CardContent>
//         </Card>
//       )}

//       {/* Full Record Table with Pagination */}
//       <Card className="border-border/40 shadow-sm">
//         <CardHeader className="pb-3">
//           <div className="flex items-center justify-between">
//             <CardTitle className="text-base flex items-center gap-2">
//               <History className="w-4 h-4 text-teal-600" />
//               All Records
//             </CardTitle>
//             <span className="text-xs text-muted-foreground">{filtered.length} records found</span>
//           </div>
//         </CardHeader>
//         <CardContent className="p-0">
//           <div className="overflow-x-auto">
//             <Table>
//               <TableHeader>
//                 <TableRow className="bg-muted/50">
//                   <TableHead>Employee</TableHead>
//                   <TableHead>Date</TableHead>
//                   <TableHead>Check In</TableHead>
//                   <TableHead>Check Out</TableHead>
//                   <TableHead>Duration</TableHead>
//                   <TableHead>Verification</TableHead>
//                   <TableHead>Status</TableHead>
//                   <TableHead>Report</TableHead>
//                   <TableHead className="text-right">Details</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {paged.length > 0 ? (
//                   paged.map(record => {
//                     const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
//                     const reportExists = hasReport(record);
//                     return (
//                       <TableRow key={record.id} className="hover:bg-muted/30">
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <Avatar className="w-7 h-7">
//                               <AvatarFallback className="bg-teal-100 text-teal-700 text-xs">
//                                 {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
//                               </AvatarFallback>
//                             </Avatar>
//                             <div>
//                               <p className="font-medium text-sm">{record.firstName} {record.lastName}</p>
//                               <p className="text-xs text-muted-foreground">ID: {record.employeeId}</p>
//                             </div>
//                           </div>
//                         </TableCell>
//                         <TableCell className="text-sm font-medium">
//                           {record.date
//                             ? new Date(record.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
//                             : "—"}
//                         </TableCell>
//                         <TableCell className="text-emerald-600 font-medium">{formatTime(record.timeArrival)}</TableCell>
//                         <TableCell className="text-amber-600">{formatTime(record.endingTime)}</TableCell>
//                         <TableCell className="text-muted-foreground">{calculateDuration(record.timeArrival, record.endingTime)}</TableCell>
//                         <TableCell><VerificationPills face={record.faceMatchVerified} location={record.locationVerified} /></TableCell>
//                         <TableCell>
//                           <Badge className={`${config.bg} ${config.text} border-0`}>
//                             {config.icon} <span className="ml-1">{record.status}</span>
//                           </Badge>
//                         </TableCell>
//                         <TableCell>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             onClick={() => setReportRecord(record)}
//                             className={reportExists ? "text-teal-600 hover:text-teal-700" : "text-muted-foreground"}
//                           >
//                             <FileText className="w-4 h-4 mr-1" />
//                             {reportExists ? "View" : "None"}
//                           </Button>
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>
//                             <Eye className="w-4 h-4" />
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     );
//                   })
//                 ) : (
//                   <TableRow>
//                     <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
//                       <History className="w-10 h-10 mx-auto mb-3 opacity-30" />
//                       No records found for the selected filters
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </div>

//           {/* Pagination Controls */}
//           {totalPages > 1 && (
//             <div className="p-4 border-t flex items-center justify-between flex-wrap gap-3">
//               <span className="text-sm text-muted-foreground">
//                 Page {historyPage} of {totalPages} · {filtered.length} total records
//               </span>
//               <div className="flex items-center gap-2">
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => setHistoryPage(p => Math.max(1, p - 1))}
//                   disabled={historyPage === 1}
//                 >
//                   <ChevronLeft className="w-4 h-4 mr-1" />
//                   Prev
//                 </Button>
//                 <div className="flex gap-1">
//                   {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                     let pageNum = historyPage;
//                     if (totalPages <= 5) pageNum = i + 1;
//                     else if (historyPage <= 3) pageNum = i + 1;
//                     else if (historyPage >= totalPages - 2) pageNum = totalPages - 4 + i;
//                     else pageNum = historyPage - 2 + i;
                    
//                     if (pageNum < 1 || pageNum > totalPages) return null;
//                     return (
//                       <Button
//                         key={pageNum}
//                         variant={historyPage === pageNum ? "default" : "outline"}
//                         size="sm"
//                         className={`w-8 h-8 p-0 ${historyPage === pageNum ? "bg-teal-600 hover:bg-teal-500" : ""}`}
//                         onClick={() => setHistoryPage(pageNum)}
//                       >
//                         {pageNum}
//                       </Button>
//                     );
//                   })}
//                 </div>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => setHistoryPage(p => Math.min(totalPages, p + 1))}
//                   disabled={historyPage === totalPages}
//                 >
//                   Next
//                   <ChevronRight className="w-4 h-4 ml-1" />
//                 </Button>
//               </div>
//             </div>
//           )}
//         </CardContent>
//       </Card>

//       {/* Modals */}
//       <DetailModal
//         record={selectedRecord}
//         onClose={() => setSelectedRecord(null)}
//         onViewReport={r => setReportRecord(r)}
//       />
//       <DailyReportModal
//         record={reportRecord}
//         onClose={() => setReportRecord(null)}
//       />
//     </div>
//   );
// };

// // ─── Main Component ───────────────────────────────────────────────────────────
// const Attendance = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState<TabType>("today");

//   // ── Today tab state ──
//   const [records, setRecords]               = useState<LiveAttendanceRecord[]>([]);
//   const [employees, setEmployees]           = useState<Employee[]>([]);
//   const [loading, setLoading]               = useState(true);
//   const [error, setError]                   = useState<string | null>(null);
//   const [search, setSearch]                 = useState("");
//   const [statusFilter, setStatusFilter]     = useState("all");
//   const [displayedItems, setDisplayedItems] = useState(10);
//   const [selectedRecord, setSelectedRecord] = useState<LiveAttendanceRecord | null>(null);
//   const [reportRecord, setReportRecord]     = useState<LiveAttendanceRecord | null>(null);
//   const [lastUpdate, setLastUpdate]         = useState(new Date());
//   const [isRefreshing, setIsRefreshing]     = useState(false);

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         setLoading(true);
//         await attendanceStore.refresh();
//         setRecords(attendanceStore.getTodayRecords());
//         const empList = await employeeService.getAllEmployees();
//         setEmployees(empList);
//         setLastUpdate(new Date());
//       } catch (err) {
//         setError(err instanceof Error ? err.message : "Failed to load data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadData();

//     const unsubscribe = attendanceStore.subscribe((newRecords) => {
//       const today = new Date().toISOString().split("T")[0];
//       setRecords(newRecords.filter(r => r.date === today));
//       setLastUpdate(new Date());
//     });
//     return () => unsubscribe();
//   }, []);

//   useEffect(() => {
//     const handleAttendanceUpdate = () => {
//       attendanceStore.refresh().then(() => {
//         setRecords(attendanceStore.getTodayRecords());
//         setLastUpdate(new Date());
//       });
//     };
//     window.addEventListener("attendance-updated", handleAttendanceUpdate);
//     return () => window.removeEventListener("attendance-updated", handleAttendanceUpdate);
//   }, []);

//   const handleRefresh = useCallback(async () => {
//     setIsRefreshing(true);
//     try {
//       await attendanceStore.refresh();
//       setRecords(attendanceStore.getTodayRecords());
//       setLastUpdate(new Date());
//     } finally {
//       setIsRefreshing(false);
//     }
//   }, []);

//   const filtered = records.filter(record => {
//     const nameMatch   = `${record.firstName} ${record.lastName}`.toLowerCase().includes(search.toLowerCase());
//     const statusMatch = statusFilter === "all" || record.status === statusFilter;
//     return nameMatch && statusMatch;
//   });

//   const total          = records.length;
//   const present        = records.filter(r => r.status === "Present").length;
//   const late           = records.filter(r => r.status === "Late").length;
//   const earlyLeave     = records.filter(r => r.status === "Early Leave").length;
//   const flagged        = records.filter(r => !r.faceMatchVerified || !r.locationVerified).length;
//   const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

//   const checkedInIds = new Set(records.map(r => r.employeeId));
//   const notCheckedIn = employees.filter(e => !checkedInIds.has(e.employeeId));

//   const hasReport = (record: LiveAttendanceRecord) =>
//     !!localStorage.getItem(`daily_report_${record.employeeId}_${record.date}`);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center space-y-3">
//           <CalendarCheck className="w-10 h-10 animate-spin text-teal-600 mx-auto" />
//           <p className="text-muted-foreground">Loading attendance records...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6 p-6">

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-2xl font-black tracking-tight text-foreground">Attendance Management</h1>
//           <p className="text-sm text-muted-foreground">
//             {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
//           </p>
//         </div>
//         {activeTab === "today" && (
//           <div className="flex items-center gap-3">
//             <p className="text-xs text-muted-foreground">Updated: {lastUpdate.toLocaleTimeString()}</p>
//             <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
//               <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
//               Refresh
//             </Button>
//           </div>
//         )}
//       </div>

//       {/* ── Tab Switcher ── */}
//       <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
//         <button
//           onClick={() => setActiveTab("today")}
//           className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
//             activeTab === "today"
//               ? "bg-white dark:bg-slate-900 shadow-sm text-foreground"
//               : "text-muted-foreground hover:text-foreground"
//           }`}
//         >
//           <CalendarCheck className="w-4 h-4" />
//           Today
//         </button>
//         <button
//           onClick={() => setActiveTab("history")}
//           className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
//             activeTab === "history"
//               ? "bg-white dark:bg-slate-900 shadow-sm text-foreground"
//               : "text-muted-foreground hover:text-foreground"
//           }`}
//         >
//           <History className="w-4 h-4" />
//           History
//         </button>
//       </div>

//       {/* ─── TODAY TAB ─────────────────────────────────────────────────────── */}
//       {activeTab === "today" && (
//         <>
//           {error && (
//             <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-4 text-red-700 text-sm flex items-center gap-2">
//               <AlertTriangle size={16} /> {error}
//             </div>
//           )}

//           {/* Stats Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//             <StatsCard title="Present Today"  value={present}    sub={`${attendanceRate}% rate`} color="emerald" icon={<CheckCircle   className="w-8 h-8 text-emerald-500" />} />
//             <StatsCard title="Late Arrivals"  value={late}       sub="After 09:00"               color="amber"   icon={<Clock         className="w-8 h-8 text-amber-500"   />} />
//             <StatsCard title="Early Leave"    value={earlyLeave} sub="Before 17:00"              color="blue"    icon={<Clock         className="w-8 h-8 text-blue-500"    />} />
//             <StatsCard title="Flagged"        value={flagged}    sub="Verification issues"        color="red"     icon={<AlertTriangle className="w-8 h-8 text-red-500"     />} />
//           </div>

//           {/* Not Checked In */}
//           {notCheckedIn.length > 0 && (
//             <Card className="border-border/40 shadow-sm">
//               <CardHeader className="pb-3">
//                 <div className="flex items-center gap-2">
//                   <Clock className="w-4 h-4 text-muted-foreground" />
//                   <CardTitle className="text-base">Not Checked In Today</CardTitle>
//                   <Badge variant="secondary">{notCheckedIn.length} employees</Badge>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="flex flex-wrap gap-2">
//                   {notCheckedIn.slice(0, 12).map(emp => (
//                     <div key={emp.employeeId} className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full text-sm">
//                       <Avatar className="w-6 h-6">
//                         <AvatarFallback className="text-xs bg-teal-100 text-teal-700">
//                           {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
//                         </AvatarFallback>
//                       </Avatar>
//                       <span>{emp.firstName} {emp.lastName}</span>
//                     </div>
//                   ))}
//                   {notCheckedIn.length > 12 && (
//                     <span className="px-3 py-1.5 text-muted-foreground">+{notCheckedIn.length - 12} more</span>
//                   )}
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {/* Filters */}
//           <Card className="border-border/40 shadow-sm">
//             <CardHeader className="pb-3">
//               <div className="flex flex-col sm:flex-row gap-3">
//                 <div className="relative flex-1">
//                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                   <Input
//                     placeholder="Search by name..."
//                     value={search}
//                     onChange={e => setSearch(e.target.value)}
//                     className="pl-9"
//                   />
//                 </div>
//                 <Select value={statusFilter} onValueChange={setStatusFilter}>
//                   <SelectTrigger className="w-full sm:w-40">
//                     <Filter className="w-4 h-4 mr-2" />
//                     <SelectValue placeholder="Status" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Statuses</SelectItem>
//                     <SelectItem value="Present">Present</SelectItem>
//                     <SelectItem value="Late">Late</SelectItem>
//                     <SelectItem value="Early Leave">Early Leave</SelectItem>
//                     <SelectItem value="Verification Failed">Verification Failed</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </CardHeader>
//           </Card>

//           {/* Attendance Table */}
//           <Card className="border-border/40 shadow-sm">
//             <CardContent className="p-0">
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-muted/50">
//                       <TableHead>Employee</TableHead>
//                       <TableHead>Check In</TableHead>
//                       <TableHead>Check Out</TableHead>
//                       <TableHead>Duration</TableHead>
//                       <TableHead>Verification</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead>Report</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filtered.length > 0 ? (
//                       filtered.slice(0, displayedItems).map(record => {
//                         const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
//                         const reportExists = hasReport(record);
//                         return (
//                           <TableRow key={record.id} className="hover:bg-muted/30">
//                             <TableCell>
//                               <div className="flex items-center gap-3">
//                                 <Avatar className="w-8 h-8">
//                                   <AvatarFallback className="bg-teal-100 text-teal-700 text-xs">
//                                     {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
//                                   </AvatarFallback>
//                                 </Avatar>
//                                 <div>
//                                   <p className="font-medium text-sm">{record.firstName} {record.lastName}</p>
//                                   <p className="text-xs text-muted-foreground">ID: {record.employeeId}</p>
//                                 </div>
//                               </div>
//                             </TableCell>
//                             <TableCell className="text-emerald-600 font-medium">{formatTime(record.timeArrival)}</TableCell>
//                             <TableCell className="text-amber-600">{formatTime(record.endingTime)}</TableCell>
//                             <TableCell className="text-muted-foreground">{calculateDuration(record.timeArrival, record.endingTime)}</TableCell>
//                             <TableCell><VerificationPills face={record.faceMatchVerified} location={record.locationVerified} /></TableCell>
//                             <TableCell>
//                               <Badge className={`${config.bg} ${config.text} border-0`}>
//                                 {config.icon} <span className="ml-1">{record.status}</span>
//                               </Badge>
//                             </TableCell>
//                             <TableCell>
//                               <Button
//                                 variant="ghost"
//                                 size="sm"
//                                 onClick={() => setReportRecord(record)}
//                                 className={reportExists ? "text-teal-600 hover:text-teal-700" : "text-muted-foreground"}
//                               >
//                                 <FileText className="w-4 h-4 mr-1" />
//                                 {reportExists ? "View" : "None"}
//                               </Button>
//                             </TableCell>
//                             <TableCell className="text-right">
//                               <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>
//                                 <Eye className="w-4 h-4" />
//                               </Button>
//                             </TableCell>
//                           </TableRow>
//                         );
//                       })
//                     ) : (
//                       <TableRow>
//                         <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
//                           <CalendarCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
//                           {search ? "No records match your search" : "No attendance records for today"}
//                         </TableCell>
//                       </TableRow>
//                     )}
//                   </TableBody>
//                 </Table>
//               </div>

//               {/* Load More Button (Infinite Scroll style pagination for today tab) */}
//               {displayedItems < filtered.length && (
//                 <div className="p-4 border-t text-center">
//                   <Button variant="outline" onClick={() => setDisplayedItems(prev => prev + 10)}>
//                     <ChevronDown className="w-4 h-4 mr-2" />
//                     Load More ({filtered.length - displayedItems} remaining)
//                   </Button>
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Modals */}
//           <DetailModal
//             record={selectedRecord}
//             onClose={() => setSelectedRecord(null)}
//             onViewReport={r => setReportRecord(r)}
//           />
//           <DailyReportModal
//             record={reportRecord}
//             onClose={() => setReportRecord(null)}
//           />
//         </>
//       )}

//       {/* ─── HISTORY TAB ───────────────────────────────────────────────────── */}
//       {activeTab === "history" && <HistoryTab />}
//     </div>
//   );
// };

// export default Attendance;


// src/pages/Attendance.tsx
import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Camera, MapPin, CheckCircle, XCircle, Search, Filter,
  CalendarCheck, Clock, ChevronDown, AlertTriangle,
  Eye, RefreshCw, FileText, History, CalendarDays,
  TrendingUp, Users, ChevronLeft, ChevronRight,
  Calendar, Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { useAuth } from "@/contexts/AuthContext";
import employeeService, { Employee } from "@/services/employeeService";
import attendanceService from "@/services/attendanceService";
import { attendanceStore, LiveAttendanceRecord } from "@/store/AttendanceStore";
import { format } from "date-fns";

// ─── Types ────────────────────────────────────────────────────────────────────
type TabType = "today" | "history";

// ─── Status Styles ────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  Present:              { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-700 dark:text-emerald-400", icon: <CheckCircle className="w-3 h-3" /> },
  Late:                 { bg: "bg-amber-100 dark:bg-amber-900/30",     text: "text-amber-700 dark:text-amber-400",     icon: <Clock className="w-3 h-3" /> },
  "Early Leave":        { bg: "bg-blue-100 dark:bg-blue-900/30",       text: "text-blue-700 dark:text-blue-400",       icon: <Clock className="w-3 h-3" /> },
  Absent:               { bg: "bg-red-100 dark:bg-red-900/30",         text: "text-red-700 dark:text-red-400",         icon: <XCircle className="w-3 h-3" /> },
  "Verification Failed":{ bg: "bg-red-100 dark:bg-red-900/30",         text: "text-red-700 dark:text-red-400",         icon: <AlertTriangle className="w-3 h-3" /> },
};

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const formatTime = (time?: string) => time?.substring(0, 5) || "—";

const calculateDuration = (start?: string, end?: string): string => {
  if (!start || !end) return "—";
  const [h1, m1] = start.split(":").map(Number);
  const [h2, m2] = end.split(":").map(Number);
  const minutes = (h2 * 60 + m2) - (h1 * 60 + m1);
  if (minutes <= 0) return "—";
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

// ─── Verification Pills ───────────────────────────────────────────────────────
const VerificationPills = ({ face, location }: { face?: boolean; location?: boolean }) => (
  <div className="flex gap-1">
    <Badge variant="outline" className={`text-xs ${face ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400" : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400"}`}>
      <Camera className="w-3 h-3 mr-1" /> Face
    </Badge>
    <Badge variant="outline" className={`text-xs ${location ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400" : "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400"}`}>
      <MapPin className="w-3 h-3 mr-1" /> GPS
    </Badge>
  </div>
);

// ─── Daily Report Modal (HR View) ─────────────────────────────────────────────
const DailyReportModal = ({ record, onClose }: { record: LiveAttendanceRecord | null; onClose: () => void }) => {
  if (!record) return null;
  const reportKey = `daily_report_${record.employeeId}_${record.date}`;
  const savedReport = localStorage.getItem(reportKey);
  let report: { summary: string; tasks: string[]; challenges: string; submittedAt: string } | null = null;
  try { report = savedReport ? JSON.parse(savedReport) : null; } catch { report = null; }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-900" />
            Daily Report — {record.firstName} {record.lastName}
          </DialogTitle>
          <DialogDescription>{record.date}</DialogDescription>
        </DialogHeader>
        {report ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground border-b pb-2">
              <span>Submitted at {report.submittedAt}</span>
              <Badge className="bg-green-100 text-green-700 border-0">Submitted</Badge>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Summary</p>
              <p className="text-sm bg-muted/40 rounded-lg p-3">{report.summary}</p>
            </div>
            {report.tasks && report.tasks.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Tasks Completed</p>
                <ul className="space-y-1">
                  {report.tasks.map((task, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {report.challenges && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Challenges / Notes</p>
                <p className="text-sm bg-amber-50 border border-amber-100 rounded-lg p-3 text-amber-800">{report.challenges}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-10">
            <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">No report submitted yet</p>
            <p className="text-sm text-muted-foreground mt-1">The employee has not submitted their daily report.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

// ─── Detail Modal ─────────────────────────────────────────────────────────────
const DetailModal = ({
  record, onClose, onViewReport,
}: {
  record: LiveAttendanceRecord | null;
  onClose: () => void;
  onViewReport: (record: LiveAttendanceRecord) => void;
}) => {
  if (!record) return null;
  const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
  const reportKey = `daily_report_${record.employeeId}_${record.date}`;
  const hasReport = !!localStorage.getItem(reportKey);

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Attendance Details</DialogTitle>
          <DialogDescription>Complete attendance information</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg">
            <Avatar className="w-14 h-14 border-2 border-primary/20">
              <AvatarFallback className="bg-blue-100 text-blue-900 text-lg">
                {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-lg">{record.firstName} {record.lastName}</p>
              <p className="text-sm text-muted-foreground">ID: {record.employeeId}</p>
              <Badge className={`${config.bg} ${config.text} border-0 mt-1`}>
                {config.icon} <span className="ml-1">{record.status}</span>
              </Badge>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-muted-foreground text-xs">Date</p><p className="font-medium">{record.date}</p></div>
            <div><p className="text-muted-foreground text-xs">Duration</p><p className="font-medium">{calculateDuration(record.timeArrival, record.endingTime)}</p></div>
            <div><p className="text-muted-foreground text-xs">Check In</p><p className="font-medium text-emerald-600">{formatTime(record.timeArrival)}</p></div>
            <div><p className="text-muted-foreground text-xs">Check Out</p><p className="font-medium text-amber-600">{formatTime(record.endingTime)}</p></div>
            <div><p className="text-muted-foreground text-xs">Face Verified</p><p className="font-medium">{record.faceMatchVerified ? "Yes" : "No"}</p></div>
            <div><p className="text-muted-foreground text-xs">GPS Verified</p><p className="font-medium">{record.locationVerified ? "Yes" : "No"}</p></div>
            {record.verificationConfidence != null && (
              <div className="col-span-2">
                <p className="text-muted-foreground text-xs">Confidence Score</p>
                <p className="font-medium">{`${(record.verificationConfidence * 100).toFixed(0)}%`}</p>
              </div>
            )}
            {record.arrivalLatitude && (
              <div className="col-span-2">
                <p className="text-muted-foreground text-xs">Check-in Location</p>
                <p className="font-medium text-xs font-mono">{record.arrivalLatitude.toFixed(6)}, {record.arrivalLongitude?.toFixed(6)}</p>
              </div>
            )}
          </div>
          <div className="pt-2 border-t">
            <Button
              variant={hasReport ? "default" : "outline"}
              className="w-full bg-blue-900 hover:bg-blue-800"
              onClick={() => { onClose(); onViewReport(record); }}
            >
              <FileText className="w-4 h-4 mr-2" />
              {hasReport ? "View Daily Report" : "No Report Yet"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Stats Card ───────────────────────────────────────────────────────────────
const StatsCard = ({ title, value, sub, color, icon }: {
  title: string; value: number | string; sub?: string; color: string; icon: React.ReactNode;
}) => (
  <Card className="border-border/40 shadow-sm">
    <CardContent className="pt-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className={`text-3xl font-bold text-${color}-600`}>{value}</p>
          {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
        </div>
        {icon}
      </div>
    </CardContent>
  </Card>
);

// ─── History Tab (with Date Range Filtering & Pagination) ─────────────────────
const HistoryTab = () => {
  const currentYear  = new Date().getFullYear();

  const [allRecords, setAllRecords]           = useState<LiveAttendanceRecord[]>([]);
  const [historyLoading, setHistoryLoading]   = useState(true);
  const [historyError, setHistoryError]       = useState<string | null>(null);
  
  // Date Range Filtering
  const [dateRange, setDateRange] = useState<"month" | "custom" | "year">("month");
  const [selectedYear, setSelectedYear]       = useState(currentYear);
  const [selectedMonth, setSelectedMonth]     = useState<number | "all">(new Date().getMonth());
  const [customStartDate, setCustomStartDate] = useState<Date | undefined>(new Date(new Date().setDate(1)));
  const [customEndDate, setCustomEndDate]     = useState<Date | undefined>(new Date());
  
  const [historySearch, setHistorySearch]     = useState("");
  const [historyStatus, setHistoryStatus]     = useState("all");
  const [historyPage, setHistoryPage]         = useState(1);
  const [selectedRecord, setSelectedRecord]   = useState<LiveAttendanceRecord | null>(null);
  const [reportRecord, setReportRecord]       = useState<LiveAttendanceRecord | null>(null);
  const PAGE_SIZE = 10;

  const yearOptions = Array.from({ length: 4 }, (_, i) => currentYear - i);

  // Load ALL attendance records
  useEffect(() => {
    const load = async () => {
      setHistoryLoading(true);
      setHistoryError(null);
      try {
        const data = await attendanceService.getAll();
        setAllRecords(data as unknown as LiveAttendanceRecord[]);
      } catch (err) {
        setHistoryError(err instanceof Error ? err.message : "Failed to load attendance history");
      } finally {
        setHistoryLoading(false);
      }
    };
    load();
  }, []);

  // Filter records with date range support
  const filtered = useMemo(() => {
    return allRecords.filter(r => {
      if (!r.date) return false;
      const d = new Date(r.date);
      
      let dateMatch = true;
      if (dateRange === "year") {
        dateMatch = d.getFullYear() === selectedYear;
      } else if (dateRange === "month" && selectedMonth !== "all") {
        dateMatch = d.getFullYear() === selectedYear && d.getMonth() === selectedMonth;
      } else if (dateRange === "month" && selectedMonth === "all") {
        dateMatch = d.getFullYear() === selectedYear;
      } else if (dateRange === "custom" && customStartDate && customEndDate) {
        const start = new Date(customStartDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(customEndDate);
        end.setHours(23, 59, 59, 999);
        dateMatch = d >= start && d <= end;
      }
      
      const nameMatch   = `${r.firstName} ${r.lastName}`.toLowerCase().includes(historySearch.toLowerCase());
      const statusMatch = historyStatus === "all" || r.status === historyStatus;
      return dateMatch && nameMatch && statusMatch;
    });
  }, [allRecords, dateRange, selectedYear, selectedMonth, customStartDate, customEndDate, historySearch, historyStatus]);

  useEffect(() => { setHistoryPage(1); }, [dateRange, selectedYear, selectedMonth, customStartDate, customEndDate, historySearch, historyStatus]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((historyPage - 1) * PAGE_SIZE, historyPage * PAGE_SIZE);

  const stats = useMemo(() => {
    const present    = filtered.filter(r => r.status === "Present").length;
    const late       = filtered.filter(r => r.status === "Late").length;
    const earlyLeave = filtered.filter(r => r.status === "Early Leave").length;
    const flagged    = filtered.filter(r => !r.faceMatchVerified || !r.locationVerified).length;
    const rate       = filtered.length > 0 ? Math.round((present / filtered.length) * 100) : 0;
    const uniqueEmps = new Set(filtered.map(r => r.employeeId)).size;
    return { present, late, earlyLeave, flagged, rate, total: filtered.length, uniqueEmps };
  }, [filtered]);

  const byEmployee = useMemo(() => {
    const map = new Map<string, { name: string; id: string | number; present: number; late: number; earlyLeave: number; absent: number; total: number }>();
    filtered.forEach(r => {
      const key = String(r.employeeId);
      if (!map.has(key)) {
        map.set(key, { name: `${r.firstName} ${r.lastName}`, id: r.employeeId, present: 0, late: 0, earlyLeave: 0, absent: 0, total: 0 });
      }
      const entry = map.get(key)!;
      entry.total++;
      if (r.status === "Present")           entry.present++;
      else if (r.status === "Late")         entry.late++;
      else if (r.status === "Early Leave")  entry.earlyLeave++;
      else                                  entry.absent++;
    });
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [filtered]);

  const hasReport = (record: LiveAttendanceRecord) =>
    !!localStorage.getItem(`daily_report_${record.employeeId}_${record.date}`);

  const handleExport = () => {
    const headers = ["Employee", "Date", "Check In", "Check Out", "Duration", "Status", "Face Verified", "GPS Verified"];
    const rows = filtered.map(r => [
      `${r.firstName} ${r.lastName}`,
      r.date,
      formatTime(r.timeArrival),
      formatTime(r.endingTime),
      calculateDuration(r.timeArrival, r.endingTime),
      r.status,
      r.faceMatchVerified ? "Yes" : "No",
      r.locationVerified ? "Yes" : "No",
    ]);
    const csv = [headers, ...rows].map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance_history_${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (historyLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center space-y-3">
          <History className="w-10 h-10 animate-spin text-blue-900 mx-auto" />
          <p className="text-muted-foreground">Loading attendance history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {historyError && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-4 text-red-700 text-sm flex items-center gap-2">
          <AlertTriangle size={16} /> {historyError}
        </div>
      )}

      {/* Period Filter Section */}
      <Card className="border-border/40 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-blue-900" />
            Filter Period
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button
                variant={dateRange === "month" ? "default" : "outline"}
                size="sm"
                onClick={() => setDateRange("month")}
                className={dateRange === "month" ? "bg-blue-900 hover:bg-blue-800" : ""}
              >
                Month
              </Button>
              <Button
                variant={dateRange === "year" ? "default" : "outline"}
                size="sm"
                onClick={() => setDateRange("year")}
                className={dateRange === "year" ? "bg-blue-900 hover:bg-blue-800" : ""}
              >
                Year
              </Button>
              <Button
                variant={dateRange === "custom" ? "default" : "outline"}
                size="sm"
                onClick={() => setDateRange("custom")}
                className={dateRange === "custom" ? "bg-blue-900 hover:bg-blue-800" : ""}
              >
                Custom Range
              </Button>
            </div>

            {dateRange === "month" && (
              <div className="flex flex-wrap gap-3">
                <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {yearOptions.map(y => (
                      <SelectItem key={y} value={String(y)}>{y}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={String(selectedMonth)} onValueChange={v => setSelectedMonth(v === "all" ? "all" : Number(v))}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Months</SelectItem>
                    {MONTHS.map((m, i) => (
                      <SelectItem key={i} value={String(i)}>{m}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {dateRange === "year" && (
              <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {yearOptions.map(y => (
                    <SelectItem key={y} value={String(y)}>{y}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}

            {dateRange === "custom" && (
              <div className="flex flex-wrap gap-3 items-center">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-48">
                      <Calendar className="w-4 h-4 mr-2" />
                      {customStartDate ? format(customStartDate, "PPP") : "Start Date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <CalendarComponent
                      mode="single"
                      selected={customStartDate}
                      onSelect={setCustomStartDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <span>→</span>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-48">
                      <Calendar className="w-4 h-4 mr-2" />
                      {customEndDate ? format(customEndDate, "PPP") : "End Date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <CalendarComponent
                      mode="single"
                      selected={customEndDate}
                      onSelect={setCustomEndDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Select value={historyStatus} onValueChange={setHistoryStatus}>
                <SelectTrigger className="w-44">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Present">Present</SelectItem>
                  <SelectItem value="Late">Late</SelectItem>
                  <SelectItem value="Early Leave">Early Leave</SelectItem>
                  <SelectItem value="Verification Failed">Verification Failed</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by employee name..."
                  value={historySearch}
                  onChange={e => setHistorySearch(e.target.value)}
                  className="pl-9"
                />
              </div>

              <Button variant="outline" onClick={handleExport} className="gap-2">
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/40 shadow-sm">
          <CardContent className="pt-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground">Total Records</p>
                <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stats.uniqueEmps} employees</p>
              </div>
              <Users className="w-7 h-7 text-blue-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/40 shadow-sm">
          <CardContent className="pt-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground">Present</p>
                <p className="text-2xl font-bold text-emerald-600">{stats.present}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stats.rate}% rate</p>
              </div>
              <CheckCircle className="w-7 h-7 text-emerald-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/40 shadow-sm">
          <CardContent className="pt-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground">Late Arrivals</p>
                <p className="text-2xl font-bold text-amber-600">{stats.late}</p>
                <p className="text-xs text-muted-foreground mt-0.5">After 09:00</p>
              </div>
              <Clock className="w-7 h-7 text-amber-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/40 shadow-sm">
          <CardContent className="pt-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground">Flagged</p>
                <p className="text-2xl font-bold text-red-600">{stats.flagged}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Verify issues</p>
              </div>
              <AlertTriangle className="w-7 h-7 text-red-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Employee Summary Breakdown */}
      {byEmployee.length > 0 && (
        <Card className="border-border/40 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-900" />
              Employee Summary
              <Badge variant="secondary">{byEmployee.length} employees</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Employee</TableHead>
                    <TableHead className="text-center text-emerald-600">Present</TableHead>
                    <TableHead className="text-center text-amber-600">Late</TableHead>
                    <TableHead className="text-center text-blue-600">Early Leave</TableHead>
                    <TableHead className="text-center text-red-600">Absent / Other</TableHead>
                    <TableHead className="text-center">Total Days</TableHead>
                    <TableHead className="text-center">Attendance Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {byEmployee.map(emp => {
                    const rate = emp.total > 0 ? Math.round((emp.present / emp.total) * 100) : 0;
                    return (
                      <TableRow key={emp.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="w-7 h-7">
                              <AvatarFallback className="bg-blue-100 text-blue-900 text-xs">
                                {emp.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-sm">{emp.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-center font-semibold text-emerald-600">{emp.present}</TableCell>
                        <TableCell className="text-center font-semibold text-amber-600">{emp.late}</TableCell>
                        <TableCell className="text-center font-semibold text-blue-600">{emp.earlyLeave}</TableCell>
                        <TableCell className="text-center font-semibold text-red-600">{emp.absent}</TableCell>
                        <TableCell className="text-center font-medium">{emp.total}</TableCell>
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${rate >= 80 ? "bg-emerald-500" : rate >= 60 ? "bg-amber-500" : "bg-red-500"}`}
                                style={{ width: `${rate}%` }}
                              />
                            </div>
                            <span className={`text-xs font-semibold ${rate >= 80 ? "text-emerald-600" : rate >= 60 ? "text-amber-600" : "text-red-600"}`}>
                              {rate}%
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Full Record Table with Pagination */}
      <Card className="border-border/40 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2">
              <History className="w-4 h-4 text-blue-900" />
              All Records
            </CardTitle>
            <span className="text-xs text-muted-foreground">{filtered.length} records found</span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Employee</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Verification</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Report</TableHead>
                  <TableHead className="text-right">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.length > 0 ? (
                  paged.map(record => {
                    const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
                    const reportExists = hasReport(record);
                    return (
                      <TableRow key={record.id} className="hover:bg-muted/30">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="w-7 h-7">
                              <AvatarFallback className="bg-blue-100 text-blue-900 text-xs">
                                {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{record.firstName} {record.lastName}</p>
                              <p className="text-xs text-muted-foreground">ID: {record.employeeId}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm font-medium">
                          {record.date
                            ? new Date(record.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
                            : "—"}
                        </TableCell>
                        <TableCell className="text-emerald-600 font-medium">{formatTime(record.timeArrival)}</TableCell>
                        <TableCell className="text-amber-600">{formatTime(record.endingTime)}</TableCell>
                        <TableCell className="text-muted-foreground">{calculateDuration(record.timeArrival, record.endingTime)}</TableCell>
                        <TableCell><VerificationPills face={record.faceMatchVerified} location={record.locationVerified} /></TableCell>
                        <TableCell>
                          <Badge className={`${config.bg} ${config.text} border-0`}>
                            {config.icon} <span className="ml-1">{record.status}</span>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setReportRecord(record)}
                            className={reportExists ? "text-blue-900 hover:text-blue-800" : "text-muted-foreground"}
                          >
                            <FileText className="w-4 h-4 mr-1" />
                            {reportExists ? "View" : "None"}
                          </Button>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-12 text-muted-foreground">
                      <History className="w-10 h-10 mx-auto mb-3 opacity-30" />
                      No records found for the selected filters
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="p-4 border-t flex items-center justify-between flex-wrap gap-3">
              <span className="text-sm text-muted-foreground">
                Page {historyPage} of {totalPages} · {filtered.length} total records
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setHistoryPage(p => Math.max(1, p - 1))}
                  disabled={historyPage === 1}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Prev
                </Button>
                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum = historyPage;
                    if (totalPages <= 5) pageNum = i + 1;
                    else if (historyPage <= 3) pageNum = i + 1;
                    else if (historyPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                    else pageNum = historyPage - 2 + i;
                    
                    if (pageNum < 1 || pageNum > totalPages) return null;
                    return (
                      <Button
                        key={pageNum}
                        variant={historyPage === pageNum ? "default" : "outline"}
                        size="sm"
                        className={`w-8 h-8 p-0 ${historyPage === pageNum ? "bg-blue-900 hover:bg-blue-800" : ""}`}
                        onClick={() => setHistoryPage(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setHistoryPage(p => Math.min(totalPages, p + 1))}
                  disabled={historyPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      <DetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
        onViewReport={r => setReportRecord(r)}
      />
      <DailyReportModal
        record={reportRecord}
        onClose={() => setReportRecord(null)}
      />
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const Attendance = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>("today");

  // ── Today tab state ──
  const [records, setRecords]               = useState<LiveAttendanceRecord[]>([]);
  const [employees, setEmployees]           = useState<Employee[]>([]);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState<string | null>(null);
  const [search, setSearch]                 = useState("");
  const [statusFilter, setStatusFilter]     = useState("all");
  const [displayedItems, setDisplayedItems] = useState(10);
  const [selectedRecord, setSelectedRecord] = useState<LiveAttendanceRecord | null>(null);
  const [reportRecord, setReportRecord]     = useState<LiveAttendanceRecord | null>(null);
  const [lastUpdate, setLastUpdate]         = useState(new Date());
  const [isRefreshing, setIsRefreshing]     = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        await attendanceStore.refresh();
        setRecords(attendanceStore.getTodayRecords());
        const empList = await employeeService.getAllEmployees();
        setEmployees(empList);
        setLastUpdate(new Date());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    loadData();

    const unsubscribe = attendanceStore.subscribe((newRecords) => {
      const today = new Date().toISOString().split("T")[0];
      setRecords(newRecords.filter(r => r.date === today));
      setLastUpdate(new Date());
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleAttendanceUpdate = () => {
      attendanceStore.refresh().then(() => {
        setRecords(attendanceStore.getTodayRecords());
        setLastUpdate(new Date());
      });
    };
    window.addEventListener("attendance-updated", handleAttendanceUpdate);
    return () => window.removeEventListener("attendance-updated", handleAttendanceUpdate);
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await attendanceStore.refresh();
      setRecords(attendanceStore.getTodayRecords());
      setLastUpdate(new Date());
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const filtered = records.filter(record => {
    const nameMatch   = `${record.firstName} ${record.lastName}`.toLowerCase().includes(search.toLowerCase());
    const statusMatch = statusFilter === "all" || record.status === statusFilter;
    return nameMatch && statusMatch;
  });

  const total          = records.length;
  const present        = records.filter(r => r.status === "Present").length;
  const late           = records.filter(r => r.status === "Late").length;
  const earlyLeave     = records.filter(r => r.status === "Early Leave").length;
  const flagged        = records.filter(r => !r.faceMatchVerified || !r.locationVerified).length;
  const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

  const checkedInIds = new Set(records.map(r => r.employeeId));
  const notCheckedIn = employees.filter(e => !checkedInIds.has(e.employeeId));

  const hasReport = (record: LiveAttendanceRecord) =>
    !!localStorage.getItem(`daily_report_${record.employeeId}_${record.date}`);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-3">
          <CalendarCheck className="w-10 h-10 animate-spin text-blue-900 mx-auto" />
          <p className="text-muted-foreground">Loading attendance records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-foreground">Attendance Management</h1>
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        {activeTab === "today" && (
          <div className="flex items-center gap-3">
            <p className="text-xs text-muted-foreground">Updated: {lastUpdate.toLocaleTimeString()}</p>
            <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        )}
      </div>

      {/* ── Tab Switcher ── */}
      <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
        <button
          onClick={() => setActiveTab("today")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === "today"
              ? "bg-white dark:bg-slate-900 shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <CalendarCheck className="w-4 h-4" />
          Today
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === "history"
              ? "bg-white dark:bg-slate-900 shadow-sm text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <History className="w-4 h-4" />
          History
        </button>
      </div>

      {/* ─── TODAY TAB ─────────────────────────────────────────────────────── */}
      {activeTab === "today" && (
        <>
          {error && (
            <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 rounded-lg p-4 text-red-700 text-sm flex items-center gap-2">
              <AlertTriangle size={16} /> {error}
            </div>
          )}

          {/* Stats Grid */}
          {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Present Today"  value={present}    sub={`${attendanceRate}% rate`} color="emerald" icon={<CheckCircle   className="w-8 h-8 text-emerald-500" />} />
            <StatsCard title="Late Arrivals"  value={late}       sub="After 09:00"               color="amber"   icon={<Clock         className="w-8 h-8 text-amber-500"   />} />
            <StatsCard title="Early Leave"    value={earlyLeave} sub="Before 17:00"              color="blue"    icon={<Clock         className="w-8 h-8 text-blue-500"    />} />
            <StatsCard title="Flagged"        value={flagged}    sub="Verification issues"        color="red"     icon={<AlertTriangle className="w-8 h-8 text-red-500"     />} />
          </div> */}

          {/* Not Checked In */}
          {/* {notCheckedIn.length > 0 && (
            <Card className="border-border/40 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <CardTitle className="text-base">Not Checked In Today</CardTitle>
                  <Badge variant="secondary">{notCheckedIn.length} employees</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {notCheckedIn.slice(0, 12).map(emp => (
                    <div key={emp.employeeId} className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-full text-sm">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="text-xs bg-blue-100 text-blue-900">
                          {emp.firstName?.charAt(0)}{emp.lastName?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span>{emp.firstName} {emp.lastName}</span>
                    </div>
                  ))}
                  {notCheckedIn.length > 12 && (
                    <span className="px-3 py-1.5 text-muted-foreground">+{notCheckedIn.length - 12} more</span>
                  )}
                </div>
              </CardContent>
            </Card>
          )} */}

          {/* Filters */}
          <Card className="border-border/40 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-40">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="Present">Present</SelectItem>
                    <SelectItem value="Late">Late</SelectItem>
                    <SelectItem value="Early Leave">Early Leave</SelectItem>
                    <SelectItem value="Verification Failed">Verification Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
          </Card>

          {/* Attendance Table */}
          <Card className="border-border/40 shadow-sm">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead>Employee</TableHead>
                      <TableHead>Check In</TableHead>
                      <TableHead>Check Out</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Verification</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Report</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.length > 0 ? (
                      filtered.slice(0, displayedItems).map(record => {
                        const config = STATUS_CONFIG[record.status] || STATUS_CONFIG.Absent;
                        const reportExists = hasReport(record);
                        return (
                          <TableRow key={record.id} className="hover:bg-muted/30">
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarFallback className="bg-blue-100 text-blue-900 text-xs">
                                    {record.firstName?.charAt(0)}{record.lastName?.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium text-sm">{record.firstName} {record.lastName}</p>
                                  <p className="text-xs text-muted-foreground">ID: {record.employeeId}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="text-emerald-600 font-medium">{formatTime(record.timeArrival)}</TableCell>
                            <TableCell className="text-amber-600">{formatTime(record.endingTime)}</TableCell>
                            <TableCell className="text-muted-foreground">{calculateDuration(record.timeArrival, record.endingTime)}</TableCell>
                            <TableCell><VerificationPills face={record.faceMatchVerified} location={record.locationVerified} /></TableCell>
                            <TableCell>
                              <Badge className={`${config.bg} ${config.text} border-0`}>
                                {config.icon} <span className="ml-1">{record.status}</span>
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setReportRecord(record)}
                                className={reportExists ? "text-blue-900 hover:text-blue-800" : "text-muted-foreground"}
                              >
                                <FileText className="w-4 h-4 mr-1" />
                                {reportExists ? "View" : "None"}
                              </Button>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button variant="ghost" size="sm" onClick={() => setSelectedRecord(record)}>
                                <Eye className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    ) : (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                          <CalendarCheck className="w-10 h-10 mx-auto mb-3 opacity-30" />
                          {search ? "No records match your search" : "No attendance records for today"}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Load More Button */}
              {displayedItems < filtered.length && (
                <div className="p-4 border-t text-center">
                  <Button variant="outline" onClick={() => setDisplayedItems(prev => prev + 10)}>
                    <ChevronDown className="w-4 h-4 mr-2" />
                    Load More ({filtered.length - displayedItems} remaining)
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Modals */}
          <DetailModal
            record={selectedRecord}
            onClose={() => setSelectedRecord(null)}
            onViewReport={r => setReportRecord(r)}
          />
          <DailyReportModal
            record={reportRecord}
            onClose={() => setReportRecord(null)}
          />
        </>
      )}

      {/* ─── HISTORY TAB ───────────────────────────────────────────────────── */}
      {activeTab === "history" && <HistoryTab />}
    </div>
  );
};

export default Attendance;