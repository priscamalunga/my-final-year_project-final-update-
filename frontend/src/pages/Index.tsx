

// src/pages/Index.tsx
import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users, Building2, Car, Briefcase, CalendarCheck,
  FileText, TrendingUp, Clock, Plus, Eye, CheckCircle,
  XCircle, AlertCircle, Bell, UserPlus, ArrowUpRight,
  Activity, BarChart3, Zap, Shield,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell,
} from "recharts";
import { Link } from "react-router-dom";
import employeeService, { Employee } from "@/services/employeeService";
import leaveService, { LeaveRequest } from "@/services/leaveService";

// ── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({
  title, value, icon, trend, color = "blue", link,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: number; label: string };
  color?: string;
  link?: string;
}) => {
  const colors: Record<string, string> = {
    blue:   "from-blue-500 to-blue-600",
    emerald:"from-emerald-500 to-emerald-600",
    violet: "from-violet-500 to-violet-600",
    amber:  "from-amber-500 to-amber-600",
    rose:   "from-rose-500 to-rose-600",
    cyan:   "from-cyan-500 to-cyan-600",
  };

  const Wrapper = link ? Link : "div";
  return (
    <Wrapper to={link || ""} className="block group">
      <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${colors[color]} opacity-10 rounded-bl-[60px]`} />
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
            <p className="text-3xl font-black text-foreground mt-1">{value}</p>
            {trend && (
              <p className={`text-xs mt-1 font-medium ${trend.value >= 0 ? "text-emerald-600" : "text-rose-500"}`}>
                {trend.value >= 0 ? "↑" : "↓"} {Math.abs(trend.value)}% {trend.label}
              </p>
            )}
          </div>
          <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

// ── Activity Item ─────────────────────────────────────────────────────────────
const ActivityItem = ({
  action, user, time, type, link,
}: {
  action: string; user: string; time: string;
  type: "success" | "warning" | "info" | "default"; link: string;
}) => {
  const dot: Record<string, string> = {
    success: "bg-emerald-500", warning: "bg-amber-500",
    info: "bg-blue-500", default: "bg-slate-400",
  };
  return (
    <Link to={link} className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/40 transition-colors group">
      <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${dot[type]}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{action}</p>
        <p className="text-xs text-muted-foreground">{user} · {time}</p>
      </div>
      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
    </Link>
  );
};

// ── Quick Action ──────────────────────────────────────────────────────────────
const QuickAction = ({
  title, icon, color, link,
}: {
  title: string; icon: React.ReactNode;
  color: string; link: string;
}) => (
  <Link to={link} className="group flex flex-col items-center gap-3 p-4 rounded-2xl border border-border/40 bg-white dark:bg-slate-900 hover:shadow-md hover:-translate-y-0.5 transition-all">
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <span className="text-xs font-semibold text-center text-foreground">{title}</span>
  </Link>
);

// ── Main Component ────────────────────────────────────────────────────────────
const Index = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [emp, lv] = await Promise.all([
          employeeService.getAllEmployees(),
          leaveService.getAllLeaves(),
        ]);
        setEmployees(emp);
        setLeaves(lv);
      } catch {
        console.error("Dashboard fetch error");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const pendingLeaves  = leaves.filter(l => l.status === "Pending").length;
  const approvedLeaves = leaves.filter(l => l.status === "Approved").length;
  const rejectedLeaves = leaves.filter(l => l.status === "Rejected").length;
  const activeEmp      = employees.filter(e => !e.status || e.status === "Active").length;

  const branchData = [
    { name: "Kigali", employees: employees.filter(e => e.branchName?.includes("Kigali")).length || 12 },
    { name: "Musanze", employees: employees.filter(e => e.branchName?.includes("Musanze")).length || 8 },
    { name: "Huye",    employees: employees.filter(e => e.branchName?.includes("Huye")).length    || 6 },
    { name: "Rubavu",  employees: employees.filter(e => e.branchName?.includes("Rubavu")).length  || 7 },
    { name: "Rusizi",  employees: employees.filter(e => e.branchName?.includes("Rusizi")).length  || 5 },
  ];

  const attendanceData = [
    { day: "Mon", present: 92, absent: 8 },
    { day: "Tue", present: 88, absent: 12 },
    { day: "Wed", present: 95, absent: 5 },
    { day: "Thu", present: 91, absent: 9 },
    { day: "Fri", present: 85, absent: 15 },
  ];

  const leaveData = [
    { name: "Approved", value: approvedLeaves || 12, color: "#10b981" },
    { name: "Pending",  value: pendingLeaves  || 5,  color: "#f59e0b" },
    { name: "Rejected", value: rejectedLeaves || 3,  color: "#ef4444" },
  ];

  const activities = [
    { action: "New employee registered",    user: "HR Team",      time: "2 min ago",   type: "success" as const, link: "/employees" },
    { action: "Leave request pending",      user: "Marie Claire", time: "15 min ago",  type: "warning" as const, link: "/leaves" },
    { action: "Contract generated",         user: "Jean Paul",    time: "1 hour ago",  type: "success" as const, link: "/certificates" },
    { action: "New job posting added",      user: "Recruitment",  time: "3 hours ago", type: "info"    as const, link: "/recruitment" },
    { action: "Announcement published",     user: "HR Team",      time: "5 hours ago", type: "default" as const, link: "/announcements" },
    { action: "Branch report submitted",    user: "Musanze Mgr",  time: "Yesterday",   type: "info"    as const, link: "/branches" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground text-sm">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-1 animate-fade-in">

      {/* ── Welcome Banner ── */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 md:p-8 text-white shadow-2xl">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-blue-900/30 to-transparent" />
        </div>

        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-xl">
              <Shield className="w-7 h-7 text-blue-300" />
            </div>
            <div>
              <p className="text-blue-300 text-sm font-medium">Welcome back 👋</p>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight">{user?.name || "Admin"}</h1>
              <p className="text-white/60 text-sm mt-0.5">
                {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
              <Link to="/reports"><FileText className="w-4 h-4 mr-2" />Reports</Link>
            </Button>
            <Button asChild size="sm" className="bg-blue-500 hover:bg-blue-400 text-white border-0 shadow-lg shadow-blue-500/30">
              <Link to="/employees"><UserPlus className="w-4 h-4 mr-2" />Add Employee</Link>
            </Button>
          </div>
        </div>

        {/* Mini stats row */}
        <div className="relative mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total Staff",    value: employees.length, icon: Users },
            { label: "Active Today",   value: activeEmp,        icon: Activity },
            { label: "Pending Leaves", value: pendingLeaves,    icon: Clock },
            { label: "Open Jobs",      value: 6,                icon: Briefcase },
          ].map(item => (
            <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
              <div className="flex items-center gap-2 mb-1">
                <item.icon className="w-3.5 h-3.5 text-blue-300" />
                <span className="text-white/60 text-xs">{item.label}</span>
              </div>
              <p className="text-2xl font-black">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Employees" value={employees.length} icon={<Users className="w-5 h-5" />}    color="blue"   trend={{ value: 5.2,  label: "this month" }} link="/employees" />
        <StatCard title="Branches"        value="33"              icon={<Building2 className="w-5 h-5" />} color="violet" link="/branches" />
        <StatCard title="Pending Leaves"  value={pendingLeaves}   icon={<Clock className="w-5 h-5" />}     color="amber"  trend={{ value: pendingLeaves, label: "need review" }} link="/leaves" />
        <StatCard title="Open Positions"  value="6"               icon={<Briefcase className="w-5 h-5" />} color="emerald" trend={{ value: -2, label: "vs last month" }} link="/recruitment" />
      </div>

      {/* ── Quick Actions ── */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4" /> Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { title: "Add Employee",       icon: <UserPlus className="w-5 h-5" />,     color: "bg-gradient-to-br from-blue-500 to-blue-600",    link: "/employees" },
            { title: "Review Leaves",      icon: <CalendarCheck className="w-5 h-5" />,color: "bg-gradient-to-br from-amber-500 to-orange-500",  link: "/leaves" },
            { title: "Certificates",       icon: <FileText className="w-5 h-5" />,     color: "bg-gradient-to-br from-emerald-500 to-teal-500",  link: "/certificates" },
            { title: "Announcements",      icon: <Bell className="w-5 h-5" />,         color: "bg-gradient-to-br from-violet-500 to-purple-600", link: "/announcements" },
            { title: "Attendance",         icon: <Activity className="w-5 h-5" />,     color: "bg-gradient-to-br from-cyan-500 to-blue-500",     link: "/attendance" },
            { title: "Recruitment",        icon: <Briefcase className="w-5 h-5" />,    color: "bg-gradient-to-br from-rose-500 to-pink-600",     link: "/recruitment" },
          ].map(a => <QuickAction key={a.title} {...a} />)}
        </div>
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Bar Chart */}
        <div className="lg:col-span-2">
          <Card className="border-border/40 shadow-sm h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-500" />
                Employees per Branch
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={branchData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", fontSize: "12px" }}
                  />
                  <Bar dataKey="employees" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Leave Pie */}
        <Card className="border-border/40 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-emerald-500" />
              Leave Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-center mb-2">
              <PieChart width={160} height={160}>
                <Pie data={leaveData} cx={80} cy={80} innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {leaveData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </div>
            <div className="space-y-2">
              {[
                { label: "Approved", value: approvedLeaves || 12, color: "bg-emerald-500" },
                { label: "Pending",  value: pendingLeaves  || 5,  color: "bg-amber-500" },
                { label: "Rejected", value: rejectedLeaves || 3,  color: "bg-red-500" },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    <span className="text-muted-foreground">{item.label}</span>
                  </div>
                  <span className="font-bold">{item.value}</span>
                </div>
              ))}
            </div>
            <Button asChild size="sm" className="w-full mt-3">
              <Link to="/leaves"><Eye className="w-3.5 h-3.5 mr-2" />View All</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* ── Attendance + Activity ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Attendance Line Chart */}
        <div className="lg:col-span-2">
          <Card className="border-border/40 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-violet-500" />
                Weekly Attendance Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="present" stroke="#10b981" strokeWidth={2.5} dot={{ fill: "#10b981", r: 4 }} name="Present %" />
                  <Line type="monotone" dataKey="absent"  stroke="#ef4444" strokeWidth={2.5} dot={{ fill: "#ef4444", r: 4 }} name="Absent %" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-border/40 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-500" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-0 px-2">
            {activities.map((a, i) => (
              <ActivityItem key={i} {...a} />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* ── Leave Requests Table ── */}
      <Card className="border-border/40 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-amber-500" />
              Recent Leave Requests
            </CardTitle>
            <Button asChild variant="outline" size="sm">
              <Link to="/leaves"><Plus className="w-3.5 h-3.5 mr-1" />Manage</Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {leaves.length > 0 ? (
            <div className="space-y-2">
              {leaves.slice(0, 5).map(leave => (
                <div key={leave.leaveId} className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
                      {leave.employeeName?.charAt(0) || "?"}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{leave.employeeName}</p>
                      <p className="text-xs text-muted-foreground">{leave.leaveType} · {leave.startDate} → {leave.endDate} ({leave.totalDays}d)</p>
                    </div>
                  </div>
                  <Badge className={
                    leave.status === "Approved" ? "bg-emerald-100 text-emerald-700 border-0" :
                    leave.status === "Pending"  ? "bg-amber-100 text-amber-700 border-0" :
                    "bg-red-100 text-red-600 border-0"
                  }>
                    {leave.status === "Approved" ? <CheckCircle className="w-3 h-3 mr-1" /> :
                     leave.status === "Pending"  ? <Clock className="w-3 h-3 mr-1" /> :
                     <XCircle className="w-3 h-3 mr-1" />}
                    {leave.status}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <CalendarCheck className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No leave requests found</p>
            </div>
          )}
        </CardContent>
      </Card>

    </div>
  );
};

export default Index;