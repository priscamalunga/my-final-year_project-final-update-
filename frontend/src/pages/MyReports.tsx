

// src/pages/MyReports.tsx
import React, { useEffect, useState, useCallback } from "react";
import {
  Card, CardContent, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import {
  Download, FileText, Clock, Calendar,
  CheckCircle, XCircle, Camera, MapPin,
  BarChart3, TrendingUp, Eye, ListChecks,
  AlertCircle, User,
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAuth } from "@/contexts/AuthContext";
import attendanceService, { AttendanceRecord } from "@/services/attendanceService";

// ─── Types ────────────────────────────────────────────────────────────────────
interface DailyReport {
  summary: string;
  tasks: string[];
  challenges: string;
  submittedAt: string;
}

interface ReportData {
  date: string;
  report: DailyReport;
  attendance: AttendanceRecord;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (t?: string) => (t ? t.substring(0, 5) : "—");

const calcDuration = (start?: string, end?: string): string => {
  if (!start || !end) return "—";
  const [h1, m1] = start.split(":").map(Number);
  const [h2, m2] = end.split(":").map(Number);
  const mins = h2 * 60 + m2 - (h1 * 60 + m1);
  if (mins <= 0) return "—";
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
};

const STATUS_STYLE: Record<string, string> = {
  Present: "bg-emerald-100 text-emerald-700",
  Late: "bg-amber-100 text-amber-700",
  "Early Leave": "bg-blue-100 text-blue-700",
  Absent: "bg-red-100 text-red-700",
};

// ─── Report Modal Component ───────────────────────────────────────────────────
const ReportModal = ({
  isOpen,
  onClose,
  reportData,
}: {
  isOpen: boolean;
  onClose: () => void;
  reportData: ReportData | null;
}) => {
  if (!reportData) return null;

  const { report, attendance, date } = reportData;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <FileText className="w-5 h-5 text-indigo-600" />
            Daily Report - {new Date(date).toLocaleDateString("en-GB", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
          </DialogTitle>
          <DialogDescription>
            Submitted at {report.submittedAt}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Attendance Summary */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              Attendance Summary
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-600">Check-in:</span>
                <span className="ml-2 font-semibold text-emerald-600">{fmt(attendance.timeArrival)}</span>
              </div>
              <div>
                <span className="text-gray-600">Check-out:</span>
                <span className="ml-2 font-semibold text-amber-600">{fmt(attendance.endingTime)}</span>
              </div>
              <div>
                <span className="text-gray-600">Duration:</span>
                <span className="ml-2 font-semibold">{calcDuration(attendance.timeArrival, attendance.endingTime)}</span>
              </div>
              <div>
                <span className="text-gray-600">Status:</span>
                <Badge className={`ml-2 ${STATUS_STYLE[attendance.status]}`}>
                  {attendance.status}
                </Badge>
              </div>
            </div>
          </div>

          {/* Summary Section */}
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              Day Summary
            </h4>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {report.summary || <span className="text-gray-400 italic">No summary provided</span>}
            </p>
          </div>

          {/* Tasks Section */}
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-green-600" />
              Tasks Completed
            </h4>
            {report.tasks && report.tasks.length > 0 ? (
              <ul className="space-y-2">
                {report.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400 italic">No tasks listed</p>
            )}
          </div>

          {/* Challenges Section */}
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              Challenges / Notes
            </h4>
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {report.challenges || <span className="text-gray-400 italic">No challenges reported</span>}
            </p>
          </div>

          {/* Verification Details */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-purple-600" />
              Verification Details
            </h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">Face Verification:</span>
                {attendance.faceMatchVerified ? (
                  <Badge className="bg-green-100 text-green-700">Verified</Badge>
                ) : (
                  <Badge className="bg-red-100 text-red-700">Not Verified</Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-500" />
                <span className="text-gray-600">Location:</span>
                {attendance.locationVerified ? (
                  <Badge className="bg-green-100 text-green-700">Verified</Badge>
                ) : (
                  <Badge className="bg-red-100 text-red-700">Not Verified</Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Main Component ────────────────────────────────────────────────────────────
const MyReports = () => {
  const { user } = useAuth();

  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<ReportData | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // ─── Get report for a specific date ──────────────────────────────────────────
  const getReportForDate = useCallback((employeeId: number, date: string): DailyReport | null => {
    const reportKey = `daily_report_${employeeId}_${date}`;
    try {
      const report = localStorage.getItem(reportKey);
      return report ? JSON.parse(report) : null;
    } catch {
      return null;
    }
  }, []);

  // ─── View report handler ─────────────────────────────────────────────────────
  const handleViewReport = (record: AttendanceRecord) => {
    const report = getReportForDate(record.employeeId, record.date);
    if (report) {
      setSelectedReport({
        date: record.date,
        report: report,
        attendance: record
      });
      setIsReportModalOpen(true);
    }
  };

  // ─── Fetch all records for the logged-in employee ────────────────────────────
  const loadRecords = useCallback(async () => {
    if (!user?.id) return;
    
    // Get the correct employee ID (use employeeId if available)
    const employeeId = user.employeeId || user.id;
    
    try {
      setLoading(true);
      const data = await attendanceService.getByEmployeeId(employeeId);
      // Sort newest first
      setRecords([...data].sort((a, b) => b.date.localeCompare(a.date)));
    } catch (err: any) {
      setError(err?.message ?? "Failed to load attendance records");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // ─── Get reports count ───────────────────────────────────────────────────────
  const reportsCount = records.filter(r => 
    getReportForDate(r.employeeId, r.date) !== null
  ).length;

  // ─── Stats ───────────────────────────────────────────────────────────────────
  const total = records.length;
  const present = records.filter(r => r.status === "Present").length;
  const late = records.filter(r => r.status === "Late").length;
  const absent = records.filter(r => r.status === "Absent").length;
  const rate = total > 0 ? Math.round((present / total) * 100) : 0;

  // ─── Chart data – last 8 weeks attendance rate ───────────────────────────────
  const chartData = (() => {
    const weeks: Record<string, { present: number; total: number }> = {};
    records.forEach(r => {
      const d = new Date(r.date);
      const startOfYear = new Date(d.getFullYear(), 0, 1);
      const weekNo = Math.ceil(
        ((d.getTime() - startOfYear.getTime()) / 86400000 + startOfYear.getDay() + 1) / 7,
      );
      const key = `W${weekNo}`;
      if (!weeks[key]) weeks[key] = { present: 0, total: 0 };
      weeks[key].total++;
      if (r.status === "Present" || r.status === "Late") weeks[key].present++;
    });
    return Object.entries(weeks)
      .slice(-8)
      .map(([week, v]) => ({
        week,
        rate: v.total > 0 ? Math.round((v.present / v.total) * 100) : 0,
      }));
  })();

  // ─── Monthly hours chart ─────────────────────────────────────────────────────
  const monthlyData = (() => {
    const months: Record<string, number> = {};
    records.forEach(r => {
      if (!r.timeArrival || !r.endingTime) return;
      const [h1, m1] = r.timeArrival.split(":").map(Number);
      const [h2, m2] = r.endingTime.split(":").map(Number);
      const hrs = (h2 * 60 + m2 - (h1 * 60 + m1)) / 60;
      const month = new Date(r.date).toLocaleString("en-GB", { month: "short" });
      months[month] = (months[month] ?? 0) + hrs;
    });
    return Object.entries(months)
      .slice(-6)
      .map(([month, hours]) => ({ month, hours: Math.round(hours * 10) / 10 }));
  })();

  // ─── Export CSV with reports ─────────────────────────────────────────────────
  const exportCSV = () => {
    const header = "Date,Check-In,Check-Out,Duration,Status,Face Verified,GPS Verified,Report Submitted,Summary,Tasks,Challenges";
    const rows = records.map(r => {
      const report = getReportForDate(r.employeeId, r.date);
      return [
        r.date,
        fmt(r.timeArrival),
        fmt(r.endingTime),
        calcDuration(r.timeArrival, r.endingTime),
        r.status,
        r.faceMatchVerified ? "Yes" : "No",
        r.locationVerified ? "Yes" : "No",
        report ? "Yes" : "No",
        report ? `"${report.summary.replace(/"/g, '""')}"` : "",
        report ? `"${report.tasks.join('; ').replace(/"/g, '""')}"` : "",
        report ? `"${report.challenges.replace(/"/g, '""')}"` : "",
      ].join(",");
    });
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `my-attendance-reports-${user?.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your reports…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            My Reports
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Your complete attendance history and daily reports
          </p>
        </div>
        <Button variant="outline" onClick={exportCSV}>
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
          {error}
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: "Total Days", value: total, color: "text-gray-700", bg: "bg-gray-50" },
          { label: "Present", value: present, color: "text-emerald-700", bg: "bg-emerald-50" },
          { label: "Late", value: late, color: "text-amber-700", bg: "bg-amber-50" },
          { label: "Reports", value: reportsCount, color: "text-indigo-700", bg: "bg-indigo-50" },
          { label: "Attendance Rate", value: `${rate}%`, color: "text-blue-700", bg: "bg-blue-50" },
        ].map(s => (
          <Card key={s.label} className={`border-0 ${s.bg}`}>
            <CardContent className="pt-5 pb-4">
              <p className="text-xs text-muted-foreground font-medium">{s.label}</p>
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      {chartData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Weekly Attendance Rate (%)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    formatter={(v) => [`${v}%`, "Rate"]}
                    contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
                  />
                  <Line type="monotone" dataKey="rate" stroke="hsl(152,69%,31%)" strokeWidth={2} dot={{ fill: "hsl(152,69%,31%)" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Monthly Hours Worked
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    formatter={(v) => [`${v}h`, "Hours"]}
                    contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
                  />
                  <Bar dataKey="hours" fill="hsl(152,69%,31%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Attendance Table with Reports */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            Attendance Records & Daily Reports
            <Badge variant="secondary" className="ml-2">{total} entries</Badge>
            <Badge variant="outline" className="ml-1 bg-indigo-50">
              <FileText className="w-3 h-3 mr-1" /> {reportsCount} reports
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead>Date</TableHead>
                  <TableHead>Check-In</TableHead>
                  <TableHead>Check-Out</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Face</TableHead>
                  <TableHead>GPS</TableHead>
                  <TableHead>Report</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.length > 0 ? (
                  records.map((record, i) => {
                    const report = getReportForDate(record.employeeId, record.date);
                    const hasReport = !!report;

                    return (
                      <TableRow key={record.id ?? i} className="hover:bg-muted/20">
                        <TableCell className="font-medium whitespace-nowrap">
                          {new Date(record.date).toLocaleDateString("en-GB", {
                            weekday: "short",
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </TableCell>

                        <TableCell className="font-semibold text-emerald-600">
                          {fmt(record.timeArrival)}
                        </TableCell>

                        <TableCell className="font-semibold text-amber-600">
                          {fmt(record.endingTime)}
                        </TableCell>

                        <TableCell className="text-muted-foreground">
                          {calcDuration(record.timeArrival, record.endingTime)}
                        </TableCell>

                        <TableCell>
                          <Badge className={`border-0 text-xs ${STATUS_STYLE[record.status] ?? "bg-gray-100 text-gray-700"}`}>
                            {record.status}
                          </Badge>
                        </TableCell>

                        <TableCell>
                          {record.faceMatchVerified ? (
                            <span className="flex items-center gap-1 text-emerald-600 text-xs">
                              <Camera className="w-3 h-3" /> Yes
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-red-500 text-xs">
                              <XCircle className="w-3 h-3" /> No
                            </span>
                          )}
                        </TableCell>

                        <TableCell>
                          {record.locationVerified ? (
                            <span className="flex items-center gap-1 text-emerald-600 text-xs">
                              <MapPin className="w-3 h-3" /> Yes
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-red-500 text-xs">
                              <XCircle className="w-3 h-3" /> No
                            </span>
                          )}
                        </TableCell>

                        <TableCell>
                          {hasReport ? (
                            <div className="space-y-1">
                              <Badge className="bg-indigo-100 text-indigo-700 border-0 text-xs">
                                <FileText className="w-3 h-3 mr-1" />
                                Submitted
                              </Badge>
                              <p className="text-xs text-muted-foreground">
                                {report.submittedAt}
                              </p>
                              {report.summary && (
                                <p className="text-xs text-gray-600 max-w-xs truncate">
                                  {report.summary.substring(0, 50)}...
                                </p>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-xs">—</span>
                          )}
                        </TableCell>

                        <TableCell>
                          {hasReport ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewReport(record)}
                              className="h-8 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              View Report
                            </Button>
                          ) : (
                            <span className="text-muted-foreground text-xs italic">
                              No report
                            </span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-14 text-muted-foreground">
                      <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
                      No attendance records found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => {
          setIsReportModalOpen(false);
          setSelectedReport(null);
        }}
        reportData={selectedReport}
      />
    </div>
  );
};

export default MyReports;