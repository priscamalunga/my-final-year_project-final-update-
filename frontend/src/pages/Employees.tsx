

// src/pages/Employees.tsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
  DialogTrigger, DialogDescription,
} from "@/components/ui/dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Search, Plus, Filter, Users, Building2, DollarSign, ChevronDown,
  Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
  UserCheck, UserX, Clock, Eye, Edit2, Save, X, Mail, UserPlus,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
import { useToast } from "@/hooks/use-toast";

// ─── Camera ───────────────────────────────────────────────────────────────────
type CameraStep = "idle" | "streaming" | "captured";
interface CameraCaptureProps {
  onCapture: (base64: string) => void;
  captured: string | null;
  onClear?: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
  const videoRef  = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [step,  setStep]  = useState<CameraStep>(captured ? "captured" : "idle");
  const [error, setError] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const startCamera = async () => {
    setError(null);
    setStep("streaming");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err: unknown) {
      const e = err as { name?: string };
      setStep("idle");
      setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
    }
  };

  const takePicture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const size = 400;
    canvas.width = canvas.height = size;
    const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
    const crop = Math.min(vw, vh);
    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(video, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
    ctx.restore();
    onCapture(canvas.toDataURL("image/jpeg", 0.85));
    stopCamera();
    setStep("captured");
  };

  const retake = async () => {
    onCapture("");
    setStep("streaming");
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch { setStep("idle"); setError("Camera unavailable."); }
  };

  useEffect(() => () => stopCamera(), [stopCamera]);
  useEffect(() => { if (captured) setStep("captured"); }, [captured]);

  return (
    <div className="space-y-3">
      {error && (
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}
        </div>
      )}
      {step === "idle" && (
        <Button variant="outline" onClick={startCamera} className="w-full py-6 border-dashed">
          <Camera className="w-4 h-4 mr-2" />Take Employee Photo
        </Button>
      )}
      {step === "streaming" && (
        <div className="space-y-3">
          <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[320px] mx-auto">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
            <canvas ref={canvasRef} className="hidden" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-44 h-44 rounded-full border-4 border-white/60" />
            </div>
          </div>
          <div className="flex gap-2 justify-center max-w-[320px] mx-auto">
            <Button onClick={takePicture} className="flex-1"><Camera className="w-4 h-4 mr-2" />Capture</Button>
            <Button variant="outline" onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1">Cancel</Button>
          </div>
        </div>
      )}
      {step === "captured" && captured && (
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img src={captured} alt="Employee" className="w-28 h-28 rounded-full object-cover border-4 border-primary shadow-lg" />
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 rounded-full p-1">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={retake}><RefreshCw className="w-3.5 h-3.5 mr-2" />Retake</Button>
            {onClear && (
              <Button variant="ghost" size="sm" onClick={() => { onClear(); setStep("idle"); }}><X className="w-3.5 h-3.5 mr-2" />Remove</Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Step Indicator ───────────────────────────────────────────────────────────
const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
  <div className="flex items-center justify-between mb-6">
    {STEPS.map((label, i) => (
      <React.Fragment key={label}>
        <div className="flex flex-col items-center gap-1">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all
            ${i < current ? "bg-emerald-500 text-white" : i === current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-xs hidden sm:block ${i <= current ? "text-foreground font-medium" : "text-muted-foreground"}`}>{label}</span>
        </div>
        {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mt-[-12px] ${i < current ? "bg-emerald-500" : "bg-muted"}`} />}
      </React.Fragment>
    ))}
  </div>
);

// ─── Status Badge ─────────────────────────────────────────────────────────────
const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
  const styles: Record<string, string> = {
    Active:     "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    Inactive:   "bg-slate-100 text-slate-600",
    "On Leave": "bg-amber-100 text-amber-700",
    Terminated: "bg-red-100 text-red-700",
  };
  const icons: Record<string, React.ReactNode> = {
    Active:     <CheckCircle2 className="w-3 h-3 mr-1" />,
    Inactive:   <UserX className="w-3 h-3 mr-1" />,
    "On Leave": <Clock className="w-3 h-3 mr-1" />,
    Terminated: <AlertCircle className="w-3 h-3 mr-1" />,
  };
  return (
    <Badge className={`${styles[status] || styles.Active} flex items-center border-0`}>
      {icons[status] ?? icons.Active}{status}
    </Badge>
  );
};

// ─── Employee Avatar Helper ───────────────────────────────────────────────────
// Ensures base64 strings (with or without the data: prefix) render correctly.
const EmployeeAvatar: React.FC<{
  profilePicture?: string | null;
  firstName?: string;
  lastName?: string;
  className?: string;
  fallbackClassName?: string;
}> = ({ profilePicture, firstName, lastName, className = "w-9 h-9 border border-border/50", fallbackClassName }) => {
  // Normalise: accept raw base64 or a full data-URL
  const src = profilePicture
    ? profilePicture.startsWith("data:")
      ? profilePicture
      : `data:image/jpeg;base64,${profilePicture}`
    : null;

  return (
    <Avatar className={className}>
      {src && <AvatarImage src={src} className="object-cover" />}
      <AvatarFallback className={fallbackClassName ?? "bg-gradient-to-br from-blue-500 to-violet-500 text-white text-xs font-semibold"}>
        {firstName?.charAt(0)}{lastName?.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
};

// ─── Empty Form ───────────────────────────────────────────────────────────────
const emptyForm = {
  firstName: "", lastName: "", middleName: "",
  email: "", phoneNumber1: "", phoneNumber2: "",
  gender: "", dateOfBirth: "",
  jobTitle: "", department: "", employmentType: "", startDate: "",
  branchId: "",
  basicSalary: "", allowances: "", deductions: "",
  nationalId: "", employeeCode: "",
  profilePicture: "",
  nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
  residentialAddress: "", cityOfResidence: "",
};
type FormState = typeof emptyForm;

// ─── Branch list ──────────────────────────────────────────────────────────────
const BRANCHES = [
  { value: "1",  label: "Nyabugogo Bus Park" },
  { value: "2",  label: "Nyamirambo" },
  { value: "3",  label: "Nyanza–Kicukiro" },
  { value: "4",  label: "Musanze" },
  { value: "5",  label: "Gicumbi" },
  { value: "6",  label: "Base" },
  { value: "7",  label: "Mukamira" },
  { value: "8",  label: "Rubavu" },
  { value: "9",  label: "Karongi" },
  { value: "10", label: "Ngororero" },
  { value: "11", label: "Rusizi" },
  { value: "12", label: "Nyamasheke" },
  { value: "13", label: "Muhanga" },
  { value: "14", label: "Ruhango" },
  { value: "15", label: "Nyanza" },
  { value: "16", label: "Huye" },
  { value: "17", label: "Nyamagabe" },
  { value: "18", label: "Kamembe" },
  { value: "19", label: "Rwamagana" },
  { value: "20", label: "Kayonza" },
  { value: "21", label: "Kagitumba" },
  { value: "22", label: "Nyagatare" },
  { value: "23", label: "Rusumo" },
];

// ─── Main Component ───────────────────────────────────────────────────────────
const Employees = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [displayedEmployees, setDisplayedEmployees] = useState(10);
  const [stats, setStats] = useState({ total: 0, active: 0, onLeave: 0 });
  const [isAddDialogOpen,    setIsAddDialogOpen]    = useState(false);
  const [isEditDialogOpen,   setIsEditDialogOpen]   = useState(false);
  const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
  const [isViewDialogOpen,   setIsViewDialogOpen]   = useState(false);
  const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [step, setStep]       = useState(0);
  const [form, setForm]       = useState<FormState>({ ...emptyForm });
  const [submitting, setSubmitting] = useState(false);
  const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });

  // Announcement state
  const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
  const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
  const [sendingAnn, setSendingAnn] = useState(false);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setEmployees(await employeeService.getAllEmployees());
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setLoading(false); }
  };

  const fetchStats = async () => {
    try { setStats(await employeeService.getEmployeeCounts()); } catch { /* silent */ }
  };

  useEffect(() => { fetchEmployees(); fetchStats(); }, []);

  const setField  = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [field]: e.target.value }));
  const setSelect = (field: keyof FormState) => (value: string) => setForm(f => ({ ...f, [field]: value }));
  const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

  const handleNextStep = () => {
    if (step === 0) {
      for (const [fail, msg] of [
        [!form.firstName, "First name required"], [!form.lastName, "Last name required"],
        [!form.email, "Email required"], [!form.phoneNumber1, "Phone required"],
        [!form.gender, "Gender required"], [!form.dateOfBirth, "Date of birth required"],
      ] as [boolean, string][]) {
        if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
      }
    }
    if (step === 1) {
      for (const [fail, msg] of [
        [!form.jobTitle, "Job title required"], [!form.department, "Department required"],
        [!form.employmentType, "Employment type required"], [!form.startDate, "Start date required"],
        [!form.branchId, "Branch required"],
      ] as [boolean, string][]) {
        if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
      }
    }
    if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
    setStep(s => s + 1);
  };

  const handleCreateEmployee = async () => {
    setSubmitting(true);
    try {
      const payload: CreateEmployeeRequest = {
        firstName: form.firstName.trim(), lastName: form.lastName.trim(),
        middleName: form.middleName?.trim() || undefined,
        email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
        phoneNumber2: form.phoneNumber2?.trim() || undefined,
        gender: form.gender, dateOfBirth: form.dateOfBirth,
        jobTitle: form.jobTitle.trim(), department: form.department.trim(),
        employmentType: form.employmentType, startDate: form.startDate,
        branchId: form.branchId ? Number(form.branchId) : undefined,
        basicSalary: Number(form.basicSalary),
        allowances: form.allowances ? Number(form.allowances) : undefined,
        deductions: form.deductions ? Number(form.deductions) : undefined,
        nationalId: form.nationalId?.trim() || undefined,
        employeeCode: form.employeeCode?.trim() || undefined,
        profilePicture: form.profilePicture || undefined,
        nextOfKinName: form.nextOfKinName?.trim() || undefined,
        nextOfKinRelationship: form.nextOfKinRelationship || undefined,
        nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
        residentialAddress: form.residentialAddress?.trim() || undefined,
        cityOfResidence: form.cityOfResidence?.trim() || undefined,
      };
      await employeeService.createEmployee(payload);
      toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added. Confirmation email sent to ${form.email}.` });
      setIsAddDialogOpen(false);
      resetForm();
      await fetchEmployees();
      await fetchStats();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message || "Failed to create employee", variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  const handleEditEmployee = async () => {
    if (!editingEmployee) return;
    setSubmitting(true);
    try {
      await employeeService.updateEmployee(editingEmployee.employeeId, {
        firstName: form.firstName.trim(), lastName: form.lastName.trim(),
        middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
        phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
        gender: form.gender, dateOfBirth: form.dateOfBirth,
        jobTitle: form.jobTitle.trim(), department: form.department.trim(),
        employmentType: form.employmentType, startDate: form.startDate,
        branchId: form.branchId ? Number(form.branchId) : undefined,
        basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
        nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
        profilePicture: form.profilePicture || undefined,
        nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
        nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
        cityOfResidence: form.cityOfResidence?.trim(),
      });
      toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} has been updated.` });
      setIsEditDialogOpen(false);
      resetForm(); setEditingEmployee(null);
      await fetchEmployees(); await fetchStats();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message || "Failed to update", variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  const openEditDialog = (emp: Employee) => {
    setEditingEmployee(emp);
    setForm({
      firstName: emp.firstName || "", lastName: emp.lastName || "",
      middleName: emp.middleName || "", email: emp.email || "",
      phoneNumber1: emp.phoneNumber1 || "", phoneNumber2: emp.phoneNumber2 || "",
      gender: emp.gender || "", dateOfBirth: emp.dateOfBirth || "",
      jobTitle: emp.jobTitle || "", department: emp.department || "",
      employmentType: emp.employmentType || "", startDate: emp.startDate || "",
      branchId: emp.branchId ? String(emp.branchId) : "",
      basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
      allowances: emp.allowances ? String(emp.allowances) : "",
      deductions: emp.deductions ? String(emp.deductions) : "",
      nationalId: emp.nationalId || "", employeeCode: emp.employeeCode || "",
      profilePicture: emp.profilePicture || "",
      nextOfKinName: emp.nextOfKinName || "", nextOfKinRelationship: emp.nextOfKinRelationship || "",
      nextOfKinPhone: emp.nextOfKinPhone || "", residentialAddress: emp.residentialAddress || "",
      cityOfResidence: emp.cityOfResidence || "",
    });
    setStep(0); setIsEditDialogOpen(true);
  };

  const handleDeleteEmployee = async (id: number, name: string) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    try {
      await employeeService.deleteEmployee(id);
      toast({ title: "Deleted", description: `${name} removed.` });
      await fetchEmployees(); await fetchStats();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  const handleRecordSalary = async () => {
    if (!salaryForm.employeeId || !salaryForm.basicSalary) {
      toast({ title: "Required", description: "Select employee and enter salary", variant: "destructive" }); return;
    }
    setSubmitting(true);
    try {
      await employeeService.updateEmployee(Number(salaryForm.employeeId), {
        basicSalary: Number(salaryForm.basicSalary),
        deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined,
      });
      toast({ title: "Salary updated!" });
      setIsSalaryDialogOpen(false);
      setSalaryForm({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
      await fetchEmployees();
    } catch (err: unknown) {
      const e = err as { message?: string };
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally { setSubmitting(false); }
  };

  const handleBroadcast = async () => {
    if (!announcement.subject.trim() || !announcement.message.trim()) {
      toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return;
    }
    setSendingAnn(true);
    try {
      const { broadcastToAllEmployees } = await import("@/services/emailService");
      const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
      if (result.success && result.data) {
        toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
        setIsAnnouncementOpen(false);
        setAnnouncement({ subject: "", message: "" });
      } else {
        toast({ title: "Error", description: result.error, variant: "destructive" });
      }
    } finally { setSendingAnn(false); }
  };

  const filtered = employees.filter(e => {
    const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
    return (
      (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
      (branchFilter === "all" || e.branchName === branchFilter)
    );
  });

  const branches = Array.from(new Set(employees.map(e => e.branchName).filter(Boolean)));

  // ── Form steps ──────────────────────────────────────────────────────────────
  const renderStep0 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2"><Label>First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" /></div>
        <div className="space-y-2"><Label>Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" /></div>
      </div>
      <div className="space-y-2"><Label>Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" /></div>
      <div className="space-y-2"><Label>Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" /></div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2"><Label>Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" /></div>
        <div className="space-y-2"><Label>Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Gender *</Label>
          <Select value={form.gender} onValueChange={setSelect("gender")}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
          </Select>
        </div>
        <div className="space-y-2"><Label>Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2"><Label>National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} placeholder="Optional" /></div>
        <div className="space-y-2"><Label>Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} placeholder="Optional" /></div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2"><Label>Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" /></div>
        <div className="space-y-2"><Label>Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" /></div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Employment Type *</Label>
          <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Full-time">Full-time</SelectItem>
              <SelectItem value="Part-time">Part-time</SelectItem>
              <SelectItem value="Contract">Contract</SelectItem>
              <SelectItem value="Intern">Intern</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2"><Label>Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} /></div>
      </div>
      <div className="space-y-2">
        <Label>Branch *</Label>
        <Select value={form.branchId} onValueChange={setSelect("branchId")}>
          <SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger>
          <SelectContent>
            {BRANCHES.map(b => (
              <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2"><Label>City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" /></div>
        <div className="space-y-2"><Label>Address</Label><Textarea value={form.residentialAddress} onChange={setField("residentialAddress")} rows={2} placeholder="Full address" /></div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-5">
      <div>
        <Label className="text-sm font-semibold">Employee Photo</Label>
        <div className="mt-3">
          <CameraCapture
            onCapture={b64 => setForm(f => ({ ...f, profilePicture: b64 }))}
            captured={form.profilePicture || null}
            onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
          />
        </div>
      </div>
      <div className="border-t pt-4">
        <p className="text-sm font-semibold mb-3">Salary Details</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" /></div>
          <div className="space-y-2"><Label>Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" /></div>
          <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" /></div>
        </div>
        {form.basicSalary && (
          <div className="mt-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 p-3 text-sm flex justify-between">
            <span className="text-muted-foreground">Net Salary</span>
            <span className="font-semibold text-emerald-700">
              RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  const renderStep3 = (isEdit = false) => (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Emergency contact information.</p>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2"><Label>Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" /></div>
        <div className="space-y-2">
          <Label>Relationship</Label>
          <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2"><Label>Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" /></div>
      {!isEdit && (
        <>
          <div className="rounded-xl bg-muted/40 border p-4 text-sm space-y-2">
            <p className="font-semibold mb-2">Registration Summary</p>
            {[
              ["Name", `${form.firstName} ${form.lastName}`], ["Email", form.email],
              ["Position", form.jobTitle], ["Department", form.department],
              ["Branch", BRANCHES.find(b => b.value === form.branchId)?.label ?? "—"],
              ["Basic Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
              ["Photo", form.profilePicture ? "✅ Captured" : "⏭️ Skipped"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-0.5 border-b border-border/30 last:border-0">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium text-right">{value || "—"}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-100 text-sm">
            <Mail className="w-4 h-4 text-blue-500 shrink-0" />
            <p className="text-blue-700 dark:text-blue-300">Confirmation email will be sent to <strong>{form.email}</strong></p>
          </div>
        </>
      )}
    </div>
  );

  const navButtons = (isEdit = false) => (
    <div className="flex justify-between pt-4 border-t mt-4">
      <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>← Back</Button>
      {step < STEPS.length - 1 ? (
        <Button onClick={handleNextStep}>Continue →</Button>
      ) : (
        <Button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting}>
          {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
          {isEdit ? <><Save className="w-4 h-4 mr-2" />Save Changes</> : "Register Employee"}
        </Button>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading employees…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-1">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            Employees
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your workforce across all branches</p>
        </div>

        {user?.role === "admin" && (
          <div className="flex gap-2 flex-wrap">
            {/* Broadcast Dialog */}
            <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm"><Mail className="w-4 h-4 mr-2" />Send Announcement</Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Send Announcement to All Employees</DialogTitle>
                  <DialogDescription>An email will be sent to every employee in the system.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2"><Label>Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} placeholder="e.g. Important Update" /></div>
                  <div className="space-y-2"><Label>Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} placeholder="Write your announcement…" /></div>
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-100 text-sm">
                    <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                    <p className="text-blue-700 dark:text-blue-300">Will be sent to <strong>{employees.length}</strong> employees. Each email is personalised.</p>
                  </div>
                  <Button onClick={handleBroadcast} disabled={sendingAnn} className="w-full">
                    {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Sending…</> : <><Mail className="w-4 h-4 mr-2" />Send Now</>}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Salary Dialog */}
            <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm"><DollarSign className="w-4 h-4 mr-2" />Salary</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Record Employee Salary</DialogTitle>
                  <DialogDescription>Update salary details for a selected employee.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <Label>Employee *</Label>
                    <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
                      <SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger>
                      <SelectContent>
                        {employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} /></div>
                  <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} /></div>
                  <div className="space-y-2"><Label>Bonus</Label><Input type="number" value={salaryForm.bonus} onChange={e => setSalaryForm(s => ({ ...s, bonus: e.target.value }))} /></div>
                  <Button onClick={handleRecordSalary} disabled={submitting} className="w-full">
                    {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}Save Salary
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Add Employee Dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={open => { setIsAddDialogOpen(open); if (!open) resetForm(); }}>
              <DialogTrigger asChild>
                <Button size="sm" className="shadow-lg shadow-blue-500/20">
                  <UserPlus className="w-4 h-4 mr-2" />Add Employee
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Register New Employee</DialogTitle>
                  <DialogDescription>A confirmation email will be sent automatically.</DialogDescription>
                </DialogHeader>
                <StepIndicator current={step} />
                {step === 0 && renderStep0()}
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3(false)}
                {navButtons(false)}
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: "Total Employees", value: stats.total, icon: <Users className="w-5 h-5" />, color: "from-blue-500 to-blue-600" },
          { title: "Active",          value: stats.active, icon: <UserCheck className="w-5 h-5" />, color: "from-emerald-500 to-emerald-600" },
          { title: "On Leave",        value: stats.onLeave, icon: <Clock className="w-5 h-5" />, color: "from-amber-500 to-amber-600" },
        ].map(s => (
          <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
              <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p><p className="text-2xl font-black">{s.value}</p></div>
            </div>
          </div>
        ))}
      </div>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
          {viewEmployee && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <EmployeeAvatar
                  profilePicture={viewEmployee.profilePicture}
                  firstName={viewEmployee.firstName}
                  lastName={viewEmployee.lastName}
                  className="w-20 h-20 border-2 border-primary"
                  fallbackClassName="text-xl bg-gradient-to-br from-blue-500 to-violet-500 text-white"
                />
                <div>
                  <p className="font-semibold text-lg">{viewEmployee.firstName} {viewEmployee.lastName}</p>
                  <p className="text-muted-foreground text-sm">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
                  <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm pt-2">
                {([
                  ["Email", viewEmployee.email], ["Phone", viewEmployee.phoneNumber1],
                  ["Gender", viewEmployee.gender], ["Date of Birth", viewEmployee.dateOfBirth],
                  ["Employment Type", viewEmployee.employmentType], ["Date of Hire", viewEmployee.startDate],
                  ["Branch", viewEmployee.branchName], ["National ID", viewEmployee.nationalId],
                  ["Basic Salary", viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
                ] as [string, string | undefined][]).filter(([, v]) => v).map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-medium mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={open => { setIsEditDialogOpen(open); if (!open) { resetForm(); setEditingEmployee(null); } }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
          <StepIndicator current={step} />
          {step === 0 && renderStep0()}
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3(true)}
          {navButtons(true)}
        </DialogContent>
      </Dialog>

      {/* Employee Table */}
      <Card className="border-border/40 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            {branches.length > 0 && (
              <Select value={branchFilter} onValueChange={setBranchFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Branches</SelectItem>
                  {branches.map(b => <SelectItem key={b} value={b!}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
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
                      <TableHead className="hidden md:table-cell">Position</TableHead>
                      <TableHead className="hidden lg:table-cell">Branch</TableHead>
                      <TableHead className="hidden lg:table-cell">Hire Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.slice(0, displayedEmployees).map(emp => (
                      <TableRow key={emp.employeeId} className="hover:bg-muted/20">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {/* ✅ Fix: use EmployeeAvatar which handles base64 correctly */}
                            <EmployeeAvatar
                              profilePicture={emp.profilePicture}
                              firstName={emp.firstName}
                              lastName={emp.lastName}
                            />
                            <div>
                              <p className="font-semibold text-sm">{emp.firstName} {emp.lastName}</p>
                              <p className="text-xs text-muted-foreground">{emp.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          <p className="text-sm font-medium">{emp.jobTitle || "—"}</p>
                          <p className="text-xs text-muted-foreground">{emp.department}</p>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Building2 className="w-3.5 h-3.5" />{emp.branchName || "Not Assigned"}
                          </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{emp.startDate ?? "—"}</TableCell>
                        <TableCell><StatusBadge status={emp.status} /></TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="sm" onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            {user?.role === "admin" && (
                              <>
                                <Button variant="ghost" size="sm" onClick={() => openEditDialog(emp)} className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20">
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
                                  <Trash2 className="w-4 h-4" />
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
              {filtered.length > displayedEmployees && (
                <Button variant="outline" className="w-full" onClick={() => setDisplayedEmployees(n => n + 10)}>
                  <ChevronDown className="w-4 h-4 mr-2" />Load More ({filtered.length - displayedEmployees} remaining)
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-16">
              <Users className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">
                {search ? "No employees match your search" : "No employees yet"}
              </p>
              {!search && user?.role === "admin" && (
                <p className="text-sm text-muted-foreground/70 mt-1">Click <strong>Add Employee</strong> to register your first employee.</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Employees;