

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
  AlertCircle, User, RefreshCw, CalendarCheck,
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";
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
  "Early Leave": "bg-primary/15 text-primary",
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
          <div className="bg-gradient-to-r from-primary/10 to-indigo-50 rounded-lg p-4 border border-primary/20">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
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
  const empId = Number(user?.employeeId ?? user?.id ?? 0);

  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<ReportData | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const getReportForDate = useCallback(
    (date: string, recordEmployeeId?: number): DailyReport | null => {
      const ids = [empId, recordEmployeeId].filter((id): id is number => !!id);
      const uniqueIds = [...new Set(ids)];
      for (const id of uniqueIds) {
        try {
          const raw = localStorage.getItem(`daily_report_${id}_${date}`);
          if (raw) return JSON.parse(raw) as DailyReport;
        } catch {
          /* try next id */
        }
      }
      return null;
    },
    [empId],
  );

  const handleViewReport = (record: AttendanceRecord) => {
    const report = getReportForDate(record.date, Number(record.employeeId));
    if (report) {
      setSelectedReport({
        date: record.date,
        report,
        attendance: record,
      });
      setIsReportModalOpen(true);
    }
  };

  const loadRecords = useCallback(async () => {
    if (!empId) {
      setLoading(false);
      setError("Employee profile not linked. Please contact HR.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await attendanceService.getByEmployeeId(empId);
      setRecords([...data].sort((a, b) => b.date.localeCompare(a.date)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load attendance records");
    } finally {
      setLoading(false);
    }
  }, [empId]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // ─── Get reports count ───────────────────────────────────────────────────────
  const reportsCount = records.filter(
    r => getReportForDate(r.date, Number(r.employeeId)) !== null,
  ).length;

  const total = records.length;
  const present = records.filter(r => r.status === "Present").length;
  const late = records.filter(r => r.status === "Late").length;
  const absent = records.filter(r => r.status === "Absent").length;
  const rate =
    total > 0 ? Math.round(((present + late) / total) * 100) : 0;
  const reportRate = total > 0 ? Math.round((reportsCount / total) * 100) : 0;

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
      const report = getReportForDate(r.date, Number(r.employeeId));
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

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="h-[calc(100vh-3.5rem)] overflow-y-auto flex flex-col gap-3 p-4 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shrink-0">
        <div>
          <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            My Reports
          </h1>
          <p className="text-muted-foreground text-xs mt-0.5">
            Attendance & daily reports · {todayLabel}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={loadRecords} className="gap-1.5">
            <RefreshCw className="w-4 h-4" /> Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={exportCSV} disabled={records.length === 0}>
            <Download className="w-4 h-4 mr-1.5" /> Export CSV
          </Button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0">
        {[
          { label: "Total Days", value: String(total), change: `${present + late} present/late`, color: "hsl(var(--primary))", icon: <Calendar className="w-4 h-4" /> },
          { label: "Daily Reports", value: String(reportsCount), change: `${reportRate}% submitted`, color: "#4c6ef5", icon: <FileText className="w-4 h-4" /> },
          { label: "Attendance Rate", value: `${rate}%`, change: `${present} on time · ${late} late`, color: "#0ca678", icon: <CalendarCheck className="w-4 h-4" /> },
          { label: "Absent Days", value: String(absent), change: total > 0 ? `of ${total} records` : "No data", color: "#e03131", icon: <AlertCircle className="w-4 h-4" /> },
        ].map(card => (
          <div key={card.label} className="bg-card rounded-xl p-3 border border-border">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: card.color + "18" }}>
              <span style={{ color: card.color }}>{card.icon}</span>
            </div>
            <p className="text-xl font-bold text-foreground">{card.value}</p>
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mt-0.5">{card.label}</p>
            <p className="text-[10px] text-muted-foreground">{card.change}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      {chartData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <Card className="border-border">
            <CardHeader className="py-3 px-4 pb-1">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Weekly Attendance Rate (%)
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-3">
              <ResponsiveContainer width="100%" height={140}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    formatter={(v) => [`${v}%`, "Rate"]}
                    contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
                  />
                  <Line type="monotone" dataKey="rate" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader className="py-3 px-4 pb-1">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Monthly Hours Worked
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-3">
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    formatter={(v) => [`${v}h`, "Hours"]}
                    contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
                  />
                  <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Attendance Table with Reports */}
      <Card className="border-border flex-1 min-h-0 flex flex-col">
        <CardHeader className="py-3 px-4 pb-2 shrink-0">
          <CardTitle className="text-sm font-bold flex items-center gap-2">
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
                    const report = getReportForDate(record.date, Number(record.employeeId));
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
                      <p>No attendance records found</p>
                      <Button asChild variant="link" className="mt-2">
                        <Link to="/my-attendance">Go to My Attendance to check in</Link>
                      </Button>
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