


// src/pages/Leaves.tsx
import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText, Plus, CheckCircle, XCircle, Clock, ChevronDown,
  Calendar, Mail, Loader2, AlertCircle, Eye,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import leaveService, { LeaveRequest, CreateLeaveDTO } from "@/services/leaveService";
import employeeService, { Employee } from "@/services/employeeService";

// ── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard = ({ title, value, icon, color = "blue" }: {
  title: string; value: string | number;
  icon: React.ReactNode; color?: string;
}) => {
  const colors: Record<string, string> = {
    blue: "from-blue-500 to-blue-600", amber: "from-amber-500 to-orange-500",
    emerald: "from-emerald-500 to-teal-500", rose: "from-rose-500 to-red-500",
  };
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${colors[color]} opacity-10 rounded-bl-[50px]`} />
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center text-white shadow-lg`}>{icon}</div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
          <p className="text-2xl font-black">{value}</p>
        </div>
      </div>
    </div>
  );
};

const Leaves = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("all");
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const [displayedItems, setDisplayedItems] = useState(8);
  const [error, setError] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewLeave, setViewLeave] = useState<LeaveRequest | null>(null);

  const [newLeaveForm, setNewLeaveForm] = useState({
    employeeId: "", employeeName: "", employeeEmail: "",
    leaveType: "Annual", startDate: "", endDate: "", reason: "", remunerationDuringLeave: true,
  });

  const canApprove = user?.role === "admin" || user?.role === "HR";
  const canCreate  = user?.role === "employee" || canApprove;

  const fetchData = useCallback(async () => {
    try {
      setLoading(true); setError(null);
      const leavesData = await leaveService.getAllLeaves();
      setRequests(leavesData);
      if (canApprove) {
        const empData = await employeeService.getAllEmployees();
        setEmployees(empData);
      } else if (user?.id) {
        const emp = await employeeService.getEmployeeById(parseInt(user.id));
        if (emp) {
          setEmployees([emp]);
          setNewLeaveForm(prev => ({
            ...prev, employeeId: String(emp.employeeId),
            employeeName: `${emp.firstName} ${emp.lastName}`,
            employeeEmail: emp.email || "",
          }));
        }
      }
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e.message || "Failed to load data");
    } finally { setLoading(false); }
  }, [canApprove, user]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleApprove = async (req: LeaveRequest) => {
    const comments = prompt("Approval comments (optional):") ?? "";
    setProcessingId(req.leaveId);
    try {
      await leaveService.approveLeave(req.leaveId, comments);
      toast({ title: "✅ Leave Approved", description: `Email notification sent to ${req.employeeName}.` });
      await fetchData();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessingId(null); }
  };

  const handleReject = async (req: LeaveRequest) => {
    const comments = prompt("Rejection reason (optional):") ?? "";
    setProcessingId(req.leaveId);
    try {
      await leaveService.rejectLeave(req.leaveId, comments);
      toast({ title: "❌ Leave Rejected", description: `Email notification sent to ${req.employeeName}.` });
      await fetchData();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessingId(null); }
  };

  const handleSubmitLeave = async () => {
    if (!newLeaveForm.employeeId || !newLeaveForm.startDate || !newLeaveForm.endDate || !newLeaveForm.reason) {
      toast({ title: "Missing Fields", description: "Please fill all required fields", variant: "destructive" }); return;
    }
    const start = new Date(newLeaveForm.startDate);
    const end   = new Date(newLeaveForm.endDate);
    const totalDays = Math.ceil((end.getTime() - start.getTime()) / 86400000) + 1;
    if (totalDays <= 0) { toast({ title: "Invalid Dates", description: "End date must be after start date", variant: "destructive" }); return; }

    setProcessingId(-1);
    try {
      const leaveData: CreateLeaveDTO = {
        employeeId: newLeaveForm.employeeId,
        employeeName: newLeaveForm.employeeName,
        leaveType: newLeaveForm.leaveType,
        startDate: newLeaveForm.startDate,
        endDate: newLeaveForm.endDate,
        totalDays,
        reason: newLeaveForm.reason,
        remunerationDuringLeave: newLeaveForm.remunerationDuringLeave,
      };
      await leaveService.createLeave(leaveData);
      toast({ title: "✅ Request Submitted", description: "You'll receive an email when HR processes it." });
      setIsCreateOpen(false);
      setNewLeaveForm(f => ({ ...f, startDate: "", endDate: "", reason: "" }));
      await fetchData();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setProcessingId(null); }
  };

  const handleEmployeeSelect = (employeeId: string) => {
    const emp = employees.find(e => String(e.employeeId) === employeeId);
    setNewLeaveForm(f => ({
      ...f, employeeId,
      employeeName: emp ? `${emp.firstName} ${emp.lastName}` : "",
      employeeEmail: emp?.email || "",
    }));
  };

  const filtered = requests.filter(l => statusFilter === "all" || l.status === statusFilter);
  const pendingCount  = requests.filter(l => l.status === "Pending").length;
  const approvedCount = requests.filter(l => l.status === "Approved").length;
  const rejectedCount = requests.filter(l => l.status === "Rejected").length;
  const myDays = requests
    .filter(l => l.status === "Approved" && (user?.role === "employee" ? l.employeeId === String(user.id) : true))
    .reduce((s, l) => s + (l.totalDays || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground text-sm">Loading leave requests…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-1">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            Leave Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage employee leave requests · Email notifications enabled
          </p>
        </div>
        {canCreate && (
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="shadow-lg shadow-amber-500/20">
                <Plus className="w-4 h-4 mr-2" />Request Leave
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Submit Leave Request</DialogTitle>
                <DialogDescription>Email notifications are sent automatically when approved or rejected.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                {canApprove && (
                  <div className="space-y-2">
                    <Label>Select Employee</Label>
                    <Select value={newLeaveForm.employeeId} onValueChange={handleEmployeeSelect}>
                      <SelectTrigger><SelectValue placeholder="Choose employee…" /></SelectTrigger>
                      <SelectContent>
                        {employees.map(emp => (
                          <SelectItem key={emp.employeeId} value={String(emp.employeeId)}>
                            {emp.firstName} {emp.lastName} — {emp.jobTitle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                {user?.role === "employee" && (
                  <div className="space-y-2">
                    <Label>Employee</Label>
                    <Input value={user?.name || ""} disabled className="bg-muted" />
                  </div>
                )}
                <div className="space-y-2">
                  <Label>Leave Type</Label>
                  <Select value={newLeaveForm.leaveType} onValueChange={v => setNewLeaveForm(f => ({ ...f, leaveType: v }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Annual", "Sick", "Maternity", "Compassionate", "Unpaid"].map(t => (
                        <SelectItem key={t} value={t}>{t} Leave</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Start Date</Label><Input type="date" value={newLeaveForm.startDate} onChange={e => setNewLeaveForm(f => ({ ...f, startDate: e.target.value }))} /></div>
                  <div className="space-y-2"><Label>End Date</Label><Input type="date" value={newLeaveForm.endDate} onChange={e => setNewLeaveForm(f => ({ ...f, endDate: e.target.value }))} /></div>
                </div>
                {newLeaveForm.startDate && newLeaveForm.endDate && (
                  <div className="rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-100 p-3 text-sm text-blue-700 dark:text-blue-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4 shrink-0" />
                    {Math.max(0, Math.ceil((new Date(newLeaveForm.endDate).getTime() - new Date(newLeaveForm.startDate).getTime()) / 86400000) + 1)} day(s) requested
                  </div>
                )}
                <div className="space-y-2">
                  <Label>Reason *</Label>
                  <Textarea placeholder="Provide reason for leave…" value={newLeaveForm.reason} onChange={e => setNewLeaveForm(f => ({ ...f, reason: e.target.value }))} className="h-20" />
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="remuneration" checked={newLeaveForm.remunerationDuringLeave}
                    onChange={e => setNewLeaveForm(f => ({ ...f, remunerationDuringLeave: e.target.checked }))}
                    className="rounded border-gray-300 w-4 h-4" />
                  <Label htmlFor="remuneration" className="cursor-pointer">Remuneration during leave</Label>
                </div>
                <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 p-3 text-sm">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 mb-1">
                    <Mail className="w-4 h-4" /><span className="font-medium">Email Notification</span>
                  </div>
                  <p className="text-emerald-600 dark:text-emerald-400 text-xs">
                    You will receive an email when your request is approved or rejected by HR.
                  </p>
                </div>
                <Button onClick={handleSubmitLeave} disabled={processingId === -1} className="w-full">
                  {processingId === -1 ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting…</> : "Submit Request"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 dark:bg-red-900/20 border border-red-200 rounded-xl p-4">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span className="text-sm text-red-800 dark:text-red-200">{error}</span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Total"    value={requests.length} icon={<FileText className="w-5 h-5" />}     color="blue" />
        <StatCard title="Pending"  value={pendingCount}    icon={<Clock className="w-5 h-5" />}        color="amber" />
        <StatCard title="Approved" value={approvedCount}   icon={<CheckCircle className="w-5 h-5" />}  color="emerald" />
        <StatCard title="Rejected" value={rejectedCount}   icon={<XCircle className="w-5 h-5" />}     color="rose" />
      </div>

      {/* Employee balance banner */}
      {user?.role === "employee" && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-violet-50 dark:from-blue-950/20 dark:to-violet-950/20 border border-blue-100 dark:border-blue-900/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-foreground">Your Leave Balance</p>
            <p className="text-sm text-muted-foreground">
              Used: <strong>{myDays}</strong> / 30 days · Remaining: <strong>{30 - myDays}</strong> days
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      <Card className="border-border/40 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <CardTitle className="text-base font-bold">Leave Requests</CardTitle>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 rounded-full px-3 py-1">
                <Mail className="w-3 h-3 text-emerald-600" />
                <span>Email auto-sent on approve/reject</span>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Approved">Approved</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length > 0 ? (
            <div className="space-y-4">
              <div className="overflow-x-auto rounded-xl border border-border/40">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30 hover:bg-muted/30">
                      <TableHead>Employee</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="hidden md:table-cell">Duration</TableHead>
                      <TableHead className="hidden sm:table-cell">Days</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.slice(0, displayedItems).map(req => (
                      <TableRow key={req.leaveId} className="hover:bg-muted/20">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                              {req.employeeName?.charAt(0) || "?"}
                            </div>
                            <div>
                              <p className="font-semibold text-sm">{req.employeeName}</p>
                              <p className="text-xs text-muted-foreground">Applied: {req.appliedOn}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm font-medium px-2 py-1 rounded-full bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 text-xs">
                            {req.leaveType}
                          </span>
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                          {req.startDate} → {req.endDate}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <span className="font-bold text-sm">{req.totalDays}d</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={`border-0 flex items-center gap-1 w-fit ${
                            req.status === "Approved" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" :
                            req.status === "Rejected" ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300" :
                            "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
                          }`}>
                            {req.status === "Approved" ? <CheckCircle className="w-3 h-3" /> :
                             req.status === "Rejected" ? <XCircle className="w-3 h-3" /> :
                             <Clock className="w-3 h-3" />}
                            {req.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="sm" onClick={() => setViewLeave(req)} title="View details">
                              <Eye className="w-4 h-4" />
                            </Button>
                            {req.status === "Pending" && canApprove && (
                              <>
                                <Button variant="ghost" size="sm"
                                  className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                                  disabled={processingId === req.leaveId}
                                  onClick={() => handleApprove(req)} title="Approve – email sent">
                                  {processingId === req.leaveId ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                                </Button>
                                <Button variant="ghost" size="sm"
                                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                  disabled={processingId === req.leaveId}
                                  onClick={() => handleReject(req)} title="Reject – email sent">
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filtered.length > displayedItems && (
                <Button variant="outline" className="w-full" onClick={() => setDisplayedItems(n => n + 8)}>
                  <ChevronDown className="w-4 h-4 mr-2" />Load More ({filtered.length - displayedItems} remaining)
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-16">
              <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">No leave requests found</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Detail Dialog */}
      <Dialog open={!!viewLeave} onOpenChange={open => { if (!open) setViewLeave(null); }}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Leave Request Details</DialogTitle></DialogHeader>
          {viewLeave && (
            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ["Employee", viewLeave.employeeName],
                  ["Leave Type", viewLeave.leaveType],
                  ["Start Date", viewLeave.startDate],
                  ["End Date", viewLeave.endDate],
                  ["Total Days", String(viewLeave.totalDays)],
                  ["Applied On", viewLeave.appliedOn],
                  ["Status", viewLeave.status],
                  ...(viewLeave.approverName ? [["Processed by", viewLeave.approverName]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="p-3 rounded-xl bg-muted/30">
                    <p className="text-xs text-muted-foreground mb-1">{label}</p>
                    <p className="font-semibold">{value}</p>
                  </div>
                ))}
              </div>
              {viewLeave.reason && (
                <div className="rounded-xl bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground mb-1">Reason</p>
                  <p className="text-sm">{viewLeave.reason}</p>
                </div>
              )}
              {viewLeave.approverComments && (
                <div className="rounded-xl bg-muted/30 p-3">
                  <p className="text-xs text-muted-foreground mb-1">HR Comments</p>
                  <p className="text-sm">{viewLeave.approverComments}</p>
                </div>
              )}
              <Button variant="outline" className="w-full" onClick={() => setViewLeave(null)}>Close</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Leaves;