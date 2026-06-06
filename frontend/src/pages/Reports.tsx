// src/pages/Reports.tsx — HR Reports (matches HR dashboard layout)
import React, { useState, useEffect, useCallback } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import {
  Download, RefreshCw, CheckCircle2, XCircle, Clock, Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";

import employeeService, { Employee } from "@/services/employeeService";
import leaveService, { LeaveRequest } from "@/services/leaveService";

const PRIMARY = "hsl(var(--primary))";
const PRIMARY_SOFT = "hsl(var(--primary) / 0.25)";
const CHART_COLORS = [PRIMARY, PRIMARY_SOFT, "hsl(var(--primary) / 0.5)", "hsl(var(--primary) / 0.35)", "hsl(var(--primary) / 0.2)"];

const exportCSV = (filename: string, rows: Record<string, unknown>[]) => {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]).join(",");
  const body = rows
    .map(r =>
      Object.values(r)
        .map(v => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");
  const blob = new Blob([`${headers}\n${body}`], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

const Reports: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [leaveTypeFilter, setLeaveTypeFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState(new Date().getFullYear().toString());

  const [data, setData] = useState<{
    employees: Employee[];
    leaves: LeaveRequest[];
  }>({
    employees: [],
    leaves: [],
  });

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [employees, leaves] = await Promise.allSettled([
        employeeService.getAllEmployees(),
        leaveService.getAllLeaves(),
      ]);

      setData({
        employees: employees.status === "fulfilled" ? employees.value : [],
        leaves: leaves.status === "fulfilled" ? leaves.value : [],
      });
    } catch (err) {
      console.error("Reports fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const { employees, leaves } = data;

  const filteredLeaves = leaves.filter(leave => {
    if (leaveTypeFilter !== "all" && leave.leaveType !== leaveTypeFilter) return false;
    if (dateFrom && leave.startDate && leave.startDate < dateFrom) return false;
    if (dateTo && leave.endDate && leave.endDate > dateTo) return false;
    return true;
  });

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const leaveByMonth = months.map((month, idx) => {
    const monthLeaves = filteredLeaves.filter(leave => {
      const leaveDate = leave.startDate ? new Date(leave.startDate) : null;
      return leaveDate && leaveDate.getMonth() === idx && leaveDate.getFullYear() === parseInt(yearFilter);
    });
    return {
      month,
      count: monthLeaves.length,
      uniqueEmployees: new Set(monthLeaves.map(l => l.employeeId)).size,
    };
  });

  const leavePerPerson = () => {
    const personMap: Record<
      string,
      { name: string; totalDays: number; leaveCount: number; types: Record<string, number> }
    > = {};
    filteredLeaves.forEach(leave => {
      if (!personMap[leave.employeeId]) {
        personMap[leave.employeeId] = {
          name: leave.employeeName || "Unknown",
          totalDays: 0,
          leaveCount: 0,
          types: {},
        };
      }
      personMap[leave.employeeId].totalDays += leave.totalDays || 0;
      personMap[leave.employeeId].leaveCount += 1;
      const type = leave.leaveType || "Other";
      personMap[leave.employeeId].types[type] = (personMap[leave.employeeId].types[type] || 0) + 1;
    });
    return Object.values(personMap).sort((a, b) => b.totalDays - a.totalDays);
  };

  const leavePerPersonData = leavePerPerson();

  const approvedLeaves = filteredLeaves.filter(l => l.status === "Approved").length;
  const pendingLeaves = filteredLeaves.filter(l => l.status === "Pending").length;
  const rejectedLeaves = filteredLeaves.filter(l => l.status === "Rejected").length;

  const leaveByType: Record<string, number> = {};
  filteredLeaves.forEach(l => {
    const t = l.leaveType || "Other";
    leaveByType[t] = (leaveByType[t] || 0) + 1;
  });
  const leaveByTypeData = Object.entries(leaveByType).map(([type, count]) => ({ type, count }));

  const empByBranch: Record<string, number> = {};
  employees.forEach(e => {
    const b = e.branchName || "Unassigned";
    empByBranch[b] = (empByBranch[b] || 0) + 1;
  });
  const empByBranchData = Object.entries(empByBranch)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([branch, count]) => ({ branch, count }));

  const todayLabel = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground text-sm">Loading reports…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-black text-foreground">Reports & Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5 break-words">Live data from all modules · {todayLabel}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={fetchAll} className="gap-1.5">
            <RefreshCw className="w-4 h-4" /> Refresh
          </Button>
          <Button
            size="sm"
            className="gap-1.5 text-white"
            style={{ background: PRIMARY }}
            onClick={() =>
              exportCSV(
                "full-report.csv",
                employees.map(e => ({
                  Name: `${e.firstName} ${e.lastName}`,
                  Email: e.email,
                  Department: e.department,
                  Branch: e.branchName,
                  Status: e.status,
                })),
              )
            }
          >
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-2xl p-5 border border-border">
        <div className="flex flex-wrap items-end gap-3">
          <div className="space-y-1">
            <Label className="text-xs font-medium text-muted-foreground">From Date</Label>
            <Input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="w-36 h-9 text-sm" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-medium text-muted-foreground">To Date</Label>
            <Input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="w-36 h-9 text-sm" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-medium text-muted-foreground">Leave Type</Label>
            <Select value={leaveTypeFilter} onValueChange={setLeaveTypeFilter}>
              <SelectTrigger className="w-36 h-9 text-sm">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Annual">Annual</SelectItem>
                <SelectItem value="Sick">Sick</SelectItem>
                <SelectItem value="Maternity">Maternity</SelectItem>
                <SelectItem value="Compassionate">Compassionate</SelectItem>
                <SelectItem value="Unpaid">Unpaid</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs font-medium text-muted-foreground">Year</Label>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-24 h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[2023, 2024, 2025, 2026].map(y => (
                  <SelectItem key={y} value={y.toString()}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Charts Row 1 — Leave by month */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Leave Movement</p>
              <p className="text-xl font-black text-foreground mt-0.5">
                People on Leave — {yearFilter} (Jan to Dec)
              </p>
            </div>
            <Link
              to="/leaves"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
            >
              Manage Leaves
            </Link>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={leaveByMonth} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Legend />
              <Bar dataKey="count" name="Leave Requests" fill={PRIMARY} radius={[6, 6, 0, 0]} />
              <Bar dataKey="uniqueEmployees" name="Unique Employees" fill={PRIMARY_SOFT} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-4 bg-card rounded-2xl p-6 border border-border">
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Distribution</p>
            <p className="text-xl font-black text-foreground mt-0.5">Leave by Type</p>
          </div>
          {leaveByTypeData.length > 0 ? (
            <>
              <div className="flex justify-center">
                <PieChart width={180} height={180}>
                  <Pie
                    data={leaveByTypeData}
                    dataKey="count"
                    nameKey="type"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {leaveByTypeData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </div>
              <div className="space-y-2.5 mt-2">
                {leaveByTypeData.map((d, i) => (
                  <div key={d.type} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                      />
                      <span className="text-sm text-foreground font-medium">{d.type}</span>
                    </div>
                    <span className="text-sm font-bold text-muted-foreground">{d.count}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-sm text-muted-foreground">
              No leave data for selected filters
            </div>
          )}
        </div>
      </div>

      {/* Charts Row 2 — Branch + approval bars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {empByBranchData.length > 0 && (
          <div className="lg:col-span-7 bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Headcount</p>
                <p className="text-xl font-black text-foreground mt-0.5">Employees per Branch</p>
              </div>
              <Link
                to="/branches"
                className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors"
              >
                View Branches
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={empByBranchData} layout="vertical" margin={{ left: 0, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
                <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis
                  dataKey="branch"
                  type="category"
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  width={110}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="count" fill={PRIMARY} radius={[0, 6, 6, 0]} name="Employees" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className={`${empByBranchData.length > 0 ? "lg:col-span-5" : "lg:col-span-12"} bg-card rounded-2xl p-6 border border-border`}>
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Approval Status</p>
            <p className="text-xl font-black text-foreground mt-0.5">Leave Requests</p>
          </div>
          <div className="space-y-4">
            {[
              { label: "Approved", count: approvedLeaves, icon: <CheckCircle2 className="w-4 h-4" />, color: "#0ca678" },
              { label: "Pending", count: pendingLeaves, icon: <Clock className="w-4 h-4" />, color: "#f59f00" },
              { label: "Rejected", count: rejectedLeaves, icon: <XCircle className="w-4 h-4" />, color: "#e03131" },
            ].map(r => (
              <div key={r.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-foreground flex items-center gap-2">
                    <span style={{ color: r.color }}>{r.icon}</span>
                    {r.label}
                  </span>
                  <span className="font-bold" style={{ color: r.color }}>
                    {r.count}
                    {filteredLeaves.length > 0
                      ? ` (${((r.count / filteredLeaves.length) * 100).toFixed(0)}%)`
                      : ""}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${filteredLeaves.length > 0 ? (r.count / filteredLeaves.length) * 100 : 0}%`,
                      background: r.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leave per person table */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
              style={{ background: PRIMARY }}
            >
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Detail</p>
              <p className="text-xl font-black text-foreground">Leave Per Person</p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              exportCSV(
                "leave-per-person-report.csv",
                leavePerPersonData.map(p => ({
                  Employee: p.name,
                  "Total Days": p.totalDays,
                  "Leave Count": p.leaveCount,
                  "Leave Types": Object.entries(p.types)
                    .map(([t, c]) => `${t}:${c}`)
                    .join(", "),
                })),
              )
            }
          >
            <Download className="w-4 h-4 mr-1.5" /> Export
          </Button>
        </div>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40">
                <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">
                  Employee
                </th>
                <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">
                  Total Days
                </th>
                <th className="text-center px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">
                  Leave Count
                </th>
                <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase">
                  Leave Types
                </th>
              </tr>
            </thead>
            <tbody>
              {leavePerPersonData.slice(0, 20).map((person, idx) => (
                <tr key={idx} className="border-t border-border/60 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-2.5 font-semibold text-foreground">{person.name}</td>
                  <td className="px-4 py-2.5 text-center font-bold" style={{ color: PRIMARY }}>
                    {person.totalDays}
                  </td>
                  <td className="px-4 py-2.5 text-center text-muted-foreground">{person.leaveCount}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex flex-wrap gap-1">
                      {Object.entries(person.types).map(([type, count]) => (
                        <span
                          key={type}
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ background: PRIMARY + "18", color: PRIMARY }}
                        >
                          {type}: {count}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
              {leavePerPersonData.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-muted-foreground">
                    No leave data found for selected filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
