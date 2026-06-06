import { useState, useEffect, useCallback } from "react";
import employeeService, { Employee } from "@/services/employeeService";
import leaveService, { LeaveRequest } from "@/services/leaveService";
import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
import { formatEmployeeName } from "@/components/dashboard/dashboardUi";

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function isDateInRange(dateStr: string, start: string, end: string): boolean {
  const d = dateStr.split("T")[0];
  return d >= start && d <= end;
}

function isLeaveActiveToday(leave: LeaveRequest, today: string): boolean {
  if (leave.status !== "Approved") return false;
  return isDateInRange(today, leave.startDate, leave.endDate);
}

export type HrDashboardStats = {
  loading: boolean;
  totalEmployees: number;
  presentToday: number;
  attendanceRateToday: number;
  onLeaveToday: number;
  pendingLeaves: number;
  newHiresThisMonth: number;
  newHiresDelta: number;
  departmentData: { name: string; value: number; count: number }[];
  headcountData: { month: string; hired: number; resigned: number }[];
  attendanceTrend: { day: string; rate: number }[];
  leaveBreakdown: { type: string; count: number }[];
  recentActivity: { name: string; action: string; time: string; type: string }[];
};

const emptyStats: HrDashboardStats = {
  loading: false,    // ← false by default, only true when actively fetching
  totalEmployees: 0,
  presentToday: 0,
  attendanceRateToday: 0,
  onLeaveToday: 0,
  pendingLeaves: 0,
  newHiresThisMonth: 0,
  newHiresDelta: 0,
  departmentData: [],
  headcountData: [],
  attendanceTrend: [],
  leaveBreakdown: [],
  recentActivity: [],
};

export function useHrDashboardStats(): HrDashboardStats {
  const [stats, setStats] = useState<HrDashboardStats>(emptyStats);

  const load = useCallback(async () => {
    // ── GUARD: don't fetch without a token ──────────────────────────
    const token = localStorage.getItem("token");
    if (!token) {
      setStats({ ...emptyStats, loading: false });
      return;
    }
    // ────────────────────────────────────────────────────────────────

    setStats(s => ({ ...s, loading: true }));
    try {
      const today = new Date().toISOString().split("T")[0];
      const [employees, leaves, todayAttendance] = await Promise.all([
        employeeService.getAllEmployees(),
        leaveService.getAllLeaves(),
        attendanceService.getByDate(today).catch(() => [] as AttendanceRecord[]),
      ]);

      const total = employees.length;
      const presentToday = todayAttendance.filter(
        r => r.status === "Present" || r.status === "Late",
      ).length;
      const attendanceRateToday =
        total > 0 ? Math.round((presentToday / total) * 100) : 0;

      const onLeaveToday = leaves.filter(l => isLeaveActiveToday(l, today)).length;
      const pendingLeaves = leaves.filter(l => l.status === "Pending").length;

      const now = new Date();
      const thisMonth = now.getMonth();
      const thisYear = now.getFullYear();
      const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
      const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

      const hiredInMonth = (emp: Employee, m: number, y: number) => {
        if (!emp.startDate) return false;
        const d = new Date(emp.startDate);
        return d.getMonth() === m && d.getFullYear() === y;
      };

      const newHiresThisMonth = employees.filter(e => hiredInMonth(e, thisMonth, thisYear)).length;
      const newHiresLastMonth = employees.filter(e => hiredInMonth(e, lastMonth, lastMonthYear)).length;
      const newHiresDelta = newHiresThisMonth - newHiresLastMonth;

      const deptMap: Record<string, number> = {};
      employees.forEach(e => {
        const dept = e.department?.trim() || "Unassigned";
        deptMap[dept] = (deptMap[dept] || 0) + 1;
      });
      const departmentData = Object.entries(deptMap)
        .map(([name, count]) => ({
          name,
          count,
          value: total > 0 ? Math.round((count / total) * 100) : 0,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      const headcountData = MONTH_LABELS.map((month, i) => ({
        month,
        hired: employees.filter(e => {
          if (!e.startDate) return false;
          const d = new Date(e.startDate);
          return d.getMonth() === i && d.getFullYear() === thisYear;
        }).length,
        resigned: employees.filter(e => {
          const inactive =
            e.status?.toLowerCase() === "inactive" ||
            e.status?.toLowerCase() === "terminated";
          if (!inactive || !e.startDate) return false;
          const d = new Date(e.startDate);
          return d.getMonth() === i && d.getFullYear() === thisYear;
        }).length,
      }));

      const weekDays: { day: string; date: string }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        weekDays.push({
          day: d.toLocaleDateString("en-US", { weekday: "short" }),
          date: d.toISOString().split("T")[0],
        });
      }

      const weekAttendance = await Promise.all(
        weekDays.map(async ({ day, date }) => {
          try {
            const records = await attendanceService.getByDate(date);
            const present = records.filter(
              r => r.status === "Present" || r.status === "Late",
            ).length;
            const rate = total > 0 ? Math.round((present / total) * 100) : 0;
            return { day, rate };
          } catch {
            return { day, rate: 0 };
          }
        }),
      );

      const leaveTypeMap: Record<string, number> = {};
      leaves
        .filter(l => l.status === "Approved" || l.status === "Pending")
        .forEach(l => {
          const t = l.leaveType || "Other";
          leaveTypeMap[t] = (leaveTypeMap[t] || 0) + 1;
        });
      const leaveBreakdown = Object.entries(leaveTypeMap)
        .map(([type, count]) => ({ type, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4);

      const recentLeaves = [...leaves]
        .sort((a, b) => (b.appliedOn ?? "").localeCompare(a.appliedOn ?? ""))
        .slice(0, 3)
        .map(l => ({
          name: l.employeeName,
          action: `${l.leaveType} leave · ${l.status}`,
          time: l.appliedOn ? new Date(l.appliedOn).toLocaleDateString("en-GB") : "—",
          type: "leave",
        }));

      const recentAtt = [...todayAttendance]
        .slice(0, 2)
        .map(r => {
          const emp = employees.find(e => String(e.employeeId) === String(r.employeeId));
          const name = emp
            ? formatEmployeeName(emp.firstName, emp.lastName)
            : `Employee #${r.employeeId}`;
          return {
            name,
            action: `Attendance · ${r.status}`,
            time: r.timeArrival?.substring(0, 5) ?? "Today",
            type: "attendance",
          };
        });

      const recentHires = [...employees]
        .filter(e => e.startDate)
        .sort((a, b) => (b.startDate ?? "").localeCompare(a.startDate ?? ""))
        .slice(0, 2)
        .map(e => ({
          name: formatEmployeeName(e.firstName, e.lastName),
          action: "New employee onboarded",
          time: e.startDate
            ? new Date(e.startDate).toLocaleDateString("en-GB")
            : "—",
          type: "hire",
        }));

      const recentActivity = [...recentLeaves, ...recentAtt, ...recentHires].slice(0, 5);

      setStats({
        loading: false,
        totalEmployees: total,
        presentToday,
        attendanceRateToday,
        onLeaveToday,
        pendingLeaves,
        newHiresThisMonth,
        newHiresDelta,
        departmentData,
        headcountData,
        attendanceTrend: weekAttendance,
        leaveBreakdown,
        recentActivity,
      });
    } catch {
      setStats({ ...emptyStats, loading: false });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return stats;
}