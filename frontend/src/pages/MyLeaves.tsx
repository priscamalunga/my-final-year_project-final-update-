
// src/pages/MyLeaves.tsx
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import {
  FileText, Plus, Clock, CheckCircle, XCircle,
  Calendar, Loader2, AlertCircle, TrendingUp,
  Umbrella, Heart, Baby, Star, Mail,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import leaveService, { LeaveRequest, CreateLeaveDTO } from "@/services/leaveService";
import employeeService from "@/services/employeeService";

const MAX_LEAVE_DAYS = 30;

const LEAVE_TYPE_ICONS: Record<string, React.ReactNode> = {
  Annual:        <Umbrella className="w-4 h-4" />,
  Sick:          <Heart className="w-4 h-4" />,
  Maternity:     <Baby className="w-4 h-4" />,
  Compassionate: <Star className="w-4 h-4" />,
  Unpaid:        <FileText className="w-4 h-4" />,
};

const STATUS_STYLES: Record<string, string> = {
  Approved: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  Pending:  "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

const MyLeaves = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [myLeaves,   setMyLeaves]   = useState<LeaveRequest[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isOpen,     setIsOpen]     = useState(false);
  const [error,      setError]      = useState<string | null>(null);

  const [form, setForm] = useState({
    leaveType:    "Annual",
    startDate:    "",
    endDate:      "",
    reason:       "",
    remuneration: true,
  });

  // ── Fetch only this employee's leaves ──────────────────────────────────────
  const fetchLeaves = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      setError(null);
      const all = await leaveService.getAllLeaves();
      const myId = String(user.employeeId ?? user.id);
      const mine = all.filter(l => l.employeeId === myId);
      setMyLeaves([...mine].sort((a, b) =>
        (b.appliedOn ?? "").localeCompare(a.appliedOn ?? "")
      ));
    } catch (err: any) {
      setError(err.message || "Failed to load leave requests");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchLeaves(); }, [fetchLeaves]);

  // ── Derived stats ──────────────────────────────────────────────────────────
  const usedDays = myLeaves
    .filter(l => l.status === "Approved")
    .reduce((s, l) => s + (l.totalDays ?? 0), 0);
  const remainingDays = Math.max(0, MAX_LEAVE_DAYS - usedDays);
  const pendingCount  = myLeaves.filter(l => l.status === "Pending").length;
  const approvedCount = myLeaves.filter(l => l.status === "Approved").length;

  // ── Calc days ──────────────────────────────────────────────────────────────
  const calcDays = (): number => {
    if (!form.startDate || !form.endDate) return 0;
    const diff = Math.ceil(
      (new Date(form.endDate).getTime() - new Date(form.startDate).getTime()) / 86400000
    ) + 1;
    return Math.max(0, diff);
  };
  const requestedDays = calcDays();
  const exceedsBalance = requestedDays > remainingDays;

  // ── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    if (!form.startDate || !form.endDate || !form.reason.trim()) {
      toast({ title: "Missing fields", description: "Please fill all required fields.", variant: "destructive" });
      return;
    }
    if (requestedDays <= 0) {
      toast({ title: "Invalid dates", description: "End date must be after start date.", variant: "destructive" });
      return;
    }
    if (exceedsBalance) {
      toast({
        title: "Exceeds leave balance",
        description: `You only have ${remainingDays} days remaining.`,
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const empId = user?.employeeId ?? user?.id;
      let empName = user?.name ?? "Employee";
      try {
        const emp = await employeeService.getEmployeeById(Number(empId));
        if (emp) empName = `${emp.firstName} ${emp.lastName}`;
      } catch { /* use fallback */ }

      const leaveData: CreateLeaveDTO = {
        employeeId:              String(empId),
        employeeName:            empName,
        leaveType:               form.leaveType,
        startDate:               form.startDate,
        endDate:                 form.endDate,
        totalDays:               requestedDays,
        reason:                  form.reason.trim(),
        remunerationDuringLeave: form.remuneration,
      };

      await leaveService.createLeave(leaveData);

      toast({
        title: "✅ Leave Request Submitted",
        description: "Your request has been sent to HR. You'll receive an email when it's processed.",
      });

      setIsOpen(false);
      setForm({ leaveType: "Annual", startDate: "", endDate: "", reason: "", remuneration: true });
      await fetchLeaves();
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to submit", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-72">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground text-sm">Loading your leave records…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            My Leaves
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {MAX_LEAVE_DAYS}-day annual allowance · email notifications on every decision
          </p>
        </div>
        <Button
          onClick={() => setIsOpen(true)}
          disabled={remainingDays === 0}
          className="shadow-lg shadow-amber-500/20 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0"
        >
          <Plus className="w-4 h-4 mr-2" /> Apply for Leave
        </Button>
      </div>

      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl p-4">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span className="text-sm text-red-800">{error}</span>
        </div>
      )}

      {/* ── Stats ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Remaining balance with ring */}
        <Card className="border-0 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/20 dark:to-blue-950/20">
          <CardContent className="pt-5 pb-4 flex items-center gap-4">
            <div className="relative w-16 h-16 shrink-0">
              <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e0e7ff" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.9" fill="none"
                  stroke="#6366f1" strokeWidth="3"
                  strokeDasharray={`${((remainingDays / MAX_LEAVE_DAYS) * 100).toFixed(1)} 100`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-indigo-700">
                {remainingDays}d
              </span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Remaining</p>
              <p className="text-2xl font-black text-indigo-700">{remainingDays} <span className="text-sm font-normal">days</span></p>
              <p className="text-xs text-muted-foreground">of {MAX_LEAVE_DAYS} annual</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20">
          <CardContent className="pt-5 pb-4">
            <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Used This Year</p>
            <p className="text-3xl font-black text-orange-600 mt-1">{usedDays} <span className="text-sm font-normal">days</span></p>
            <div className="mt-2 h-1.5 bg-orange-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-400 to-red-400 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (usedDays / MAX_LEAVE_DAYS) * 100)}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20">
          <CardContent className="pt-5 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Requests</p>
                <p className="text-3xl font-black text-amber-600 mt-1">{myLeaves.length}</p>
              </div>
              <div className="text-right text-xs text-muted-foreground space-y-1 mt-1">
                <div className="flex items-center gap-1 justify-end">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" /> {approvedCount} approved
                </div>
                <div className="flex items-center gap-1 justify-end">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> {pendingCount} pending
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ── Leave list ── */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-primary" />
          Leave History
          <Badge variant="secondary">{myLeaves.length}</Badge>
        </h2>

        {myLeaves.length === 0 ? (
          <Card className="border-border/50">
            <CardContent className="py-16 text-center">
              <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">No leave requests yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Click "Apply for Leave" to submit your first request.
              </p>
            </CardContent>
          </Card>
        ) : (
          myLeaves.map(leave => (
            <Card key={leave.leaveId} className="border-border/50 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      leave.status === "Approved" ? "bg-emerald-100 text-emerald-600" :
                      leave.status === "Rejected" ? "bg-red-100 text-red-500" :
                      "bg-amber-100 text-amber-600"
                    }`}>
                      {LEAVE_TYPE_ICONS[leave.leaveType] ?? <FileText className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-foreground">{leave.leaveType} Leave</h3>
                        <Badge className={`border-0 text-xs flex items-center gap-1 ${STATUS_STYLES[leave.status] ?? STATUS_STYLES.Pending}`}>
                          {leave.status === "Approved" && <CheckCircle className="w-3 h-3" />}
                          {leave.status === "Rejected" && <XCircle className="w-3 h-3" />}
                          {leave.status === "Pending"  && <Clock className="w-3 h-3" />}
                          {leave.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full font-medium">
                          {leave.totalDays} day{leave.totalDays !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        📅 {leave.startDate} → {leave.endDate}
                      </p>
                      {leave.reason && (
                        <p className="text-sm text-foreground/70 mt-1">{leave.reason}</p>
                      )}
                      {leave.approverComments && (
                        <div className={`mt-2 text-xs px-3 py-2 rounded-lg border ${
                          leave.status === "Approved"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : "bg-red-50 border-red-200 text-red-700"
                        }`}>
                          <span className="font-semibold">HR:</span> {leave.approverComments}
                        </div>
                      )}
                      <p className="text-xs text-muted-foreground mt-1.5">Applied on {leave.appliedOn}</p>
                    </div>
                  </div>
                  <div className="shrink-0 mt-1">
                    {leave.status === "Approved" && <CheckCircle className="w-5 h-5 text-emerald-500" />}
                    {leave.status === "Rejected" && <XCircle className="w-5 h-5 text-red-400" />}
                    {leave.status === "Pending"  && <Clock className="w-5 h-5 text-amber-500 animate-pulse" />}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* ── Apply Dialog ── */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              Apply for Leave
            </DialogTitle>
            <DialogDescription>
              You have <strong>{remainingDays}</strong> days remaining of your {MAX_LEAVE_DAYS}-day allowance.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label>Leave Type <span className="text-red-500">*</span></Label>
              <Select value={form.leaveType} onValueChange={v => setForm(f => ({ ...f, leaveType: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Annual", "Sick", "Maternity", "Compassionate", "Unpaid"].map(t => (
                    <SelectItem key={t} value={t}>{t} Leave</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Start Date <span className="text-red-500">*</span></Label>
                <Input
                  type="date"
                  value={form.startDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>End Date <span className="text-red-500">*</span></Label>
                <Input
                  type="date"
                  value={form.endDate}
                  min={form.startDate || new Date().toISOString().split("T")[0]}
                  onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))}
                />
              </div>
            </div>

            {requestedDays > 0 && (
              <div className={`rounded-lg p-3 text-sm flex items-center gap-2 border ${
                exceedsBalance
                  ? "bg-red-50 border-red-200 text-red-700"
                  : "bg-blue-50 border-blue-200 text-blue-700"
              }`}>
                <Calendar className="w-4 h-4 shrink-0" />
                <span>
                  <strong>{requestedDays} day{requestedDays !== 1 ? "s" : ""}</strong> requested
                  {exceedsBalance
                    ? ` — exceeds your balance of ${remainingDays} days!`
                    : ` — ${remainingDays - requestedDays} days will remain`}
                </span>
              </div>
            )}

            <div className="space-y-2">
              <Label>Reason <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Provide reason for leave…"
                value={form.reason}
                onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                className="h-20 resize-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remuneration"
                checked={form.remuneration}
                onChange={e => setForm(f => ({ ...f, remuneration: e.target.checked }))}
                className="rounded border-gray-300 w-4 h-4"
              />
              <Label htmlFor="remuneration" className="cursor-pointer text-sm font-normal">
                Remuneration during leave
              </Label>
            </div>

            <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 p-3">
              <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium mb-1">
                <Mail className="w-4 h-4" /> Email Notification
              </div>
              <p className="text-xs text-emerald-600">
                You will receive an email when HR approves or rejects your request.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button
                onClick={handleSubmit}
                disabled={submitting || exceedsBalance || requestedDays === 0 || !form.reason.trim()}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white border-0"
              >
                {submitting
                  ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting…</>
                  : "Submit Request"
                }
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyLeaves;