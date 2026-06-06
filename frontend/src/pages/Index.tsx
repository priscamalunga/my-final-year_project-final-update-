

// src/pages/Index.tsx — HRMS Dashboard
import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Users, Clock, CalendarCheck, UserCheck, Loader2 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart,
} from "recharts";
import { Link } from "react-router-dom";
import {
  dashboardPage,
  PRIMARY,
  PRIMARY_SOFT,
  CHART_HEIGHT,
  PageHeader,
  KpiCard,
  ChartCard,
} from "@/components/dashboard/dashboardUi";
import { useHrDashboardStats } from "@/hooks/useHrDashboardStats";

const Index = () => {
  const { user } = useAuth();
  const stats = useHrDashboardStats();
  const firstName = user?.name?.split(" ")[0] || "Admin";

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  const newHireHint =
    stats.newHiresDelta === 0
      ? "Same as last month"
      : stats.newHiresDelta > 0
        ? `+${stats.newHiresDelta} vs last month`
        : `${stats.newHiresDelta} vs last month`;

  if (stats.loading) {
    return (
      <div className={`${dashboardPage} items-center justify-center`}>
        <Loader2 className="w-7 h-7 animate-spin text-primary" />
        <p className="text-xs text-muted-foreground mt-2">Loading dashboard…</p>
      </div>
    );
  }

  return (
    <div className={dashboardPage}>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${firstName} · ${today}`}
        action={
          <Link
            to="/employees"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold shadow-sm"
            style={{ background: PRIMARY }}
          >
            <Users className="w-3.5 h-3.5" /> Employees
          </Link>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0">
        <KpiCard
          label="Total Employees"
          value={String(stats.totalEmployees)}
          hint={`${stats.newHiresThisMonth} hired this month`}
          icon={<Users className="w-3.5 h-3.5" />}
        />
        <KpiCard
          label="Present Today"
          value={String(stats.presentToday)}
          hint={`${stats.attendanceRateToday}% attendance`}
          icon={<CalendarCheck className="w-3.5 h-3.5" />}
          color="#0ca678"
        />
        <KpiCard
          label="On Leave"
          value={String(stats.onLeaveToday)}
          hint={`${stats.pendingLeaves} pending approval`}
          icon={<Clock className="w-3.5 h-3.5" />}
          color="#f59f00"
        />
        <KpiCard
          label="New Hires"
          value={String(stats.newHiresThisMonth)}
          hint={newHireHint}
          icon={<UserCheck className="w-3.5 h-3.5" />}
          color="#4c6ef5"
        />
      </div>

      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3">
        <ChartCard className="lg:col-span-8" eyebrow="Headcount" title="Hires vs Resignations" linkTo="/employees" linkLabel="View All">
          <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
            <BarChart data={stats.headcountData} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Bar dataKey="hired" name="Hired" fill={PRIMARY} radius={[4, 4, 0, 0]} />
              <Bar dataKey="resigned" name="Resigned" fill={PRIMARY_SOFT} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard className="lg:col-span-4" eyebrow="Departments" title="Headcount Split">
          <div className="flex gap-3 h-full items-center">
            <PieChart width={100} height={100}>
              <Pie data={stats.departmentData} cx="50%" cy="50%" innerRadius={28} outerRadius={42} dataKey="count" paddingAngle={2}>
                {stats.departmentData.map((_, i) => (
                  <Cell key={i} fill={PRIMARY} opacity={1 - i * 0.12} />
                ))}
              </Pie>
            </PieChart>
            <div className="flex-1 space-y-1.5 min-w-0">
              {stats.departmentData.length > 0 ? stats.departmentData.map(d => (
                <div key={d.name} className="flex justify-between text-[11px]">
                  <span className="truncate text-foreground">{d.name}</span>
                  <span className="font-semibold text-muted-foreground">{d.count} ({d.value}%)</span>
                </div>
              )) : (
                <p className="text-[11px] text-muted-foreground">No departments yet</p>
              )}
            </div>
          </div>
        </ChartCard>

        <ChartCard className="lg:col-span-5" eyebrow="This week" title="Attendance Rate" linkTo="/attendance" linkLabel="Mark">
          <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
            <AreaChart data={stats.attendanceTrend}>
              <defs>
                <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={PRIMARY} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10 }} width={32} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip formatter={(v: number) => [`${v}%`, "Rate"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Area type="monotone" dataKey="rate" stroke={PRIMARY} strokeWidth={2} fill="url(#attGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard className="lg:col-span-4" eyebrow="Active leaves" title="By Type" linkTo="/leaves" linkLabel="Manage">
          <div className="space-y-2 overflow-hidden">
            {stats.leaveBreakdown.length > 0 ? stats.leaveBreakdown.map(l => {
              const max = Math.max(...stats.leaveBreakdown.map(x => x.count), 1);
              return (
                <div key={l.type}>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-foreground">{l.type}</span>
                    <span className="font-semibold" style={{ color: PRIMARY }}>{l.count}</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(l.count / max) * 100}%`, background: PRIMARY }} />
                  </div>
                </div>
              );
            }) : (
              <p className="text-[11px] text-muted-foreground">No leave requests yet</p>
            )}
          </div>
        </ChartCard>

        <ChartCard className="lg:col-span-3" eyebrow="Live" title="Recent Activity">
          <div className="space-y-2 overflow-y-auto max-h-[140px] pr-1">
            {stats.recentActivity.length > 0 ? stats.recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full mt-1 shrink-0 bg-primary" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-foreground truncate">{a.name}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{a.action}</p>
                  <p className="text-[9px] text-muted-foreground/70">{a.time}</p>
                </div>
              </div>
            )) : (
              <p className="text-[11px] text-muted-foreground">No recent activity</p>
            )}
          </div>
        </ChartCard>
      </div>
    </div>
  );
};

export default Index;