

// // // // // // // // // src/pages/Employees.tsx
// // // // // // // // import React, { useState, useEffect, useRef, useCallback } from "react";
// // // // // // // // import { Card, CardContent, CardHeader } from "@/components/ui/card";
// // // // // // // // import { Button } from "@/components/ui/button";
// // // // // // // // import { Input } from "@/components/ui/input";
// // // // // // // // import { Badge } from "@/components/ui/badge";
// // // // // // // // import { Label } from "@/components/ui/label";
// // // // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // // // import {
// // // // // // // //   Dialog, DialogContent, DialogHeader, DialogTitle,
// // // // // // // //   DialogTrigger, DialogDescription,
// // // // // // // // } from "@/components/ui/dialog";
// // // // // // // // import {
// // // // // // // //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // // // // // // // } from "@/components/ui/table";
// // // // // // // // import {
// // // // // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // // // // } from "@/components/ui/select";
// // // // // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // // // // import {
// // // // // // // //   Search, Plus, Filter, Users, Building2, DollarSign, ChevronDown,
// // // // // // // //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// // // // // // // //   UserCheck, UserX, Clock, Eye, Edit2, Save, X, Mail, UserPlus,
// // // // // // // // } from "lucide-react";
// // // // // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // // // // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // // // // // // // import branchService, { Branch } from "@/services/branchService";
// // // // // // // // import { useToast } from "@/hooks/use-toast";

// // // // // // // // // ─── Camera Component (same as before) ────────────────────────────────────────
// // // // // // // // type CameraStep = "idle" | "streaming" | "captured";
// // // // // // // // interface CameraCaptureProps {
// // // // // // // //   onCapture: (base64: string) => void;
// // // // // // // //   captured: string | null;
// // // // // // // //   onClear?: () => void;
// // // // // // // // }

// // // // // // // // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// // // // // // // //   const videoRef = useRef<HTMLVideoElement>(null);
// // // // // // // //   const canvasRef = useRef<HTMLCanvasElement>(null);
// // // // // // // //   const streamRef = useRef<MediaStream | null>(null);
// // // // // // // //   const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
// // // // // // // //   const [error, setError] = useState<string | null>(null);

// // // // // // // //   const stopCamera = useCallback(() => {
// // // // // // // //     streamRef.current?.getTracks().forEach(t => t.stop());
// // // // // // // //     streamRef.current = null;
// // // // // // // //     if (videoRef.current) videoRef.current.srcObject = null;
// // // // // // // //   }, []);

// // // // // // // //   const startCamera = async () => {
// // // // // // // //     setError(null);
// // // // // // // //     setStep("streaming");
// // // // // // // //     try {
// // // // // // // //       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
// // // // // // // //       streamRef.current = stream;
// // // // // // // //       if (videoRef.current) videoRef.current.srcObject = stream;
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { name?: string };
// // // // // // // //       setStep("idle");
// // // // // // // //       setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const takePicture = () => {
// // // // // // // //     if (!videoRef.current || !canvasRef.current) return;
// // // // // // // //     const video = videoRef.current;
// // // // // // // //     const canvas = canvasRef.current;
// // // // // // // //     const ctx = canvas.getContext("2d");
// // // // // // // //     if (!ctx) return;
// // // // // // // //     const size = 400;
// // // // // // // //     canvas.width = canvas.height = size;
// // // // // // // //     const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
// // // // // // // //     const crop = Math.min(vw, vh);
// // // // // // // //     ctx.save();
// // // // // // // //     ctx.scale(-1, 1);
// // // // // // // //     ctx.drawImage(video, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
// // // // // // // //     ctx.restore();
// // // // // // // //     onCapture(canvas.toDataURL("image/jpeg", 0.85));
// // // // // // // //     stopCamera();
// // // // // // // //     setStep("captured");
// // // // // // // //   };

// // // // // // // //   const retake = async () => {
// // // // // // // //     onCapture("");
// // // // // // // //     setStep("streaming");
// // // // // // // //     setError(null);
// // // // // // // //     try {
// // // // // // // //       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
// // // // // // // //       streamRef.current = stream;
// // // // // // // //       if (videoRef.current) videoRef.current.srcObject = stream;
// // // // // // // //     } catch { setStep("idle"); setError("Camera unavailable."); }
// // // // // // // //   };

// // // // // // // //   useEffect(() => () => stopCamera(), [stopCamera]);
// // // // // // // //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// // // // // // // //   return (
// // // // // // // //     <div className="space-y-3">
// // // // // // // //       {error && (
// // // // // // // //         <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive flex items-start gap-2">
// // // // // // // //           <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //       {step === "idle" && (
// // // // // // // //         <Button variant="outline" onClick={startCamera} className="w-full py-6 border-dashed">
// // // // // // // //           <Camera className="w-4 h-4 mr-2" />Take Employee Photo
// // // // // // // //         </Button>
// // // // // // // //       )}
// // // // // // // //       {step === "streaming" && (
// // // // // // // //         <div className="space-y-3">
// // // // // // // //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[320px] mx-auto">
// // // // // // // //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// // // // // // // //             <canvas ref={canvasRef} className="hidden" />
// // // // // // // //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
// // // // // // // //               <div className="w-44 h-44 rounded-full border-4 border-white/60" />
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //           <div className="flex gap-2 justify-center max-w-[320px] mx-auto">
// // // // // // // //             <Button onClick={takePicture} className="flex-1"><Camera className="w-4 h-4 mr-2" />Capture</Button>
// // // // // // // //             <Button variant="outline" onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1">Cancel</Button>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //       {step === "captured" && captured && (
// // // // // // // //         <div className="flex flex-col items-center gap-3">
// // // // // // // //           <div className="relative">
// // // // // // // //             <img src={captured} alt="Employee" className="w-28 h-28 rounded-full object-cover border-4 border-primary shadow-lg" />
// // // // // // // //             <div className="absolute -bottom-2 -right-2 bg-emerald-500 rounded-full p-1">
// // // // // // // //               <CheckCircle2 className="w-4 h-4 text-white" />
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //           <div className="flex gap-2">
// // // // // // // //             <Button variant="outline" size="sm" onClick={retake}><RefreshCw className="w-3.5 h-3.5 mr-2" />Retake</Button>
// // // // // // // //             {onClear && (
// // // // // // // //               <Button variant="ghost" size="sm" onClick={() => { onClear(); setStep("idle"); }}><X className="w-3.5 h-3.5 mr-2" />Remove</Button>
// // // // // // // //             )}
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // // ─── Step Indicator ───────────────────────────────────────────────────────────
// // // // // // // // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
// // // // // // // // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// // // // // // // //   <div className="flex items-center justify-between mb-6">
// // // // // // // //     {STEPS.map((label, i) => (
// // // // // // // //       <React.Fragment key={label}>
// // // // // // // //         <div className="flex flex-col items-center gap-1">
// // // // // // // //           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all
// // // // // // // //             ${i < current ? "bg-emerald-500 text-white" : i === current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
// // // // // // // //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// // // // // // // //           </div>
// // // // // // // //           <span className={`text-xs hidden sm:block ${i <= current ? "text-foreground font-medium" : "text-muted-foreground"}`}>{label}</span>
// // // // // // // //         </div>
// // // // // // // //         {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mt-[-12px] ${i < current ? "bg-emerald-500" : "bg-muted"}`} />}
// // // // // // // //       </React.Fragment>
// // // // // // // //     ))}
// // // // // // // //   </div>
// // // // // // // // );

// // // // // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // // // // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// // // // // // // //   const styles: Record<string, string> = {
// // // // // // // //     Active:     "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
// // // // // // // //     Inactive:   "bg-slate-100 text-slate-600",
// // // // // // // //     "On Leave": "bg-amber-100 text-amber-700",
// // // // // // // //     Terminated: "bg-red-100 text-red-700",
// // // // // // // //   };
// // // // // // // //   const icons: Record<string, React.ReactNode> = {
// // // // // // // //     Active:     <CheckCircle2 className="w-3 h-3 mr-1" />,
// // // // // // // //     Inactive:   <UserX className="w-3 h-3 mr-1" />,
// // // // // // // //     "On Leave": <Clock className="w-3 h-3 mr-1" />,
// // // // // // // //     Terminated: <AlertCircle className="w-3 h-3 mr-1" />,
// // // // // // // //   };
// // // // // // // //   return (
// // // // // // // //     <Badge className={`${styles[status] || styles.Active} flex items-center border-0`}>
// // // // // // // //       {icons[status] ?? icons.Active}{status}
// // // // // // // //     </Badge>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // // ─── Employee Avatar Helper ───────────────────────────────────────────────────
// // // // // // // // const EmployeeAvatar: React.FC<{
// // // // // // // //   profilePicture?: string | null;
// // // // // // // //   firstName?: string;
// // // // // // // //   lastName?: string;
// // // // // // // //   className?: string;
// // // // // // // //   fallbackClassName?: string;
// // // // // // // // }> = ({ profilePicture, firstName, lastName, className = "w-9 h-9 border border-border/50", fallbackClassName }) => {
// // // // // // // //   const src = profilePicture
// // // // // // // //     ? profilePicture.startsWith("data:")
// // // // // // // //       ? profilePicture
// // // // // // // //       : `data:image/jpeg;base64,${profilePicture}`
// // // // // // // //     : null;

// // // // // // // //   return (
// // // // // // // //     <Avatar className={className}>
// // // // // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // // // // //       <AvatarFallback className={fallbackClassName ?? "bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold"}>
// // // // // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // // // // //       </AvatarFallback>
// // // // // // // //     </Avatar>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // // ─── Fallback Branches Data ───────────────────────────────────────────────────
// // // // // // // // const FALLBACK_BRANCHES: Branch[] = [
// // // // // // // //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // // // // // // //   { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // // // // // // //   { branchId: 30005, branchName: "Nyanza–Kicukiro", branchCode: "KGL-003", location: "Kigali City", status: "Active" },
// // // // // // // //   { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // // // // // // //   { branchId: 30006, branchName: "Gicumbi", branchCode: "NOR-002", location: "Northern Province", status: "Active" },
// // // // // // // //   { branchId: 30007, branchName: "Base", branchCode: "NOR-003", location: "Northern Province", status: "Active" },
// // // // // // // //   { branchId: 30008, branchName: "Mukamira", branchCode: "NOR-004", location: "Northern Province", status: "Active" },
// // // // // // // //   { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
// // // // // // // //   { branchId: 30009, branchName: "Karongi", branchCode: "WST-002", location: "Western Province", status: "Active" },
// // // // // // // //   { branchId: 30010, branchName: "Ngororero", branchCode: "WST-003", location: "Western Province", status: "Active" },
// // // // // // // //   { branchId: 30011, branchName: "Rusizi", branchCode: "WST-004", location: "Western Province", status: "Active" },
// // // // // // // //   { branchId: 30012, branchName: "Nyamasheke", branchCode: "WST-005", location: "Western Province", status: "Active" },
// // // // // // // //   { branchId: 30013, branchName: "Muhanga", branchCode: "STH-001", location: "Southern Province", status: "Active" },
// // // // // // // //   { branchId: 30014, branchName: "Ruhango", branchCode: "STH-002", location: "Southern Province", status: "Active" },
// // // // // // // //   { branchId: 30015, branchName: "Nyanza", branchCode: "STH-003", location: "Southern Province", status: "Active" },
// // // // // // // //   { branchId: 30016, branchName: "Huye", branchCode: "STH-004", location: "Southern Province", status: "Active" },
// // // // // // // //   { branchId: 30017, branchName: "Nyamagabe", branchCode: "STH-005", location: "Southern Province", status: "Active" },
// // // // // // // //   { branchId: 30018, branchName: "Kamembe", branchCode: "STH-006", location: "Southern Province", status: "Active" },
// // // // // // // //   { branchId: 30019, branchName: "Rwamagana", branchCode: "EST-001", location: "Eastern Province", status: "Active" },
// // // // // // // //   { branchId: 30020, branchName: "Kayonza", branchCode: "EST-002", location: "Eastern Province", status: "Active" },
// // // // // // // //   { branchId: 30021, branchName: "Kagitumba", branchCode: "EST-003", location: "Eastern Province", status: "Active" },
// // // // // // // //   { branchId: 30022, branchName: "Nyagatare", branchCode: "EST-004", location: "Eastern Province", status: "Active" },
// // // // // // // //   { branchId: 30023, branchName: "Rusumo", branchCode: "EST-005", location: "Eastern Province", status: "Active" },
// // // // // // // // ];

// // // // // // // // // ─── Empty Form ───────────────────────────────────────────────────────────────
// // // // // // // // const emptyForm = {
// // // // // // // //   firstName: "", lastName: "", middleName: "",
// // // // // // // //   email: "", phoneNumber1: "", phoneNumber2: "",
// // // // // // // //   gender: "", dateOfBirth: "",
// // // // // // // //   jobTitle: "", department: "", employmentType: "", startDate: "",
// // // // // // // //   branchId: "",
// // // // // // // //   basicSalary: "", allowances: "", deductions: "",
// // // // // // // //   nationalId: "", employeeCode: "",
// // // // // // // //   profilePicture: "",
// // // // // // // //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// // // // // // // //   residentialAddress: "", cityOfResidence: "",
// // // // // // // // };
// // // // // // // // type FormState = typeof emptyForm;

// // // // // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // // // // const Employees = () => {
// // // // // // // //   const { user } = useAuth();
// // // // // // // //   const { toast } = useToast();
// // // // // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // // // // //   const [branches, setBranches] = useState<Branch[]>(FALLBACK_BRANCHES);
// // // // // // // //   const [search, setSearch] = useState("");
// // // // // // // //   const [branchFilter, setBranchFilter] = useState("all");
// // // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // // //   const [displayedEmployees, setDisplayedEmployees] = useState(10);
// // // // // // // //   const [stats, setStats] = useState({ total: 0, active: 0, onLeave: 0 });
// // // // // // // //   const [isAddDialogOpen,    setIsAddDialogOpen]    = useState(false);
// // // // // // // //   const [isEditDialogOpen,   setIsEditDialogOpen]   = useState(false);
// // // // // // // //   const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
// // // // // // // //   const [isViewDialogOpen,   setIsViewDialogOpen]   = useState(false);
// // // // // // // //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// // // // // // // //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// // // // // // // //   const [step, setStep]       = useState(0);
// // // // // // // //   const [form, setForm]       = useState<FormState>({ ...emptyForm });
// // // // // // // //   const [submitting, setSubmitting] = useState(false);
// // // // // // // //   const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });

// // // // // // // //   // Announcement state
// // // // // // // //   const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
// // // // // // // //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// // // // // // // //   const [sendingAnn, setSendingAnn] = useState(false);

// // // // // // // //   // Fetch employees
// // // // // // // //   const fetchEmployees = async () => {
// // // // // // // //     try {
// // // // // // // //       setLoading(true);
// // // // // // // //       const data = await employeeService.getAllEmployees();
// // // // // // // //       setEmployees(data);
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setLoading(false); }
// // // // // // // //   };

// // // // // // // //   // Fetch branches with fallback
// // // // // // // //   const fetchBranches = async () => {
// // // // // // // //     try {
// // // // // // // //       const data = await branchService.getAllBranches();
// // // // // // // //       if (data && data.length > 0) {
// // // // // // // //         setBranches(data);
// // // // // // // //         console.log("Branches loaded from API:", data.length);
// // // // // // // //       } else {
// // // // // // // //         setBranches(FALLBACK_BRANCHES);
// // // // // // // //         console.log("Using fallback branches");
// // // // // // // //       }
// // // // // // // //     } catch (err) {
// // // // // // // //       console.error("Error fetching branches, using fallback:", err);
// // // // // // // //       setBranches(FALLBACK_BRANCHES);
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const fetchStats = async () => {
// // // // // // // //     try { setStats(await employeeService.getEmployeeCounts()); } catch { /* silent */ }
// // // // // // // //   };

// // // // // // // //   useEffect(() => { 
// // // // // // // //     fetchEmployees(); 
// // // // // // // //     fetchStats(); 
// // // // // // // //     fetchBranches(); 
// // // // // // // //   }, []);

// // // // // // // //   const setField  = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [field]: e.target.value }));
// // // // // // // //   const setSelect = (field: keyof FormState) => (value: string) => setForm(f => ({ ...f, [field]: value }));
// // // // // // // //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// // // // // // // //   const handleNextStep = () => {
// // // // // // // //     if (step === 0) {
// // // // // // // //       for (const [fail, msg] of [
// // // // // // // //         [!form.firstName, "First name required"], [!form.lastName, "Last name required"],
// // // // // // // //         [!form.email, "Email required"], [!form.phoneNumber1, "Phone required"],
// // // // // // // //         [!form.gender, "Gender required"], [!form.dateOfBirth, "Date of birth required"],
// // // // // // // //       ] as [boolean, string][]) {
// // // // // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // // // // //       }
// // // // // // // //     }
// // // // // // // //     if (step === 1) {
// // // // // // // //       for (const [fail, msg] of [
// // // // // // // //         [!form.jobTitle, "Job title required"], [!form.department, "Department required"],
// // // // // // // //         [!form.employmentType, "Employment type required"], [!form.startDate, "Start date required"],
// // // // // // // //         [!form.branchId, "Branch required"],
// // // // // // // //       ] as [boolean, string][]) {
// // // // // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // // // // //       }
// // // // // // // //     }
// // // // // // // //     if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
// // // // // // // //     setStep(s => s + 1);
// // // // // // // //   };

// // // // // // // //   const handleCreateEmployee = async () => {
// // // // // // // //     setSubmitting(true);
// // // // // // // //     try {
// // // // // // // //       const payload: CreateEmployeeRequest = {
// // // // // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // // // // //         middleName: form.middleName?.trim() || undefined,
// // // // // // // //         email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
// // // // // // // //         phoneNumber2: form.phoneNumber2?.trim() || undefined,
// // // // // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // // // // //         basicSalary: Number(form.basicSalary),
// // // // // // // //         allowances: form.allowances ? Number(form.allowances) : undefined,
// // // // // // // //         deductions: form.deductions ? Number(form.deductions) : undefined,
// // // // // // // //         nationalId: form.nationalId?.trim() || undefined,
// // // // // // // //         employeeCode: form.employeeCode?.trim() || undefined,
// // // // // // // //         profilePicture: form.profilePicture || undefined,
// // // // // // // //         nextOfKinName: form.nextOfKinName?.trim() || undefined,
// // // // // // // //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// // // // // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
// // // // // // // //         residentialAddress: form.residentialAddress?.trim() || undefined,
// // // // // // // //         cityOfResidence: form.cityOfResidence?.trim() || undefined,
// // // // // // // //       };
// // // // // // // //       await employeeService.createEmployee(payload);
// // // // // // // //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// // // // // // // //       setIsAddDialogOpen(false);
// // // // // // // //       resetForm();
// // // // // // // //       await fetchEmployees();
// // // // // // // //       await fetchStats();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message || "Failed to create employee", variant: "destructive" });
// // // // // // // //     } finally { setSubmitting(false); }
// // // // // // // //   };

// // // // // // // //   const handleEditEmployee = async () => {
// // // // // // // //     if (!editingEmployee) return;
// // // // // // // //     setSubmitting(true);
// // // // // // // //     try {
// // // // // // // //       const updateData: Partial<Employee> = {
// // // // // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // // // // //         middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
// // // // // // // //         phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
// // // // // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // // // // //         basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
// // // // // // // //         nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
// // // // // // // //         profilePicture: form.profilePicture || undefined,
// // // // // // // //         nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
// // // // // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
// // // // // // // //         cityOfResidence: form.cityOfResidence?.trim(),
// // // // // // // //       };
      
// // // // // // // //       await employeeService.updateEmployee(editingEmployee.employeeId, updateData);
      
// // // // // // // //       // Also try to assign to branch via branch service
// // // // // // // //       if (form.branchId) {
// // // // // // // //         try {
// // // // // // // //           const { default: branchServiceModule } = await import("@/services/branchService");
// // // // // // // //           await branchServiceModule.assignEmployeeToBranch(Number(form.branchId), editingEmployee.employeeId);
// // // // // // // //         } catch (branchErr) {
// // // // // // // //           console.log("Branch assignment via API failed, but employee updated");
// // // // // // // //         }
// // // // // // // //       }
      
// // // // // // // //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} has been updated.` });
// // // // // // // //       setIsEditDialogOpen(false);
// // // // // // // //       resetForm(); setEditingEmployee(null);
// // // // // // // //       await fetchEmployees(); await fetchStats();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message || "Failed to update", variant: "destructive" });
// // // // // // // //     } finally { setSubmitting(false); }
// // // // // // // //   };

// // // // // // // //   const openEditDialog = (emp: Employee) => {
// // // // // // // //     setEditingEmployee(emp);
// // // // // // // //     setForm({
// // // // // // // //       firstName: emp.firstName || "", lastName: emp.lastName || "",
// // // // // // // //       middleName: emp.middleName || "", email: emp.email || "",
// // // // // // // //       phoneNumber1: emp.phoneNumber1 || "", phoneNumber2: emp.phoneNumber2 || "",
// // // // // // // //       gender: emp.gender || "", dateOfBirth: emp.dateOfBirth || "",
// // // // // // // //       jobTitle: emp.jobTitle || "", department: emp.department || "",
// // // // // // // //       employmentType: emp.employmentType || "", startDate: emp.startDate || "",
// // // // // // // //       branchId: emp.branchId ? String(emp.branchId) : "",
// // // // // // // //       basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
// // // // // // // //       allowances: emp.allowances ? String(emp.allowances) : "",
// // // // // // // //       deductions: emp.deductions ? String(emp.deductions) : "",
// // // // // // // //       nationalId: emp.nationalId || "", employeeCode: emp.employeeCode || "",
// // // // // // // //       profilePicture: emp.profilePicture || "",
// // // // // // // //       nextOfKinName: emp.nextOfKinName || "", nextOfKinRelationship: emp.nextOfKinRelationship || "",
// // // // // // // //       nextOfKinPhone: emp.nextOfKinPhone || "", residentialAddress: emp.residentialAddress || "",
// // // // // // // //       cityOfResidence: emp.cityOfResidence || "",
// // // // // // // //     });
// // // // // // // //     setStep(0); setIsEditDialogOpen(true);
// // // // // // // //   };

// // // // // // // //   const handleDeleteEmployee = async (id: number, name: string) => {
// // // // // // // //     if (!window.confirm(`Delete ${name}?`)) return;
// // // // // // // //     try {
// // // // // // // //       await employeeService.deleteEmployee(id);
// // // // // // // //       toast({ title: "Deleted", description: `${name} removed.` });
// // // // // // // //       await fetchEmployees(); await fetchStats();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const handleRecordSalary = async () => {
// // // // // // // //     if (!salaryForm.employeeId || !salaryForm.basicSalary) {
// // // // // // // //       toast({ title: "Required", description: "Select employee and enter salary", variant: "destructive" }); return;
// // // // // // // //     }
// // // // // // // //     setSubmitting(true);
// // // // // // // //     try {
// // // // // // // //       await employeeService.updateEmployee(Number(salaryForm.employeeId), {
// // // // // // // //         basicSalary: Number(salaryForm.basicSalary),
// // // // // // // //         deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined,
// // // // // // // //       });
// // // // // // // //       toast({ title: "Salary updated!" });
// // // // // // // //       setIsSalaryDialogOpen(false);
// // // // // // // //       setSalaryForm({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// // // // // // // //       await fetchEmployees();
// // // // // // // //     } catch (err: unknown) {
// // // // // // // //       const e = err as { message?: string };
// // // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // // //     } finally { setSubmitting(false); }
// // // // // // // //   };

// // // // // // // //   const handleBroadcast = async () => {
// // // // // // // //     if (!announcement.subject.trim() || !announcement.message.trim()) {
// // // // // // // //       toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return;
// // // // // // // //     }
// // // // // // // //     setSendingAnn(true);
// // // // // // // //     try {
// // // // // // // //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// // // // // // // //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// // // // // // // //       if (result.success && result.data) {
// // // // // // // //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// // // // // // // //         setIsAnnouncementOpen(false);
// // // // // // // //         setAnnouncement({ subject: "", message: "" });
// // // // // // // //       } else {
// // // // // // // //         toast({ title: "Error", description: result.error, variant: "destructive" });
// // // // // // // //       }
// // // // // // // //     } finally { setSendingAnn(false); }
// // // // // // // //   };

// // // // // // // //   // Get branch name by ID
// // // // // // // //   const getBranchName = (branchId?: number) => {
// // // // // // // //     if (!branchId) return "Not Assigned";
// // // // // // // //     const branch = branches.find(b => b.branchId === branchId);
// // // // // // // //     return branch?.branchName || "Unknown Branch";
// // // // // // // //   };

// // // // // // // //   // Filter employees
// // // // // // // //   const filtered = employees.filter(e => {
// // // // // // // //     const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
// // // // // // // //     const branchName = getBranchName(e.branchId).toLowerCase();
// // // // // // // //     return (
// // // // // // // //       (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// // // // // // // //       (branchFilter === "all" || branchName === branchFilter)
// // // // // // // //     );
// // // // // // // //   });

// // // // // // // //   // Get unique branch names for filter
// // // // // // // //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// // // // // // // //   // ─── Form steps ──────────────────────────────────────────────────────────────
// // // // // // // //   const renderStep0 = () => (
// // // // // // // //     <div className="space-y-4">
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2"><Label>First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" /></div>
// // // // // // // //         <div className="space-y-2"><Label>Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" /></div>
// // // // // // // //       </div>
// // // // // // // //       <div className="space-y-2"><Label>Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" /></div>
// // // // // // // //       <div className="space-y-2"><Label>Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" /></div>
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2"><Label>Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" /></div>
// // // // // // // //         <div className="space-y-2"><Label>Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" /></div>
// // // // // // // //       </div>
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2">
// // // // // // // //           <Label>Gender *</Label>
// // // // // // // //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// // // // // // // //             <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // // // //             <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
// // // // // // // //           </Select>
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-2"><Label>Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} /></div>
// // // // // // // //       </div>
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2"><Label>National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} placeholder="Optional" /></div>
// // // // // // // //         <div className="space-y-2"><Label>Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} placeholder="Optional" /></div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );

// // // // // // // //   const renderStep1 = () => (
// // // // // // // //     <div className="space-y-4">
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2"><Label>Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" /></div>
// // // // // // // //         <div className="space-y-2"><Label>Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" /></div>
// // // // // // // //       </div>
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2">
// // // // // // // //           <Label>Employment Type *</Label>
// // // // // // // //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// // // // // // // //             <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // // // //             <SelectContent>
// // // // // // // //               <SelectItem value="Full-time">Full-time</SelectItem>
// // // // // // // //               <SelectItem value="Part-time">Part-time</SelectItem>
// // // // // // // //               <SelectItem value="Contract">Contract</SelectItem>
// // // // // // // //               <SelectItem value="Intern">Intern</SelectItem>
// // // // // // // //             </SelectContent>
// // // // // // // //           </Select>
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-2"><Label>Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} /></div>
// // // // // // // //       </div>
// // // // // // // //       <div className="space-y-2">
// // // // // // // //         <Label>Branch *</Label>
// // // // // // // //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// // // // // // // //           <SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger>
// // // // // // // //           <SelectContent>
// // // // // // // //             {branches.map(b => (
// // // // // // // //               <SelectItem key={b.branchId} value={String(b.branchId)}>
// // // // // // // //                 {b.branchName} {b.branchCode ? `(${b.branchCode})` : ""}
// // // // // // // //               </SelectItem>
// // // // // // // //             ))}
// // // // // // // //           </SelectContent>
// // // // // // // //         </Select>
// // // // // // // //       </div>
// // // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // // //         <div className="space-y-2"><Label>City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" /></div>
// // // // // // // //         <div className="space-y-2"><Label>Address</Label><Textarea value={form.residentialAddress} onChange={setField("residentialAddress")} rows={2} placeholder="Full address" /></div>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );

// // // // // // // //   const renderStep2 = () => (
// // // // // // // //     <div className="space-y-5">
// // // // // // // //       <div>
// // // // // // // //         <Label className="text-sm font-semibold">Employee Photo</Label>
// // // // // // // //         <div className="mt-3">
// // // // // // // //           <CameraCapture
// // // // // // // //             onCapture={b64 => setForm(f => ({ ...f, profilePicture: b64 }))}
// // // // // // // //             captured={form.profilePicture || null}
// // // // // // // //             onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
// // // // // // // //           />
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //       <div className="border-t pt-4">
// // // // // // // //         <p className="text-sm font-semibold mb-3">Salary Details</p>
// // // // // // // //         <div className="grid grid-cols-3 gap-4">
// // // // // // // //           <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" /></div>
// // // // // // // //           <div className="space-y-2"><Label>Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" /></div>
// // // // // // // //           <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" /></div>
// // // // // // // //         </div>
// // // // // // // //         {form.basicSalary && (
// // // // // // // //           <div className="mt-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 p-3 text-sm flex justify-between">
// // // // // // // //             <span className="text-muted-foreground">Net Salary</span>
// // // // // // // //             <span className="font-semibold text-emerald-700">
// // // // // // // //               RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
// // // // // // // //             </span>
// // // // // // // //           </div>
// // // // // // // //         )}
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );

// // // // // // // //   const renderStep3 = (isEdit = false) => {
// // // // // // // //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
    
// // // // // // // //     return (
// // // // // // // //       <div className="space-y-4">
// // // // // // // //         <p className="text-sm text-muted-foreground">Emergency contact information.</p>
// // // // // // // //         <div className="grid grid-cols-2 gap-4">
// // // // // // // //           <div className="space-y-2"><Label>Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" /></div>
// // // // // // // //           <div className="space-y-2">
// // // // // // // //             <Label>Relationship</Label>
// // // // // // // //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// // // // // // // //               <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // // // //               <SelectContent>
// // // // // // // //                 {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
// // // // // // // //               </SelectContent>
// // // // // // // //             </Select>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-2"><Label>Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" /></div>
// // // // // // // //         {!isEdit && (
// // // // // // // //           <>
// // // // // // // //             <div className="rounded-xl bg-muted/40 border p-4 text-sm space-y-2">
// // // // // // // //               <p className="font-semibold mb-2">Registration Summary</p>
// // // // // // // //               {[
// // // // // // // //                 ["Name", `${form.firstName} ${form.lastName}`], 
// // // // // // // //                 ["Email", form.email],
// // // // // // // //                 ["Position", form.jobTitle], 
// // // // // // // //                 ["Department", form.department],
// // // // // // // //                 ["Branch", selectedBranch?.branchName || form.branchId || "—"],
// // // // // // // //                 ["Basic Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
// // // // // // // //                 ["Photo", form.profilePicture ? "✅ Captured" : "⏭️ Skipped"],
// // // // // // // //               ].map(([label, value]) => (
// // // // // // // //                 <div key={label} className="flex justify-between gap-4 py-0.5 border-b border-border/30 last:border-0">
// // // // // // // //                   <span className="text-muted-foreground">{label}</span>
// // // // // // // //                   <span className="font-medium text-right">{value || "—"}</span>
// // // // // // // //                 </div>
// // // // // // // //               ))}
// // // // // // // //             </div>
// // // // // // // //             <div className="flex items-center gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 text-sm">
// // // // // // // //               <Mail className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // // // //               <p className="text-teal-700 dark:text-teal-300">Confirmation email will be sent to <strong>{form.email}</strong></p>
// // // // // // // //             </div>
// // // // // // // //           </>
// // // // // // // //         )}
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   };

// // // // // // // //   const navButtons = (isEdit = false) => (
// // // // // // // //     <div className="flex justify-between pt-4 border-t mt-4">
// // // // // // // //       <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>← Back</Button>
// // // // // // // //       {step < STEPS.length - 1 ? (
// // // // // // // //         <Button onClick={handleNextStep}>Continue →</Button>
// // // // // // // //       ) : (
// // // // // // // //         <Button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting} className="bg-teal-600 hover:bg-teal-500">
// // // // // // // //           {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
// // // // // // // //           {isEdit ? <><Save className="w-4 h-4 mr-2" />Save Changes</> : "Register Employee"}
// // // // // // // //         </Button>
// // // // // // // //       )}
// // // // // // // //     </div>
// // // // // // // //   );

// // // // // // // //   if (loading) {
// // // // // // // //     return (
// // // // // // // //       <div className="flex items-center justify-center h-96">
// // // // // // // //         <div className="flex flex-col items-center gap-3">
// // // // // // // //           <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
// // // // // // // //           <p className="text-sm text-muted-foreground">Loading employees…</p>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     );
// // // // // // // //   }

// // // // // // // //   return (
// // // // // // // //     <div className="space-y-6 p-1">

// // // // // // // //       {/* Header */}
// // // // // // // //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// // // // // // // //         <div>
// // // // // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
// // // // // // // //               <Users className="w-4 h-4 text-white" />
// // // // // // // //             </div>
// // // // // // // //             Employees
// // // // // // // //           </h1>
// // // // // // // //           <p className="text-sm text-muted-foreground mt-1">Manage your workforce across all branches</p>
// // // // // // // //         </div>

// // // // // // // //         {user?.role === "admin" && (
// // // // // // // //           <div className="flex gap-2 flex-wrap">
// // // // // // // //             {/* Broadcast Dialog */}
// // // // // // // //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// // // // // // // //               <DialogTrigger asChild>
// // // // // // // //                 <Button variant="outline" size="sm"><Mail className="w-4 h-4 mr-2" />Send Announcement</Button>
// // // // // // // //               </DialogTrigger>
// // // // // // // //               <DialogContent className="max-w-md">
// // // // // // // //                 <DialogHeader>
// // // // // // // //                   <DialogTitle>Send Announcement to All Employees</DialogTitle>
// // // // // // // //                   <DialogDescription>An email will be sent to every employee in the system.</DialogDescription>
// // // // // // // //                 </DialogHeader>
// // // // // // // //                 <div className="space-y-4 pt-2">
// // // // // // // //                   <div className="space-y-2"><Label>Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} placeholder="e.g. Important Update" /></div>
// // // // // // // //                   <div className="space-y-2"><Label>Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} placeholder="Write your announcement…" /></div>
// // // // // // // //                   <div className="flex items-center gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 text-sm">
// // // // // // // //                     <Mail className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // // // //                     <p className="text-teal-700 dark:text-teal-300">Will be sent to <strong>{employees.length}</strong> employees.</p>
// // // // // // // //                   </div>
// // // // // // // //                   <Button onClick={handleBroadcast} disabled={sendingAnn} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // // // //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Sending…</> : <><Mail className="w-4 h-4 mr-2" />Send Now</>}
// // // // // // // //                   </Button>
// // // // // // // //                 </div>
// // // // // // // //               </DialogContent>
// // // // // // // //             </Dialog>

// // // // // // // //             {/* Salary Dialog */}
// // // // // // // //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// // // // // // // //               <DialogTrigger asChild>
// // // // // // // //                 <Button variant="outline" size="sm"><DollarSign className="w-4 h-4 mr-2" />Salary</Button>
// // // // // // // //               </DialogTrigger>
// // // // // // // //               <DialogContent>
// // // // // // // //                 <DialogHeader>
// // // // // // // //                   <DialogTitle>Record Employee Salary</DialogTitle>
// // // // // // // //                   <DialogDescription>Update salary details for a selected employee.</DialogDescription>
// // // // // // // //                 </DialogHeader>
// // // // // // // //                 <div className="space-y-4 pt-2">
// // // // // // // //                   <div className="space-y-2">
// // // // // // // //                     <Label>Employee *</Label>
// // // // // // // //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
// // // // // // // //                       <SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger>
// // // // // // // //                       <SelectContent>
// // // // // // // //                         {employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}
// // // // // // // //                       </SelectContent>
// // // // // // // //                     </Select>
// // // // // // // //                   </div>
// // // // // // // //                   <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} /></div>
// // // // // // // //                   <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} /></div>
// // // // // // // //                   <div className="space-y-2"><Label>Bonus</Label><Input type="number" value={salaryForm.bonus} onChange={e => setSalaryForm(s => ({ ...s, bonus: e.target.value }))} /></div>
// // // // // // // //                   <Button onClick={handleRecordSalary} disabled={submitting} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // // // //                     {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}Save Salary
// // // // // // // //                   </Button>
// // // // // // // //                 </div>
// // // // // // // //               </DialogContent>
// // // // // // // //             </Dialog>

// // // // // // // //             {/* Add Employee Dialog */}
// // // // // // // //             <Dialog open={isAddDialogOpen} onOpenChange={open => { setIsAddDialogOpen(open); if (!open) resetForm(); }}>
// // // // // // // //               <DialogTrigger asChild>
// // // // // // // //                 <Button size="sm" className="shadow-lg shadow-teal-500/20 bg-teal-600 hover:bg-teal-500">
// // // // // // // //                   <UserPlus className="w-4 h-4 mr-2" />Add Employee
// // // // // // // //                 </Button>
// // // // // // // //               </DialogTrigger>
// // // // // // // //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // // // // //                 <DialogHeader>
// // // // // // // //                   <DialogTitle>Register New Employee</DialogTitle>
// // // // // // // //                   <DialogDescription>A confirmation email will be sent automatically.</DialogDescription>
// // // // // // // //                 </DialogHeader>
// // // // // // // //                 <StepIndicator current={step} />
// // // // // // // //                 {step === 0 && renderStep0()}
// // // // // // // //                 {step === 1 && renderStep1()}
// // // // // // // //                 {step === 2 && renderStep2()}
// // // // // // // //                 {step === 3 && renderStep3(false)}
// // // // // // // //                 {navButtons(false)}
// // // // // // // //               </DialogContent>
// // // // // // // //             </Dialog>
// // // // // // // //           </div>
// // // // // // // //         )}
// // // // // // // //       </div>

// // // // // // // //       {/* Stats */}
// // // // // // // //       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// // // // // // // //         {[
// // // // // // // //           { title: "Total Employees", value: stats.total, icon: <Users className="w-5 h-5" />, color: "from-teal-500 to-cyan-600" },
// // // // // // // //           { title: "Active",          value: stats.active, icon: <UserCheck className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // // // // //           { title: "On Leave",        value: stats.onLeave, icon: <Clock className="w-5 h-5" />, color: "from-amber-500 to-amber-600" },
// // // // // // // //         ].map(s => (
// // // // // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // // // // //             <div className="flex items-center gap-3">
// // // // // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
// // // // // // // //               <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p><p className="text-2xl font-black">{s.value}</p></div>
// // // // // // // //             </div>
// // // // // // // //           </div>
// // // // // // // //         ))}
// // // // // // // //       </div>

// // // // // // // //       {/* View Dialog */}
// // // // // // // //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// // // // // // // //         <DialogContent className="max-w-lg">
// // // // // // // //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// // // // // // // //           {viewEmployee && (
// // // // // // // //             <div className="space-y-4 pt-2">
// // // // // // // //               <div className="flex items-center gap-4">
// // // // // // // //                 <EmployeeAvatar
// // // // // // // //                   profilePicture={viewEmployee.profilePicture}
// // // // // // // //                   firstName={viewEmployee.firstName}
// // // // // // // //                   lastName={viewEmployee.lastName}
// // // // // // // //                   className="w-20 h-20 border-2 border-primary"
// // // // // // // //                   fallbackClassName="text-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white"
// // // // // // // //                 />
// // // // // // // //                 <div>
// // // // // // // //                   <p className="font-semibold text-lg">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// // // // // // // //                   <p className="text-muted-foreground text-sm">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// // // // // // // //                   <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
// // // // // // // //                 </div>
// // // // // // // //               </div>
// // // // // // // //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm pt-2">
// // // // // // // //                 {([
// // // // // // // //                   ["Email", viewEmployee.email], 
// // // // // // // //                   ["Phone", viewEmployee.phoneNumber1],
// // // // // // // //                   ["Gender", viewEmployee.gender], 
// // // // // // // //                   ["Date of Birth", viewEmployee.dateOfBirth],
// // // // // // // //                   ["Employment Type", viewEmployee.employmentType], 
// // // // // // // //                   ["Date of Hire", viewEmployee.startDate],
// // // // // // // //                   ["Branch", getBranchName(viewEmployee.branchId)], 
// // // // // // // //                   ["National ID", viewEmployee.nationalId],
// // // // // // // //                   ["Basic Salary", viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
// // // // // // // //                 ] as [string, string | undefined][]).filter(([, v]) => v).map(([label, value]) => (
// // // // // // // //                   <div key={label}>
// // // // // // // //                     <p className="text-xs text-muted-foreground">{label}</p>
// // // // // // // //                     <p className="font-medium mt-0.5">{value}</p>
// // // // // // // //                   </div>
// // // // // // // //                 ))}
// // // // // // // //               </div>
// // // // // // // //             </div>
// // // // // // // //           )}
// // // // // // // //         </DialogContent>
// // // // // // // //       </Dialog>

// // // // // // // //       {/* Edit Dialog */}
// // // // // // // //       <Dialog open={isEditDialogOpen} onOpenChange={open => { setIsEditDialogOpen(open); if (!open) { resetForm(); setEditingEmployee(null); } }}>
// // // // // // // //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // // // // //           <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
// // // // // // // //           <StepIndicator current={step} />
// // // // // // // //           {step === 0 && renderStep0()}
// // // // // // // //           {step === 1 && renderStep1()}
// // // // // // // //           {step === 2 && renderStep2()}
// // // // // // // //           {step === 3 && renderStep3(true)}
// // // // // // // //           {navButtons(true)}
// // // // // // // //         </DialogContent>
// // // // // // // //       </Dialog>

// // // // // // // //       {/* Employee Table */}
// // // // // // // //       <Card className="border-border/40 shadow-sm">
// // // // // // // //         <CardHeader className="pb-3">
// // // // // // // //           <div className="flex flex-col sm:flex-row gap-3">
// // // // // // // //             <div className="relative flex-1">
// // // // // // // //               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // // // // // //               <Input className="pl-9" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
// // // // // // // //             </div>
// // // // // // // //             {filterBranches.length > 0 && (
// // // // // // // //               <Select value={branchFilter} onValueChange={setBranchFilter}>
// // // // // // // //                 <SelectTrigger className="w-full sm:w-[200px]">
// // // // // // // //                   <Building2 className="w-4 h-4 mr-2" /><SelectValue placeholder="All Branches" />
// // // // // // // //                 </SelectTrigger>
// // // // // // // //                 <SelectContent>
// // // // // // // //                   <SelectItem value="all">All Branches</SelectItem>
// // // // // // // //                   {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// // // // // // // //                 </SelectContent>
// // // // // // // //               </Select>
// // // // // // // //             )}
// // // // // // // //           </div>
// // // // // // // //         </CardHeader>
// // // // // // // //         <CardContent>
// // // // // // // //           {filtered.length > 0 ? (
// // // // // // // //             <div className="space-y-4">
// // // // // // // //               <div className="overflow-x-auto rounded-xl border border-border/40">
// // // // // // // //                 <Table>
// // // // // // // //                   <TableHeader>
// // // // // // // //                     <TableRow className="bg-muted/30 hover:bg-muted/30">
// // // // // // // //                       <TableHead>Employee</TableHead>
// // // // // // // //                       <TableHead className="hidden md:table-cell">Position</TableHead>
// // // // // // // //                       <TableHead className="hidden lg:table-cell">Branch</TableHead>
// // // // // // // //                       <TableHead className="hidden lg:table-cell">Hire Date</TableHead>
// // // // // // // //                       <TableHead>Status</TableHead>
// // // // // // // //                       <TableHead className="text-right">Actions</TableHead>
// // // // // // // //                     </TableRow>
// // // // // // // //                   </TableHeader>
// // // // // // // //                   <TableBody>
// // // // // // // //                     {filtered.slice(0, displayedEmployees).map(emp => (
// // // // // // // //                       <TableRow key={emp.employeeId} className="hover:bg-muted/20">
// // // // // // // //                         <TableCell>
// // // // // // // //                           <div className="flex items-center gap-3">
// // // // // // // //                             <EmployeeAvatar
// // // // // // // //                               profilePicture={emp.profilePicture}
// // // // // // // //                               firstName={emp.firstName}
// // // // // // // //                               lastName={emp.lastName}
// // // // // // // //                             />
// // // // // // // //                             <div>
// // // // // // // //                               <p className="font-semibold text-sm">{emp.firstName} {emp.lastName}</p>
// // // // // // // //                               <p className="text-xs text-muted-foreground">{emp.email}</p>
// // // // // // // //                             </div>
// // // // // // // //                           </div>
// // // // // // // //                         </TableCell>
// // // // // // // //                         <TableCell className="hidden md:table-cell">
// // // // // // // //                           <p className="text-sm font-medium">{emp.jobTitle || "—"}</p>
// // // // // // // //                           <p className="text-xs text-muted-foreground">{emp.department}</p>
// // // // // // // //                         </TableCell>
// // // // // // // //                         <TableCell className="hidden lg:table-cell">
// // // // // // // //                           <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // // // // //                             <Building2 className="w-3.5 h-3.5" />
// // // // // // // //                             {getBranchName(emp.branchId)}
// // // // // // // //                           </div>
// // // // // // // //                         </TableCell>
// // // // // // // //                         <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{emp.startDate ?? "—"}</TableCell>
// // // // // // // //                         <TableCell><StatusBadge status={emp.status} /></TableCell>
// // // // // // // //                         <TableCell className="text-right">
// // // // // // // //                           <div className="flex items-center justify-end gap-1">
// // // // // // // //                             <Button variant="ghost" size="sm" onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}>
// // // // // // // //                               <Eye className="w-4 h-4" />
// // // // // // // //                             </Button>
// // // // // // // //                             {user?.role === "admin" && (
// // // // // // // //                               <>
// // // // // // // //                                 <Button variant="ghost" size="sm" onClick={() => openEditDialog(emp)} className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20">
// // // // // // // //                                   <Edit2 className="w-4 h-4" />
// // // // // // // //                                 </Button>
// // // // // // // //                                 <Button variant="ghost" size="sm" onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
// // // // // // // //                                   <Trash2 className="w-4 h-4" />
// // // // // // // //                                 </Button>
// // // // // // // //                               </>
// // // // // // // //                             )}
// // // // // // // //                           </div>
// // // // // // // //                         </TableCell>
// // // // // // // //                       </TableRow>
// // // // // // // //                     ))}
// // // // // // // //                   </TableBody>
// // // // // // // //                 </Table>
// // // // // // // //               </div>
// // // // // // // //               {filtered.length > displayedEmployees && (
// // // // // // // //                 <Button variant="outline" className="w-full" onClick={() => setDisplayedEmployees(n => n + 10)}>
// // // // // // // //                   <ChevronDown className="w-4 h-4 mr-2" />Load More ({filtered.length - displayedEmployees} remaining)
// // // // // // // //                 </Button>
// // // // // // // //               )}
// // // // // // // //             </div>
// // // // // // // //           ) : (
// // // // // // // //             <div className="text-center py-16">
// // // // // // // //               <Users className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
// // // // // // // //               <p className="text-muted-foreground font-medium">
// // // // // // // //                 {search ? "No employees match your search" : "No employees yet"}
// // // // // // // //               </p>
// // // // // // // //               {!search && user?.role === "admin" && (
// // // // // // // //                 <p className="text-sm text-muted-foreground/70 mt-1">Click <strong>Add Employee</strong> to register your first employee.</p>
// // // // // // // //               )}
// // // // // // // //             </div>
// // // // // // // //           )}
// // // // // // // //         </CardContent>
// // // // // // // //       </Card>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default Employees;



// // // // // // // // src/pages/Employees.tsx
// // // // // // // import React, { useState, useEffect, useRef, useCallback } from "react";
// // // // // // // import { Card, CardContent, CardHeader } from "@/components/ui/card";
// // // // // // // import { Button } from "@/components/ui/button";
// // // // // // // import { Input } from "@/components/ui/input";
// // // // // // // import { Badge } from "@/components/ui/badge";
// // // // // // // import { Label } from "@/components/ui/label";
// // // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // // import {
// // // // // // //   Dialog, DialogContent, DialogHeader, DialogTitle,
// // // // // // //   DialogTrigger, DialogDescription,
// // // // // // // } from "@/components/ui/dialog";
// // // // // // // import {
// // // // // // //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // // // // // // } from "@/components/ui/table";
// // // // // // // import {
// // // // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // // // } from "@/components/ui/select";
// // // // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // // // import {
// // // // // // //   Search, Plus, Filter, Users, Building2, DollarSign, ChevronDown,
// // // // // // //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// // // // // // //   UserCheck, UserX, Clock, Eye, Edit2, Save, X, Mail, UserPlus,
// // // // // // // } from "lucide-react";
// // // // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // // // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // // // // // // import branchService, { Branch } from "@/services/branchService";
// // // // // // // import { useToast } from "@/hooks/use-toast";
// // // // // // // import * as XLSX from 'xlsx';

// // // // // // // // ─── Camera Component with File Upload ────────────────────────────────────────
// // // // // // // type CameraStep = "idle" | "streaming" | "captured";
// // // // // // // interface CameraCaptureProps {
// // // // // // //   onCapture: (base64: string) => void;
// // // // // // //   captured: string | null;
// // // // // // //   onClear?: () => void;
// // // // // // // }

// // // // // // // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// // // // // // //   const videoRef = useRef<HTMLVideoElement>(null);
// // // // // // //   const canvasRef = useRef<HTMLCanvasElement>(null);
// // // // // // //   const fileInputRef = useRef<HTMLInputElement>(null);
// // // // // // //   const streamRef = useRef<MediaStream | null>(null);
// // // // // // //   const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
// // // // // // //   const [error, setError] = useState<string | null>(null);

// // // // // // //   const stopCamera = useCallback(() => {
// // // // // // //     streamRef.current?.getTracks().forEach(t => t.stop());
// // // // // // //     streamRef.current = null;
// // // // // // //     if (videoRef.current) videoRef.current.srcObject = null;
// // // // // // //   }, []);

// // // // // // //   const startCamera = async () => {
// // // // // // //     setError(null);
// // // // // // //     setStep("streaming");
// // // // // // //     try {
// // // // // // //       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
// // // // // // //       streamRef.current = stream;
// // // // // // //       if (videoRef.current) videoRef.current.srcObject = stream;
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { name?: string };
// // // // // // //       setStep("idle");
// // // // // // //       setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const takePicture = () => {
// // // // // // //     if (!videoRef.current || !canvasRef.current) return;
// // // // // // //     const video = videoRef.current;
// // // // // // //     const canvas = canvasRef.current;
// // // // // // //     const ctx = canvas.getContext("2d");
// // // // // // //     if (!ctx) return;
// // // // // // //     const size = 400;
// // // // // // //     canvas.width = canvas.height = size;
// // // // // // //     const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
// // // // // // //     const crop = Math.min(vw, vh);
// // // // // // //     ctx.save();
// // // // // // //     ctx.scale(-1, 1);
// // // // // // //     ctx.drawImage(video, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
// // // // // // //     ctx.restore();
// // // // // // //     onCapture(canvas.toDataURL("image/jpeg", 0.85));
// // // // // // //     stopCamera();
// // // // // // //     setStep("captured");
// // // // // // //   };

// // // // // // //   const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
// // // // // // //     const file = event.target.files?.[0];
// // // // // // //     if (!file) return;

// // // // // // //     const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
// // // // // // //     if (!allowedTypes.includes(file.type)) {
// // // // // // //       setError("Please upload a valid image file (JPEG, PNG, or WEBP)");
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     const maxSize = 5 * 1024 * 1024;
// // // // // // //     if (file.size > maxSize) {
// // // // // // //       setError("Image size must be less than 5MB");
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     const reader = new FileReader();
// // // // // // //     reader.onload = (e) => {
// // // // // // //       const base64 = e.target?.result as string;
// // // // // // //       onCapture(base64);
// // // // // // //       setStep("captured");
// // // // // // //       setError(null);
// // // // // // //       if (fileInputRef.current) fileInputRef.current.value = '';
// // // // // // //     };
// // // // // // //     reader.onerror = () => {
// // // // // // //       setError("Failed to read file. Please try again.");
// // // // // // //     };
// // // // // // //     reader.readAsDataURL(file);
// // // // // // //   };

// // // // // // //   const retake = async () => {
// // // // // // //     onCapture("");
// // // // // // //     setStep("streaming");
// // // // // // //     setError(null);
// // // // // // //     try {
// // // // // // //       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
// // // // // // //       streamRef.current = stream;
// // // // // // //       if (videoRef.current) videoRef.current.srcObject = stream;
// // // // // // //     } catch { setStep("idle"); setError("Camera unavailable."); }
// // // // // // //   };

// // // // // // //   const clearImage = () => {
// // // // // // //     onCapture("");
// // // // // // //     setStep("idle");
// // // // // // //     setError(null);
// // // // // // //     if (onClear) onClear();
// // // // // // //   };

// // // // // // //   useEffect(() => () => stopCamera(), [stopCamera]);
// // // // // // //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// // // // // // //   return (
// // // // // // //     <div className="space-y-3">
// // // // // // //       {error && (
// // // // // // //         <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive flex items-start gap-2">
// // // // // // //           <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}
// // // // // // //         </div>
// // // // // // //       )}
      
// // // // // // //       {step === "idle" && (
// // // // // // //         <div className="flex flex-col gap-2">
// // // // // // //           <div className="flex gap-2">
// // // // // // //             <Button variant="outline" onClick={startCamera} className="flex-1 py-6 border-dashed">
// // // // // // //               <Camera className="w-4 h-4 mr-2" />Take Photo
// // // // // // //             </Button>
// // // // // // //             <Button 
// // // // // // //               variant="outline" 
// // // // // // //               onClick={() => fileInputRef.current?.click()} 
// // // // // // //               className="flex-1 py-6 border-dashed"
// // // // // // //             >
// // // // // // //               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// // // // // // //               </svg>
// // // // // // //               Upload Photo
// // // // // // //             </Button>
// // // // // // //           </div>
// // // // // // //           <input
// // // // // // //             ref={fileInputRef}
// // // // // // //             type="file"
// // // // // // //             accept="image/jpeg,image/jpg,image/png,image/webp"
// // // // // // //             onChange={handleFileUpload}
// // // // // // //             className="hidden"
// // // // // // //           />
// // // // // // //           <p className="text-xs text-muted-foreground text-center">
// // // // // // //             Upload JPG, PNG or WEBP (max 5MB)
// // // // // // //           </p>
// // // // // // //         </div>
// // // // // // //       )}
      
// // // // // // //       {step === "streaming" && (
// // // // // // //         <div className="space-y-3">
// // // // // // //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[320px] mx-auto">
// // // // // // //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// // // // // // //             <canvas ref={canvasRef} className="hidden" />
// // // // // // //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
// // // // // // //               <div className="w-44 h-44 rounded-full border-4 border-white/60" />
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //           <div className="flex gap-2 justify-center max-w-[320px] mx-auto">
// // // // // // //             <Button onClick={takePicture} className="flex-1"><Camera className="w-4 h-4 mr-2" />Capture</Button>
// // // // // // //             <Button variant="outline" onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1">Cancel</Button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       )}
      
// // // // // // //       {step === "captured" && captured && (
// // // // // // //         <div className="flex flex-col items-center gap-3">
// // // // // // //           <div className="relative">
// // // // // // //             <img src={captured} alt="Employee" className="w-28 h-28 rounded-full object-cover border-4 border-primary shadow-lg" />
// // // // // // //             <div className="absolute -bottom-2 -right-2 bg-emerald-500 rounded-full p-1">
// // // // // // //               <CheckCircle2 className="w-4 h-4 text-white" />
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //           <div className="flex gap-2">
// // // // // // //             <Button variant="outline" size="sm" onClick={retake}>
// // // // // // //               <RefreshCw className="w-3.5 h-3.5 mr-2" />Retake with Camera
// // // // // // //             </Button>
// // // // // // //             <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
// // // // // // //               <svg className="w-3.5 h-3.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// // // // // // //               </svg>
// // // // // // //               Upload Different
// // // // // // //             </Button>
// // // // // // //             <Button variant="ghost" size="sm" onClick={clearImage}>
// // // // // // //               <X className="w-3.5 h-3.5 mr-2" />Remove
// // // // // // //             </Button>
// // // // // // //           </div>
// // // // // // //           <input
// // // // // // //             ref={fileInputRef}
// // // // // // //             type="file"
// // // // // // //             accept="image/jpeg,image/jpg,image/png,image/webp"
// // // // // // //             onChange={handleFileUpload}
// // // // // // //             className="hidden"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // // ─── Step Indicator ───────────────────────────────────────────────────────────
// // // // // // // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
// // // // // // // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// // // // // // //   <div className="flex items-center justify-between mb-6">
// // // // // // //     {STEPS.map((label, i) => (
// // // // // // //       <React.Fragment key={label}>
// // // // // // //         <div className="flex flex-col items-center gap-1">
// // // // // // //           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all
// // // // // // //             ${i < current ? "bg-emerald-500 text-white" : i === current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
// // // // // // //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// // // // // // //           </div>
// // // // // // //           <span className={`text-xs hidden sm:block ${i <= current ? "text-foreground font-medium" : "text-muted-foreground"}`}>{label}</span>
// // // // // // //         </div>
// // // // // // //         {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mt-[-12px] ${i < current ? "bg-emerald-500" : "bg-muted"}`} />}
// // // // // // //       </React.Fragment>
// // // // // // //     ))}
// // // // // // //   </div>
// // // // // // // );

// // // // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // // // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// // // // // // //   const styles: Record<string, string> = {
// // // // // // //     Active:     "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
// // // // // // //     Inactive:   "bg-slate-100 text-slate-600",
// // // // // // //     "On Leave": "bg-amber-100 text-amber-700",
// // // // // // //     Terminated: "bg-red-100 text-red-700",
// // // // // // //   };
// // // // // // //   const icons: Record<string, React.ReactNode> = {
// // // // // // //     Active:     <CheckCircle2 className="w-3 h-3 mr-1" />,
// // // // // // //     Inactive:   <UserX className="w-3 h-3 mr-1" />,
// // // // // // //     "On Leave": <Clock className="w-3 h-3 mr-1" />,
// // // // // // //     Terminated: <AlertCircle className="w-3 h-3 mr-1" />,
// // // // // // //   };
// // // // // // //   return (
// // // // // // //     <Badge className={`${styles[status] || styles.Active} flex items-center border-0`}>
// // // // // // //       {icons[status] ?? icons.Active}{status}
// // // // // // //     </Badge>
// // // // // // //   );
// // // // // // // };

// // // // // // // // ─── Employee Avatar Helper ───────────────────────────────────────────────────
// // // // // // // const EmployeeAvatar: React.FC<{
// // // // // // //   profilePicture?: string | null;
// // // // // // //   firstName?: string;
// // // // // // //   lastName?: string;
// // // // // // //   className?: string;
// // // // // // //   fallbackClassName?: string;
// // // // // // // }> = ({ profilePicture, firstName, lastName, className = "w-9 h-9 border border-border/50", fallbackClassName }) => {
// // // // // // //   const src = profilePicture
// // // // // // //     ? profilePicture.startsWith("data:")
// // // // // // //       ? profilePicture
// // // // // // //       : `data:image/jpeg;base64,${profilePicture}`
// // // // // // //     : null;

// // // // // // //   return (
// // // // // // //     <Avatar className={className}>
// // // // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // // // //       <AvatarFallback className={fallbackClassName ?? "bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold"}>
// // // // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // // // //       </AvatarFallback>
// // // // // // //     </Avatar>
// // // // // // //   );
// // // // // // // };

// // // // // // // // ─── Fallback Branches Data ───────────────────────────────────────────────────
// // // // // // // const FALLBACK_BRANCHES: Branch[] = [
// // // // // // //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // // // // // //   { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // // // // // //   { branchId: 30005, branchName: "Nyanza–Kicukiro", branchCode: "KGL-003", location: "Kigali City", status: "Active" },
// // // // // // //   { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // // // // // //   { branchId: 30006, branchName: "Gicumbi", branchCode: "NOR-002", location: "Northern Province", status: "Active" },
// // // // // // //   { branchId: 30007, branchName: "Base", branchCode: "NOR-003", location: "Northern Province", status: "Active" },
// // // // // // //   { branchId: 30008, branchName: "Mukamira", branchCode: "NOR-004", location: "Northern Province", status: "Active" },
// // // // // // //   { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
// // // // // // //   { branchId: 30009, branchName: "Karongi", branchCode: "WST-002", location: "Western Province", status: "Active" },
// // // // // // //   { branchId: 30010, branchName: "Ngororero", branchCode: "WST-003", location: "Western Province", status: "Active" },
// // // // // // //   { branchId: 30011, branchName: "Rusizi", branchCode: "WST-004", location: "Western Province", status: "Active" },
// // // // // // //   { branchId: 30012, branchName: "Nyamasheke", branchCode: "WST-005", location: "Western Province", status: "Active" },
// // // // // // //   { branchId: 30013, branchName: "Muhanga", branchCode: "STH-001", location: "Southern Province", status: "Active" },
// // // // // // //   { branchId: 30014, branchName: "Ruhango", branchCode: "STH-002", location: "Southern Province", status: "Active" },
// // // // // // //   { branchId: 30015, branchName: "Nyanza", branchCode: "STH-003", location: "Southern Province", status: "Active" },
// // // // // // //   { branchId: 30016, branchName: "Huye", branchCode: "STH-004", location: "Southern Province", status: "Active" },
// // // // // // //   { branchId: 30017, branchName: "Nyamagabe", branchCode: "STH-005", location: "Southern Province", status: "Active" },
// // // // // // //   { branchId: 30018, branchName: "Kamembe", branchCode: "STH-006", location: "Southern Province", status: "Active" },
// // // // // // //   { branchId: 30019, branchName: "Rwamagana", branchCode: "EST-001", location: "Eastern Province", status: "Active" },
// // // // // // //   { branchId: 30020, branchName: "Kayonza", branchCode: "EST-002", location: "Eastern Province", status: "Active" },
// // // // // // //   { branchId: 30021, branchName: "Kagitumba", branchCode: "EST-003", location: "Eastern Province", status: "Active" },
// // // // // // //   { branchId: 30022, branchName: "Nyagatare", branchCode: "EST-004", location: "Eastern Province", status: "Active" },
// // // // // // //   { branchId: 30023, branchName: "Rusumo", branchCode: "EST-005", location: "Eastern Province", status: "Active" },
// // // // // // // ];

// // // // // // // // ─── Empty Form ───────────────────────────────────────────────────────────────
// // // // // // // const emptyForm = {
// // // // // // //   firstName: "", lastName: "", middleName: "",
// // // // // // //   email: "", phoneNumber1: "", phoneNumber2: "",
// // // // // // //   gender: "", dateOfBirth: "",
// // // // // // //   jobTitle: "", department: "", employmentType: "", startDate: "",
// // // // // // //   branchId: "",
// // // // // // //   basicSalary: "", allowances: "", deductions: "",
// // // // // // //   nationalId: "", employeeCode: "",
// // // // // // //   profilePicture: "",
// // // // // // //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// // // // // // //   residentialAddress: "", cityOfResidence: "",
// // // // // // // };
// // // // // // // type FormState = typeof emptyForm;

// // // // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // // // const Employees = () => {
// // // // // // //   const { user } = useAuth();
// // // // // // //   const { toast } = useToast();
// // // // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // // // //   const [branches, setBranches] = useState<Branch[]>(FALLBACK_BRANCHES);
// // // // // // //   const [search, setSearch] = useState("");
// // // // // // //   const [branchFilter, setBranchFilter] = useState("all");
// // // // // // //   const [loading, setLoading] = useState(true);
// // // // // // //   const [displayedEmployees, setDisplayedEmployees] = useState(10);
// // // // // // //   const [stats, setStats] = useState({ total: 0, active: 0, onLeave: 0 });
// // // // // // //   const [isAddDialogOpen,    setIsAddDialogOpen]    = useState(false);
// // // // // // //   const [isEditDialogOpen,   setIsEditDialogOpen]   = useState(false);
// // // // // // //   const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
// // // // // // //   const [isViewDialogOpen,   setIsViewDialogOpen]   = useState(false);
// // // // // // //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// // // // // // //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// // // // // // //   const [step, setStep]       = useState(0);
// // // // // // //   const [form, setForm]       = useState<FormState>({ ...emptyForm });
// // // // // // //   const [submitting, setSubmitting] = useState(false);
// // // // // // //   const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });

// // // // // // //   // Announcement state
// // // // // // //   const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
// // // // // // //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// // // // // // //   const [sendingAnn, setSendingAnn] = useState(false);

// // // // // // //   // Excel Import state
// // // // // // //   const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
// // // // // // //   const [importing, setImporting] = useState(false);
// // // // // // //   const [importPreview, setImportPreview] = useState<any[]>([]);
// // // // // // //   const [importErrors, setImportErrors] = useState<string[]>([]);

// // // // // // //   // Fetch employees
// // // // // // //   const fetchEmployees = async () => {
// // // // // // //     try {
// // // // // // //       setLoading(true);
// // // // // // //       const data = await employeeService.getAllEmployees();
// // // // // // //       setEmployees(data);
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setLoading(false); }
// // // // // // //   };

// // // // // // //   // Fetch branches with fallback
// // // // // // //   const fetchBranches = async () => {
// // // // // // //     try {
// // // // // // //       const data = await branchService.getAllBranches();
// // // // // // //       if (data && data.length > 0) {
// // // // // // //         setBranches(data);
// // // // // // //         console.log("Branches loaded from API:", data.length);
// // // // // // //       } else {
// // // // // // //         setBranches(FALLBACK_BRANCHES);
// // // // // // //         console.log("Using fallback branches");
// // // // // // //       }
// // // // // // //     } catch (err) {
// // // // // // //       console.error("Error fetching branches, using fallback:", err);
// // // // // // //       setBranches(FALLBACK_BRANCHES);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const fetchStats = async () => {
// // // // // // //     try { setStats(await employeeService.getEmployeeCounts()); } catch { /* silent */ }
// // // // // // //   };

// // // // // // //   useEffect(() => { 
// // // // // // //     fetchEmployees(); 
// // // // // // //     fetchStats(); 
// // // // // // //     fetchBranches(); 
// // // // // // //   }, []);

// // // // // // //   const setField  = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [field]: e.target.value }));
// // // // // // //   const setSelect = (field: keyof FormState) => (value: string) => setForm(f => ({ ...f, [field]: value }));
// // // // // // //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// // // // // // //   const handleNextStep = () => {
// // // // // // //     if (step === 0) {
// // // // // // //       for (const [fail, msg] of [
// // // // // // //         [!form.firstName, "First name required"], [!form.lastName, "Last name required"],
// // // // // // //         [!form.email, "Email required"], [!form.phoneNumber1, "Phone required"],
// // // // // // //         [!form.gender, "Gender required"], [!form.dateOfBirth, "Date of birth required"],
// // // // // // //       ] as [boolean, string][]) {
// // // // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // // // //       }
// // // // // // //     }
// // // // // // //     if (step === 1) {
// // // // // // //       for (const [fail, msg] of [
// // // // // // //         [!form.jobTitle, "Job title required"], [!form.department, "Department required"],
// // // // // // //         [!form.employmentType, "Employment type required"], [!form.startDate, "Start date required"],
// // // // // // //         [!form.branchId, "Branch required"],
// // // // // // //       ] as [boolean, string][]) {
// // // // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // // // //       }
// // // // // // //     }
// // // // // // //     if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
// // // // // // //     setStep(s => s + 1);
// // // // // // //   };

// // // // // // //   const handleCreateEmployee = async () => {
// // // // // // //     setSubmitting(true);
// // // // // // //     try {
// // // // // // //       const payload: CreateEmployeeRequest = {
// // // // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // // // //         middleName: form.middleName?.trim() || undefined,
// // // // // // //         email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
// // // // // // //         phoneNumber2: form.phoneNumber2?.trim() || undefined,
// // // // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // // // //         basicSalary: Number(form.basicSalary),
// // // // // // //         allowances: form.allowances ? Number(form.allowances) : undefined,
// // // // // // //         deductions: form.deductions ? Number(form.deductions) : undefined,
// // // // // // //         nationalId: form.nationalId?.trim() || undefined,
// // // // // // //         employeeCode: form.employeeCode?.trim() || undefined,
// // // // // // //         profilePicture: form.profilePicture || undefined,
// // // // // // //         nextOfKinName: form.nextOfKinName?.trim() || undefined,
// // // // // // //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// // // // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
// // // // // // //         residentialAddress: form.residentialAddress?.trim() || undefined,
// // // // // // //         cityOfResidence: form.cityOfResidence?.trim() || undefined,
// // // // // // //       };
// // // // // // //       await employeeService.createEmployee(payload);
// // // // // // //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// // // // // // //       setIsAddDialogOpen(false);
// // // // // // //       resetForm();
// // // // // // //       await fetchEmployees();
// // // // // // //       await fetchStats();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message || "Failed to create employee", variant: "destructive" });
// // // // // // //     } finally { setSubmitting(false); }
// // // // // // //   };

// // // // // // //   const handleEditEmployee = async () => {
// // // // // // //     if (!editingEmployee) return;
// // // // // // //     setSubmitting(true);
// // // // // // //     try {
// // // // // // //       const updateData: Partial<Employee> = {
// // // // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // // // //         middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
// // // // // // //         phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
// // // // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // // // //         basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
// // // // // // //         nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
// // // // // // //         profilePicture: form.profilePicture || undefined,
// // // // // // //         nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
// // // // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
// // // // // // //         cityOfResidence: form.cityOfResidence?.trim(),
// // // // // // //       };
      
// // // // // // //       await employeeService.updateEmployee(editingEmployee.employeeId, updateData);
      
// // // // // // //       if (form.branchId) {
// // // // // // //         try {
// // // // // // //           const { default: branchServiceModule } = await import("@/services/branchService");
// // // // // // //           await branchServiceModule.assignEmployeeToBranch(Number(form.branchId), editingEmployee.employeeId);
// // // // // // //         } catch (branchErr) {
// // // // // // //           console.log("Branch assignment via API failed, but employee updated");
// // // // // // //         }
// // // // // // //       }
      
// // // // // // //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} has been updated.` });
// // // // // // //       setIsEditDialogOpen(false);
// // // // // // //       resetForm(); setEditingEmployee(null);
// // // // // // //       await fetchEmployees(); await fetchStats();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message || "Failed to update", variant: "destructive" });
// // // // // // //     } finally { setSubmitting(false); }
// // // // // // //   };

// // // // // // //   const openEditDialog = (emp: Employee) => {
// // // // // // //     setEditingEmployee(emp);
// // // // // // //     setForm({
// // // // // // //       firstName: emp.firstName || "", lastName: emp.lastName || "",
// // // // // // //       middleName: emp.middleName || "", email: emp.email || "",
// // // // // // //       phoneNumber1: emp.phoneNumber1 || "", phoneNumber2: emp.phoneNumber2 || "",
// // // // // // //       gender: emp.gender || "", dateOfBirth: emp.dateOfBirth || "",
// // // // // // //       jobTitle: emp.jobTitle || "", department: emp.department || "",
// // // // // // //       employmentType: emp.employmentType || "", startDate: emp.startDate || "",
// // // // // // //       branchId: emp.branchId ? String(emp.branchId) : "",
// // // // // // //       basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
// // // // // // //       allowances: emp.allowances ? String(emp.allowances) : "",
// // // // // // //       deductions: emp.deductions ? String(emp.deductions) : "",
// // // // // // //       nationalId: emp.nationalId || "", employeeCode: emp.employeeCode || "",
// // // // // // //       profilePicture: emp.profilePicture || "",
// // // // // // //       nextOfKinName: emp.nextOfKinName || "", nextOfKinRelationship: emp.nextOfKinRelationship || "",
// // // // // // //       nextOfKinPhone: emp.nextOfKinPhone || "", residentialAddress: emp.residentialAddress || "",
// // // // // // //       cityOfResidence: emp.cityOfResidence || "",
// // // // // // //     });
// // // // // // //     setStep(0); setIsEditDialogOpen(true);
// // // // // // //   };

// // // // // // //   const handleDeleteEmployee = async (id: number, name: string) => {
// // // // // // //     if (!window.confirm(`Delete ${name}?`)) return;
// // // // // // //     try {
// // // // // // //       await employeeService.deleteEmployee(id);
// // // // // // //       toast({ title: "Deleted", description: `${name} removed.` });
// // // // // // //       await fetchEmployees(); await fetchStats();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleRecordSalary = async () => {
// // // // // // //     if (!salaryForm.employeeId || !salaryForm.basicSalary) {
// // // // // // //       toast({ title: "Required", description: "Select employee and enter salary", variant: "destructive" }); return;
// // // // // // //     }
// // // // // // //     setSubmitting(true);
// // // // // // //     try {
// // // // // // //       await employeeService.updateEmployee(Number(salaryForm.employeeId), {
// // // // // // //         basicSalary: Number(salaryForm.basicSalary),
// // // // // // //         deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined,
// // // // // // //       });
// // // // // // //       toast({ title: "Salary updated!" });
// // // // // // //       setIsSalaryDialogOpen(false);
// // // // // // //       setSalaryForm({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// // // // // // //       await fetchEmployees();
// // // // // // //     } catch (err: unknown) {
// // // // // // //       const e = err as { message?: string };
// // // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // // //     } finally { setSubmitting(false); }
// // // // // // //   };

// // // // // // //   const handleBroadcast = async () => {
// // // // // // //     if (!announcement.subject.trim() || !announcement.message.trim()) {
// // // // // // //       toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return;
// // // // // // //     }
// // // // // // //     setSendingAnn(true);
// // // // // // //     try {
// // // // // // //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// // // // // // //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// // // // // // //       if (result.success && result.data) {
// // // // // // //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// // // // // // //         setIsAnnouncementOpen(false);
// // // // // // //         setAnnouncement({ subject: "", message: "" });
// // // // // // //       } else {
// // // // // // //         toast({ title: "Error", description: result.error, variant: "destructive" });
// // // // // // //       }
// // // // // // //     } finally { setSendingAnn(false); }
// // // // // // //   };

// // // // // // //   // Excel Import Functions
// // // // // // //   const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
// // // // // // //     const file = event.target.files?.[0];
// // // // // // //     if (!file) return;

// // // // // // //     setImporting(true);
// // // // // // //     setImportErrors([]);
// // // // // // //     setImportPreview([]);

// // // // // // //     try {
// // // // // // //       const data = await file.arrayBuffer();
// // // // // // //       const workbook = XLSX.read(data);
// // // // // // //       const worksheet = workbook.Sheets[workbook.SheetNames[0]];
// // // // // // //       const jsonData = XLSX.utils.sheet_to_json(worksheet);

// // // // // // //       if (jsonData.length === 0) {
// // // // // // //         setImportErrors(['The Excel file is empty']);
// // // // // // //         setImporting(false);
// // // // // // //         return;
// // // // // // //       }

// // // // // // //       const mappedEmployees = jsonData.map((row: any, index: number) => {
// // // // // // //         const errors: string[] = [];
        
// // // // // // //         const firstName = row['First Name'] || row['FirstName'] || row['first_name'] || '';
// // // // // // //         const lastName = row['Last Name'] || row['LastName'] || row['last_name'] || '';
// // // // // // //         const email = row['Email'] || row['email'] || '';
// // // // // // //         const phoneNumber1 = row['Phone'] || row['Phone Number'] || row['phone'] || row['phoneNumber1'] || '';
// // // // // // //         const gender = row['Gender'] || row['gender'] || '';
// // // // // // //         const dateOfBirth = row['Date of Birth'] || row['DOB'] || row['dateOfBirth'] || '';
// // // // // // //         const jobTitle = row['Job Title'] || row['jobTitle'] || '';
// // // // // // //         const department = row['Department'] || row['department'] || '';
// // // // // // //         const employmentType = row['Employment Type'] || row['employmentType'] || 'Full-time';
// // // // // // //         const startDate = row['Start Date'] || row['Hire Date'] || row['startDate'] || '';
// // // // // // //         const branchName = row['Branch'] || row['branch'] || row['Branch Name'] || '';
// // // // // // //         const basicSalary = row['Basic Salary'] || row['Salary'] || row['basicSalary'] || 0;
        
// // // // // // //         if (!firstName) errors.push(`Row ${index + 2}: First Name is required`);
// // // // // // //         if (!lastName) errors.push(`Row ${index + 2}: Last Name is required`);
// // // // // // //         if (!email) errors.push(`Row ${index + 2}: Email is required`);
// // // // // // //         if (!phoneNumber1) errors.push(`Row ${index + 2}: Phone Number is required`);
// // // // // // //         if (!gender) errors.push(`Row ${index + 2}: Gender is required`);
// // // // // // //         if (!dateOfBirth) errors.push(`Row ${index + 2}: Date of Birth is required`);
// // // // // // //         if (!jobTitle) errors.push(`Row ${index + 2}: Job Title is required`);
// // // // // // //         if (!department) errors.push(`Row ${index + 2}: Department is required`);
// // // // // // //         if (!startDate) errors.push(`Row ${index + 2}: Start Date is required`);
        
// // // // // // //         let branchId: number | undefined = undefined;
// // // // // // //         if (branchName) {
// // // // // // //           const matchedBranch = branches.find(b => 
// // // // // // //             b.branchName.toLowerCase().includes(branchName.toLowerCase()) ||
// // // // // // //             branchName.toLowerCase().includes(b.branchName.toLowerCase())
// // // // // // //           );
// // // // // // //           if (matchedBranch) {
// // // // // // //             branchId = matchedBranch.branchId;
// // // // // // //           } else {
// // // // // // //             errors.push(`Row ${index + 2}: Branch "${branchName}" not found`);
// // // // // // //           }
// // // // // // //         }
        
// // // // // // //         return {
// // // // // // //           rowNumber: index + 2,
// // // // // // //           firstName, lastName, middleName: row['Middle Name'] || row['middleName'] || '',
// // // // // // //           email: email.toLowerCase(), phoneNumber1,
// // // // // // //           phoneNumber2: row['Phone 2'] || row['Alternate Phone'] || row['phoneNumber2'] || '',
// // // // // // //           gender: gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase(),
// // // // // // //           dateOfBirth, jobTitle, department,
// // // // // // //           employmentType: employmentType.charAt(0).toUpperCase() + employmentType.slice(1).toLowerCase(),
// // // // // // //           startDate, branchId, basicSalary: Number(basicSalary) || 0,
// // // // // // //           allowances: Number(row['Allowances'] || row['allowances'] || 0),
// // // // // // //           deductions: Number(row['Deductions'] || row['deductions'] || 0),
// // // // // // //           nationalId: row['National ID'] || row['NationalId'] || row['nationalId'] || '',
// // // // // // //           employeeCode: row['Employee Code'] || row['employeeCode'] || '',
// // // // // // //           nextOfKinName: row['Next of Kin'] || row['nextOfKinName'] || '',
// // // // // // //           nextOfKinRelationship: row['Relationship'] || row['nextOfKinRelationship'] || '',
// // // // // // //           nextOfKinPhone: row['Emergency Phone'] || row['nextOfKinPhone'] || '',
// // // // // // //           residentialAddress: row['Address'] || row['residentialAddress'] || '',
// // // // // // //           cityOfResidence: row['City'] || row['cityOfResidence'] || '',
// // // // // // //           errors
// // // // // // //         };
// // // // // // //       });
      
// // // // // // //       const validEmployees = mappedEmployees.filter(emp => emp.errors.length === 0);
// // // // // // //       const allErrors = mappedEmployees.flatMap(emp => emp.errors);
      
// // // // // // //       setImportPreview(validEmployees);
// // // // // // //       setImportErrors(allErrors);
      
// // // // // // //       if (validEmployees.length === 0 && allErrors.length > 0) {
// // // // // // //         toast({ 
// // // // // // //           title: "Import Validation Failed", 
// // // // // // //           description: `Found ${allErrors.length} error(s). Please fix and try again.`,
// // // // // // //           variant: "destructive" 
// // // // // // //         });
// // // // // // //       } else {
// // // // // // //         toast({ 
// // // // // // //           title: "File Loaded", 
// // // // // // //           description: `Found ${validEmployees.length} valid records to import. ${allErrors.length} error(s) found.`
// // // // // // //         });
// // // // // // //       }
// // // // // // //     } catch (error) {
// // // // // // //       console.error('Error parsing Excel file:', error);
// // // // // // //       setImportErrors(['Failed to parse the Excel file. Please check the format.']);
// // // // // // //       toast({ title: "Import Failed", description: "Could not read the Excel file.", variant: "destructive" });
// // // // // // //     } finally {
// // // // // // //       setImporting(false);
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const executeImport = async () => {
// // // // // // //     if (importPreview.length === 0) {
// // // // // // //       toast({ title: "No Data", description: "No valid employees to import.", variant: "destructive" });
// // // // // // //       return;
// // // // // // //     }
    
// // // // // // //     setImporting(true);
// // // // // // //     let successCount = 0;
// // // // // // //     let failCount = 0;
    
// // // // // // //     for (const emp of importPreview) {
// // // // // // //       try {
// // // // // // //         const payload: CreateEmployeeRequest = {
// // // // // // //           firstName: emp.firstName, lastName: emp.lastName,
// // // // // // //           middleName: emp.middleName || undefined,
// // // // // // //           email: emp.email, phoneNumber1: emp.phoneNumber1,
// // // // // // //           phoneNumber2: emp.phoneNumber2 || undefined,
// // // // // // //           gender: emp.gender, dateOfBirth: emp.dateOfBirth,
// // // // // // //           jobTitle: emp.jobTitle, department: emp.department,
// // // // // // //           employmentType: emp.employmentType, startDate: emp.startDate,
// // // // // // //           branchId: emp.branchId,
// // // // // // //           basicSalary: Number(emp.basicSalary),
// // // // // // //           allowances: emp.allowances ? Number(emp.allowances) : undefined,
// // // // // // //           deductions: emp.deductions ? Number(emp.deductions) : undefined,
// // // // // // //           nationalId: emp.nationalId || undefined,
// // // // // // //           employeeCode: emp.employeeCode || undefined,
// // // // // // //           nextOfKinName: emp.nextOfKinName || undefined,
// // // // // // //           nextOfKinRelationship: emp.nextOfKinRelationship || undefined,
// // // // // // //           nextOfKinPhone: emp.nextOfKinPhone || undefined,
// // // // // // //           residentialAddress: emp.residentialAddress || undefined,
// // // // // // //           cityOfResidence: emp.cityOfResidence || undefined,
// // // // // // //         };
        
// // // // // // //         await employeeService.createEmployee(payload);
// // // // // // //         successCount++;
// // // // // // //       } catch (err) {
// // // // // // //         failCount++;
// // // // // // //       }
// // // // // // //     }
    
// // // // // // //     toast({ 
// // // // // // //       title: "Import Complete", 
// // // // // // //       description: `Successfully imported ${successCount} employees. Failed: ${failCount}`,
// // // // // // //       variant: failCount > 0 ? "destructive" : "default"
// // // // // // //     });
    
// // // // // // //     setIsImportDialogOpen(false);
// // // // // // //     setImportPreview([]);
// // // // // // //     setImportErrors([]);
// // // // // // //     await fetchEmployees();
// // // // // // //     await fetchStats();
// // // // // // //   };

// // // // // // //   // Get branch name by ID
// // // // // // //   const getBranchName = (branchId?: number) => {
// // // // // // //     if (!branchId) return "Not Assigned";
// // // // // // //     const branch = branches.find(b => b.branchId === branchId);
// // // // // // //     return branch?.branchName || "Unknown Branch";
// // // // // // //   };

// // // // // // //   // Filter employees
// // // // // // //   const filtered = employees.filter(e => {
// // // // // // //     const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
// // // // // // //     const branchName = getBranchName(e.branchId).toLowerCase();
// // // // // // //     return (
// // // // // // //       (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// // // // // // //       (branchFilter === "all" || branchName === branchFilter)
// // // // // // //     );
// // // // // // //   });

// // // // // // //   // Get unique branch names for filter
// // // // // // //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// // // // // // //   // ─── Form steps ──────────────────────────────────────────────────────────────
// // // // // // //   const renderStep0 = () => (
// // // // // // //     <div className="space-y-4">
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2"><Label>First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" /></div>
// // // // // // //         <div className="space-y-2"><Label>Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" /></div>
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2"><Label>Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" /></div>
// // // // // // //       <div className="space-y-2"><Label>Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" /></div>
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2"><Label>Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" /></div>
// // // // // // //         <div className="space-y-2"><Label>Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" /></div>
// // // // // // //       </div>
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2">
// // // // // // //           <Label>Gender *</Label>
// // // // // // //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// // // // // // //             <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // // //             <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
// // // // // // //           </Select>
// // // // // // //         </div>
// // // // // // //         <div className="space-y-2"><Label>Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} /></div>
// // // // // // //       </div>
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2"><Label>National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} placeholder="Optional" /></div>
// // // // // // //         <div className="space-y-2"><Label>Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} placeholder="Optional" /></div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );

// // // // // // //   const renderStep1 = () => (
// // // // // // //     <div className="space-y-4">
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2"><Label>Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" /></div>
// // // // // // //         <div className="space-y-2"><Label>Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" /></div>
// // // // // // //       </div>
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2">
// // // // // // //           <Label>Employment Type *</Label>
// // // // // // //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// // // // // // //             <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // // //             <SelectContent>
// // // // // // //               <SelectItem value="Full-time">Full-time</SelectItem>
// // // // // // //               <SelectItem value="Part-time">Part-time</SelectItem>
// // // // // // //               <SelectItem value="Contract">Contract</SelectItem>
// // // // // // //               <SelectItem value="Intern">Intern</SelectItem>
// // // // // // //             </SelectContent>
// // // // // // //           </Select>
// // // // // // //         </div>
// // // // // // //         <div className="space-y-2"><Label>Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} /></div>
// // // // // // //       </div>
// // // // // // //       <div className="space-y-2">
// // // // // // //         <Label>Branch *</Label>
// // // // // // //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// // // // // // //           <SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger>
// // // // // // //           <SelectContent>
// // // // // // //             {branches.map(b => (
// // // // // // //               <SelectItem key={b.branchId} value={String(b.branchId)}>
// // // // // // //                 {b.branchName} {b.branchCode ? `(${b.branchCode})` : ""}
// // // // // // //               </SelectItem>
// // // // // // //             ))}
// // // // // // //           </SelectContent>
// // // // // // //         </Select>
// // // // // // //       </div>
// // // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // // //         <div className="space-y-2"><Label>City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" /></div>
// // // // // // //         <div className="space-y-2"><Label>Address</Label><Textarea value={form.residentialAddress} onChange={setField("residentialAddress")} rows={2} placeholder="Full address" /></div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );

// // // // // // //   const renderStep2 = () => (
// // // // // // //     <div className="space-y-5">
// // // // // // //       <div>
// // // // // // //         <Label className="text-sm font-semibold">Employee Photo</Label>
// // // // // // //         <div className="mt-3">
// // // // // // //           <CameraCapture
// // // // // // //             onCapture={b64 => setForm(f => ({ ...f, profilePicture: b64 }))}
// // // // // // //             captured={form.profilePicture || null}
// // // // // // //             onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <div className="border-t pt-4">
// // // // // // //         <p className="text-sm font-semibold mb-3">Salary Details</p>
// // // // // // //         <div className="grid grid-cols-3 gap-4">
// // // // // // //           <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" /></div>
// // // // // // //           <div className="space-y-2"><Label>Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" /></div>
// // // // // // //           <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" /></div>
// // // // // // //         </div>
// // // // // // //         {form.basicSalary && (
// // // // // // //           <div className="mt-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 p-3 text-sm flex justify-between">
// // // // // // //             <span className="text-muted-foreground">Net Salary</span>
// // // // // // //             <span className="font-semibold text-emerald-700">
// // // // // // //               RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
// // // // // // //             </span>
// // // // // // //           </div>
// // // // // // //         )}
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );

// // // // // // //   const renderStep3 = (isEdit = false) => {
// // // // // // //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
    
// // // // // // //     return (
// // // // // // //       <div className="space-y-4">
// // // // // // //         <p className="text-sm text-muted-foreground">Emergency contact information.</p>
// // // // // // //         <div className="grid grid-cols-2 gap-4">
// // // // // // //           <div className="space-y-2"><Label>Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" /></div>
// // // // // // //           <div className="space-y-2">
// // // // // // //             <Label>Relationship</Label>
// // // // // // //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// // // // // // //               <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // // //               <SelectContent>
// // // // // // //                 {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
// // // // // // //               </SelectContent>
// // // // // // //             </Select>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //         <div className="space-y-2"><Label>Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" /></div>
// // // // // // //         {!isEdit && (
// // // // // // //           <>
// // // // // // //             <div className="rounded-xl bg-muted/40 border p-4 text-sm space-y-2">
// // // // // // //               <p className="font-semibold mb-2">Registration Summary</p>
// // // // // // //               {[
// // // // // // //                 ["Name", `${form.firstName} ${form.lastName}`], 
// // // // // // //                 ["Email", form.email],
// // // // // // //                 ["Position", form.jobTitle], 
// // // // // // //                 ["Department", form.department],
// // // // // // //                 ["Branch", selectedBranch?.branchName || form.branchId || "—"],
// // // // // // //                 ["Basic Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
// // // // // // //                 ["Photo", form.profilePicture ? "✅ Captured" : "⏭️ Skipped"],
// // // // // // //               ].map(([label, value]) => (
// // // // // // //                 <div key={label} className="flex justify-between gap-4 py-0.5 border-b border-border/30 last:border-0">
// // // // // // //                   <span className="text-muted-foreground">{label}</span>
// // // // // // //                   <span className="font-medium text-right">{value || "—"}</span>
// // // // // // //                 </div>
// // // // // // //               ))}
// // // // // // //             </div>
// // // // // // //             <div className="flex items-center gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 text-sm">
// // // // // // //               <Mail className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // // //               <p className="text-teal-700 dark:text-teal-300">Confirmation email will be sent to <strong>{form.email}</strong></p>
// // // // // // //             </div>
// // // // // // //           </>
// // // // // // //         )}
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   };

// // // // // // //   const navButtons = (isEdit = false) => (
// // // // // // //     <div className="flex justify-between pt-4 border-t mt-4">
// // // // // // //       <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>← Back</Button>
// // // // // // //       {step < STEPS.length - 1 ? (
// // // // // // //         <Button onClick={handleNextStep}>Continue →</Button>
// // // // // // //       ) : (
// // // // // // //         <Button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting} className="bg-teal-600 hover:bg-teal-500">
// // // // // // //           {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
// // // // // // //           {isEdit ? <><Save className="w-4 h-4 mr-2" />Save Changes</> : "Register Employee"}
// // // // // // //         </Button>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );

// // // // // // //   if (loading) {
// // // // // // //     return (
// // // // // // //       <div className="flex items-center justify-center h-96">
// // // // // // //         <div className="flex flex-col items-center gap-3">
// // // // // // //           <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
// // // // // // //           <p className="text-sm text-muted-foreground">Loading employees…</p>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     );
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <div className="space-y-6 p-1">

// // // // // // //       {/* Header */}
// // // // // // //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// // // // // // //         <div>
// // // // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
// // // // // // //               <Users className="w-4 h-4 text-white" />
// // // // // // //             </div>
// // // // // // //             Employees
// // // // // // //           </h1>
// // // // // // //           <p className="text-sm text-muted-foreground mt-1">Manage your workforce across all branches</p>
// // // // // // //         </div>

// // // // // // //         {user?.role === "admin" && (
// // // // // // //           <div className="flex gap-2 flex-wrap">
// // // // // // //             {/* Import Excel Dialog */}
// // // // // // //             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
// // // // // // //               <DialogTrigger asChild>
// // // // // // //                 <Button variant="outline" size="sm">
// // // // // // //                   <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // // //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
// // // // // // //                   </svg>
// // // // // // //                   Import Excel
// // // // // // //                 </Button>
// // // // // // //               </DialogTrigger>
// // // // // // //               <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
// // // // // // //                 <DialogHeader>
// // // // // // //                   <DialogTitle>Import Employees from Excel</DialogTitle>
// // // // // // //                   <DialogDescription>
// // // // // // //                     Upload an Excel file (.xlsx, .xls) with employee data.
// // // // // // //                     <a 
// // // // // // //                       href="#" 
// // // // // // //                       className="text-teal-600 hover:underline ml-1"
// // // // // // //                       onClick={(e) => {
// // // // // // //                         e.preventDefault();
// // // // // // //                         const template = [
// // // // // // //                           ['First Name', 'Last Name', 'Email', 'Phone', 'Gender', 'Date of Birth', 
// // // // // // //                            'Job Title', 'Department', 'Employment Type', 'Start Date', 'Branch', 
// // // // // // //                            'Basic Salary', 'Allowances', 'Deductions', 'National ID', 'City']
// // // // // // //                         ];
// // // // // // //                         const ws = XLSX.utils.aoa_to_sheet(template);
// // // // // // //                         const wb = XLSX.utils.book_new();
// // // // // // //                         XLSX.utils.book_append_sheet(wb, ws, 'Employee Template');
// // // // // // //                         XLSX.writeFile(wb, 'employee_import_template.xlsx');
// // // // // // //                       }}
// // // // // // //                     >
// // // // // // //                       Download Template
// // // // // // //                     </a>
// // // // // // //                   </DialogDescription>
// // // // // // //                 </DialogHeader>
                
// // // // // // //                 <div className="space-y-4">
// // // // // // //                   <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
// // // // // // //                     <input
// // // // // // //                       type="file"
// // // // // // //                       accept=".xlsx,.xls,.csv"
// // // // // // //                       onChange={handleFileImport}
// // // // // // //                       disabled={importing}
// // // // // // //                       className="hidden"
// // // // // // //                       id="excel-upload"
// // // // // // //                     />
// // // // // // //                     <label htmlFor="excel-upload" className="cursor-pointer">
// // // // // // //                       <div className="flex flex-col items-center gap-2">
// // // // // // //                         <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // // //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
// // // // // // //                         </svg>
// // // // // // //                         <p className="text-sm font-medium">
// // // // // // //                           {importing ? 'Processing...' : 'Click to upload Excel file'}
// // // // // // //                         </p>
// // // // // // //                         <p className="text-xs text-muted-foreground">
// // // // // // //                           Supports .xlsx, .xls, .csv (max 10MB)
// // // // // // //                         </p>
// // // // // // //                       </div>
// // // // // // //                     </label>
// // // // // // //                   </div>
                  
// // // // // // //                   {importErrors.length > 0 && (
// // // // // // //                     <div className="rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 p-4">
// // // // // // //                       <p className="text-sm font-semibold text-red-800 dark:text-red-300 mb-2">
// // // // // // //                         {importErrors.length} Error(s) Found:
// // // // // // //                       </p>
// // // // // // //                       <div className="max-h-40 overflow-y-auto">
// // // // // // //                         {importErrors.slice(0, 10).map((err, idx) => (
// // // // // // //                           <p key={idx} className="text-xs text-red-700 dark:text-red-400 mb-1">• {err}</p>
// // // // // // //                         ))}
// // // // // // //                         {importErrors.length > 10 && (
// // // // // // //                           <p className="text-xs text-muted-foreground mt-1">...and {importErrors.length - 10} more</p>
// // // // // // //                         )}
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   )}
                  
// // // // // // //                   {importPreview.length > 0 && (
// // // // // // //                     <div className="space-y-3">
// // // // // // //                       <div className="flex items-center justify-between">
// // // // // // //                         <p className="text-sm font-semibold">
// // // // // // //                           Preview: {importPreview.length} employee(s) ready to import
// // // // // // //                         </p>
// // // // // // //                         <Button 
// // // // // // //                           onClick={executeImport} 
// // // // // // //                           disabled={importing}
// // // // // // //                           className="bg-teal-600 hover:bg-teal-500"
// // // // // // //                         >
// // // // // // //                           {importing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
// // // // // // //                           Import {importPreview.length} Employee(s)
// // // // // // //                         </Button>
// // // // // // //                       </div>
// // // // // // //                       <div className="border rounded-lg overflow-hidden">
// // // // // // //                         <Table>
// // // // // // //                           <TableHeader>
// // // // // // //                             <TableRow>
// // // // // // //                               <TableHead>Name</TableHead>
// // // // // // //                               <TableHead>Email</TableHead>
// // // // // // //                               <TableHead>Position</TableHead>
// // // // // // //                               <TableHead>Branch</TableHead>
// // // // // // //                             </TableRow>
// // // // // // //                           </TableHeader>
// // // // // // //                           <TableBody>
// // // // // // //                             {importPreview.slice(0, 5).map((emp, idx) => (
// // // // // // //                               <TableRow key={idx}>
// // // // // // //                                 <TableCell>{emp.firstName} {emp.lastName}</TableCell>
// // // // // // //                                 <TableCell>{emp.email}</TableCell>
// // // // // // //                                 <TableCell>{emp.jobTitle}</TableCell>
// // // // // // //                                 <TableCell>
// // // // // // //                                   {branches.find(b => b.branchId === emp.branchId)?.branchName || '—'}
// // // // // // //                                 </TableCell>
// // // // // // //                               </TableRow>
// // // // // // //                             ))}
// // // // // // //                             {importPreview.length > 5 && (
// // // // // // //                               <TableRow>
// // // // // // //                                 <TableCell colSpan={4} className="text-center text-muted-foreground">
// // // // // // //                                   ...and {importPreview.length - 5} more
// // // // // // //                                 </TableCell>
// // // // // // //                               </TableRow>
// // // // // // //                             )}
// // // // // // //                           </TableBody>
// // // // // // //                         </Table>
// // // // // // //                       </div>
// // // // // // //                     </div>
// // // // // // //                   )}
// // // // // // //                 </div>
// // // // // // //               </DialogContent>
// // // // // // //             </Dialog>

// // // // // // //             {/* Broadcast Dialog */}
// // // // // // //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// // // // // // //               <DialogTrigger asChild>
// // // // // // //                 <Button variant="outline" size="sm"><Mail className="w-4 h-4 mr-2" />Send Announcement</Button>
// // // // // // //               </DialogTrigger>
// // // // // // //               <DialogContent className="max-w-md">
// // // // // // //                 <DialogHeader>
// // // // // // //                   <DialogTitle>Send Announcement to All Employees</DialogTitle>
// // // // // // //                   <DialogDescription>An email will be sent to every employee in the system.</DialogDescription>
// // // // // // //                 </DialogHeader>
// // // // // // //                 <div className="space-y-4 pt-2">
// // // // // // //                   <div className="space-y-2"><Label>Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} placeholder="e.g. Important Update" /></div>
// // // // // // //                   <div className="space-y-2"><Label>Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} placeholder="Write your announcement…" /></div>
// // // // // // //                   <div className="flex items-center gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 text-sm">
// // // // // // //                     <Mail className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // // //                     <p className="text-teal-700 dark:text-teal-300">Will be sent to <strong>{employees.length}</strong> employees.</p>
// // // // // // //                   </div>
// // // // // // //                   <Button onClick={handleBroadcast} disabled={sendingAnn} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // // //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Sending…</> : <><Mail className="w-4 h-4 mr-2" />Send Now</>}
// // // // // // //                   </Button>
// // // // // // //                 </div>
// // // // // // //               </DialogContent>
// // // // // // //             </Dialog>

// // // // // // //             {/* Salary Dialog */}
// // // // // // //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// // // // // // //               <DialogTrigger asChild>
// // // // // // //                 <Button variant="outline" size="sm"><DollarSign className="w-4 h-4 mr-2" />Salary</Button>
// // // // // // //               </DialogTrigger>
// // // // // // //               <DialogContent>
// // // // // // //                 <DialogHeader>
// // // // // // //                   <DialogTitle>Record Employee Salary</DialogTitle>
// // // // // // //                   <DialogDescription>Update salary details for a selected employee.</DialogDescription>
// // // // // // //                 </DialogHeader>
// // // // // // //                 <div className="space-y-4 pt-2">
// // // // // // //                   <div className="space-y-2">
// // // // // // //                     <Label>Employee *</Label>
// // // // // // //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
// // // // // // //                       <SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger>
// // // // // // //                       <SelectContent>
// // // // // // //                         {employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}
// // // // // // //                       </SelectContent>
// // // // // // //                     </Select>
// // // // // // //                   </div>
// // // // // // //                   <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} /></div>
// // // // // // //                   <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} /></div>
// // // // // // //                   <div className="space-y-2"><Label>Bonus</Label><Input type="number" value={salaryForm.bonus} onChange={e => setSalaryForm(s => ({ ...s, bonus: e.target.value }))} /></div>
// // // // // // //                   <Button onClick={handleRecordSalary} disabled={submitting} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // // //                     {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}Save Salary
// // // // // // //                   </Button>
// // // // // // //                 </div>
// // // // // // //               </DialogContent>
// // // // // // //             </Dialog>

// // // // // // //             {/* Add Employee Dialog */}
// // // // // // //             <Dialog open={isAddDialogOpen} onOpenChange={open => { setIsAddDialogOpen(open); if (!open) resetForm(); }}>
// // // // // // //               <DialogTrigger asChild>
// // // // // // //                 <Button size="sm" className="shadow-lg shadow-teal-500/20 bg-teal-600 hover:bg-teal-500">
// // // // // // //                   <UserPlus className="w-4 h-4 mr-2" />Add Employee
// // // // // // //                 </Button>
// // // // // // //               </DialogTrigger>
// // // // // // //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // // // //                 <DialogHeader>
// // // // // // //                   <DialogTitle>Register New Employee</DialogTitle>
// // // // // // //                   <DialogDescription>A confirmation email will be sent automatically.</DialogDescription>
// // // // // // //                 </DialogHeader>
// // // // // // //                 <StepIndicator current={step} />
// // // // // // //                 {step === 0 && renderStep0()}
// // // // // // //                 {step === 1 && renderStep1()}
// // // // // // //                 {step === 2 && renderStep2()}
// // // // // // //                 {step === 3 && renderStep3(false)}
// // // // // // //                 {navButtons(false)}
// // // // // // //               </DialogContent>
// // // // // // //             </Dialog>
// // // // // // //           </div>
// // // // // // //         )}
// // // // // // //       </div>

// // // // // // //       {/* Stats */}
// // // // // // //       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// // // // // // //         {[
// // // // // // //           { title: "Total Employees", value: stats.total, icon: <Users className="w-5 h-5" />, color: "from-teal-500 to-cyan-600" },
// // // // // // //           { title: "Active",          value: stats.active, icon: <UserCheck className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // // // //           { title: "On Leave",        value: stats.onLeave, icon: <Clock className="w-5 h-5" />, color: "from-amber-500 to-amber-600" },
// // // // // // //         ].map(s => (
// // // // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // // // //             <div className="flex items-center gap-3">
// // // // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
// // // // // // //               <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p><p className="text-2xl font-black">{s.value}</p></div>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>

// // // // // // //       {/* View Dialog */}
// // // // // // //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// // // // // // //         <DialogContent className="max-w-lg">
// // // // // // //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// // // // // // //           {viewEmployee && (
// // // // // // //             <div className="space-y-4 pt-2">
// // // // // // //               <div className="flex items-center gap-4">
// // // // // // //                 <EmployeeAvatar
// // // // // // //                   profilePicture={viewEmployee.profilePicture}
// // // // // // //                   firstName={viewEmployee.firstName}
// // // // // // //                   lastName={viewEmployee.lastName}
// // // // // // //                   className="w-20 h-20 border-2 border-primary"
// // // // // // //                   fallbackClassName="text-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white"
// // // // // // //                 />
// // // // // // //                 <div>
// // // // // // //                   <p className="font-semibold text-lg">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// // // // // // //                   <p className="text-muted-foreground text-sm">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// // // // // // //                   <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
// // // // // // //                 </div>
// // // // // // //               </div>
// // // // // // //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm pt-2">
// // // // // // //                 {([
// // // // // // //                   ["Email", viewEmployee.email], 
// // // // // // //                   ["Phone", viewEmployee.phoneNumber1],
// // // // // // //                   ["Gender", viewEmployee.gender], 
// // // // // // //                   ["Date of Birth", viewEmployee.dateOfBirth],
// // // // // // //                   ["Employment Type", viewEmployee.employmentType], 
// // // // // // //                   ["Date of Hire", viewEmployee.startDate],
// // // // // // //                   ["Branch", getBranchName(viewEmployee.branchId)], 
// // // // // // //                   ["National ID", viewEmployee.nationalId],
// // // // // // //                   ["Basic Salary", viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
// // // // // // //                 ] as [string, string | undefined][]).filter(([, v]) => v).map(([label, value]) => (
// // // // // // //                   <div key={label}>
// // // // // // //                     <p className="text-xs text-muted-foreground">{label}</p>
// // // // // // //                     <p className="font-medium mt-0.5">{value}</p>
// // // // // // //                   </div>
// // // // // // //                 ))}
// // // // // // //               </div>
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </DialogContent>
// // // // // // //       </Dialog>

// // // // // // //       {/* Edit Dialog */}
// // // // // // //       <Dialog open={isEditDialogOpen} onOpenChange={open => { setIsEditDialogOpen(open); if (!open) { resetForm(); setEditingEmployee(null); } }}>
// // // // // // //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // // // //           <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
// // // // // // //           <StepIndicator current={step} />
// // // // // // //           {step === 0 && renderStep0()}
// // // // // // //           {step === 1 && renderStep1()}
// // // // // // //           {step === 2 && renderStep2()}
// // // // // // //           {step === 3 && renderStep3(true)}
// // // // // // //           {navButtons(true)}
// // // // // // //         </DialogContent>
// // // // // // //       </Dialog>

// // // // // // //       {/* Employee Table */}
// // // // // // //       <Card className="border-border/40 shadow-sm">
// // // // // // //         <CardHeader className="pb-3">
// // // // // // //           <div className="flex flex-col sm:flex-row gap-3">
// // // // // // //             <div className="relative flex-1">
// // // // // // //               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // // // // //               <Input className="pl-9" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
// // // // // // //             </div>
// // // // // // //             {filterBranches.length > 0 && (
// // // // // // //               <Select value={branchFilter} onValueChange={setBranchFilter}>
// // // // // // //                 <SelectTrigger className="w-full sm:w-[200px]">
// // // // // // //                   <Building2 className="w-4 h-4 mr-2" /><SelectValue placeholder="All Branches" />
// // // // // // //                 </SelectTrigger>
// // // // // // //                 <SelectContent>
// // // // // // //                   <SelectItem value="all">All Branches</SelectItem>
// // // // // // //                   {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// // // // // // //                 </SelectContent>
// // // // // // //               </Select>
// // // // // // //             )}
// // // // // // //           </div>
// // // // // // //         </CardHeader>
// // // // // // //         <CardContent>
// // // // // // //           {filtered.length > 0 ? (
// // // // // // //             <div className="space-y-4">
// // // // // // //               <div className="overflow-x-auto rounded-xl border border-border/40">
// // // // // // //                 <Table>
// // // // // // //                   <TableHeader>
// // // // // // //                     <TableRow className="bg-muted/30 hover:bg-muted/30">
// // // // // // //                       <TableHead>Employee</TableHead>
// // // // // // //                       <TableHead className="hidden md:table-cell">Position</TableHead>
// // // // // // //                       <TableHead className="hidden lg:table-cell">Branch</TableHead>
// // // // // // //                       <TableHead className="hidden lg:table-cell">Hire Date</TableHead>
// // // // // // //                       <TableHead>Status</TableHead>
// // // // // // //                       <TableHead className="text-right">Actions</TableHead>
// // // // // // //                     </TableRow>
// // // // // // //                   </TableHeader>
// // // // // // //                   <TableBody>
// // // // // // //                     {filtered.slice(0, displayedEmployees).map(emp => (
// // // // // // //                       <TableRow key={emp.employeeId} className="hover:bg-muted/20">
// // // // // // //                         <TableCell>
// // // // // // //                           <div className="flex items-center gap-3">
// // // // // // //                             <EmployeeAvatar
// // // // // // //                               profilePicture={emp.profilePicture}
// // // // // // //                               firstName={emp.firstName}
// // // // // // //                               lastName={emp.lastName}
// // // // // // //                             />
// // // // // // //                             <div>
// // // // // // //                               <p className="font-semibold text-sm">{emp.firstName} {emp.lastName}</p>
// // // // // // //                               <p className="text-xs text-muted-foreground">{emp.email}</p>
// // // // // // //                             </div>
// // // // // // //                           </div>
// // // // // // //                         </TableCell>
// // // // // // //                         <TableCell className="hidden md:table-cell">
// // // // // // //                           <p className="text-sm font-medium">{emp.jobTitle || "—"}</p>
// // // // // // //                           <p className="text-xs text-muted-foreground">{emp.department}</p>
// // // // // // //                         </TableCell>
// // // // // // //                         <TableCell className="hidden lg:table-cell">
// // // // // // //                           <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // // // //                             <Building2 className="w-3.5 h-3.5" />
// // // // // // //                             {getBranchName(emp.branchId)}
// // // // // // //                           </div>
// // // // // // //                         </TableCell>
// // // // // // //                         <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{emp.startDate ?? "—"}</TableCell>
// // // // // // //                         <TableCell><StatusBadge status={emp.status} /></TableCell>
// // // // // // //                         <TableCell className="text-right">
// // // // // // //                           <div className="flex items-center justify-end gap-1">
// // // // // // //                             <Button variant="ghost" size="sm" onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}>
// // // // // // //                               <Eye className="w-4 h-4" />
// // // // // // //                             </Button>
// // // // // // //                             {user?.role === "admin" && (
// // // // // // //                               <>
// // // // // // //                                 <Button variant="ghost" size="sm" onClick={() => openEditDialog(emp)} className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20">
// // // // // // //                                   <Edit2 className="w-4 h-4" />
// // // // // // //                                 </Button>
// // // // // // //                                 <Button variant="ghost" size="sm" onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
// // // // // // //                                   <Trash2 className="w-4 h-4" />
// // // // // // //                                 </Button>
// // // // // // //                               </>
// // // // // // //                             )}
// // // // // // //                           </div>
// // // // // // //                         </TableCell>
// // // // // // //                       </TableRow>
// // // // // // //                     ))}
// // // // // // //                   </TableBody>
// // // // // // //                 </Table>
// // // // // // //               </div>
// // // // // // //               {filtered.length > displayedEmployees && (
// // // // // // //                 <Button variant="outline" className="w-full" onClick={() => setDisplayedEmployees(n => n + 10)}>
// // // // // // //                   <ChevronDown className="w-4 h-4 mr-2" />Load More ({filtered.length - displayedEmployees} remaining)
// // // // // // //                 </Button>
// // // // // // //               )}
// // // // // // //             </div>
// // // // // // //           ) : (
// // // // // // //             <div className="text-center py-16">
// // // // // // //               <Users className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
// // // // // // //               <p className="text-muted-foreground font-medium">
// // // // // // //                 {search ? "No employees match your search" : "No employees yet"}
// // // // // // //               </p>
// // // // // // //               {!search && user?.role === "admin" && (
// // // // // // //                 <p className="text-sm text-muted-foreground/70 mt-1">Click <strong>Add Employee</strong> to register your first employee.</p>
// // // // // // //               )}
// // // // // // //             </div>
// // // // // // //           )}
// // // // // // //         </CardContent>
// // // // // // //       </Card>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default Employees;



// // // // // // // src/pages/Employees.tsx
// // // // // // import React, { useState, useEffect, useRef, useCallback } from "react";
// // // // // // import { Card, CardContent, CardHeader } from "@/components/ui/card";
// // // // // // import { Button } from "@/components/ui/button";
// // // // // // import { Input } from "@/components/ui/input";
// // // // // // import { Badge } from "@/components/ui/badge";
// // // // // // import { Label } from "@/components/ui/label";
// // // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // // import {
// // // // // //   Dialog, DialogContent, DialogHeader, DialogTitle,
// // // // // //   DialogTrigger, DialogDescription,
// // // // // // } from "@/components/ui/dialog";
// // // // // // import {
// // // // // //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // // // // // } from "@/components/ui/table";
// // // // // // import {
// // // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // // } from "@/components/ui/select";
// // // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // // import {
// // // // // //   Search, Plus, Filter, Users, Building2, DollarSign, ChevronDown,
// // // // // //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// // // // // //   UserCheck, UserX, Clock, Eye, Edit2, Save, X, Mail, UserPlus,
// // // // // //   ChevronLeft, ChevronRight,
// // // // // // } from "lucide-react";
// // // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // // // // // import branchService, { Branch } from "@/services/branchService";
// // // // // // import { useToast } from "@/hooks/use-toast";
// // // // // // import * as XLSX from 'xlsx';

// // // // // // // ─── Camera Component with File Upload ────────────────────────────────────────
// // // // // // type CameraStep = "idle" | "streaming" | "captured";
// // // // // // interface CameraCaptureProps {
// // // // // //   onCapture: (base64: string) => void;
// // // // // //   captured: string | null;
// // // // // //   onClear?: () => void;
// // // // // // }

// // // // // // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// // // // // //   const videoRef = useRef<HTMLVideoElement>(null);
// // // // // //   const canvasRef = useRef<HTMLCanvasElement>(null);
// // // // // //   const fileInputRef = useRef<HTMLInputElement>(null);
// // // // // //   const streamRef = useRef<MediaStream | null>(null);
// // // // // //   const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
// // // // // //   const [error, setError] = useState<string | null>(null);

// // // // // //   const stopCamera = useCallback(() => {
// // // // // //     streamRef.current?.getTracks().forEach(t => t.stop());
// // // // // //     streamRef.current = null;
// // // // // //     if (videoRef.current) videoRef.current.srcObject = null;
// // // // // //   }, []);

// // // // // //   const startCamera = async () => {
// // // // // //     setError(null);
// // // // // //     setStep("streaming");
// // // // // //     try {
// // // // // //       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
// // // // // //       streamRef.current = stream;
// // // // // //       if (videoRef.current) videoRef.current.srcObject = stream;
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { name?: string };
// // // // // //       setStep("idle");
// // // // // //       setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
// // // // // //     }
// // // // // //   };

// // // // // //   const takePicture = () => {
// // // // // //     if (!videoRef.current || !canvasRef.current) return;
// // // // // //     const video = videoRef.current;
// // // // // //     const canvas = canvasRef.current;
// // // // // //     const ctx = canvas.getContext("2d");
// // // // // //     if (!ctx) return;
// // // // // //     const size = 400;
// // // // // //     canvas.width = canvas.height = size;
// // // // // //     const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
// // // // // //     const crop = Math.min(vw, vh);
// // // // // //     ctx.save();
// // // // // //     ctx.scale(-1, 1);
// // // // // //     ctx.drawImage(video, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
// // // // // //     ctx.restore();
// // // // // //     onCapture(canvas.toDataURL("image/jpeg", 0.85));
// // // // // //     stopCamera();
// // // // // //     setStep("captured");
// // // // // //   };

// // // // // //   const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
// // // // // //     const file = event.target.files?.[0];
// // // // // //     if (!file) return;

// // // // // //     const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
// // // // // //     if (!allowedTypes.includes(file.type)) {
// // // // // //       setError("Please upload a valid image file (JPEG, PNG, or WEBP)");
// // // // // //       return;
// // // // // //     }

// // // // // //     const maxSize = 5 * 1024 * 1024;
// // // // // //     if (file.size > maxSize) {
// // // // // //       setError("Image size must be less than 5MB");
// // // // // //       return;
// // // // // //     }

// // // // // //     const reader = new FileReader();
// // // // // //     reader.onload = (e) => {
// // // // // //       const base64 = e.target?.result as string;
// // // // // //       onCapture(base64);
// // // // // //       setStep("captured");
// // // // // //       setError(null);
// // // // // //       if (fileInputRef.current) fileInputRef.current.value = '';
// // // // // //     };
// // // // // //     reader.onerror = () => {
// // // // // //       setError("Failed to read file. Please try again.");
// // // // // //     };
// // // // // //     reader.readAsDataURL(file);
// // // // // //   };

// // // // // //   const retake = async () => {
// // // // // //     onCapture("");
// // // // // //     setStep("streaming");
// // // // // //     setError(null);
// // // // // //     try {
// // // // // //       const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
// // // // // //       streamRef.current = stream;
// // // // // //       if (videoRef.current) videoRef.current.srcObject = stream;
// // // // // //     } catch { setStep("idle"); setError("Camera unavailable."); }
// // // // // //   };

// // // // // //   const clearImage = () => {
// // // // // //     onCapture("");
// // // // // //     setStep("idle");
// // // // // //     setError(null);
// // // // // //     if (onClear) onClear();
// // // // // //   };

// // // // // //   useEffect(() => () => stopCamera(), [stopCamera]);
// // // // // //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// // // // // //   return (
// // // // // //     <div className="space-y-3">
// // // // // //       {error && (
// // // // // //         <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive flex items-start gap-2">
// // // // // //           <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}
// // // // // //         </div>
// // // // // //       )}
      
// // // // // //       {step === "idle" && (
// // // // // //         <div className="flex flex-col gap-2">
// // // // // //           <div className="flex gap-2">
// // // // // //             <Button variant="outline" onClick={startCamera} className="flex-1 py-6 border-dashed">
// // // // // //               <Camera className="w-4 h-4 mr-2" />Take Photo
// // // // // //             </Button>
// // // // // //             <Button 
// // // // // //               variant="outline" 
// // // // // //               onClick={() => fileInputRef.current?.click()} 
// // // // // //               className="flex-1 py-6 border-dashed"
// // // // // //             >
// // // // // //               <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// // // // // //               </svg>
// // // // // //               Upload Photo
// // // // // //             </Button>
// // // // // //           </div>
// // // // // //           <input
// // // // // //             ref={fileInputRef}
// // // // // //             type="file"
// // // // // //             accept="image/jpeg,image/jpg,image/png,image/webp"
// // // // // //             onChange={handleFileUpload}
// // // // // //             className="hidden"
// // // // // //           />
// // // // // //           <p className="text-xs text-muted-foreground text-center">
// // // // // //             Upload JPG, PNG or WEBP (max 5MB)
// // // // // //           </p>
// // // // // //         </div>
// // // // // //       )}
      
// // // // // //       {step === "streaming" && (
// // // // // //         <div className="space-y-3">
// // // // // //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[320px] mx-auto">
// // // // // //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// // // // // //             <canvas ref={canvasRef} className="hidden" />
// // // // // //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
// // // // // //               <div className="w-44 h-44 rounded-full border-4 border-white/60" />
// // // // // //             </div>
// // // // // //           </div>
// // // // // //           <div className="flex gap-2 justify-center max-w-[320px] mx-auto">
// // // // // //             <Button onClick={takePicture} className="flex-1"><Camera className="w-4 h-4 mr-2" />Capture</Button>
// // // // // //             <Button variant="outline" onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1">Cancel</Button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       )}
      
// // // // // //       {step === "captured" && captured && (
// // // // // //         <div className="flex flex-col items-center gap-3">
// // // // // //           <div className="relative">
// // // // // //             <img src={captured} alt="Employee" className="w-28 h-28 rounded-full object-cover border-4 border-primary shadow-lg" />
// // // // // //             <div className="absolute -bottom-2 -right-2 bg-emerald-500 rounded-full p-1">
// // // // // //               <CheckCircle2 className="w-4 h-4 text-white" />
// // // // // //             </div>
// // // // // //           </div>
// // // // // //           <div className="flex gap-2">
// // // // // //             <Button variant="outline" size="sm" onClick={retake}>
// // // // // //               <RefreshCw className="w-3.5 h-3.5 mr-2" />Retake with Camera
// // // // // //             </Button>
// // // // // //             <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
// // // // // //               <svg className="w-3.5 h-3.5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
// // // // // //               </svg>
// // // // // //               Upload Different
// // // // // //             </Button>
// // // // // //             <Button variant="ghost" size="sm" onClick={clearImage}>
// // // // // //               <X className="w-3.5 h-3.5 mr-2" />Remove
// // // // // //             </Button>
// // // // // //           </div>
// // // // // //           <input
// // // // // //             ref={fileInputRef}
// // // // // //             type="file"
// // // // // //             accept="image/jpeg,image/jpg,image/png,image/webp"
// // // // // //             onChange={handleFileUpload}
// // // // // //             className="hidden"
// // // // // //           />
// // // // // //         </div>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Step Indicator ───────────────────────────────────────────────────────────
// // // // // // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
// // // // // // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// // // // // //   <div className="flex items-center justify-between mb-6">
// // // // // //     {STEPS.map((label, i) => (
// // // // // //       <React.Fragment key={label}>
// // // // // //         <div className="flex flex-col items-center gap-1">
// // // // // //           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all
// // // // // //             ${i < current ? "bg-emerald-500 text-white" : i === current ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
// // // // // //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// // // // // //           </div>
// // // // // //           <span className={`text-xs hidden sm:block ${i <= current ? "text-foreground font-medium" : "text-muted-foreground"}`}>{label}</span>
// // // // // //         </div>
// // // // // //         {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mt-[-12px] ${i < current ? "bg-emerald-500" : "bg-muted"}`} />}
// // // // // //       </React.Fragment>
// // // // // //     ))}
// // // // // //   </div>
// // // // // // );

// // // // // // // ─── Status Badge ─────────────────────────────────────────────────────────────
// // // // // // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// // // // // //   const styles: Record<string, string> = {
// // // // // //     Active:     "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
// // // // // //     Inactive:   "bg-slate-100 text-slate-600",
// // // // // //     "On Leave": "bg-amber-100 text-amber-700",
// // // // // //     Terminated: "bg-red-100 text-red-700",
// // // // // //   };
// // // // // //   const icons: Record<string, React.ReactNode> = {
// // // // // //     Active:     <CheckCircle2 className="w-3 h-3 mr-1" />,
// // // // // //     Inactive:   <UserX className="w-3 h-3 mr-1" />,
// // // // // //     "On Leave": <Clock className="w-3 h-3 mr-1" />,
// // // // // //     Terminated: <AlertCircle className="w-3 h-3 mr-1" />,
// // // // // //   };
// // // // // //   return (
// // // // // //     <Badge className={`${styles[status] || styles.Active} flex items-center border-0`}>
// // // // // //       {icons[status] ?? icons.Active}{status}
// // // // // //     </Badge>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Employee Avatar Helper ───────────────────────────────────────────────────
// // // // // // const EmployeeAvatar: React.FC<{
// // // // // //   profilePicture?: string | null;
// // // // // //   firstName?: string;
// // // // // //   lastName?: string;
// // // // // //   className?: string;
// // // // // //   fallbackClassName?: string;
// // // // // // }> = ({ profilePicture, firstName, lastName, className = "w-9 h-9 border border-border/50", fallbackClassName }) => {
// // // // // //   const src = profilePicture
// // // // // //     ? profilePicture.startsWith("data:")
// // // // // //       ? profilePicture
// // // // // //       : `data:image/jpeg;base64,${profilePicture}`
// // // // // //     : null;

// // // // // //   return (
// // // // // //     <Avatar className={className}>
// // // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // // //       <AvatarFallback className={fallbackClassName ?? "bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-xs font-semibold"}>
// // // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // // //       </AvatarFallback>
// // // // // //     </Avatar>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Pagination Component ─────────────────────────────────────────────────────
// // // // // // interface PaginationProps {
// // // // // //   currentPage: number;
// // // // // //   totalPages: number;
// // // // // //   pageSize: number;
// // // // // //   totalItems: number;
// // // // // //   onPageChange: (page: number) => void;
// // // // // //   onPageSizeChange: (size: number) => void;
// // // // // // }

// // // // // // const Pagination: React.FC<PaginationProps> = ({
// // // // // //   currentPage,
// // // // // //   totalPages,
// // // // // //   pageSize,
// // // // // //   totalItems,
// // // // // //   onPageChange,
// // // // // //   onPageSizeChange,
// // // // // // }) => {
// // // // // //   const getPageNumbers = () => {
// // // // // //     const pages: (number | string)[] = [];
// // // // // //     const maxVisible = 5;
    
// // // // // //     if (totalPages <= maxVisible) {
// // // // // //       for (let i = 1; i <= totalPages; i++) pages.push(i);
// // // // // //     } else {
// // // // // //       if (currentPage <= 3) {
// // // // // //         for (let i = 1; i <= 4; i++) pages.push(i);
// // // // // //         pages.push('...');
// // // // // //         pages.push(totalPages);
// // // // // //       } else if (currentPage >= totalPages - 2) {
// // // // // //         pages.push(1);
// // // // // //         pages.push('...');
// // // // // //         for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
// // // // // //       } else {
// // // // // //         pages.push(1);
// // // // // //         pages.push('...');
// // // // // //         for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
// // // // // //         pages.push('...');
// // // // // //         pages.push(totalPages);
// // // // // //       }
// // // // // //     }
// // // // // //     return pages;
// // // // // //   };

// // // // // //   const startItem = (currentPage - 1) * pageSize + 1;
// // // // // //   const endItem = Math.min(currentPage * pageSize, totalItems);

// // // // // //   return (
// // // // // //     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t">
// // // // // //       <div className="flex items-center gap-2 text-sm text-muted-foreground">
// // // // // //         <span>Show</span>
// // // // // //         <Select value={pageSize.toString()} onValueChange={(v) => onPageSizeChange(Number(v))}>
// // // // // //           <SelectTrigger className="w-[70px] h-8">
// // // // // //             <SelectValue />
// // // // // //           </SelectTrigger>
// // // // // //           <SelectContent>
// // // // // //             {[5, 10, 20, 50, 100].map(size => (
// // // // // //               <SelectItem key={size} value={size.toString()}>{size}</SelectItem>
// // // // // //             ))}
// // // // // //           </SelectContent>
// // // // // //         </Select>
// // // // // //         <span>entries</span>
// // // // // //         <span className="hidden sm:inline ml-4">
// // // // // //           Showing {startItem} to {endItem} of {totalItems} results
// // // // // //         </span>
// // // // // //       </div>
      
// // // // // //       <div className="flex items-center gap-1">
// // // // // //         <Button
// // // // // //           variant="outline"
// // // // // //           size="sm"
// // // // // //           onClick={() => onPageChange(currentPage - 1)}
// // // // // //           disabled={currentPage === 1}
// // // // // //           className="h-8 w-8 p-0"
// // // // // //         >
// // // // // //           <ChevronLeft className="h-4 w-4" />
// // // // // //         </Button>
        
// // // // // //         {getPageNumbers().map((page, idx) => (
// // // // // //           <React.Fragment key={idx}>
// // // // // //             {typeof page === 'number' ? (
// // // // // //               <Button
// // // // // //                 variant={currentPage === page ? "default" : "outline"}
// // // // // //                 size="sm"
// // // // // //                 onClick={() => onPageChange(page)}
// // // // // //                 className={`h-8 w-8 p-0 ${currentPage === page ? 'bg-teal-600 hover:bg-teal-500' : ''}`}
// // // // // //               >
// // // // // //                 {page}
// // // // // //               </Button>
// // // // // //             ) : (
// // // // // //               <span className="px-2 text-muted-foreground">...</span>
// // // // // //             )}
// // // // // //           </React.Fragment>
// // // // // //         ))}
        
// // // // // //         <Button
// // // // // //           variant="outline"
// // // // // //           size="sm"
// // // // // //           onClick={() => onPageChange(currentPage + 1)}
// // // // // //           disabled={currentPage === totalPages}
// // // // // //           className="h-8 w-8 p-0"
// // // // // //         >
// // // // // //           <ChevronRight className="h-4 w-4" />
// // // // // //         </Button>
// // // // // //       </div>
      
// // // // // //       <div className="text-sm text-muted-foreground sm:hidden">
// // // // // //         Page {currentPage} of {totalPages}
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // // ─── Fallback Branches Data ───────────────────────────────────────────────────
// // // // // // const FALLBACK_BRANCHES: Branch[] = [
// // // // // //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // // // // //   { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // // // // //   { branchId: 30005, branchName: "Nyanza–Kicukiro", branchCode: "KGL-003", location: "Kigali City", status: "Active" },
// // // // // //   { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // // // // //   { branchId: 30006, branchName: "Gicumbi", branchCode: "NOR-002", location: "Northern Province", status: "Active" },
// // // // // //   { branchId: 30007, branchName: "Base", branchCode: "NOR-003", location: "Northern Province", status: "Active" },
// // // // // //   { branchId: 30008, branchName: "Mukamira", branchCode: "NOR-004", location: "Northern Province", status: "Active" },
// // // // // //   { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
// // // // // //   { branchId: 30009, branchName: "Karongi", branchCode: "WST-002", location: "Western Province", status: "Active" },
// // // // // //   { branchId: 30010, branchName: "Ngororero", branchCode: "WST-003", location: "Western Province", status: "Active" },
// // // // // //   { branchId: 30011, branchName: "Rusizi", branchCode: "WST-004", location: "Western Province", status: "Active" },
// // // // // //   { branchId: 30012, branchName: "Nyamasheke", branchCode: "WST-005", location: "Western Province", status: "Active" },
// // // // // //   { branchId: 30013, branchName: "Muhanga", branchCode: "STH-001", location: "Southern Province", status: "Active" },
// // // // // //   { branchId: 30014, branchName: "Ruhango", branchCode: "STH-002", location: "Southern Province", status: "Active" },
// // // // // //   { branchId: 30015, branchName: "Nyanza", branchCode: "STH-003", location: "Southern Province", status: "Active" },
// // // // // //   { branchId: 30016, branchName: "Huye", branchCode: "STH-004", location: "Southern Province", status: "Active" },
// // // // // //   { branchId: 30017, branchName: "Nyamagabe", branchCode: "STH-005", location: "Southern Province", status: "Active" },
// // // // // //   { branchId: 30018, branchName: "Kamembe", branchCode: "STH-006", location: "Southern Province", status: "Active" },
// // // // // //   { branchId: 30019, branchName: "Rwamagana", branchCode: "EST-001", location: "Eastern Province", status: "Active" },
// // // // // //   { branchId: 30020, branchName: "Kayonza", branchCode: "EST-002", location: "Eastern Province", status: "Active" },
// // // // // //   { branchId: 30021, branchName: "Kagitumba", branchCode: "EST-003", location: "Eastern Province", status: "Active" },
// // // // // //   { branchId: 30022, branchName: "Nyagatare", branchCode: "EST-004", location: "Eastern Province", status: "Active" },
// // // // // //   { branchId: 30023, branchName: "Rusumo", branchCode: "EST-005", location: "Eastern Province", status: "Active" },
// // // // // // ];

// // // // // // // ─── Empty Form ───────────────────────────────────────────────────────────────
// // // // // // const emptyForm = {
// // // // // //   firstName: "", lastName: "", middleName: "",
// // // // // //   email: "", phoneNumber1: "", phoneNumber2: "",
// // // // // //   gender: "", dateOfBirth: "",
// // // // // //   jobTitle: "", department: "", employmentType: "", startDate: "",
// // // // // //   branchId: "",
// // // // // //   basicSalary: "", allowances: "", deductions: "",
// // // // // //   nationalId: "", employeeCode: "",
// // // // // //   profilePicture: "",
// // // // // //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// // // // // //   residentialAddress: "", cityOfResidence: "",
// // // // // // };
// // // // // // type FormState = typeof emptyForm;

// // // // // // // ─── Main Component ───────────────────────────────────────────────────────────
// // // // // // const Employees = () => {
// // // // // //   const { user } = useAuth();
// // // // // //   const { toast } = useToast();
// // // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // // //   const [branches, setBranches] = useState<Branch[]>(FALLBACK_BRANCHES);
// // // // // //   const [search, setSearch] = useState("");
// // // // // //   const [branchFilter, setBranchFilter] = useState("all");
// // // // // //   const [loading, setLoading] = useState(true);
  
// // // // // //   // Pagination state
// // // // // //   const [currentPage, setCurrentPage] = useState(1);
// // // // // //   const [pageSize, setPageSize] = useState(10);
  
// // // // // //   const [stats, setStats] = useState({ total: 0, active: 0, onLeave: 0 });
// // // // // //   const [isAddDialogOpen,    setIsAddDialogOpen]    = useState(false);
// // // // // //   const [isEditDialogOpen,   setIsEditDialogOpen]   = useState(false);
// // // // // //   const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
// // // // // //   const [isViewDialogOpen,   setIsViewDialogOpen]   = useState(false);
// // // // // //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// // // // // //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// // // // // //   const [step, setStep]       = useState(0);
// // // // // //   const [form, setForm]       = useState<FormState>({ ...emptyForm });
// // // // // //   const [submitting, setSubmitting] = useState(false);
// // // // // //   const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });

// // // // // //   // Announcement state
// // // // // //   const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
// // // // // //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// // // // // //   const [sendingAnn, setSendingAnn] = useState(false);

// // // // // //   // Excel Import state
// // // // // //   const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
// // // // // //   const [importing, setImporting] = useState(false);
// // // // // //   const [importPreview, setImportPreview] = useState<any[]>([]);
// // // // // //   const [importErrors, setImportErrors] = useState<string[]>([]);

// // // // // //   // Fetch employees
// // // // // //   const fetchEmployees = async () => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       const data = await employeeService.getAllEmployees();
// // // // // //       setEmployees(data);
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setLoading(false); }
// // // // // //   };

// // // // // //   // Fetch branches with fallback
// // // // // //   const fetchBranches = async () => {
// // // // // //     try {
// // // // // //       const data = await branchService.getAllBranches();
// // // // // //       if (data && data.length > 0) {
// // // // // //         setBranches(data);
// // // // // //         console.log("Branches loaded from API:", data.length);
// // // // // //       } else {
// // // // // //         setBranches(FALLBACK_BRANCHES);
// // // // // //         console.log("Using fallback branches");
// // // // // //       }
// // // // // //     } catch (err) {
// // // // // //       console.error("Error fetching branches, using fallback:", err);
// // // // // //       setBranches(FALLBACK_BRANCHES);
// // // // // //     }
// // // // // //   };

// // // // // //   const fetchStats = async () => {
// // // // // //     try { setStats(await employeeService.getEmployeeCounts()); } catch { /* silent */ }
// // // // // //   };

// // // // // //   useEffect(() => { 
// // // // // //     fetchEmployees(); 
// // // // // //     fetchStats(); 
// // // // // //     fetchBranches(); 
// // // // // //   }, []);

// // // // // //   // Reset to first page when search or filter changes
// // // // // //   useEffect(() => {
// // // // // //     setCurrentPage(1);
// // // // // //   }, [search, branchFilter]);

// // // // // //   const setField  = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(f => ({ ...f, [field]: e.target.value }));
// // // // // //   const setSelect = (field: keyof FormState) => (value: string) => setForm(f => ({ ...f, [field]: value }));
// // // // // //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// // // // // //   const handleNextStep = () => {
// // // // // //     if (step === 0) {
// // // // // //       for (const [fail, msg] of [
// // // // // //         [!form.firstName, "First name required"], [!form.lastName, "Last name required"],
// // // // // //         [!form.email, "Email required"], [!form.phoneNumber1, "Phone required"],
// // // // // //         [!form.gender, "Gender required"], [!form.dateOfBirth, "Date of birth required"],
// // // // // //       ] as [boolean, string][]) {
// // // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // // //       }
// // // // // //     }
// // // // // //     if (step === 1) {
// // // // // //       for (const [fail, msg] of [
// // // // // //         [!form.jobTitle, "Job title required"], [!form.department, "Department required"],
// // // // // //         [!form.employmentType, "Employment type required"], [!form.startDate, "Start date required"],
// // // // // //         [!form.branchId, "Branch required"],
// // // // // //       ] as [boolean, string][]) {
// // // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // // //       }
// // // // // //     }
// // // // // //     if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
// // // // // //     setStep(s => s + 1);
// // // // // //   };

// // // // // //   const handleCreateEmployee = async () => {
// // // // // //     setSubmitting(true);
// // // // // //     try {
// // // // // //       const payload: CreateEmployeeRequest = {
// // // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // // //         middleName: form.middleName?.trim() || undefined,
// // // // // //         email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
// // // // // //         phoneNumber2: form.phoneNumber2?.trim() || undefined,
// // // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // // //         basicSalary: Number(form.basicSalary),
// // // // // //         allowances: form.allowances ? Number(form.allowances) : undefined,
// // // // // //         deductions: form.deductions ? Number(form.deductions) : undefined,
// // // // // //         nationalId: form.nationalId?.trim() || undefined,
// // // // // //         employeeCode: form.employeeCode?.trim() || undefined,
// // // // // //         profilePicture: form.profilePicture || undefined,
// // // // // //         nextOfKinName: form.nextOfKinName?.trim() || undefined,
// // // // // //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// // // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
// // // // // //         residentialAddress: form.residentialAddress?.trim() || undefined,
// // // // // //         cityOfResidence: form.cityOfResidence?.trim() || undefined,
// // // // // //       };
// // // // // //       await employeeService.createEmployee(payload);
// // // // // //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// // // // // //       setIsAddDialogOpen(false);
// // // // // //       resetForm();
// // // // // //       await fetchEmployees();
// // // // // //       await fetchStats();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message || "Failed to create employee", variant: "destructive" });
// // // // // //     } finally { setSubmitting(false); }
// // // // // //   };

// // // // // //   const handleEditEmployee = async () => {
// // // // // //     if (!editingEmployee) return;
// // // // // //     setSubmitting(true);
// // // // // //     try {
// // // // // //       const updateData: Partial<Employee> = {
// // // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // // //         middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
// // // // // //         phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
// // // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // // //         basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
// // // // // //         nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
// // // // // //         profilePicture: form.profilePicture || undefined,
// // // // // //         nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
// // // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
// // // // // //         cityOfResidence: form.cityOfResidence?.trim(),
// // // // // //       };
      
// // // // // //       await employeeService.updateEmployee(editingEmployee.employeeId, updateData);
      
// // // // // //       if (form.branchId) {
// // // // // //         try {
// // // // // //           const { default: branchServiceModule } = await import("@/services/branchService");
// // // // // //           await branchServiceModule.assignEmployeeToBranch(Number(form.branchId), editingEmployee.employeeId);
// // // // // //         } catch (branchErr) {
// // // // // //           console.log("Branch assignment via API failed, but employee updated");
// // // // // //         }
// // // // // //       }
      
// // // // // //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} has been updated.` });
// // // // // //       setIsEditDialogOpen(false);
// // // // // //       resetForm(); setEditingEmployee(null);
// // // // // //       await fetchEmployees(); await fetchStats();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message || "Failed to update", variant: "destructive" });
// // // // // //     } finally { setSubmitting(false); }
// // // // // //   };

// // // // // //   const openEditDialog = (emp: Employee) => {
// // // // // //     setEditingEmployee(emp);
// // // // // //     setForm({
// // // // // //       firstName: emp.firstName || "", lastName: emp.lastName || "",
// // // // // //       middleName: emp.middleName || "", email: emp.email || "",
// // // // // //       phoneNumber1: emp.phoneNumber1 || "", phoneNumber2: emp.phoneNumber2 || "",
// // // // // //       gender: emp.gender || "", dateOfBirth: emp.dateOfBirth || "",
// // // // // //       jobTitle: emp.jobTitle || "", department: emp.department || "",
// // // // // //       employmentType: emp.employmentType || "", startDate: emp.startDate || "",
// // // // // //       branchId: emp.branchId ? String(emp.branchId) : "",
// // // // // //       basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
// // // // // //       allowances: emp.allowances ? String(emp.allowances) : "",
// // // // // //       deductions: emp.deductions ? String(emp.deductions) : "",
// // // // // //       nationalId: emp.nationalId || "", employeeCode: emp.employeeCode || "",
// // // // // //       profilePicture: emp.profilePicture || "",
// // // // // //       nextOfKinName: emp.nextOfKinName || "", nextOfKinRelationship: emp.nextOfKinRelationship || "",
// // // // // //       nextOfKinPhone: emp.nextOfKinPhone || "", residentialAddress: emp.residentialAddress || "",
// // // // // //       cityOfResidence: emp.cityOfResidence || "",
// // // // // //     });
// // // // // //     setStep(0); setIsEditDialogOpen(true);
// // // // // //   };

// // // // // //   const handleDeleteEmployee = async (id: number, name: string) => {
// // // // // //     if (!window.confirm(`Delete ${name}?`)) return;
// // // // // //     try {
// // // // // //       await employeeService.deleteEmployee(id);
// // // // // //       toast({ title: "Deleted", description: `${name} removed.` });
// // // // // //       await fetchEmployees(); await fetchStats();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     }
// // // // // //   };

// // // // // //   const handleRecordSalary = async () => {
// // // // // //     if (!salaryForm.employeeId || !salaryForm.basicSalary) {
// // // // // //       toast({ title: "Required", description: "Select employee and enter salary", variant: "destructive" }); return;
// // // // // //     }
// // // // // //     setSubmitting(true);
// // // // // //     try {
// // // // // //       await employeeService.updateEmployee(Number(salaryForm.employeeId), {
// // // // // //         basicSalary: Number(salaryForm.basicSalary),
// // // // // //         deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined,
// // // // // //       });
// // // // // //       toast({ title: "Salary updated!" });
// // // // // //       setIsSalaryDialogOpen(false);
// // // // // //       setSalaryForm({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// // // // // //       await fetchEmployees();
// // // // // //     } catch (err: unknown) {
// // // // // //       const e = err as { message?: string };
// // // // // //       toast({ title: "Error", description: e.message, variant: "destructive" });
// // // // // //     } finally { setSubmitting(false); }
// // // // // //   };

// // // // // //   const handleBroadcast = async () => {
// // // // // //     if (!announcement.subject.trim() || !announcement.message.trim()) {
// // // // // //       toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return;
// // // // // //     }
// // // // // //     setSendingAnn(true);
// // // // // //     try {
// // // // // //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// // // // // //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// // // // // //       if (result.success && result.data) {
// // // // // //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// // // // // //         setIsAnnouncementOpen(false);
// // // // // //         setAnnouncement({ subject: "", message: "" });
// // // // // //       } else {
// // // // // //         toast({ title: "Error", description: result.error, variant: "destructive" });
// // // // // //       }
// // // // // //     } finally { setSendingAnn(false); }
// // // // // //   };

// // // // // //   // Excel Import Functions
// // // // // //   const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
// // // // // //     const file = event.target.files?.[0];
// // // // // //     if (!file) return;

// // // // // //     setImporting(true);
// // // // // //     setImportErrors([]);
// // // // // //     setImportPreview([]);

// // // // // //     try {
// // // // // //       const data = await file.arrayBuffer();
// // // // // //       const workbook = XLSX.read(data);
// // // // // //       const worksheet = workbook.Sheets[workbook.SheetNames[0]];
// // // // // //       const jsonData = XLSX.utils.sheet_to_json(worksheet);

// // // // // //       if (jsonData.length === 0) {
// // // // // //         setImportErrors(['The Excel file is empty']);
// // // // // //         setImporting(false);
// // // // // //         return;
// // // // // //       }

// // // // // //       const mappedEmployees = jsonData.map((row: any, index: number) => {
// // // // // //         const errors: string[] = [];
        
// // // // // //         const firstName = row['First Name'] || row['FirstName'] || row['first_name'] || '';
// // // // // //         const lastName = row['Last Name'] || row['LastName'] || row['last_name'] || '';
// // // // // //         const email = row['Email'] || row['email'] || '';
// // // // // //         const phoneNumber1 = row['Phone'] || row['Phone Number'] || row['phone'] || row['phoneNumber1'] || '';
// // // // // //         const gender = row['Gender'] || row['gender'] || '';
// // // // // //         const dateOfBirth = row['Date of Birth'] || row['DOB'] || row['dateOfBirth'] || '';
// // // // // //         const jobTitle = row['Job Title'] || row['jobTitle'] || '';
// // // // // //         const department = row['Department'] || row['department'] || '';
// // // // // //         const employmentType = row['Employment Type'] || row['employmentType'] || 'Full-time';
// // // // // //         const startDate = row['Start Date'] || row['Hire Date'] || row['startDate'] || '';
// // // // // //         const branchName = row['Branch'] || row['branch'] || row['Branch Name'] || '';
// // // // // //         const basicSalary = row['Basic Salary'] || row['Salary'] || row['basicSalary'] || 0;
        
// // // // // //         if (!firstName) errors.push(`Row ${index + 2}: First Name is required`);
// // // // // //         if (!lastName) errors.push(`Row ${index + 2}: Last Name is required`);
// // // // // //         if (!email) errors.push(`Row ${index + 2}: Email is required`);
// // // // // //         if (!phoneNumber1) errors.push(`Row ${index + 2}: Phone Number is required`);
// // // // // //         if (!gender) errors.push(`Row ${index + 2}: Gender is required`);
// // // // // //         if (!dateOfBirth) errors.push(`Row ${index + 2}: Date of Birth is required`);
// // // // // //         if (!jobTitle) errors.push(`Row ${index + 2}: Job Title is required`);
// // // // // //         if (!department) errors.push(`Row ${index + 2}: Department is required`);
// // // // // //         if (!startDate) errors.push(`Row ${index + 2}: Start Date is required`);
        
// // // // // //         let branchId: number | undefined = undefined;
// // // // // //         if (branchName) {
// // // // // //           const matchedBranch = branches.find(b => 
// // // // // //             b.branchName.toLowerCase().includes(branchName.toLowerCase()) ||
// // // // // //             branchName.toLowerCase().includes(b.branchName.toLowerCase())
// // // // // //           );
// // // // // //           if (matchedBranch) {
// // // // // //             branchId = matchedBranch.branchId;
// // // // // //           } else {
// // // // // //             errors.push(`Row ${index + 2}: Branch "${branchName}" not found`);
// // // // // //           }
// // // // // //         }
        
// // // // // //         return {
// // // // // //           rowNumber: index + 2,
// // // // // //           firstName, lastName, middleName: row['Middle Name'] || row['middleName'] || '',
// // // // // //           email: email.toLowerCase(), phoneNumber1,
// // // // // //           phoneNumber2: row['Phone 2'] || row['Alternate Phone'] || row['phoneNumber2'] || '',
// // // // // //           gender: gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase(),
// // // // // //           dateOfBirth, jobTitle, department,
// // // // // //           employmentType: employmentType.charAt(0).toUpperCase() + employmentType.slice(1).toLowerCase(),
// // // // // //           startDate, branchId, basicSalary: Number(basicSalary) || 0,
// // // // // //           allowances: Number(row['Allowances'] || row['allowances'] || 0),
// // // // // //           deductions: Number(row['Deductions'] || row['deductions'] || 0),
// // // // // //           nationalId: row['National ID'] || row['NationalId'] || row['nationalId'] || '',
// // // // // //           employeeCode: row['Employee Code'] || row['employeeCode'] || '',
// // // // // //           nextOfKinName: row['Next of Kin'] || row['nextOfKinName'] || '',
// // // // // //           nextOfKinRelationship: row['Relationship'] || row['nextOfKinRelationship'] || '',
// // // // // //           nextOfKinPhone: row['Emergency Phone'] || row['nextOfKinPhone'] || '',
// // // // // //           residentialAddress: row['Address'] || row['residentialAddress'] || '',
// // // // // //           cityOfResidence: row['City'] || row['cityOfResidence'] || '',
// // // // // //           errors
// // // // // //         };
// // // // // //       });
      
// // // // // //       const validEmployees = mappedEmployees.filter(emp => emp.errors.length === 0);
// // // // // //       const allErrors = mappedEmployees.flatMap(emp => emp.errors);
      
// // // // // //       setImportPreview(validEmployees);
// // // // // //       setImportErrors(allErrors);
      
// // // // // //       if (validEmployees.length === 0 && allErrors.length > 0) {
// // // // // //         toast({ 
// // // // // //           title: "Import Validation Failed", 
// // // // // //           description: `Found ${allErrors.length} error(s). Please fix and try again.`,
// // // // // //           variant: "destructive" 
// // // // // //         });
// // // // // //       } else {
// // // // // //         toast({ 
// // // // // //           title: "File Loaded", 
// // // // // //           description: `Found ${validEmployees.length} valid records to import. ${allErrors.length} error(s) found.`
// // // // // //         });
// // // // // //       }
// // // // // //     } catch (error) {
// // // // // //       console.error('Error parsing Excel file:', error);
// // // // // //       setImportErrors(['Failed to parse the Excel file. Please check the format.']);
// // // // // //       toast({ title: "Import Failed", description: "Could not read the Excel file.", variant: "destructive" });
// // // // // //     } finally {
// // // // // //       setImporting(false);
// // // // // //     }
// // // // // //   };

// // // // // //   const executeImport = async () => {
// // // // // //     if (importPreview.length === 0) {
// // // // // //       toast({ title: "No Data", description: "No valid employees to import.", variant: "destructive" });
// // // // // //       return;
// // // // // //     }
    
// // // // // //     setImporting(true);
// // // // // //     let successCount = 0;
// // // // // //     let failCount = 0;
    
// // // // // //     for (const emp of importPreview) {
// // // // // //       try {
// // // // // //         const payload: CreateEmployeeRequest = {
// // // // // //           firstName: emp.firstName, lastName: emp.lastName,
// // // // // //           middleName: emp.middleName || undefined,
// // // // // //           email: emp.email, phoneNumber1: emp.phoneNumber1,
// // // // // //           phoneNumber2: emp.phoneNumber2 || undefined,
// // // // // //           gender: emp.gender, dateOfBirth: emp.dateOfBirth,
// // // // // //           jobTitle: emp.jobTitle, department: emp.department,
// // // // // //           employmentType: emp.employmentType, startDate: emp.startDate,
// // // // // //           branchId: emp.branchId,
// // // // // //           basicSalary: Number(emp.basicSalary),
// // // // // //           allowances: emp.allowances ? Number(emp.allowances) : undefined,
// // // // // //           deductions: emp.deductions ? Number(emp.deductions) : undefined,
// // // // // //           nationalId: emp.nationalId || undefined,
// // // // // //           employeeCode: emp.employeeCode || undefined,
// // // // // //           nextOfKinName: emp.nextOfKinName || undefined,
// // // // // //           nextOfKinRelationship: emp.nextOfKinRelationship || undefined,
// // // // // //           nextOfKinPhone: emp.nextOfKinPhone || undefined,
// // // // // //           residentialAddress: emp.residentialAddress || undefined,
// // // // // //           cityOfResidence: emp.cityOfResidence || undefined,
// // // // // //         };
        
// // // // // //         await employeeService.createEmployee(payload);
// // // // // //         successCount++;
// // // // // //       } catch (err) {
// // // // // //         failCount++;
// // // // // //       }
// // // // // //     }
    
// // // // // //     toast({ 
// // // // // //       title: "Import Complete", 
// // // // // //       description: `Successfully imported ${successCount} employees. Failed: ${failCount}`,
// // // // // //       variant: failCount > 0 ? "destructive" : "default"
// // // // // //     });
    
// // // // // //     setIsImportDialogOpen(false);
// // // // // //     setImportPreview([]);
// // // // // //     setImportErrors([]);
// // // // // //     await fetchEmployees();
// // // // // //     await fetchStats();
// // // // // //   };

// // // // // //   // Get branch name by ID
// // // // // //   const getBranchName = (branchId?: number) => {
// // // // // //     if (!branchId) return "Not Assigned";
// // // // // //     const branch = branches.find(b => b.branchId === branchId);
// // // // // //     return branch?.branchName || "Unknown Branch";
// // // // // //   };

// // // // // //   // Filter employees
// // // // // //   const filtered = employees.filter(e => {
// // // // // //     const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
// // // // // //     const branchName = getBranchName(e.branchId).toLowerCase();
// // // // // //     return (
// // // // // //       (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// // // // // //       (branchFilter === "all" || branchName === branchFilter)
// // // // // //     );
// // // // // //   });

// // // // // //   // Pagination calculations
// // // // // //   const totalItems = filtered.length;
// // // // // //   const totalPages = Math.ceil(totalItems / pageSize);
// // // // // //   const startIndex = (currentPage - 1) * pageSize;
// // // // // //   const paginatedEmployees = filtered.slice(startIndex, startIndex + pageSize);

// // // // // //   // Get unique branch names for filter
// // // // // //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// // // // // //   // ─── Form steps ──────────────────────────────────────────────────────────────
// // // // // //   const renderStep0 = () => (
// // // // // //     <div className="space-y-4">
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2"><Label>First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" /></div>
// // // // // //         <div className="space-y-2"><Label>Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" /></div>
// // // // // //       </div>
// // // // // //       <div className="space-y-2"><Label>Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" /></div>
// // // // // //       <div className="space-y-2"><Label>Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" /></div>
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2"><Label>Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" /></div>
// // // // // //         <div className="space-y-2"><Label>Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" /></div>
// // // // // //       </div>
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2">
// // // // // //           <Label>Gender *</Label>
// // // // // //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// // // // // //             <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // //             <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
// // // // // //           </Select>
// // // // // //         </div>
// // // // // //         <div className="space-y-2"><Label>Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} /></div>
// // // // // //       </div>
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2"><Label>National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} placeholder="Optional" /></div>
// // // // // //         <div className="space-y-2"><Label>Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} placeholder="Optional" /></div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );

// // // // // //   const renderStep1 = () => (
// // // // // //     <div className="space-y-4">
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2"><Label>Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" /></div>
// // // // // //         <div className="space-y-2"><Label>Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" /></div>
// // // // // //       </div>
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2">
// // // // // //           <Label>Employment Type *</Label>
// // // // // //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// // // // // //             <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // //             <SelectContent>
// // // // // //               <SelectItem value="Full-time">Full-time</SelectItem>
// // // // // //               <SelectItem value="Part-time">Part-time</SelectItem>
// // // // // //               <SelectItem value="Contract">Contract</SelectItem>
// // // // // //               <SelectItem value="Intern">Intern</SelectItem>
// // // // // //             </SelectContent>
// // // // // //           </Select>
// // // // // //         </div>
// // // // // //         <div className="space-y-2"><Label>Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} /></div>
// // // // // //       </div>
// // // // // //       <div className="space-y-2">
// // // // // //         <Label>Branch *</Label>
// // // // // //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// // // // // //           <SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger>
// // // // // //           <SelectContent>
// // // // // //             {branches.map(b => (
// // // // // //               <SelectItem key={b.branchId} value={String(b.branchId)}>
// // // // // //                 {b.branchName} {b.branchCode ? `(${b.branchCode})` : ""}
// // // // // //               </SelectItem>
// // // // // //             ))}
// // // // // //           </SelectContent>
// // // // // //         </Select>
// // // // // //       </div>
// // // // // //       <div className="grid grid-cols-2 gap-4">
// // // // // //         <div className="space-y-2"><Label>City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" /></div>
// // // // // //         <div className="space-y-2"><Label>Address</Label><Textarea value={form.residentialAddress} onChange={setField("residentialAddress")} rows={2} placeholder="Full address" /></div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );

// // // // // //   const renderStep2 = () => (
// // // // // //     <div className="space-y-5">
// // // // // //       <div>
// // // // // //         <Label className="text-sm font-semibold">Employee Photo</Label>
// // // // // //         <div className="mt-3">
// // // // // //           <CameraCapture
// // // // // //             onCapture={b64 => setForm(f => ({ ...f, profilePicture: b64 }))}
// // // // // //             captured={form.profilePicture || null}
// // // // // //             onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
// // // // // //           />
// // // // // //         </div>
// // // // // //       </div>
// // // // // //       <div className="border-t pt-4">
// // // // // //         <p className="text-sm font-semibold mb-3">Salary Details</p>
// // // // // //         <div className="grid grid-cols-3 gap-4">
// // // // // //           <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" /></div>
// // // // // //           <div className="space-y-2"><Label>Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" /></div>
// // // // // //           <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" /></div>
// // // // // //         </div>
// // // // // //         {form.basicSalary && (
// // // // // //           <div className="mt-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 p-3 text-sm flex justify-between">
// // // // // //             <span className="text-muted-foreground">Net Salary</span>
// // // // // //             <span className="font-semibold text-emerald-700">
// // // // // //               RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
// // // // // //             </span>
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );

// // // // // //   const renderStep3 = (isEdit = false) => {
// // // // // //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
    
// // // // // //     return (
// // // // // //       <div className="space-y-4">
// // // // // //         <p className="text-sm text-muted-foreground">Emergency contact information.</p>
// // // // // //         <div className="grid grid-cols-2 gap-4">
// // // // // //           <div className="space-y-2"><Label>Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" /></div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label>Relationship</Label>
// // // // // //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// // // // // //               <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
// // // // // //               <SelectContent>
// // // // // //                 {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
// // // // // //               </SelectContent>
// // // // // //             </Select>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //         <div className="space-y-2"><Label>Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" /></div>
// // // // // //         {!isEdit && (
// // // // // //           <>
// // // // // //             <div className="rounded-xl bg-muted/40 border p-4 text-sm space-y-2">
// // // // // //               <p className="font-semibold mb-2">Registration Summary</p>
// // // // // //               {[
// // // // // //                 ["Name", `${form.firstName} ${form.lastName}`], 
// // // // // //                 ["Email", form.email],
// // // // // //                 ["Position", form.jobTitle], 
// // // // // //                 ["Department", form.department],
// // // // // //                 ["Branch", selectedBranch?.branchName || form.branchId || "—"],
// // // // // //                 ["Basic Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
// // // // // //                 ["Photo", form.profilePicture ? "✅ Captured" : "⏭️ Skipped"],
// // // // // //               ].map(([label, value]) => (
// // // // // //                 <div key={label} className="flex justify-between gap-4 py-0.5 border-b border-border/30 last:border-0">
// // // // // //                   <span className="text-muted-foreground">{label}</span>
// // // // // //                   <span className="font-medium text-right">{value || "—"}</span>
// // // // // //                 </div>
// // // // // //               ))}
// // // // // //             </div>
// // // // // //             <div className="flex items-center gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 text-sm">
// // // // // //               <Mail className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // //               <p className="text-teal-700 dark:text-teal-300">Confirmation email will be sent to <strong>{form.email}</strong></p>
// // // // // //             </div>
// // // // // //           </>
// // // // // //         )}
// // // // // //       </div>
// // // // // //     );
// // // // // //   };

// // // // // //   const navButtons = (isEdit = false) => (
// // // // // //     <div className="flex justify-between pt-4 border-t mt-4">
// // // // // //       <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>← Back</Button>
// // // // // //       {step < STEPS.length - 1 ? (
// // // // // //         <Button onClick={handleNextStep}>Continue →</Button>
// // // // // //       ) : (
// // // // // //         <Button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting} className="bg-teal-600 hover:bg-teal-500">
// // // // // //           {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
// // // // // //           {isEdit ? <><Save className="w-4 h-4 mr-2" />Save Changes</> : "Register Employee"}
// // // // // //         </Button>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );

// // // // // //   if (loading) {
// // // // // //     return (
// // // // // //       <div className="flex items-center justify-center h-96">
// // // // // //         <div className="flex flex-col items-center gap-3">
// // // // // //           <Loader2 className="w-8 h-8 animate-spin text-teal-600" />
// // // // // //           <p className="text-sm text-muted-foreground">Loading employees…</p>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   return (
// // // // // //     <div className="space-y-6 p-1">

// // // // // //       {/* Header */}
// // // // // //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// // // // // //         <div>
// // // // // //           <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
// // // // // //             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center">
// // // // // //               <Users className="w-4 h-4 text-white" />
// // // // // //             </div>
// // // // // //             Employees
// // // // // //           </h1>
// // // // // //           <p className="text-sm text-muted-foreground mt-1">Manage your workforce across all branches</p>
// // // // // //         </div>

// // // // // //         {user?.role === "admin" && (
// // // // // //           <div className="flex gap-2 flex-wrap">
// // // // // //             {/* Import Excel Dialog */}
// // // // // //             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
// // // // // //               <DialogTrigger asChild>
// // // // // //                 <Button variant="outline" size="sm">
// // // // // //                   <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // //                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
// // // // // //                   </svg>
// // // // // //                   Import Excel
// // // // // //                 </Button>
// // // // // //               </DialogTrigger>
// // // // // //               <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
// // // // // //                 <DialogHeader>
// // // // // //                   <DialogTitle>Import Employees from Excel</DialogTitle>
// // // // // //                   <DialogDescription>
// // // // // //                     Upload an Excel file (.xlsx, .xls) with employee data.
// // // // // //                     <a 
// // // // // //                       href="#" 
// // // // // //                       className="text-teal-600 hover:underline ml-1"
// // // // // //                       onClick={(e) => {
// // // // // //                         e.preventDefault();
// // // // // //                         const template = [
// // // // // //                           ['First Name', 'Last Name', 'Email', 'Phone', 'Gender', 'Date of Birth', 
// // // // // //                            'Job Title', 'Department', 'Employment Type', 'Start Date', 'Branch', 
// // // // // //                            'Basic Salary', 'Allowances', 'Deductions', 'National ID', 'City']
// // // // // //                         ];
// // // // // //                         const ws = XLSX.utils.aoa_to_sheet(template);
// // // // // //                         const wb = XLSX.utils.book_new();
// // // // // //                         XLSX.utils.book_append_sheet(wb, ws, 'Employee Template');
// // // // // //                         XLSX.writeFile(wb, 'employee_import_template.xlsx');
// // // // // //                       }}
// // // // // //                     >
// // // // // //                       Download Template
// // // // // //                     </a>
// // // // // //                   </DialogDescription>
// // // // // //                 </DialogHeader>
                
// // // // // //                 <div className="space-y-4">
// // // // // //                   <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
// // // // // //                     <input
// // // // // //                       type="file"
// // // // // //                       accept=".xlsx,.xls,.csv"
// // // // // //                       onChange={handleFileImport}
// // // // // //                       disabled={importing}
// // // // // //                       className="hidden"
// // // // // //                       id="excel-upload"
// // // // // //                     />
// // // // // //                     <label htmlFor="excel-upload" className="cursor-pointer">
// // // // // //                       <div className="flex flex-col items-center gap-2">
// // // // // //                         <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// // // // // //                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
// // // // // //                         </svg>
// // // // // //                         <p className="text-sm font-medium">
// // // // // //                           {importing ? 'Processing...' : 'Click to upload Excel file'}
// // // // // //                         </p>
// // // // // //                         <p className="text-xs text-muted-foreground">
// // // // // //                           Supports .xlsx, .xls, .csv (max 10MB)
// // // // // //                         </p>
// // // // // //                       </div>
// // // // // //                     </label>
// // // // // //                   </div>
                  
// // // // // //                   {importErrors.length > 0 && (
// // // // // //                     <div className="rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 p-4">
// // // // // //                       <p className="text-sm font-semibold text-red-800 dark:text-red-300 mb-2">
// // // // // //                         {importErrors.length} Error(s) Found:
// // // // // //                       </p>
// // // // // //                       <div className="max-h-40 overflow-y-auto">
// // // // // //                         {importErrors.slice(0, 10).map((err, idx) => (
// // // // // //                           <p key={idx} className="text-xs text-red-700 dark:text-red-400 mb-1">• {err}</p>
// // // // // //                         ))}
// // // // // //                         {importErrors.length > 10 && (
// // // // // //                           <p className="text-xs text-muted-foreground mt-1">...and {importErrors.length - 10} more</p>
// // // // // //                         )}
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   )}
                  
// // // // // //                   {importPreview.length > 0 && (
// // // // // //                     <div className="space-y-3">
// // // // // //                       <div className="flex items-center justify-between">
// // // // // //                         <p className="text-sm font-semibold">
// // // // // //                           Preview: {importPreview.length} employee(s) ready to import
// // // // // //                         </p>
// // // // // //                         <Button 
// // // // // //                           onClick={executeImport} 
// // // // // //                           disabled={importing}
// // // // // //                           className="bg-teal-600 hover:bg-teal-500"
// // // // // //                         >
// // // // // //                           {importing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
// // // // // //                           Import {importPreview.length} Employee(s)
// // // // // //                         </Button>
// // // // // //                       </div>
// // // // // //                       <div className="border rounded-lg overflow-hidden">
// // // // // //                         <Table>
// // // // // //                           <TableHeader>
// // // // // //                             <TableRow>
// // // // // //                               <TableHead>Name</TableHead>
// // // // // //                               <TableHead>Email</TableHead>
// // // // // //                               <TableHead>Position</TableHead>
// // // // // //                               <TableHead>Branch</TableHead>
// // // // // //                             </TableRow>
// // // // // //                           </TableHeader>
// // // // // //                           <TableBody>
// // // // // //                             {importPreview.slice(0, 5).map((emp, idx) => (
// // // // // //                               <TableRow key={idx}>
// // // // // //                                 <TableCell>{emp.firstName} {emp.lastName}</TableCell>
// // // // // //                                 <TableCell>{emp.email}</TableCell>
// // // // // //                                 <TableCell>{emp.jobTitle}</TableCell>
// // // // // //                                 <TableCell>
// // // // // //                                   {branches.find(b => b.branchId === emp.branchId)?.branchName || '—'}
// // // // // //                                 </TableCell>
// // // // // //                               </TableRow>
// // // // // //                             ))}
// // // // // //                             {importPreview.length > 5 && (
// // // // // //                               <TableRow>
// // // // // //                                 <TableCell colSpan={4} className="text-center text-muted-foreground">
// // // // // //                                   ...and {importPreview.length - 5} more
// // // // // //                                 </TableCell>
// // // // // //                               </TableRow>
// // // // // //                             )}
// // // // // //                           </TableBody>
// // // // // //                         </Table>
// // // // // //                       </div>
// // // // // //                     </div>
// // // // // //                   )}
// // // // // //                 </div>
// // // // // //               </DialogContent>
// // // // // //             </Dialog>

// // // // // //             {/* Broadcast Dialog */}
// // // // // //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// // // // // //               <DialogTrigger asChild>
// // // // // //                 <Button variant="outline" size="sm"><Mail className="w-4 h-4 mr-2" />Send Announcement</Button>
// // // // // //               </DialogTrigger>
// // // // // //               <DialogContent className="max-w-md">
// // // // // //                 <DialogHeader>
// // // // // //                   <DialogTitle>Send Announcement to All Employees</DialogTitle>
// // // // // //                   <DialogDescription>An email will be sent to every employee in the system.</DialogDescription>
// // // // // //                 </DialogHeader>
// // // // // //                 <div className="space-y-4 pt-2">
// // // // // //                   <div className="space-y-2"><Label>Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} placeholder="e.g. Important Update" /></div>
// // // // // //                   <div className="space-y-2"><Label>Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} placeholder="Write your announcement…" /></div>
// // // // // //                   <div className="flex items-center gap-2 p-3 rounded-lg bg-teal-50 dark:bg-teal-950/20 border border-teal-100 text-sm">
// // // // // //                     <Mail className="w-4 h-4 text-teal-500 shrink-0" />
// // // // // //                     <p className="text-teal-700 dark:text-teal-300">Will be sent to <strong>{employees.length}</strong> employees.</p>
// // // // // //                   </div>
// // // // // //                   <Button onClick={handleBroadcast} disabled={sendingAnn} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Sending…</> : <><Mail className="w-4 h-4 mr-2" />Send Now</>}
// // // // // //                   </Button>
// // // // // //                 </div>
// // // // // //               </DialogContent>
// // // // // //             </Dialog>

// // // // // //             {/* Salary Dialog */}
// // // // // //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// // // // // //               <DialogTrigger asChild>
// // // // // //                 <Button variant="outline" size="sm"><DollarSign className="w-4 h-4 mr-2" />Salary</Button>
// // // // // //               </DialogTrigger>
// // // // // //               <DialogContent>
// // // // // //                 <DialogHeader>
// // // // // //                   <DialogTitle>Record Employee Salary</DialogTitle>
// // // // // //                   <DialogDescription>Update salary details for a selected employee.</DialogDescription>
// // // // // //                 </DialogHeader>
// // // // // //                 <div className="space-y-4 pt-2">
// // // // // //                   <div className="space-y-2">
// // // // // //                     <Label>Employee *</Label>
// // // // // //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
// // // // // //                       <SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger>
// // // // // //                       <SelectContent>
// // // // // //                         {employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}
// // // // // //                       </SelectContent>
// // // // // //                     </Select>
// // // // // //                   </div>
// // // // // //                   <div className="space-y-2"><Label>Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} /></div>
// // // // // //                   <div className="space-y-2"><Label>Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} /></div>
// // // // // //                   <div className="space-y-2"><Label>Bonus</Label><Input type="number" value={salaryForm.bonus} onChange={e => setSalaryForm(s => ({ ...s, bonus: e.target.value }))} /></div>
// // // // // //                   <Button onClick={handleRecordSalary} disabled={submitting} className="w-full bg-teal-600 hover:bg-teal-500">
// // // // // //                     {submitting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}Save Salary
// // // // // //                   </Button>
// // // // // //                 </div>
// // // // // //               </DialogContent>
// // // // // //             </Dialog>

// // // // // //             {/* Add Employee Dialog */}
// // // // // //             <Dialog open={isAddDialogOpen} onOpenChange={open => { setIsAddDialogOpen(open); if (!open) resetForm(); }}>
// // // // // //               <DialogTrigger asChild>
// // // // // //                 <Button size="sm" className="shadow-lg shadow-teal-500/20 bg-teal-600 hover:bg-teal-500">
// // // // // //                   <UserPlus className="w-4 h-4 mr-2" />Add Employee
// // // // // //                 </Button>
// // // // // //               </DialogTrigger>
// // // // // //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // // //                 <DialogHeader>
// // // // // //                   <DialogTitle>Register New Employee</DialogTitle>
// // // // // //                   <DialogDescription>A confirmation email will be sent automatically.</DialogDescription>
// // // // // //                 </DialogHeader>
// // // // // //                 <StepIndicator current={step} />
// // // // // //                 {step === 0 && renderStep0()}
// // // // // //                 {step === 1 && renderStep1()}
// // // // // //                 {step === 2 && renderStep2()}
// // // // // //                 {step === 3 && renderStep3(false)}
// // // // // //                 {navButtons(false)}
// // // // // //               </DialogContent>
// // // // // //             </Dialog>
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       {/* Stats */}
// // // // // //       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
// // // // // //         {[
// // // // // //           { title: "Total Employees", value: stats.total, icon: <Users className="w-5 h-5" />, color: "from-teal-500 to-cyan-600" },
// // // // // //           { title: "Active",          value: stats.active, icon: <UserCheck className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
// // // // // //           { title: "On Leave",        value: stats.onLeave, icon: <Clock className="w-5 h-5" />, color: "from-amber-500 to-amber-600" },
// // // // // //         ].map(s => (
// // // // // //           <div key={s.title} className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-border/40 p-5 shadow-sm">
// // // // // //             <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${s.color} opacity-10 rounded-bl-[50px]`} />
// // // // // //             <div className="flex items-center gap-3">
// // // // // //               <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>{s.icon}</div>
// // // // // //               <div><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</p><p className="text-2xl font-black">{s.value}</p></div>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         ))}
// // // // // //       </div>

// // // // // //       {/* View Dialog */}
// // // // // //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// // // // // //         <DialogContent className="max-w-lg">
// // // // // //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// // // // // //           {viewEmployee && (
// // // // // //             <div className="space-y-4 pt-2">
// // // // // //               <div className="flex items-center gap-4">
// // // // // //                 <EmployeeAvatar
// // // // // //                   profilePicture={viewEmployee.profilePicture}
// // // // // //                   firstName={viewEmployee.firstName}
// // // // // //                   lastName={viewEmployee.lastName}
// // // // // //                   className="w-20 h-20 border-2 border-primary"
// // // // // //                   fallbackClassName="text-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white"
// // // // // //                 />
// // // // // //                 <div>
// // // // // //                   <p className="font-semibold text-lg">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// // // // // //                   <p className="text-muted-foreground text-sm">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// // // // // //                   <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm pt-2">
// // // // // //                 {([
// // // // // //                   ["Email", viewEmployee.email], 
// // // // // //                   ["Phone", viewEmployee.phoneNumber1],
// // // // // //                   ["Gender", viewEmployee.gender], 
// // // // // //                   ["Date of Birth", viewEmployee.dateOfBirth],
// // // // // //                   ["Employment Type", viewEmployee.employmentType], 
// // // // // //                   ["Date of Hire", viewEmployee.startDate],
// // // // // //                   ["Branch", getBranchName(viewEmployee.branchId)], 
// // // // // //                   ["National ID", viewEmployee.nationalId],
// // // // // //                   ["Basic Salary", viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
// // // // // //                 ] as [string, string | undefined][]).filter(([, v]) => v).map(([label, value]) => (
// // // // // //                   <div key={label}>
// // // // // //                     <p className="text-xs text-muted-foreground">{label}</p>
// // // // // //                     <p className="font-medium mt-0.5">{value}</p>
// // // // // //                   </div>
// // // // // //                 ))}
// // // // // //               </div>
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </DialogContent>
// // // // // //       </Dialog>

// // // // // //       {/* Edit Dialog */}
// // // // // //       <Dialog open={isEditDialogOpen} onOpenChange={open => { setIsEditDialogOpen(open); if (!open) { resetForm(); setEditingEmployee(null); } }}>
// // // // // //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // // //           <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
// // // // // //           <StepIndicator current={step} />
// // // // // //           {step === 0 && renderStep0()}
// // // // // //           {step === 1 && renderStep1()}
// // // // // //           {step === 2 && renderStep2()}
// // // // // //           {step === 3 && renderStep3(true)}
// // // // // //           {navButtons(true)}
// // // // // //         </DialogContent>
// // // // // //       </Dialog>

// // // // // //       {/* Employee Table with Pagination */}
// // // // // //       <Card className="border-border/40 shadow-sm">
// // // // // //         <CardHeader className="pb-3">
// // // // // //           <div className="flex flex-col sm:flex-row gap-3">
// // // // // //             <div className="relative flex-1">
// // // // // //               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
// // // // // //               <Input className="pl-9" placeholder="Search by name or email…" value={search} onChange={e => setSearch(e.target.value)} />
// // // // // //             </div>
// // // // // //             {filterBranches.length > 0 && (
// // // // // //               <Select value={branchFilter} onValueChange={setBranchFilter}>
// // // // // //                 <SelectTrigger className="w-full sm:w-[200px]">
// // // // // //                   <Building2 className="w-4 h-4 mr-2" /><SelectValue placeholder="All Branches" />
// // // // // //                 </SelectTrigger>
// // // // // //                 <SelectContent>
// // // // // //                   <SelectItem value="all">All Branches</SelectItem>
// // // // // //                   {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// // // // // //                 </SelectContent>
// // // // // //               </Select>
// // // // // //             )}
// // // // // //           </div>
// // // // // //         </CardHeader>
// // // // // //         <CardContent>
// // // // // //           {paginatedEmployees.length > 0 ? (
// // // // // //             <div className="space-y-4">
// // // // // //               <div className="overflow-x-auto rounded-xl border border-border/40">
// // // // // //                 <Table>
// // // // // //                   <TableHeader>
// // // // // //                     <TableRow className="bg-muted/30 hover:bg-muted/30">
// // // // // //                       <TableHead>Employee</TableHead>
// // // // // //                       <TableHead className="hidden md:table-cell">Position</TableHead>
// // // // // //                       <TableHead className="hidden lg:table-cell">Branch</TableHead>
// // // // // //                       <TableHead className="hidden lg:table-cell">Hire Date</TableHead>
// // // // // //                       <TableHead>Status</TableHead>
// // // // // //                       <TableHead className="text-right">Actions</TableHead>
// // // // // //                     </TableRow>
// // // // // //                   </TableHeader>
// // // // // //                   <TableBody>
// // // // // //                     {paginatedEmployees.map(emp => (
// // // // // //                       <TableRow key={emp.employeeId} className="hover:bg-muted/20">
// // // // // //                         <TableCell>
// // // // // //                           <div className="flex items-center gap-3">
// // // // // //                             <EmployeeAvatar
// // // // // //                               profilePicture={emp.profilePicture}
// // // // // //                               firstName={emp.firstName}
// // // // // //                               lastName={emp.lastName}
// // // // // //                             />
// // // // // //                             <div>
// // // // // //                               <p className="font-semibold text-sm">{emp.firstName} {emp.lastName}</p>
// // // // // //                               <p className="text-xs text-muted-foreground">{emp.email}</p>
// // // // // //                             </div>
// // // // // //                           </div>
// // // // // //                         </TableCell>
// // // // // //                         <TableCell className="hidden md:table-cell">
// // // // // //                           <p className="text-sm font-medium">{emp.jobTitle || "—"}</p>
// // // // // //                           <p className="text-xs text-muted-foreground">{emp.department}</p>
// // // // // //                         </TableCell>
// // // // // //                         <TableCell className="hidden lg:table-cell">
// // // // // //                           <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
// // // // // //                             <Building2 className="w-3.5 h-3.5" />
// // // // // //                             {getBranchName(emp.branchId)}
// // // // // //                           </div>
// // // // // //                         </TableCell>
// // // // // //                         <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{emp.startDate ?? "—"}</TableCell>
// // // // // //                         <TableCell><StatusBadge status={emp.status} /></TableCell>
// // // // // //                         <TableCell className="text-right">
// // // // // //                           <div className="flex items-center justify-end gap-1">
// // // // // //                             <Button variant="ghost" size="sm" onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}>
// // // // // //                               <Eye className="w-4 h-4" />
// // // // // //                             </Button>
// // // // // //                             {user?.role === "admin" && (
// // // // // //                               <>
// // // // // //                                 <Button variant="ghost" size="sm" onClick={() => openEditDialog(emp)} className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20">
// // // // // //                                   <Edit2 className="w-4 h-4" />
// // // // // //                                 </Button>
// // // // // //                                 <Button variant="ghost" size="sm" onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
// // // // // //                                   <Trash2 className="w-4 h-4" />
// // // // // //                                 </Button>
// // // // // //                               </>
// // // // // //                             )}
// // // // // //                           </div>
// // // // // //                         </TableCell>
// // // // // //                       </TableRow>
// // // // // //                     ))}
// // // // // //                   </TableBody>
// // // // // //                 </Table>
// // // // // //               </div>
              
// // // // // //               {/* Pagination Component */}
// // // // // //               {totalItems > 0 && (
// // // // // //                 <Pagination
// // // // // //                   currentPage={currentPage}
// // // // // //                   totalPages={totalPages}
// // // // // //                   pageSize={pageSize}
// // // // // //                   totalItems={totalItems}
// // // // // //                   onPageChange={setCurrentPage}
// // // // // //                   onPageSizeChange={(size) => {
// // // // // //                     setPageSize(size);
// // // // // //                     setCurrentPage(1);
// // // // // //                   }}
// // // // // //                 />
// // // // // //               )}
// // // // // //             </div>
// // // // // //           ) : (
// // // // // //             <div className="text-center py-16">
// // // // // //               <Users className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
// // // // // //               <p className="text-muted-foreground font-medium">
// // // // // //                 {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
// // // // // //               </p>
// // // // // //               {!search && branchFilter === "all" && user?.role === "admin" && (
// // // // // //                 <p className="text-sm text-muted-foreground/70 mt-1">Click <strong>Add Employee</strong> to register your first employee.</p>
// // // // // //               )}
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </CardContent>
// // // // // //       </Card>
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default Employees;



// // // // // // src/pages/Employees.tsx — Employa-style design
// // // // // import React, { useState, useEffect, useRef, useCallback } from "react";
// // // // // import { Button } from "@/components/ui/button";
// // // // // import { Input } from "@/components/ui/input";
// // // // // import { Label } from "@/components/ui/label";
// // // // // import { Textarea } from "@/components/ui/textarea";
// // // // // import {
// // // // //   Dialog, DialogContent, DialogHeader, DialogTitle,
// // // // //   DialogTrigger, DialogDescription,
// // // // // } from "@/components/ui/dialog";
// // // // // import {
// // // // //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // // // // } from "@/components/ui/table";
// // // // // import {
// // // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // // } from "@/components/ui/select";
// // // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // // import {
// // // // //   Search, Plus, Users, Building2, DollarSign,
// // // // //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// // // // //   UserCheck, UserX, Clock, Eye, Edit2, Save, X, Mail, UserPlus,
// // // // //   ChevronLeft, ChevronRight, Filter, Download,
// // // // // } from "lucide-react";
// // // // // import { useAuth } from "@/contexts/AuthContext";
// // // // // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // // // // import branchService, { Branch } from "@/services/branchService";
// // // // // import { useToast } from "@/hooks/use-toast";
// // // // // import * as XLSX from "xlsx";

// // // // // const PRIMARY   = "#3b5bdb";
// // // // // const BORDER    = "#e9ecef";
// // // // // const BG        = "#f8f9fa";

// // // // // // ─── Camera Component ──────────────────────────────────────────────────────────
// // // // // type CameraStep = "idle" | "streaming" | "captured";
// // // // // interface CameraCaptureProps { onCapture: (b: string) => void; captured: string | null; onClear?: () => void; }

// // // // // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// // // // //   const videoRef = useRef<HTMLVideoElement>(null);
// // // // //   const canvasRef = useRef<HTMLCanvasElement>(null);
// // // // //   const fileInputRef = useRef<HTMLInputElement>(null);
// // // // //   const streamRef = useRef<MediaStream | null>(null);
// // // // //   const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
// // // // //   const [error, setError] = useState<string | null>(null);
// // // // //   const stopCamera = useCallback(() => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; if (videoRef.current) videoRef.current.srcObject = null; }, []);
// // // // //   const startCamera = async () => {
// // // // //     setError(null); setStep("streaming");
// // // // //     try {
// // // // //       const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
// // // // //       streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s;
// // // // //     } catch (e: any) { setStep("idle"); setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera."); }
// // // // //   };
// // // // //   const takePicture = () => {
// // // // //     if (!videoRef.current || !canvasRef.current) return;
// // // // //     const v = videoRef.current; const c = canvasRef.current; const ctx = c.getContext("2d"); if (!ctx) return;
// // // // //     const size = 400; c.width = c.height = size; const vw = v.videoWidth || 640, vh = v.videoHeight || 480; const crop = Math.min(vw, vh);
// // // // //     ctx.save(); ctx.scale(-1, 1); ctx.drawImage(v, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size); ctx.restore();
// // // // //     onCapture(c.toDataURL("image/jpeg", 0.85)); stopCamera(); setStep("captured");
// // // // //   };
// // // // //   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // // //     const file = e.target.files?.[0]; if (!file) return;
// // // // //     if (!["image/jpeg","image/jpg","image/png","image/webp"].includes(file.type)) { setError("Please upload JPEG, PNG, or WEBP"); return; }
// // // // //     if (file.size > 5*1024*1024) { setError("Image must be under 5MB"); return; }
// // // // //     const reader = new FileReader();
// // // // //     reader.onload = ev => { onCapture(ev.target?.result as string); setStep("captured"); setError(null); if (fileInputRef.current) fileInputRef.current.value = ""; };
// // // // //     reader.readAsDataURL(file);
// // // // //   };
// // // // //   const retake = async () => { onCapture(""); setStep("streaming"); setError(null); try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } }); streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s; } catch { setStep("idle"); setError("Camera unavailable."); } };
// // // // //   const clearImage = () => { onCapture(""); setStep("idle"); setError(null); if (onClear) onClear(); };
// // // // //   useEffect(() => () => stopCamera(), [stopCamera]);
// // // // //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// // // // //   return (
// // // // //     <div className="space-y-3">
// // // // //       {error && <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}</div>}
// // // // //       {step === "idle" && (
// // // // //         <div className="space-y-2">
// // // // //           <div className="flex gap-2">
// // // // //             <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors"><Camera className="w-4 h-4" />Take Photo</button>
// // // // //             <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors"><Download className="w-4 h-4" />Upload Photo</button>
// // // // //           </div>
// // // // //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// // // // //           <p className="text-xs text-center text-gray-400">JPG, PNG or WEBP · max 5MB</p>
// // // // //         </div>
// // // // //       )}
// // // // //       {step === "streaming" && (
// // // // //         <div className="space-y-3">
// // // // //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[300px] mx-auto">
// // // // //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// // // // //             <canvas ref={canvasRef} className="hidden" />
// // // // //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-44 h-44 rounded-full border-4 border-white/60" /></div>
// // // // //           </div>
// // // // //           <div className="flex gap-2 justify-center max-w-[300px] mx-auto">
// // // // //             <button onClick={takePicture} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}><Camera className="w-4 h-4" />Capture</button>
// // // // //             <button onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}
// // // // //       {step === "captured" && captured && (
// // // // //         <div className="flex flex-col items-center gap-3">
// // // // //           <div className="relative">
// // // // //             <img src={captured} alt="Employee" className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
// // // // //             <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1"><CheckCircle2 className="w-3.5 h-3.5 text-white" /></div>
// // // // //           </div>
// // // // //           <div className="flex gap-2 flex-wrap justify-center">
// // // // //             <button onClick={retake} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50"><RefreshCw className="w-3 h-3" />Retake</button>
// // // // //             <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50"><Download className="w-3 h-3" />Upload</button>
// // // // //             <button onClick={clearImage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs text-red-500 hover:bg-red-50"><X className="w-3 h-3" />Remove</button>
// // // // //           </div>
// // // // //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // // ─── Step Indicator ────────────────────────────────────────────────────────────
// // // // // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
// // // // // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// // // // //   <div className="flex items-center mb-6">
// // // // //     {STEPS.map((label, i) => (
// // // // //       <React.Fragment key={label}>
// // // // //         <div className="flex flex-col items-center gap-1">
// // // // //           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
// // // // //             ${i < current ? "bg-green-500 text-white" : i === current ? "text-white" : "bg-gray-100 text-gray-400"}`}
// // // // //             style={i === current ? { background: PRIMARY } : {}}>
// // // // //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// // // // //           </div>
// // // // //           <span className={`text-[10px] hidden sm:block ${i <= current ? "font-semibold text-gray-700" : "text-gray-400"}`}>{label}</span>
// // // // //         </div>
// // // // //         {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < current ? "bg-green-500" : "bg-gray-100"}`} />}
// // // // //       </React.Fragment>
// // // // //     ))}
// // // // //   </div>
// // // // // );

// // // // // // ─── Status Badge ──────────────────────────────────────────────────────────────
// // // // // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// // // // //   const map: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
// // // // //     Active:     { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
// // // // //     Inactive:   { bg: "#f1f3f5", text: "#868e96", icon: <UserX className="w-3 h-3" /> },
// // // // //     "On Leave": { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
// // // // //     Terminated: { bg: "#ffe3e3", text: "#c92a2a", icon: <AlertCircle className="w-3 h-3" /> },
// // // // //   };
// // // // //   const s = map[status] || map.Active;
// // // // //   return (
// // // // //     <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
// // // // //       {s.icon}{status}
// // // // //     </span>
// // // // //   );
// // // // // };

// // // // // // ─── Employee Avatar ───────────────────────────────────────────────────────────
// // // // // const EmployeeAvatar: React.FC<{ profilePicture?: string | null; firstName?: string; lastName?: string; className?: string }> = ({
// // // // //   profilePicture, firstName, lastName, className = "w-9 h-9",
// // // // // }) => {
// // // // //   const src = profilePicture ? (profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`) : null;
// // // // //   return (
// // // // //     <Avatar className={className}>
// // // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // // //       <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #4dabf7)` }}>
// // // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // // //       </AvatarFallback>
// // // // //     </Avatar>
// // // // //   );
// // // // // };

// // // // // // ─── Pagination ────────────────────────────────────────────────────────────────
// // // // // const Pagination: React.FC<{
// // // // //   currentPage: number; totalPages: number; pageSize: number;
// // // // //   totalItems: number; onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
// // // // // }> = ({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) => {
// // // // //   const pages: (number | string)[] = [];
// // // // //   if (totalPages <= 5) { for (let i = 1; i <= totalPages; i++) pages.push(i); }
// // // // //   else if (currentPage <= 3) { [1,2,3,4].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages); }
// // // // //   else if (currentPage >= totalPages - 2) { pages.push(1); pages.push("..."); for (let i = totalPages-3; i <= totalPages; i++) pages.push(i); }
// // // // //   else { pages.push(1); pages.push("..."); [currentPage-1,currentPage,currentPage+1].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages); }

// // // // //   const start = (currentPage - 1) * pageSize + 1;
// // // // //   const end   = Math.min(currentPage * pageSize, totalItems);

// // // // //   return (
// // // // //     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4" style={{ borderTop: `1px solid ${BORDER}` }}>
// // // // //       <div className="flex items-center gap-2 text-sm text-gray-400">
// // // // //         <span>Show</span>
// // // // //         <select value={pageSize} onChange={e => onPageSizeChange(Number(e.target.value))} className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 bg-white">
// // // // //           {[5,10,20,50,100].map(s => <option key={s} value={s}>{s}</option>)}
// // // // //         </select>
// // // // //         <span className="hidden sm:inline">· Showing {start}–{end} of {totalItems}</span>
// // // // //       </div>
// // // // //       <div className="flex items-center gap-1">
// // // // //         <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40">
// // // // //           <ChevronLeft className="w-4 h-4" />
// // // // //         </button>
// // // // //         {pages.map((p, i) => typeof p === "number" ? (
// // // // //           <button key={i} onClick={() => onPageChange(p)} className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${currentPage === p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`} style={currentPage === p ? { background: PRIMARY } : {}}>
// // // // //             {p}
// // // // //           </button>
// // // // //         ) : <span key={i} className="px-1 text-gray-400 text-sm">…</span>)}
// // // // //         <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40">
// // // // //           <ChevronRight className="w-4 h-4" />
// // // // //         </button>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // // ─── Fallback branches ─────────────────────────────────────────────────────────
// // // // // const FALLBACK_BRANCHES: Branch[] = [
// // // // //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // // // //   { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // // // //   { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // // // //   { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
// // // // // ];

// // // // // const emptyForm = {
// // // // //   firstName: "", lastName: "", middleName: "",
// // // // //   email: "", phoneNumber1: "", phoneNumber2: "",
// // // // //   gender: "", dateOfBirth: "",
// // // // //   jobTitle: "", department: "", employmentType: "", startDate: "",
// // // // //   branchId: "",
// // // // //   basicSalary: "", allowances: "", deductions: "",
// // // // //   nationalId: "", employeeCode: "",
// // // // //   profilePicture: "",
// // // // //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// // // // //   residentialAddress: "", cityOfResidence: "",
// // // // // };
// // // // // type FormState = typeof emptyForm;

// // // // // // ─── Main Component ────────────────────────────────────────────────────────────
// // // // // const Employees = () => {
// // // // //   const { user } = useAuth();
// // // // //   const { toast } = useToast();
// // // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // // //   const [branches, setBranches]   = useState<Branch[]>(FALLBACK_BRANCHES);
// // // // //   const [search, setSearch]       = useState("");
// // // // //   const [branchFilter, setBranchFilter] = useState("all");
// // // // //   const [loading, setLoading]     = useState(true);
// // // // //   const [currentPage, setCurrentPage]   = useState(1);
// // // // //   const [pageSize, setPageSize]         = useState(10);
// // // // //   const [stats, setStats] = useState({ total: 0, active: 0, onLeave: 0 });

// // // // //   const [isAddDialogOpen,  setIsAddDialogOpen]  = useState(false);
// // // // //   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
// // // // //   const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
// // // // //   const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
// // // // //   const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
// // // // //   const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);

// // // // //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// // // // //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// // // // //   const [step, setStep] = useState(0);
// // // // //   const [form, setForm] = useState<FormState>({ ...emptyForm });
// // // // //   const [submitting, setSubmitting] = useState(false);
// // // // //   const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// // // // //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// // // // //   const [sendingAnn, setSendingAnn] = useState(false);
// // // // //   const [importing, setImporting] = useState(false);
// // // // //   const [importPreview, setImportPreview] = useState<any[]>([]);
// // // // //   const [importErrors, setImportErrors] = useState<string[]>([]);

// // // // //   const fetchEmployees = async () => { try { setLoading(true); setEmployees(await employeeService.getAllEmployees()); } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); } finally { setLoading(false); } };
// // // // //   const fetchBranches  = async () => { try { const d = await branchService.getAllBranches(); if (d?.length) setBranches(d); } catch { setBranches(FALLBACK_BRANCHES); } };
// // // // //   const fetchStats     = async () => { try { setStats(await employeeService.getEmployeeCounts()); } catch {} };

// // // // //   useEffect(() => { fetchEmployees(); fetchStats(); fetchBranches(); }, []);
// // // // //   useEffect(() => { setCurrentPage(1); }, [search, branchFilter]);

// // // // //   const setField  = (f: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [f]: e.target.value }));
// // // // //   const setSelect = (f: keyof FormState) => (v: string) => setForm(p => ({ ...p, [f]: v }));
// // // // //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// // // // //   const handleNextStep = () => {
// // // // //     if (step === 0) {
// // // // //       for (const [fail, msg] of [[!form.firstName,"First name required"],[!form.lastName,"Last name required"],[!form.email,"Email required"],[!form.phoneNumber1,"Phone required"],[!form.gender,"Gender required"],[!form.dateOfBirth,"Date of birth required"]] as [boolean,string][])
// // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // //     }
// // // // //     if (step === 1) {
// // // // //       for (const [fail, msg] of [[!form.jobTitle,"Job title required"],[!form.department,"Department required"],[!form.employmentType,"Employment type required"],[!form.startDate,"Start date required"],[!form.branchId,"Branch required"]] as [boolean,string][])
// // // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // // //     }
// // // // //     if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
// // // // //     setStep(s => s + 1);
// // // // //   };

// // // // //   const handleCreateEmployee = async () => {
// // // // //     setSubmitting(true);
// // // // //     try {
// // // // //       await employeeService.createEmployee({
// // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // //         middleName: form.middleName?.trim() || undefined,
// // // // //         email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
// // // // //         phoneNumber2: form.phoneNumber2?.trim() || undefined,
// // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // //         basicSalary: Number(form.basicSalary),
// // // // //         allowances: form.allowances ? Number(form.allowances) : undefined,
// // // // //         deductions: form.deductions ? Number(form.deductions) : undefined,
// // // // //         nationalId: form.nationalId?.trim() || undefined,
// // // // //         employeeCode: form.employeeCode?.trim() || undefined,
// // // // //         profilePicture: form.profilePicture || undefined,
// // // // //         nextOfKinName: form.nextOfKinName?.trim() || undefined,
// // // // //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
// // // // //         residentialAddress: form.residentialAddress?.trim() || undefined,
// // // // //         cityOfResidence: form.cityOfResidence?.trim() || undefined,
// // // // //       });
// // // // //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// // // // //       setIsAddDialogOpen(false); resetForm();
// // // // //       await fetchEmployees(); await fetchStats();
// // // // //     } catch (e: any) { toast({ title: "Error", description: e.message || "Failed", variant: "destructive" }); }
// // // // //     finally { setSubmitting(false); }
// // // // //   };

// // // // //   const handleEditEmployee = async () => {
// // // // //     if (!editingEmployee) return;
// // // // //     setSubmitting(true);
// // // // //     try {
// // // // //       await employeeService.updateEmployee(editingEmployee.employeeId, {
// // // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // // //         middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
// // // // //         phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
// // // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // // //         basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
// // // // //         nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
// // // // //         profilePicture: form.profilePicture || undefined,
// // // // //         nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
// // // // //         nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
// // // // //         cityOfResidence: form.cityOfResidence?.trim(),
// // // // //       });
// // // // //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} updated.` });
// // // // //       setIsEditDialogOpen(false); resetForm(); setEditingEmployee(null);
// // // // //       await fetchEmployees(); await fetchStats();
// // // // //     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // // // //     finally { setSubmitting(false); }
// // // // //   };

// // // // //   const openEditDialog = (emp: Employee) => {
// // // // //     setEditingEmployee(emp);
// // // // //     setForm({
// // // // //       firstName: emp.firstName||"", lastName: emp.lastName||"", middleName: emp.middleName||"",
// // // // //       email: emp.email||"", phoneNumber1: emp.phoneNumber1||"", phoneNumber2: emp.phoneNumber2||"",
// // // // //       gender: emp.gender||"", dateOfBirth: emp.dateOfBirth||"",
// // // // //       jobTitle: emp.jobTitle||"", department: emp.department||"",
// // // // //       employmentType: emp.employmentType||"", startDate: emp.startDate||"",
// // // // //       branchId: emp.branchId ? String(emp.branchId) : "",
// // // // //       basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
// // // // //       allowances: emp.allowances ? String(emp.allowances) : "",
// // // // //       deductions: emp.deductions ? String(emp.deductions) : "",
// // // // //       nationalId: emp.nationalId||"", employeeCode: emp.employeeCode||"",
// // // // //       profilePicture: emp.profilePicture||"",
// // // // //       nextOfKinName: emp.nextOfKinName||"", nextOfKinRelationship: emp.nextOfKinRelationship||"",
// // // // //       nextOfKinPhone: emp.nextOfKinPhone||"", residentialAddress: emp.residentialAddress||"",
// // // // //       cityOfResidence: emp.cityOfResidence||"",
// // // // //     });
// // // // //     setStep(0); setIsEditDialogOpen(true);
// // // // //   };

// // // // //   const handleDeleteEmployee = async (id: number, name: string) => {
// // // // //     if (!window.confirm(`Delete ${name}?`)) return;
// // // // //     try {
// // // // //       await employeeService.deleteEmployee(id);
// // // // //       toast({ title: "Deleted", description: `${name} removed.` });
// // // // //       await fetchEmployees(); await fetchStats();
// // // // //     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // // // //   };

// // // // //   const handleBroadcast = async () => {
// // // // //     if (!announcement.subject.trim() || !announcement.message.trim()) { toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return; }
// // // // //     setSendingAnn(true);
// // // // //     try {
// // // // //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// // // // //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// // // // //       if (result.success && result.data) {
// // // // //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// // // // //         setIsAnnouncementOpen(false); setAnnouncement({ subject: "", message: "" });
// // // // //       } else { toast({ title: "Error", description: result.error, variant: "destructive" }); }
// // // // //     } finally { setSendingAnn(false); }
// // // // //   };

// // // // //   const getBranchName = (id?: number) => {
// // // // //     if (!id) return "Not Assigned";
// // // // //     return branches.find(b => b.branchId === id)?.branchName || "Unknown";
// // // // //   };

// // // // //   const filtered = employees.filter(e => {
// // // // //     const name = `${e.firstName??""} ${e.lastName??""}`.toLowerCase();
// // // // //     const bn = getBranchName(e.branchId).toLowerCase();
// // // // //     return (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// // // // //       (branchFilter === "all" || bn === branchFilter);
// // // // //   });

// // // // //   const totalItems = filtered.length;
// // // // //   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
// // // // //   const paginated  = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
// // // // //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// // // // //   // ─── Form steps ───────────────────────────────────────────────────────────────
// // // // //   const renderStep0 = () => (
// // // // //     <div className="space-y-4">
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" className="rounded-xl" /></div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" className="rounded-xl" /></div>
// // // // //       </div>
// // // // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" className="rounded-xl" /></div>
// // // // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" className="rounded-xl" /></div>
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" className="rounded-xl" /></div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" className="rounded-xl" /></div>
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Gender *</Label>
// // // // //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// // // // //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // // //             <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
// // // // //           </Select>
// // // // //         </div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} className="rounded-xl" /></div>
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} className="rounded-xl" /></div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} className="rounded-xl" /></div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );

// // // // //   const renderStep1 = () => (
// // // // //     <div className="space-y-4">
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" className="rounded-xl" /></div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" className="rounded-xl" /></div>
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employment Type *</Label>
// // // // //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// // // // //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // // //             <SelectContent>
// // // // //               <SelectItem value="Full-time">Full-time</SelectItem>
// // // // //               <SelectItem value="Part-time">Part-time</SelectItem>
// // // // //               <SelectItem value="Contract">Contract</SelectItem>
// // // // //               <SelectItem value="Intern">Intern</SelectItem>
// // // // //             </SelectContent>
// // // // //           </Select>
// // // // //         </div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} className="rounded-xl" /></div>
// // // // //       </div>
// // // // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Branch *</Label>
// // // // //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// // // // //           <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select branch" /></SelectTrigger>
// // // // //           <SelectContent>{branches.map(b => <SelectItem key={b.branchId} value={String(b.branchId)}>{b.branchName}{b.branchCode ? ` (${b.branchCode})` : ""}</SelectItem>)}</SelectContent>
// // // // //         </Select>
// // // // //       </div>
// // // // //       <div className="grid grid-cols-2 gap-4">
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" className="rounded-xl" /></div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Address</Label><Input value={form.residentialAddress} onChange={setField("residentialAddress")} placeholder="Full address" className="rounded-xl" /></div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );

// // // // //   const renderStep2 = () => (
// // // // //     <div className="space-y-5">
// // // // //       <div>
// // // // //         <Label className="text-xs font-semibold text-gray-600">Employee Photo</Label>
// // // // //         <div className="mt-3"><CameraCapture onCapture={b => setForm(f => ({ ...f, profilePicture: b }))} captured={form.profilePicture || null} onClear={() => setForm(f => ({ ...f, profilePicture: "" }))} /></div>
// // // // //       </div>
// // // // //       <div className="border-t pt-5">
// // // // //         <p className="text-sm font-bold text-gray-700 mb-3">Salary Details</p>
// // // // //         <div className="grid grid-cols-3 gap-4">
// // // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" className="rounded-xl" /></div>
// // // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" className="rounded-xl" /></div>
// // // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" className="rounded-xl" /></div>
// // // // //         </div>
// // // // //         {form.basicSalary && (
// // // // //           <div className="mt-3 rounded-xl bg-green-50 border border-green-100 p-3 flex justify-between text-sm">
// // // // //             <span className="text-gray-500">Net Salary</span>
// // // // //             <span className="font-bold text-green-700">RWF {((Number(form.basicSalary)||0)+(Number(form.allowances)||0)-(Number(form.deductions)||0)).toLocaleString()}</span>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </div>
// // // // //   );

// // // // //   const renderStep3 = (isEdit = false) => {
// // // // //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
// // // // //     return (
// // // // //       <div className="space-y-4">
// // // // //         <div className="grid grid-cols-2 gap-4">
// // // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" className="rounded-xl" /></div>
// // // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Relationship</Label>
// // // // //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// // // // //               <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // // //               <SelectContent>{["Spouse","Parent","Sibling","Child","Friend","Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
// // // // //             </Select>
// // // // //           </div>
// // // // //         </div>
// // // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" className="rounded-xl" /></div>
// // // // //         {!isEdit && (
// // // // //           <div className="rounded-xl bg-gray-50 border p-4 text-sm space-y-2">
// // // // //             <p className="font-bold text-gray-700 mb-2">Summary</p>
// // // // //             {[["Name",`${form.firstName} ${form.lastName}`],["Email",form.email],["Position",form.jobTitle],["Branch",selectedBranch?.branchName||"—"],["Salary",form.basicSalary?`RWF ${Number(form.basicSalary).toLocaleString()}`:"—"]].map(([l,v]) => (
// // // // //               <div key={l} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
// // // // //                 <span className="text-gray-400">{l}</span>
// // // // //                 <span className="font-semibold text-gray-700">{v||"—"}</span>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     );
// // // // //   };

// // // // //   const navButtons = (isEdit = false) => (
// // // // //     <div className="flex justify-between pt-4 border-t mt-4">
// // // // //       <button onClick={() => setStep(s => s - 1)} disabled={step === 0} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40">
// // // // //         <ChevronLeft className="w-4 h-4" /> Back
// // // // //       </button>
// // // // //       {step < STEPS.length - 1 ? (
// // // // //         <button onClick={handleNextStep} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // // //           Continue <ChevronRight className="w-4 h-4" />
// // // // //         </button>
// // // // //       ) : (
// // // // //         <button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60" style={{ background: PRIMARY }}>
// // // // //           {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
// // // // //           {isEdit ? <><Save className="w-4 h-4" />Save Changes</> : "Register Employee"}
// // // // //         </button>
// // // // //       )}
// // // // //     </div>
// // // // //   );

// // // // //   if (loading) return (
// // // // //     <div className="flex items-center justify-center h-96">
// // // // //       <div className="flex flex-col items-center gap-3">
// // // // //         <Loader2 className="w-8 h-8 animate-spin" style={{ color: PRIMARY }} />
// // // // //         <p className="text-sm text-gray-400">Loading employees…</p>
// // // // //       </div>
// // // // //     </div>
// // // // //   );

// // // // //   return (
// // // // //     <div className="space-y-6">
// // // // //       {/* Header */}
// // // // //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// // // // //         <div>
// // // // //           <h1 className="text-2xl font-black text-gray-900">Employees</h1>
// // // // //           <p className="text-sm text-gray-400 mt-0.5">Manage people, roles, and employee records</p>
// // // // //         </div>

// // // // //         {user?.role === "admin" && (
// // // // //           <div className="flex gap-2 flex-wrap">
// // // // //             {/* Import */}
// // // // //             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
// // // // //               <DialogTrigger asChild>
// // // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // // // //                   <Download className="w-4 h-4" />Import Excel
// // // // //                 </button>
// // // // //               </DialogTrigger>
// // // // //               <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
// // // // //                 <DialogHeader>
// // // // //                   <DialogTitle>Import from Excel</DialogTitle>
// // // // //                   <DialogDescription>Upload .xlsx or .csv with employee data.</DialogDescription>
// // // // //                 </DialogHeader>
// // // // //                 <div className="space-y-4 mt-2">
// // // // //                   <label htmlFor="excel-upload" className="block">
// // // // //                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-300 transition-colors">
// // // // //                       <Download className="w-10 h-10 mx-auto text-gray-300 mb-2" />
// // // // //                       <p className="text-sm font-medium text-gray-600">{importing ? "Processing…" : "Click to upload Excel"}</p>
// // // // //                       <p className="text-xs text-gray-400 mt-1">.xlsx, .xls, .csv · max 10MB</p>
// // // // //                     </div>
// // // // //                     <input id="excel-upload" type="file" accept=".xlsx,.xls,.csv" onChange={async (e) => {
// // // // //                       const file = e.target.files?.[0]; if (!file) return;
// // // // //                       setImporting(true); setImportErrors([]); setImportPreview([]);
// // // // //                       try {
// // // // //                         const data = await file.arrayBuffer();
// // // // //                         const wb = XLSX.read(data); const ws = wb.Sheets[wb.SheetNames[0]];
// // // // //                         const rows: any[] = XLSX.utils.sheet_to_json(ws);
// // // // //                         const mapped = rows.map((row, idx) => {
// // // // //                           const firstName = row["First Name"]||row["FirstName"]||row["first_name"]||"";
// // // // //                           const lastName  = row["Last Name"] ||row["LastName"] ||row["last_name"] ||"";
// // // // //                           const email     = row["Email"]     ||row["email"]     ||"";
// // // // //                           const phone     = row["Phone"]     ||row["phone"]     ||"";
// // // // //                           const gender    = row["Gender"]    ||row["gender"]    ||"";
// // // // //                           const dob       = row["Date of Birth"]||row["DOB"]   ||"";
// // // // //                           const jobTitle  = row["Job Title"] ||row["jobTitle"]  ||"";
// // // // //                           const dept      = row["Department"]||row["department"]||"";
// // // // //                           const startDate = row["Start Date"]||row["Hire Date"] ||"";
// // // // //                           const errs: string[] = [];
// // // // //                           if (!firstName) errs.push(`Row ${idx+2}: First Name required`);
// // // // //                           if (!lastName)  errs.push(`Row ${idx+2}: Last Name required`);
// // // // //                           if (!email)     errs.push(`Row ${idx+2}: Email required`);
// // // // //                           if (!phone)     errs.push(`Row ${idx+2}: Phone required`);
// // // // //                           return { rowNumber: idx+2, firstName, lastName, email, phoneNumber1: phone, gender, dateOfBirth: dob, jobTitle, department: dept, employmentType: row["Employment Type"]||"Full-time", startDate, basicSalary: Number(row["Basic Salary"]||0), errors: errs };
// // // // //                         });
// // // // //                         setImportPreview(mapped.filter(m => m.errors.length === 0));
// // // // //                         setImportErrors(mapped.flatMap(m => m.errors));
// // // // //                       } catch { setImportErrors(["Failed to parse file"]); }
// // // // //                       finally { setImporting(false); }
// // // // //                     }} className="hidden" disabled={importing} />
// // // // //                   </label>
// // // // //                   {importErrors.length > 0 && (
// // // // //                     <div className="rounded-xl bg-red-50 border border-red-100 p-4">
// // // // //                       <p className="text-sm font-bold text-red-700 mb-2">{importErrors.length} Error(s)</p>
// // // // //                       <div className="max-h-40 overflow-y-auto space-y-1">
// // // // //                         {importErrors.slice(0,10).map((err, i) => <p key={i} className="text-xs text-red-600">• {err}</p>)}
// // // // //                         {importErrors.length > 10 && <p className="text-xs text-gray-400">…and {importErrors.length-10} more</p>}
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   )}
// // // // //                   {importPreview.length > 0 && (
// // // // //                     <div>
// // // // //                       <div className="flex items-center justify-between mb-3">
// // // // //                         <p className="text-sm font-bold text-gray-700">{importPreview.length} records ready</p>
// // // // //                         <button onClick={async () => {
// // // // //                           setImporting(true); let ok=0,fail=0;
// // // // //                           for (const emp of importPreview) { try { await employeeService.createEmployee(emp); ok++; } catch { fail++; } }
// // // // //                           toast({ title: "Import Complete", description: `${ok} imported, ${fail} failed.` });
// // // // //                           setIsImportDialogOpen(false); setImportPreview([]); setImportErrors([]);
// // // // //                           await fetchEmployees(); setImporting(false);
// // // // //                         }} disabled={importing} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // // //                           {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}Import {importPreview.length}
// // // // //                         </button>
// // // // //                       </div>
// // // // //                       <div className="border rounded-xl overflow-hidden text-sm">
// // // // //                         <table className="w-full"><thead className="bg-gray-50"><tr>
// // // // //                           {["Name","Email","Position"].map(h => <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>)}
// // // // //                         </tr></thead>
// // // // //                         <tbody>{importPreview.slice(0,5).map((emp, i) => (
// // // // //                           <tr key={i} className="border-t border-gray-50">
// // // // //                             <td className="px-4 py-2 text-gray-700">{emp.firstName} {emp.lastName}</td>
// // // // //                             <td className="px-4 py-2 text-gray-500">{emp.email}</td>
// // // // //                             <td className="px-4 py-2 text-gray-500">{emp.jobTitle}</td>
// // // // //                           </tr>
// // // // //                         ))}{importPreview.length > 5 && <tr><td colSpan={3} className="px-4 py-2 text-center text-gray-400 text-xs">…{importPreview.length-5} more</td></tr>}</tbody></table>
// // // // //                       </div>
// // // // //                     </div>
// // // // //                   )}
// // // // //                 </div>
// // // // //               </DialogContent>
// // // // //             </Dialog>

// // // // //             {/* Broadcast */}
// // // // //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// // // // //               <DialogTrigger asChild>
// // // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // // // //                   <Mail className="w-4 h-4" />Announce
// // // // //                 </button>
// // // // //               </DialogTrigger>
// // // // //               <DialogContent className="max-w-md">
// // // // //                 <DialogHeader><DialogTitle>Send Announcement</DialogTitle><DialogDescription>Email all {employees.length} employees.</DialogDescription></DialogHeader>
// // // // //                 <div className="space-y-4 pt-2">
// // // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({...a, subject: e.target.value}))} className="rounded-xl" placeholder="e.g. Important Update" /></div>
// // // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({...a, message: e.target.value}))} className="rounded-xl" /></div>
// // // // //                   <button onClick={handleBroadcast} disabled={sendingAnn} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // // //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Mail className="w-4 h-4" />Send Now</>}
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </DialogContent>
// // // // //             </Dialog>

// // // // //             {/* Salary */}
// // // // //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// // // // //               <DialogTrigger asChild>
// // // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // // // //                   <DollarSign className="w-4 h-4" />Salary
// // // // //                 </button>
// // // // //               </DialogTrigger>
// // // // //               <DialogContent>
// // // // //                 <DialogHeader><DialogTitle>Update Salary</DialogTitle></DialogHeader>
// // // // //                 <div className="space-y-4 pt-2">
// // // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employee *</Label>
// // // // //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({...s, employeeId: v}))}>
// // // // //                       <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // // //                       <SelectContent>{employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}</SelectContent>
// // // // //                     </Select>
// // // // //                   </div>
// // // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({...s, basicSalary: e.target.value}))} className="rounded-xl" /></div>
// // // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({...s, deductions: e.target.value}))} className="rounded-xl" /></div>
// // // // //                   <button onClick={async () => {
// // // // //                     if (!salaryForm.employeeId || !salaryForm.basicSalary) { toast({ title: "Required", variant: "destructive" }); return; }
// // // // //                     setSubmitting(true);
// // // // //                     try { await employeeService.updateEmployee(Number(salaryForm.employeeId), { basicSalary: Number(salaryForm.basicSalary), deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined }); toast({ title: "Salary updated!" }); setIsSalaryDialogOpen(false); await fetchEmployees(); }
// // // // //                     catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // // // //                     finally { setSubmitting(false); }
// // // // //                   }} disabled={submitting} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // // //                     {submitting && <Loader2 className="w-4 h-4 animate-spin" />}Save Salary
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </DialogContent>
// // // // //             </Dialog>

// // // // //             {/* Add Employee */}
// // // // //             <Dialog open={isAddDialogOpen} onOpenChange={o => { setIsAddDialogOpen(o); if (!o) resetForm(); }}>
// // // // //               <DialogTrigger asChild>
// // // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // // //                   <Plus className="w-4 h-4" />Add Employee
// // // // //                 </button>
// // // // //               </DialogTrigger>
// // // // //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // //                 <DialogHeader><DialogTitle>Register New Employee</DialogTitle><DialogDescription>A confirmation email will be sent automatically.</DialogDescription></DialogHeader>
// // // // //                 <StepIndicator current={step} />
// // // // //                 {step === 0 && renderStep0()}
// // // // //                 {step === 1 && renderStep1()}
// // // // //                 {step === 2 && renderStep2()}
// // // // //                 {step === 3 && renderStep3(false)}
// // // // //                 {navButtons(false)}
// // // // //               </DialogContent>
// // // // //             </Dialog>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       {/* Stats */}
// // // // //       <div className="grid grid-cols-3 gap-4">
// // // // //         {[
// // // // //           { title: "Total Employees", value: stats.total,   icon: <Users className="w-5 h-5" />,      color: PRIMARY   },
// // // // //           { title: "Active",          value: stats.active,  icon: <UserCheck className="w-5 h-5" />,   color: "#0ca678" },
// // // // //           { title: "On Leave",        value: stats.onLeave, icon: <Clock className="w-5 h-5" />,       color: "#f59f00" },
// // // // //         ].map(s => (
// // // // //           <div key={s.title} className="bg-white rounded-2xl p-5 flex items-center gap-4" style={{ border: `1px solid ${BORDER}` }}>
// // // // //             <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.color + "18" }}>
// // // // //               <span style={{ color: s.color }}>{s.icon}</span>
// // // // //             </div>
// // // // //             <div>
// // // // //               <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{s.title}</p>
// // // // //               <p className="text-2xl font-black text-gray-900 mt-0.5">{s.value}</p>
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}
// // // // //       </div>

// // // // //       {/* View Dialog */}
// // // // //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// // // // //         <DialogContent className="max-w-md">
// // // // //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// // // // //           {viewEmployee && (
// // // // //             <div className="space-y-4 pt-2">
// // // // //               <div className="flex items-center gap-4">
// // // // //                 <EmployeeAvatar profilePicture={viewEmployee.profilePicture} firstName={viewEmployee.firstName} lastName={viewEmployee.lastName} className="w-16 h-16" />
// // // // //                 <div>
// // // // //                   <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// // // // //                   <p className="text-sm text-gray-500">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// // // // //                   <StatusBadge status={viewEmployee.status} />
// // // // //                 </div>
// // // // //               </div>
// // // // //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
// // // // //                 {([["Email",viewEmployee.email],["Phone",viewEmployee.phoneNumber1],["Gender",viewEmployee.gender],["DOB",viewEmployee.dateOfBirth],["Employment",viewEmployee.employmentType],["Hire Date",viewEmployee.startDate],["Branch",getBranchName(viewEmployee.branchId)],["Salary",viewEmployee.basicSalary?`RWF ${viewEmployee.basicSalary.toLocaleString()}`:undefined]] as [string,string|undefined][]).filter(([,v]) => v).map(([l,v]) => (
// // // // //                   <div key={l}><p className="text-xs text-gray-400">{l}</p><p className="font-semibold text-gray-800 mt-0.5">{v}</p></div>
// // // // //                 ))}
// // // // //               </div>
// // // // //             </div>
// // // // //           )}
// // // // //         </DialogContent>
// // // // //       </Dialog>

// // // // //       {/* Edit Dialog */}
// // // // //       <Dialog open={isEditDialogOpen} onOpenChange={o => { setIsEditDialogOpen(o); if (!o) { resetForm(); setEditingEmployee(null); } }}>
// // // // //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // // //           <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
// // // // //           <StepIndicator current={step} />
// // // // //           {step === 0 && renderStep0()}
// // // // //           {step === 1 && renderStep1()}
// // // // //           {step === 2 && renderStep2()}
// // // // //           {step === 3 && renderStep3(true)}
// // // // //           {navButtons(true)}
// // // // //         </DialogContent>
// // // // //       </Dialog>

// // // // //       {/* Table */}
// // // // //       <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
// // // // //         {/* Table header/search */}
// // // // //         <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
// // // // //           <div className="relative flex-1">
// // // // //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
// // // // //             <Input className="pl-9 rounded-xl bg-gray-50 border-gray-100" placeholder="Search by name, role, or email…" value={search} onChange={e => setSearch(e.target.value)} />
// // // // //           </div>
// // // // //           {filterBranches.length > 0 && (
// // // // //             <Select value={branchFilter} onValueChange={setBranchFilter}>
// // // // //               <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-gray-50 border-gray-100">
// // // // //                 <Filter className="w-4 h-4 mr-2 text-gray-400" /><SelectValue placeholder="All Branches" />
// // // // //               </SelectTrigger>
// // // // //               <SelectContent>
// // // // //                 <SelectItem value="all">All Branches</SelectItem>
// // // // //                 {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// // // // //               </SelectContent>
// // // // //             </Select>
// // // // //           )}
// // // // //         </div>

// // // // //         {paginated.length > 0 ? (
// // // // //           <div>
// // // // //             <Table>
// // // // //               <TableHeader>
// // // // //                 <TableRow className="bg-gray-50 hover:bg-gray-50">
// // // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Name</TableHead>
// // // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Job Title</TableHead>
// // // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Department</TableHead>
// // // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Employment Type</TableHead>
// // // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Status</TableHead>
// // // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Join Date</TableHead>
// // // // //                   <TableHead className="text-right"></TableHead>
// // // // //                 </TableRow>
// // // // //               </TableHeader>
// // // // //               <TableBody>
// // // // //                 {paginated.map(emp => (
// // // // //                   <TableRow key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
// // // // //                     <TableCell>
// // // // //                       <div className="flex items-center gap-3">
// // // // //                         <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} />
// // // // //                         <div>
// // // // //                           <p className="font-semibold text-sm text-gray-900">{emp.firstName} {emp.lastName}</p>
// // // // //                           <p className="text-xs text-gray-400">{emp.employeeCode ? `EMP-${emp.employeeCode}` : emp.email}</p>
// // // // //                         </div>
// // // // //                       </div>
// // // // //                     </TableCell>
// // // // //                     <TableCell className="hidden md:table-cell text-sm text-gray-700">{emp.jobTitle||"—"}</TableCell>
// // // // //                     <TableCell className="hidden md:table-cell text-sm text-gray-500">{emp.department||"—"}</TableCell>
// // // // //                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{emp.employmentType||"—"}</TableCell>
// // // // //                     <TableCell><StatusBadge status={emp.status} /></TableCell>
// // // // //                     <TableCell className="hidden lg:table-cell text-sm text-gray-400">{emp.startDate||"—"}</TableCell>
// // // // //                     <TableCell className="text-right">
// // // // //                       <div className="flex items-center justify-end gap-1">
// // // // //                         <button onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors">
// // // // //                           <Eye className="w-4 h-4" />
// // // // //                         </button>
// // // // //                         {user?.role === "admin" && (
// // // // //                           <>
// // // // //                             <button onClick={() => openEditDialog(emp)} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
// // // // //                               <Edit2 className="w-4 h-4" />
// // // // //                             </button>
// // // // //                             <button onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
// // // // //                               <Trash2 className="w-4 h-4" />
// // // // //                             </button>
// // // // //                           </>
// // // // //                         )}
// // // // //                       </div>
// // // // //                     </TableCell>
// // // // //                   </TableRow>
// // // // //                 ))}
// // // // //               </TableBody>
// // // // //             </Table>
// // // // //             <div className="px-5 pb-5">
// // // // //               <Pagination currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} totalItems={totalItems} onPageChange={setCurrentPage} onPageSizeChange={s => { setPageSize(s); setCurrentPage(1); }} />
// // // // //             </div>
// // // // //           </div>
// // // // //         ) : (
// // // // //           <div className="text-center py-16">
// // // // //             <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
// // // // //             <p className="text-gray-400 font-medium">
// // // // //               {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
// // // // //             </p>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Employees;


// // // // // src/pages/Employees.tsx — Complete with fixed Import Dialog
// // // // import React, { useState, useEffect, useRef, useCallback } from "react";
// // // // import { Button } from "@/components/ui/button";
// // // // import { Input } from "@/components/ui/input";
// // // // import { Label } from "@/components/ui/label";
// // // // import { Textarea } from "@/components/ui/textarea";
// // // // import {
// // // //   Dialog, DialogContent, DialogHeader, DialogTitle,
// // // //   DialogTrigger, DialogDescription,
// // // // } from "@/components/ui/dialog";
// // // // import {
// // // //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // // // } from "@/components/ui/table";
// // // // import {
// // // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // // } from "@/components/ui/select";
// // // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // // import {
// // // //   Search, Plus, Users, Building2, DollarSign,
// // // //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// // // //   UserCheck, UserX, Clock, Eye, Edit2, Save, X, Mail, UserPlus,
// // // //   ChevronLeft, ChevronRight, Filter, Download,
// // // // } from "lucide-react";
// // // // import { useAuth } from "@/contexts/AuthContext";
// // // // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // // // import branchService, { Branch } from "@/services/branchService";
// // // // import { useToast } from "@/hooks/use-toast";
// // // // import * as XLSX from "xlsx";

// // // // const PRIMARY   = "#3b5bdb";
// // // // const BORDER    = "#e9ecef";
// // // // const BG        = "#f8f9fa";

// // // // // ─── Camera Component ──────────────────────────────────────────────────────────
// // // // type CameraStep = "idle" | "streaming" | "captured";
// // // // interface CameraCaptureProps { onCapture: (b: string) => void; captured: string | null; onClear?: () => void; }

// // // // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// // // //   const videoRef = useRef<HTMLVideoElement>(null);
// // // //   const canvasRef = useRef<HTMLCanvasElement>(null);
// // // //   const fileInputRef = useRef<HTMLInputElement>(null);
// // // //   const streamRef = useRef<MediaStream | null>(null);
// // // //   const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
// // // //   const [error, setError] = useState<string | null>(null);
// // // //   const stopCamera = useCallback(() => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; if (videoRef.current) videoRef.current.srcObject = null; }, []);
// // // //   const startCamera = async () => {
// // // //     setError(null); setStep("streaming");
// // // //     try {
// // // //       const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
// // // //       streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s;
// // // //     } catch (e: any) { setStep("idle"); setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera."); }
// // // //   };
// // // //   const takePicture = () => {
// // // //     if (!videoRef.current || !canvasRef.current) return;
// // // //     const v = videoRef.current; const c = canvasRef.current; const ctx = c.getContext("2d"); if (!ctx) return;
// // // //     const size = 400; c.width = c.height = size; const vw = v.videoWidth || 640, vh = v.videoHeight || 480; const crop = Math.min(vw, vh);
// // // //     ctx.save(); ctx.scale(-1, 1); ctx.drawImage(v, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size); ctx.restore();
// // // //     onCapture(c.toDataURL("image/jpeg", 0.85)); stopCamera(); setStep("captured");
// // // //   };
// // // //   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
// // // //     const file = e.target.files?.[0]; if (!file) return;
// // // //     if (!["image/jpeg","image/jpg","image/png","image/webp"].includes(file.type)) { setError("Please upload JPEG, PNG, or WEBP"); return; }
// // // //     if (file.size > 5*1024*1024) { setError("Image must be under 5MB"); return; }
// // // //     const reader = new FileReader();
// // // //     reader.onload = ev => { onCapture(ev.target?.result as string); setStep("captured"); setError(null); if (fileInputRef.current) fileInputRef.current.value = ""; };
// // // //     reader.readAsDataURL(file);
// // // //   };
// // // //   const retake = async () => { onCapture(""); setStep("streaming"); setError(null); try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } }); streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s; } catch { setStep("idle"); setError("Camera unavailable."); } };
// // // //   const clearImage = () => { onCapture(""); setStep("idle"); setError(null); if (onClear) onClear(); };
// // // //   useEffect(() => () => stopCamera(), [stopCamera]);
// // // //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// // // //   return (
// // // //     <div className="space-y-3">
// // // //       {error && <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}</div>}
// // // //       {step === "idle" && (
// // // //         <div className="space-y-2">
// // // //           <div className="flex gap-2">
// // // //             <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors"><Camera className="w-4 h-4" />Take Photo</button>
// // // //             <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors"><Download className="w-4 h-4" />Upload Photo</button>
// // // //           </div>
// // // //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// // // //           <p className="text-xs text-center text-gray-400">JPG, PNG or WEBP · max 5MB</p>
// // // //         </div>
// // // //       )}
// // // //       {step === "streaming" && (
// // // //         <div className="space-y-3">
// // // //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[300px] mx-auto">
// // // //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// // // //             <canvas ref={canvasRef} className="hidden" />
// // // //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-44 h-44 rounded-full border-4 border-white/60" /></div>
// // // //           </div>
// // // //           <div className="flex gap-2 justify-center max-w-[300px] mx-auto">
// // // //             <button onClick={takePicture} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}><Camera className="w-4 h-4" />Capture</button>
// // // //             <button onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //       {step === "captured" && captured && (
// // // //         <div className="flex flex-col items-center gap-3">
// // // //           <div className="relative">
// // // //             <img src={captured} alt="Employee" className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
// // // //             <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1"><CheckCircle2 className="w-3.5 h-3.5 text-white" /></div>
// // // //           </div>
// // // //           <div className="flex gap-2 flex-wrap justify-center">
// // // //             <button onClick={retake} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50"><RefreshCw className="w-3 h-3" />Retake</button>
// // // //             <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50"><Download className="w-3 h-3" />Upload</button>
// // // //             <button onClick={clearImage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs text-red-500 hover:bg-red-50"><X className="w-3 h-3" />Remove</button>
// // // //           </div>
// // // //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // };

// // // // // ─── Step Indicator ────────────────────────────────────────────────────────────
// // // // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
// // // // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// // // //   <div className="flex items-center mb-6">
// // // //     {STEPS.map((label, i) => (
// // // //       <React.Fragment key={label}>
// // // //         <div className="flex flex-col items-center gap-1">
// // // //           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
// // // //             ${i < current ? "bg-green-500 text-white" : i === current ? "text-white" : "bg-gray-100 text-gray-400"}`}
// // // //             style={i === current ? { background: PRIMARY } : {}}>
// // // //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// // // //           </div>
// // // //           <span className={`text-[10px] hidden sm:block ${i <= current ? "font-semibold text-gray-700" : "text-gray-400"}`}>{label}</span>
// // // //         </div>
// // // //         {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < current ? "bg-green-500" : "bg-gray-100"}`} />}
// // // //       </React.Fragment>
// // // //     ))}
// // // //   </div>
// // // // );

// // // // // ─── Status Badge ──────────────────────────────────────────────────────────────
// // // // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// // // //   const map: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
// // // //     Active:     { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
// // // //     Inactive:   { bg: "#f1f3f5", text: "#868e96", icon: <UserX className="w-3 h-3" /> },
// // // //     "On Leave": { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
// // // //     Terminated: { bg: "#ffe3e3", text: "#c92a2a", icon: <AlertCircle className="w-3 h-3" /> },
// // // //   };
// // // //   const s = map[status] || map.Active;
// // // //   return (
// // // //     <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
// // // //       {s.icon}{status}
// // // //     </span>
// // // //   );
// // // // };

// // // // // ─── Employee Avatar ───────────────────────────────────────────────────────────
// // // // const EmployeeAvatar: React.FC<{ profilePicture?: string | null; firstName?: string; lastName?: string; className?: string }> = ({
// // // //   profilePicture, firstName, lastName, className = "w-9 h-9",
// // // // }) => {
// // // //   const src = profilePicture ? (profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`) : null;
// // // //   return (
// // // //     <Avatar className={className}>
// // // //       {src && <AvatarImage src={src} className="object-cover" />}
// // // //       <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #4dabf7)` }}>
// // // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // // //       </AvatarFallback>
// // // //     </Avatar>
// // // //   );
// // // // };

// // // // // ─── Pagination ────────────────────────────────────────────────────────────────
// // // // const Pagination: React.FC<{
// // // //   currentPage: number; totalPages: number; pageSize: number;
// // // //   totalItems: number; onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
// // // // }> = ({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) => {
// // // //   const pages: (number | string)[] = [];
// // // //   if (totalPages <= 5) { for (let i = 1; i <= totalPages; i++) pages.push(i); }
// // // //   else if (currentPage <= 3) { [1,2,3,4].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages); }
// // // //   else if (currentPage >= totalPages - 2) { pages.push(1); pages.push("..."); for (let i = totalPages-3; i <= totalPages; i++) pages.push(i); }
// // // //   else { pages.push(1); pages.push("..."); [currentPage-1,currentPage,currentPage+1].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages); }

// // // //   const start = (currentPage - 1) * pageSize + 1;
// // // //   const end   = Math.min(currentPage * pageSize, totalItems);

// // // //   return (
// // // //     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4" style={{ borderTop: `1px solid ${BORDER}` }}>
// // // //       <div className="flex items-center gap-2 text-sm text-gray-400">
// // // //         <span>Show</span>
// // // //         <select value={pageSize} onChange={e => onPageSizeChange(Number(e.target.value))} className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 bg-white">
// // // //           {[5,10,20,50,100].map(s => <option key={s} value={s}>{s}</option>)}
// // // //         </select>
// // // //         <span className="hidden sm:inline">· Showing {start}–{end} of {totalItems}</span>
// // // //       </div>
// // // //       <div className="flex items-center gap-1">
// // // //         <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40">
// // // //           <ChevronLeft className="w-4 h-4" />
// // // //         </button>
// // // //         {pages.map((p, i) => typeof p === "number" ? (
// // // //           <button key={i} onClick={() => onPageChange(p)} className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${currentPage === p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`} style={currentPage === p ? { background: PRIMARY } : {}}>
// // // //             {p}
// // // //           </button>
// // // //         ) : <span key={i} className="px-1 text-gray-400 text-sm">…</span>)}
// // // //         <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40">
// // // //           <ChevronRight className="w-4 h-4" />
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // // ─── Fallback branches ─────────────────────────────────────────────────────────
// // // // const FALLBACK_BRANCHES: Branch[] = [
// // // //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // // //   { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // // //   { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // // //   { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
// // // // ];

// // // // const emptyForm = {
// // // //   firstName: "", lastName: "", middleName: "",
// // // //   email: "", phoneNumber1: "", phoneNumber2: "",
// // // //   gender: "", dateOfBirth: "",
// // // //   jobTitle: "", department: "", employmentType: "", startDate: "",
// // // //   branchId: "",
// // // //   basicSalary: "", allowances: "", deductions: "",
// // // //   nationalId: "", employeeCode: "",
// // // //   profilePicture: "",
// // // //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// // // //   residentialAddress: "", cityOfResidence: "",
// // // // };
// // // // type FormState = typeof emptyForm;

// // // // // ─── Main Component ────────────────────────────────────────────────────────────
// // // // const Employees = () => {
// // // //   const { user } = useAuth();
// // // //   const { toast } = useToast();
// // // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // // //   const [branches, setBranches]   = useState<Branch[]>(FALLBACK_BRANCHES);
// // // //   const [search, setSearch]       = useState("");
// // // //   const [branchFilter, setBranchFilter] = useState("all");
// // // //   const [loading, setLoading]     = useState(true);
// // // //   const [currentPage, setCurrentPage]   = useState(1);
// // // //   const [pageSize, setPageSize]         = useState(10);
// // // //   const [stats, setStats] = useState({ total: 0, active: 0, onLeave: 0 });

// // // //   const [isAddDialogOpen,  setIsAddDialogOpen]  = useState(false);
// // // //   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
// // // //   const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
// // // //   const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
// // // //   const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
// // // //   const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);

// // // //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// // // //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// // // //   const [step, setStep] = useState(0);
// // // //   const [form, setForm] = useState<FormState>({ ...emptyForm });
// // // //   const [submitting, setSubmitting] = useState(false);
// // // //   const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// // // //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// // // //   const [sendingAnn, setSendingAnn] = useState(false);
// // // //   const [importing, setImporting] = useState(false);
// // // //   const [importPreview, setImportPreview] = useState<any[]>([]);
// // // //   const [importErrors, setImportErrors] = useState<string[]>([]);

// // // //   const fetchEmployees = async () => { try { setLoading(true); setEmployees(await employeeService.getAllEmployees()); } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); } finally { setLoading(false); } };
// // // //   const fetchBranches  = async () => { try { const d = await branchService.getAllBranches(); if (d?.length) setBranches(d); } catch { setBranches(FALLBACK_BRANCHES); } };
// // // //   const fetchStats     = async () => { try { setStats(await employeeService.getEmployeeCounts()); } catch {} };

// // // //   useEffect(() => { fetchEmployees(); fetchStats(); fetchBranches(); }, []);
// // // //   useEffect(() => { setCurrentPage(1); }, [search, branchFilter]);

// // // //   const setField  = (f: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [f]: e.target.value }));
// // // //   const setSelect = (f: keyof FormState) => (v: string) => setForm(p => ({ ...p, [f]: v }));
// // // //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// // // //   const handleNextStep = () => {
// // // //     if (step === 0) {
// // // //       for (const [fail, msg] of [[!form.firstName,"First name required"],[!form.lastName,"Last name required"],[!form.email,"Email required"],[!form.phoneNumber1,"Phone required"],[!form.gender,"Gender required"],[!form.dateOfBirth,"Date of birth required"]] as [boolean,string][])
// // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // //     }
// // // //     if (step === 1) {
// // // //       for (const [fail, msg] of [[!form.jobTitle,"Job title required"],[!form.department,"Department required"],[!form.employmentType,"Employment type required"],[!form.startDate,"Start date required"],[!form.branchId,"Branch required"]] as [boolean,string][])
// // // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // // //     }
// // // //     if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
// // // //     setStep(s => s + 1);
// // // //   };

// // // //   const handleCreateEmployee = async () => {
// // // //     setSubmitting(true);
// // // //     try {
// // // //       await employeeService.createEmployee({
// // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // //         middleName: form.middleName?.trim() || undefined,
// // // //         email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
// // // //         phoneNumber2: form.phoneNumber2?.trim() || undefined,
// // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // //         basicSalary: Number(form.basicSalary),
// // // //         allowances: form.allowances ? Number(form.allowances) : undefined,
// // // //         deductions: form.deductions ? Number(form.deductions) : undefined,
// // // //         nationalId: form.nationalId?.trim() || undefined,
// // // //         employeeCode: form.employeeCode?.trim() || undefined,
// // // //         profilePicture: form.profilePicture || undefined,
// // // //         nextOfKinName: form.nextOfKinName?.trim() || undefined,
// // // //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// // // //         nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
// // // //         residentialAddress: form.residentialAddress?.trim() || undefined,
// // // //         cityOfResidence: form.cityOfResidence?.trim() || undefined,
// // // //       });
// // // //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// // // //       setIsAddDialogOpen(false); resetForm();
// // // //       await fetchEmployees(); await fetchStats();
// // // //     } catch (e: any) { toast({ title: "Error", description: e.message || "Failed", variant: "destructive" }); }
// // // //     finally { setSubmitting(false); }
// // // //   };

// // // //   const handleEditEmployee = async () => {
// // // //     if (!editingEmployee) return;
// // // //     setSubmitting(true);
// // // //     try {
// // // //       await employeeService.updateEmployee(editingEmployee.employeeId, {
// // // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // // //         middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
// // // //         phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
// // // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // // //         employmentType: form.employmentType, startDate: form.startDate,
// // // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // // //         basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
// // // //         nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
// // // //         profilePicture: form.profilePicture || undefined,
// // // //         nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
// // // //         nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
// // // //         cityOfResidence: form.cityOfResidence?.trim(),
// // // //       });
// // // //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} updated.` });
// // // //       setIsEditDialogOpen(false); resetForm(); setEditingEmployee(null);
// // // //       await fetchEmployees(); await fetchStats();
// // // //     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // // //     finally { setSubmitting(false); }
// // // //   };

// // // //   const openEditDialog = (emp: Employee) => {
// // // //     setEditingEmployee(emp);
// // // //     setForm({
// // // //       firstName: emp.firstName||"", lastName: emp.lastName||"", middleName: emp.middleName||"",
// // // //       email: emp.email||"", phoneNumber1: emp.phoneNumber1||"", phoneNumber2: emp.phoneNumber2||"",
// // // //       gender: emp.gender||"", dateOfBirth: emp.dateOfBirth||"",
// // // //       jobTitle: emp.jobTitle||"", department: emp.department||"",
// // // //       employmentType: emp.employmentType||"", startDate: emp.startDate||"",
// // // //       branchId: emp.branchId ? String(emp.branchId) : "",
// // // //       basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
// // // //       allowances: emp.allowances ? String(emp.allowances) : "",
// // // //       deductions: emp.deductions ? String(emp.deductions) : "",
// // // //       nationalId: emp.nationalId||"", employeeCode: emp.employeeCode||"",
// // // //       profilePicture: emp.profilePicture||"",
// // // //       nextOfKinName: emp.nextOfKinName||"", nextOfKinRelationship: emp.nextOfKinRelationship||"",
// // // //       nextOfKinPhone: emp.nextOfKinPhone||"", residentialAddress: emp.residentialAddress||"",
// // // //       cityOfResidence: emp.cityOfResidence||"",
// // // //     });
// // // //     setStep(0); setIsEditDialogOpen(true);
// // // //   };

// // // //   const handleDeleteEmployee = async (id: number, name: string) => {
// // // //     if (!window.confirm(`Delete ${name}?`)) return;
// // // //     try {
// // // //       await employeeService.deleteEmployee(id);
// // // //       toast({ title: "Deleted", description: `${name} removed.` });
// // // //       await fetchEmployees(); await fetchStats();
// // // //     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // // //   };

// // // //   const handleBroadcast = async () => {
// // // //     if (!announcement.subject.trim() || !announcement.message.trim()) { toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return; }
// // // //     setSendingAnn(true);
// // // //     try {
// // // //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// // // //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// // // //       if (result.success && result.data) {
// // // //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// // // //         setIsAnnouncementOpen(false); setAnnouncement({ subject: "", message: "" });
// // // //       } else { toast({ title: "Error", description: result.error, variant: "destructive" }); }
// // // //     } finally { setSendingAnn(false); }
// // // //   };

// // // //   const getBranchName = (id?: number) => {
// // // //     if (!id) return "Not Assigned";
// // // //     return branches.find(b => b.branchId === id)?.branchName || "Unknown";
// // // //   };

// // // //   const filtered = employees.filter(e => {
// // // //     const name = `${e.firstName??""} ${e.lastName??""}`.toLowerCase();
// // // //     const bn = getBranchName(e.branchId).toLowerCase();
// // // //     return (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// // // //       (branchFilter === "all" || bn === branchFilter);
// // // //   });

// // // //   const totalItems = filtered.length;
// // // //   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
// // // //   const paginated  = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
// // // //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// // // //   // ─── Form steps ───────────────────────────────────────────────────────────────
// // // //   const renderStep0 = () => (
// // // //     <div className="space-y-4">
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" className="rounded-xl" /></div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" className="rounded-xl" /></div>
// // // //       </div>
// // // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" className="rounded-xl" /></div>
// // // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" className="rounded-xl" /></div>
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" className="rounded-xl" /></div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" className="rounded-xl" /></div>
// // // //       </div>
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Gender *</Label>
// // // //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// // // //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // //             <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
// // // //           </Select>
// // // //         </div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} className="rounded-xl" /></div>
// // // //       </div>
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} className="rounded-xl" /></div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} className="rounded-xl" /></div>
// // // //       </div>
// // // //     </div>
// // // //   );

// // // //   const renderStep1 = () => (
// // // //     <div className="space-y-4">
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" className="rounded-xl" /></div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" className="rounded-xl" /></div>
// // // //       </div>
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employment Type *</Label>
// // // //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// // // //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // //             <SelectContent>
// // // //               <SelectItem value="Full-time">Full-time</SelectItem>
// // // //               <SelectItem value="Part-time">Part-time</SelectItem>
// // // //               <SelectItem value="Contract">Contract</SelectItem>
// // // //               <SelectItem value="Intern">Intern</SelectItem>
// // // //             </SelectContent>
// // // //           </Select>
// // // //         </div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} className="rounded-xl" /></div>
// // // //       </div>
// // // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Branch *</Label>
// // // //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// // // //           <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select branch" /></SelectTrigger>
// // // //           <SelectContent>{branches.map(b => <SelectItem key={b.branchId} value={String(b.branchId)}>{b.branchName}{b.branchCode ? ` (${b.branchCode})` : ""}</SelectItem>)}</SelectContent>
// // // //         </Select>
// // // //       </div>
// // // //       <div className="grid grid-cols-2 gap-4">
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" className="rounded-xl" /></div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Address</Label><Input value={form.residentialAddress} onChange={setField("residentialAddress")} placeholder="Full address" className="rounded-xl" /></div>
// // // //       </div>
// // // //     </div>
// // // //   );

// // // //   const renderStep2 = () => (
// // // //     <div className="space-y-5">
// // // //       <div>
// // // //         <Label className="text-xs font-semibold text-gray-600">Employee Photo</Label>
// // // //         <div className="mt-3"><CameraCapture onCapture={b => setForm(f => ({ ...f, profilePicture: b }))} captured={form.profilePicture || null} onClear={() => setForm(f => ({ ...f, profilePicture: "" }))} /></div>
// // // //       </div>
// // // //       <div className="border-t pt-5">
// // // //         <p className="text-sm font-bold text-gray-700 mb-3">Salary Details</p>
// // // //         <div className="grid grid-cols-3 gap-4">
// // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" className="rounded-xl" /></div>
// // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" className="rounded-xl" /></div>
// // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" className="rounded-xl" /></div>
// // // //         </div>
// // // //         {form.basicSalary && (
// // // //           <div className="mt-3 rounded-xl bg-green-50 border border-green-100 p-3 flex justify-between text-sm">
// // // //             <span className="text-gray-500">Net Salary</span>
// // // //             <span className="font-bold text-green-700">RWF {((Number(form.basicSalary)||0)+(Number(form.allowances)||0)-(Number(form.deductions)||0)).toLocaleString()}</span>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );

// // // //   const renderStep3 = (isEdit = false) => {
// // // //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
// // // //     return (
// // // //       <div className="space-y-4">
// // // //         <div className="grid grid-cols-2 gap-4">
// // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" className="rounded-xl" /></div>
// // // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Relationship</Label>
// // // //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// // // //               <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // //               <SelectContent>{["Spouse","Parent","Sibling","Child","Friend","Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
// // // //             </Select>
// // // //           </div>
// // // //         </div>
// // // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" className="rounded-xl" /></div>
// // // //         {!isEdit && (
// // // //           <div className="rounded-xl bg-gray-50 border p-4 text-sm space-y-2">
// // // //             <p className="font-bold text-gray-700 mb-2">Summary</p>
// // // //             {[["Name",`${form.firstName} ${form.lastName}`],["Email",form.email],["Position",form.jobTitle],["Branch",selectedBranch?.branchName||"—"],["Salary",form.basicSalary?`RWF ${Number(form.basicSalary).toLocaleString()}`:"—"]].map(([l,v]) => (
// // // //               <div key={l} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
// // // //                 <span className="text-gray-400">{l}</span>
// // // //                 <span className="font-semibold text-gray-700">{v||"—"}</span>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     );
// // // //   };

// // // //   const navButtons = (isEdit = false) => (
// // // //     <div className="flex justify-between pt-4 border-t mt-4">
// // // //       <button onClick={() => setStep(s => s - 1)} disabled={step === 0} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40">
// // // //         <ChevronLeft className="w-4 h-4" /> Back
// // // //       </button>
// // // //       {step < STEPS.length - 1 ? (
// // // //         <button onClick={handleNextStep} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // //           Continue <ChevronRight className="w-4 h-4" />
// // // //         </button>
// // // //       ) : (
// // // //         <button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60" style={{ background: PRIMARY }}>
// // // //           {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
// // // //           {isEdit ? <><Save className="w-4 h-4" />Save Changes</> : "Register Employee"}
// // // //         </button>
// // // //       )}
// // // //     </div>
// // // //   );

// // // //   if (loading) return (
// // // //     <div className="flex items-center justify-center h-96">
// // // //       <div className="flex flex-col items-center gap-3">
// // // //         <Loader2 className="w-8 h-8 animate-spin" style={{ color: PRIMARY }} />
// // // //         <p className="text-sm text-gray-400">Loading employees…</p>
// // // //       </div>
// // // //     </div>
// // // //   );

// // // //   return (
// // // //     <div className="space-y-6">
// // // //       {/* Header */}
// // // //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// // // //         <div>
// // // //           <h1 className="text-2xl font-black text-gray-900">Employees</h1>
// // // //           <p className="text-sm text-gray-400 mt-0.5">Manage people, roles, and employee records</p>
// // // //         </div>

// // // //         {user?.role === "admin" && (
// // // //           <div className="flex gap-2 flex-wrap">
// // // //             {/* Import Dialog */}
// // // //             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
// // // //               <DialogTrigger asChild>
// // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // // //                   <Download className="w-4 h-4" />Import Excel
// // // //                 </button>
// // // //               </DialogTrigger>
// // // //               <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
// // // //                 <DialogHeader>
// // // //                   <DialogTitle>Import from Excel</DialogTitle>
// // // //                   <DialogDescription>Upload .xlsx or .csv with employee data.</DialogDescription>
// // // //                 </DialogHeader>
// // // //                 <div className="space-y-4 mt-2">
// // // //                   <label htmlFor="excel-upload" className="block">
// // // //                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-300 transition-colors">
// // // //                       <Download className="w-10 h-10 mx-auto text-gray-300 mb-2" />
// // // //                       <p className="text-sm font-medium text-gray-600">{importing ? "Processing…" : "Click to upload Excel"}</p>
// // // //                       <p className="text-xs text-gray-400 mt-1">.xlsx, .xls, .csv · max 10MB</p>
// // // //                     </div>
// // // //                     <input id="excel-upload" type="file" accept=".xlsx,.xls,.csv" onChange={async (e) => {
// // // //                       const file = e.target.files?.[0]; if (!file) return;
// // // //                       setImporting(true); setImportErrors([]); setImportPreview([]);
// // // //                       try {
// // // //                         const data = await file.arrayBuffer();
// // // //                         const wb = XLSX.read(data); const ws = wb.Sheets[wb.SheetNames[0]];
// // // //                         const rows: any[] = XLSX.utils.sheet_to_json(ws);
// // // //                         const mapped = rows.map((row, idx) => {
// // // //                           const firstName = row["First Name"]||row["FirstName"]||row["first_name"]||"";
// // // //                           const lastName  = row["Last Name"] ||row["LastName"] ||row["last_name"] ||"";
// // // //                           const email     = row["Email"]     ||row["email"]     ||"";
// // // //                           const phone     = row["Phone"]     ||row["phone"]     ||"";
// // // //                           const gender    = row["Gender"]    ||row["gender"]    ||"";
// // // //                           const dob       = row["Date of Birth"]||row["DOB"]   ||"";
// // // //                           const jobTitle  = row["Job Title"] ||row["jobTitle"]  ||"";
// // // //                           const dept      = row["Department"]||row["department"]||"";
// // // //                           const startDate = row["Start Date"]||row["Hire Date"] ||"";
// // // //                           const errs: string[] = [];
// // // //                           if (!firstName) errs.push(`Row ${idx+2}: First Name required`);
// // // //                           if (!lastName)  errs.push(`Row ${idx+2}: Last Name required`);
// // // //                           if (!email)     errs.push(`Row ${idx+2}: Email required`);
// // // //                           if (!phone)     errs.push(`Row ${idx+2}: Phone required`);
// // // //                           return { rowNumber: idx+2, firstName, lastName, email, phoneNumber1: phone, gender, dateOfBirth: dob, jobTitle, department: dept, employmentType: row["Employment Type"]||"Full-time", startDate, basicSalary: Number(row["Basic Salary"]||0), errors: errs };
// // // //                         });
// // // //                         setImportPreview(mapped.filter(m => m.errors.length === 0));
// // // //                         setImportErrors(mapped.flatMap(m => m.errors));
// // // //                       } catch { setImportErrors(["Failed to parse file"]); }
// // // //                       finally { setImporting(false); }
// // // //                     }} className="hidden" disabled={importing} />
// // // //                   </label>
// // // //                   {importErrors.length > 0 && (
// // // //                     <div className="rounded-xl bg-red-50 border border-red-100 p-4">
// // // //                       <p className="text-sm font-bold text-red-700 mb-2">{importErrors.length} Error(s)</p>
// // // //                       <div className="max-h-40 overflow-y-auto space-y-1">
// // // //                         {importErrors.slice(0,10).map((err, i) => <p key={i} className="text-xs text-red-600">• {err}</p>)}
// // // //                         {importErrors.length > 10 && <p className="text-xs text-gray-400">…and {importErrors.length-10} more</p>}
// // // //                       </div>
// // // //                     </div>
// // // //                   )}
// // // //                   {importPreview.length > 0 && (
// // // //                     <div>
// // // //                       <div className="flex items-center justify-between mb-3">
// // // //                         <p className="text-sm font-bold text-gray-700">{importPreview.length} records ready</p>
// // // //                         <button onClick={async () => {
// // // //                           setImporting(true); let ok=0,fail=0;
// // // //                           for (const emp of importPreview) { try { await employeeService.createEmployee(emp); ok++; } catch { fail++; } }
// // // //                           toast({ title: "Import Complete", description: `${ok} imported, ${fail} failed.` });
// // // //                           setIsImportDialogOpen(false); setImportPreview([]); setImportErrors([]);
// // // //                           await fetchEmployees(); setImporting(false);
// // // //                         }} disabled={importing} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // //                           {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}Import {importPreview.length}
// // // //                         </button>
// // // //                       </div>
// // // //                       <div className="border rounded-xl overflow-hidden text-sm">
// // // //                         <table className="w-full">
// // // //                           <thead className="bg-gray-50">
// // // //                             <tr>
// // // //                               {["Name", "Email", "Position"].map(h => (
// // // //                                 <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
// // // //                               ))}
// // // //                             </tr>
// // // //                           </thead>
// // // //                           <tbody>
// // // //                             {importPreview.slice(0, 5).map((emp, i) => (
// // // //                               <tr key={i} className="border-t border-gray-50">
// // // //                                 <td className="px-4 py-2 text-gray-700">{emp.firstName} {emp.lastName}</td>
// // // //                                 <td className="px-4 py-2 text-gray-500">{emp.email}</td>
// // // //                                 <td className="px-4 py-2 text-gray-500">{emp.jobTitle}</td>
// // // //                               </tr>
// // // //                             ))}
// // // //                             {importPreview.length > 5 && (
// // // //                               <tr>
// // // //                                 <td colSpan={3} className="px-4 py-2 text-center text-gray-400 text-xs">
// // // //                                   …{importPreview.length - 5} more
// // // //                                 </td>
// // // //                               </tr>
// // // //                             )}
// // // //                           </tbody>
// // // //                         </table>
// // // //                       </div>
// // // //                     </div>
// // // //                   )}
// // // //                 </div>
// // // //               </DialogContent>
// // // //             </Dialog>

// // // //             {/* Broadcast */}
// // // //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// // // //               <DialogTrigger asChild>
// // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // // //                   <Mail className="w-4 h-4" />Announce
// // // //                 </button>
// // // //               </DialogTrigger>
// // // //               <DialogContent className="max-w-md">
// // // //                 <DialogHeader><DialogTitle>Send Announcement</DialogTitle><DialogDescription>Email all {employees.length} employees.</DialogDescription></DialogHeader>
// // // //                 <div className="space-y-4 pt-2">
// // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({...a, subject: e.target.value}))} className="rounded-xl" placeholder="e.g. Important Update" /></div>
// // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({...a, message: e.target.value}))} className="rounded-xl" /></div>
// // // //                   <button onClick={handleBroadcast} disabled={sendingAnn} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Mail className="w-4 h-4" />Send Now</>}
// // // //                   </button>
// // // //                 </div>
// // // //               </DialogContent>
// // // //             </Dialog>

// // // //             {/* Salary */}
// // // //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// // // //               <DialogTrigger asChild>
// // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // // //                   <DollarSign className="w-4 h-4" />Salary
// // // //                 </button>
// // // //               </DialogTrigger>
// // // //               <DialogContent>
// // // //                 <DialogHeader><DialogTitle>Update Salary</DialogTitle></DialogHeader>
// // // //                 <div className="space-y-4 pt-2">
// // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employee *</Label>
// // // //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({...s, employeeId: v}))}>
// // // //                       <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // // //                       <SelectContent>{employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}</SelectContent>
// // // //                     </Select>
// // // //                   </div>
// // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({...s, basicSalary: e.target.value}))} className="rounded-xl" /></div>
// // // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({...s, deductions: e.target.value}))} className="rounded-xl" /></div>
// // // //                   <button onClick={async () => {
// // // //                     if (!salaryForm.employeeId || !salaryForm.basicSalary) { toast({ title: "Required", variant: "destructive" }); return; }
// // // //                     setSubmitting(true);
// // // //                     try { await employeeService.updateEmployee(Number(salaryForm.employeeId), { basicSalary: Number(salaryForm.basicSalary), deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined }); toast({ title: "Salary updated!" }); setIsSalaryDialogOpen(false); await fetchEmployees(); }
// // // //                     catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // // //                     finally { setSubmitting(false); }
// // // //                   }} disabled={submitting} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // //                     {submitting && <Loader2 className="w-4 h-4 animate-spin" />}Save Salary
// // // //                   </button>
// // // //                 </div>
// // // //               </DialogContent>
// // // //             </Dialog>

// // // //             {/* Add Employee */}
// // // //             <Dialog open={isAddDialogOpen} onOpenChange={o => { setIsAddDialogOpen(o); if (!o) resetForm(); }}>
// // // //               <DialogTrigger asChild>
// // // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // // //                   <Plus className="w-4 h-4" />Add Employee
// // // //                 </button>
// // // //               </DialogTrigger>
// // // //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // //                 <DialogHeader><DialogTitle>Register New Employee</DialogTitle><DialogDescription>A confirmation email will be sent automatically.</DialogDescription></DialogHeader>
// // // //                 <StepIndicator current={step} />
// // // //                 {step === 0 && renderStep0()}
// // // //                 {step === 1 && renderStep1()}
// // // //                 {step === 2 && renderStep2()}
// // // //                 {step === 3 && renderStep3(false)}
// // // //                 {navButtons(false)}
// // // //               </DialogContent>
// // // //             </Dialog>
// // // //           </div>
// // // //         )}
// // // //       </div>

// // // //       {/* Stats */}
// // // //       <div className="grid grid-cols-3 gap-4">
// // // //         {[
// // // //           { title: "Total Employees", value: stats.total,   icon: <Users className="w-5 h-5" />,      color: PRIMARY   },
// // // //           { title: "Active",          value: stats.active,  icon: <UserCheck className="w-5 h-5" />,   color: "#0ca678" },
// // // //           { title: "On Leave",        value: stats.onLeave, icon: <Clock className="w-5 h-5" />,       color: "#f59f00" },
// // // //         ].map(s => (
// // // //           <div key={s.title} className="bg-white rounded-2xl p-5 flex items-center gap-4" style={{ border: `1px solid ${BORDER}` }}>
// // // //             <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.color + "18" }}>
// // // //               <span style={{ color: s.color }}>{s.icon}</span>
// // // //             </div>
// // // //             <div>
// // // //               <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{s.title}</p>
// // // //               <p className="text-2xl font-black text-gray-900 mt-0.5">{s.value}</p>
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div>

// // // //       {/* View Dialog */}
// // // //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// // // //         <DialogContent className="max-w-md">
// // // //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// // // //           {viewEmployee && (
// // // //             <div className="space-y-4 pt-2">
// // // //               <div className="flex items-center gap-4">
// // // //                 <EmployeeAvatar profilePicture={viewEmployee.profilePicture} firstName={viewEmployee.firstName} lastName={viewEmployee.lastName} className="w-16 h-16" />
// // // //                 <div>
// // // //                   <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// // // //                   <p className="text-sm text-gray-500">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// // // //                   <StatusBadge status={viewEmployee.status} />
// // // //                 </div>
// // // //               </div>
// // // //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
// // // //                 {([["Email",viewEmployee.email],["Phone",viewEmployee.phoneNumber1],["Gender",viewEmployee.gender],["DOB",viewEmployee.dateOfBirth],["Employment",viewEmployee.employmentType],["Hire Date",viewEmployee.startDate],["Branch",getBranchName(viewEmployee.branchId)],["Salary",viewEmployee.basicSalary?`RWF ${viewEmployee.basicSalary.toLocaleString()}`:undefined]] as [string,string|undefined][]).filter(([,v]) => v).map(([l,v]) => (
// // // //                   <div key={l}><p className="text-xs text-gray-400">{l}</p><p className="font-semibold text-gray-800 mt-0.5">{v}</p></div>
// // // //                 ))}
// // // //               </div>
// // // //             </div>
// // // //           )}
// // // //         </DialogContent>
// // // //       </Dialog>

// // // //       {/* Edit Dialog */}
// // // //       <Dialog open={isEditDialogOpen} onOpenChange={o => { setIsEditDialogOpen(o); if (!o) { resetForm(); setEditingEmployee(null); } }}>
// // // //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // // //           <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
// // // //           <StepIndicator current={step} />
// // // //           {step === 0 && renderStep0()}
// // // //           {step === 1 && renderStep1()}
// // // //           {step === 2 && renderStep2()}
// // // //           {step === 3 && renderStep3(true)}
// // // //           {navButtons(true)}
// // // //         </DialogContent>
// // // //       </Dialog>

// // // //       {/* Table */}
// // // //       <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
// // // //         {/* Table header/search */}
// // // //         <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
// // // //           <div className="relative flex-1">
// // // //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
// // // //             <Input className="pl-9 rounded-xl bg-gray-50 border-gray-100" placeholder="Search by name, role, or email…" value={search} onChange={e => setSearch(e.target.value)} />
// // // //           </div>
// // // //           {filterBranches.length > 0 && (
// // // //             <Select value={branchFilter} onValueChange={setBranchFilter}>
// // // //               <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-gray-50 border-gray-100">
// // // //                 <Filter className="w-4 h-4 mr-2 text-gray-400" /><SelectValue placeholder="All Branches" />
// // // //               </SelectTrigger>
// // // //               <SelectContent>
// // // //                 <SelectItem value="all">All Branches</SelectItem>
// // // //                 {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// // // //               </SelectContent>
// // // //             </Select>
// // // //           )}
// // // //         </div>

// // // //         {paginated.length > 0 ? (
// // // //           <div>
// // // //             <Table>
// // // //               <TableHeader>
// // // //                 <TableRow className="bg-gray-50 hover:bg-gray-50">
// // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Name</TableHead>
// // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Job Title</TableHead>
// // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Department</TableHead>
// // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Employment Type</TableHead>
// // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Status</TableHead>
// // // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Join Date</TableHead>
// // // //                   <TableHead className="text-right"></TableHead>
// // // //                 </TableRow>
// // // //               </TableHeader>
// // // //               <TableBody>
// // // //                 {paginated.map(emp => (
// // // //                   <TableRow key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
// // // //                     <TableCell>
// // // //                       <div className="flex items-center gap-3">
// // // //                         <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} />
// // // //                         <div>
// // // //                           <p className="font-semibold text-sm text-gray-900">{emp.firstName} {emp.lastName}</p>
// // // //                           <p className="text-xs text-gray-400">{emp.employeeCode ? `EMP-${emp.employeeCode}` : emp.email}</p>
// // // //                         </div>
// // // //                       </div>
// // // //                     </TableCell>
// // // //                     <TableCell className="hidden md:table-cell text-sm text-gray-700">{emp.jobTitle||"—"}</TableCell>
// // // //                     <TableCell className="hidden md:table-cell text-sm text-gray-500">{emp.department||"—"}</TableCell>
// // // //                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{emp.employmentType||"—"}</TableCell>
// // // //                     <TableCell><StatusBadge status={emp.status} /></TableCell>
// // // //                     <TableCell className="hidden lg:table-cell text-sm text-gray-400">{emp.startDate||"—"}</TableCell>
// // // //                     <TableCell className="text-right">
// // // //                       <div className="flex items-center justify-end gap-1">
// // // //                         <button onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors">
// // // //                           <Eye className="w-4 h-4" />
// // // //                         </button>
// // // //                         {user?.role === "admin" && (
// // // //                           <>
// // // //                             <button onClick={() => openEditDialog(emp)} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
// // // //                               <Edit2 className="w-4 h-4" />
// // // //                             </button>
// // // //                             <button onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
// // // //                               <Trash2 className="w-4 h-4" />
// // // //                             </button>
// // // //                           </>
// // // //                         )}
// // // //                       </div>
// // // //                     </TableCell>
// // // //                   </TableRow>
// // // //                 ))}
// // // //               </TableBody>
// // // //             </Table>
// // // //             <div className="px-5 pb-5">
// // // //               <Pagination currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} totalItems={totalItems} onPageChange={setCurrentPage} onPageSizeChange={s => { setPageSize(s); setCurrentPage(1); }} />
// // // //             </div>
// // // //           </div>
// // // //         ) : (
// // // //           <div className="text-center py-16">
// // // //             <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
// // // //             <p className="text-gray-400 font-medium">
// // // //               {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
// // // //             </p>
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Employees;



// // // // src/pages/Employees.tsx — Stats section removed, teal theme
// // // import React, { useState, useEffect, useRef, useCallback } from "react";
// // // import { Button } from "@/components/ui/button";
// // // import { Input } from "@/components/ui/input";
// // // import { Label } from "@/components/ui/label";
// // // import { Textarea } from "@/components/ui/textarea";
// // // import {
// // //   Dialog, DialogContent, DialogHeader, DialogTitle,
// // //   DialogTrigger, DialogDescription,
// // // } from "@/components/ui/dialog";
// // // import {
// // //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // // } from "@/components/ui/table";
// // // import {
// // //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // // } from "@/components/ui/select";
// // // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // // import {
// // //   Search, Plus, Users, Building2, DollarSign,
// // //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// // //   UserX, Clock, Eye, Edit2, Save, X, Mail, Download,
// // //   ChevronLeft, ChevronRight, Filter,
// // // } from "lucide-react";
// // // import { useAuth } from "@/contexts/AuthContext";
// // // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // // import branchService, { Branch } from "@/services/branchService";
// // // import { useToast } from "@/hooks/use-toast";
// // // import * as XLSX from "xlsx";

// // // const PRIMARY   = "#1a56a0";
// // // const BORDER    = "#e9ecef";
// // // const BG        = "#f8f9fa";

// // // // ─── Camera Component ──────────────────────────────────────────────────────────
// // // type CameraStep = "idle" | "streaming" | "captured";
// // // interface CameraCaptureProps { onCapture: (b: string) => void; captured: string | null; onClear?: () => void; }

// // // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// // //   const videoRef = useRef<HTMLVideoElement>(null);
// // //   const canvasRef = useRef<HTMLCanvasElement>(null);
// // //   const fileInputRef = useRef<HTMLInputElement>(null);
// // //   const streamRef = useRef<MediaStream | null>(null);
// // //   const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
// // //   const [error, setError] = useState<string | null>(null);
// // //   const stopCamera = useCallback(() => { streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; if (videoRef.current) videoRef.current.srcObject = null; }, []);
// // //   const startCamera = async () => {
// // //     setError(null); setStep("streaming");
// // //     try {
// // //       const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } } });
// // //       streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s;
// // //     } catch (e: any) { setStep("idle"); setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera."); }
// // //   };
// // //   const takePicture = () => {
// // //     if (!videoRef.current || !canvasRef.current) return;
// // //     const v = videoRef.current; const c = canvasRef.current; const ctx = c.getContext("2d"); if (!ctx) return;
// // //     const size = 400; c.width = c.height = size; const vw = v.videoWidth || 640, vh = v.videoHeight || 480; const crop = Math.min(vw, vh);
// // //     ctx.save(); ctx.scale(-1, 1); ctx.drawImage(v, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size); ctx.restore();
// // //     onCapture(c.toDataURL("image/jpeg", 0.85)); stopCamera(); setStep("captured");
// // //   };
// // //   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
// // //     const file = e.target.files?.[0]; if (!file) return;
// // //     if (!["image/jpeg","image/jpg","image/png","image/webp"].includes(file.type)) { setError("Please upload JPEG, PNG, or WEBP"); return; }
// // //     if (file.size > 5*1024*1024) { setError("Image must be under 5MB"); return; }
// // //     const reader = new FileReader();
// // //     reader.onload = ev => { onCapture(ev.target?.result as string); setStep("captured"); setError(null); if (fileInputRef.current) fileInputRef.current.value = ""; };
// // //     reader.readAsDataURL(file);
// // //   };
// // //   const retake = async () => { onCapture(""); setStep("streaming"); setError(null); try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } }); streamRef.current = s; if (videoRef.current) videoRef.current.srcObject = s; } catch { setStep("idle"); setError("Camera unavailable."); } };
// // //   const clearImage = () => { onCapture(""); setStep("idle"); setError(null); if (onClear) onClear(); };
// // //   useEffect(() => () => stopCamera(), [stopCamera]);
// // //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// // //   return (
// // //     <div className="space-y-3">
// // //       {error && <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 flex items-start gap-2"><AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}</div>}
// // //       {step === "idle" && (
// // //         <div className="space-y-2">
// // //           <div className="flex gap-2">
// // //             <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-teal-300 hover:text-teal-500 transition-colors"><Camera className="w-4 h-4" />Take Photo</button>
// // //             <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-teal-300 hover:text-teal-500 transition-colors"><Download className="w-4 h-4" />Upload Photo</button>
// // //           </div>
// // //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// // //           <p className="text-xs text-center text-gray-400">JPG, PNG or WEBP · max 5MB</p>
// // //         </div>
// // //       )}
// // //       {step === "streaming" && (
// // //         <div className="space-y-3">
// // //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[300px] mx-auto">
// // //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// // //             <canvas ref={canvasRef} className="hidden" />
// // //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-44 h-44 rounded-full border-4 border-white/60" /></div>
// // //           </div>
// // //           <div className="flex gap-2 justify-center max-w-[300px] mx-auto">
// // //             <button onClick={takePicture} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}><Camera className="w-4 h-4" />Capture</button>
// // //             <button onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
// // //           </div>
// // //         </div>
// // //       )}
// // //       {step === "captured" && captured && (
// // //         <div className="flex flex-col items-center gap-3">
// // //           <div className="relative">
// // //             <img src={captured} alt="Employee" className="w-24 h-24 rounded-full object-cover border-4 border-teal-100" />
// // //             <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1"><CheckCircle2 className="w-3.5 h-3.5 text-white" /></div>
// // //           </div>
// // //           <div className="flex gap-2 flex-wrap justify-center">
// // //             <button onClick={retake} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50"><RefreshCw className="w-3 h-3" />Retake</button>
// // //             <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50"><Download className="w-3 h-3" />Upload</button>
// // //             <button onClick={clearImage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs text-red-500 hover:bg-red-50"><X className="w-3 h-3" />Remove</button>
// // //           </div>
// // //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // // ─── Step Indicator ────────────────────────────────────────────────────────────
// // // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];
// // // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// // //   <div className="flex items-center mb-6">
// // //     {STEPS.map((label, i) => (
// // //       <React.Fragment key={label}>
// // //         <div className="flex flex-col items-center gap-1">
// // //           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
// // //             ${i < current ? "bg-green-500 text-white" : i === current ? "text-white" : "bg-gray-100 text-gray-400"}`}
// // //             style={i === current ? { background: PRIMARY } : {}}>
// // //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// // //           </div>
// // //           <span className={`text-[10px] hidden sm:block ${i <= current ? "font-semibold text-gray-700" : "text-gray-400"}`}>{label}</span>
// // //         </div>
// // //         {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < current ? "bg-green-500" : "bg-gray-100"}`} />}
// // //       </React.Fragment>
// // //     ))}
// // //   </div>
// // // );

// // // // ─── Status Badge ──────────────────────────────────────────────────────────────
// // // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// // //   const map: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
// // //     Active:     { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
// // //     Inactive:   { bg: "#f1f3f5", text: "#868e96", icon: <UserX className="w-3 h-3" /> },
// // //     "On Leave": { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
// // //     Terminated: { bg: "#ffe3e3", text: "#c92a2a", icon: <AlertCircle className="w-3 h-3" /> },
// // //   };
// // //   const s = map[status] || map.Active;
// // //   return (
// // //     <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
// // //       {s.icon}{status}
// // //     </span>
// // //   );
// // // };

// // // // ─── Employee Avatar ───────────────────────────────────────────────────────────
// // // const EmployeeAvatar: React.FC<{ profilePicture?: string | null; firstName?: string; lastName?: string; className?: string }> = ({
// // //   profilePicture, firstName, lastName, className = "w-9 h-9",
// // // }) => {
// // //   const src = profilePicture ? (profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`) : null;
// // //   return (
// // //     <Avatar className={className}>
// // //       {src && <AvatarImage src={src} className="object-cover" />}
// // //       <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #14b8a6)` }}>
// // //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// // //       </AvatarFallback>
// // //     </Avatar>
// // //   );
// // // };

// // // // ─── Pagination ────────────────────────────────────────────────────────────────
// // // const Pagination: React.FC<{
// // //   currentPage: number; totalPages: number; pageSize: number;
// // //   totalItems: number; onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
// // // }> = ({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) => {
// // //   const pages: (number | string)[] = [];
// // //   if (totalPages <= 5) { for (let i = 1; i <= totalPages; i++) pages.push(i); }
// // //   else if (currentPage <= 3) { [1,2,3,4].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages); }
// // //   else if (currentPage >= totalPages - 2) { pages.push(1); pages.push("..."); for (let i = totalPages-3; i <= totalPages; i++) pages.push(i); }
// // //   else { pages.push(1); pages.push("..."); [currentPage-1,currentPage,currentPage+1].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages); }

// // //   const start = (currentPage - 1) * pageSize + 1;
// // //   const end   = Math.min(currentPage * pageSize, totalItems);

// // //   return (
// // //     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4" style={{ borderTop: `1px solid ${BORDER}` }}>
// // //       <div className="flex items-center gap-2 text-sm text-gray-400">
// // //         <span>Show</span>
// // //         <select value={pageSize} onChange={e => onPageSizeChange(Number(e.target.value))} className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 bg-white">
// // //           {[5,10,20,50,100].map(s => <option key={s} value={s}>{s}</option>)}
// // //         </select>
// // //         <span className="hidden sm:inline">· Showing {start}–{end} of {totalItems}</span>
// // //       </div>
// // //       <div className="flex items-center gap-1">
// // //         <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40">
// // //           <ChevronLeft className="w-4 h-4" />
// // //         </button>
// // //         {pages.map((p, i) => typeof p === "number" ? (
// // //           <button key={i} onClick={() => onPageChange(p)} className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${currentPage === p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`} style={currentPage === p ? { background: PRIMARY } : {}}>
// // //             {p}
// // //           </button>
// // //         ) : <span key={i} className="px-1 text-gray-400 text-sm">…</span>)}
// // //         <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40">
// // //           <ChevronRight className="w-4 h-4" />
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // // ─── Fallback branches ─────────────────────────────────────────────────────────
// // // const FALLBACK_BRANCHES: Branch[] = [
// // //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// // //   { branchId: 30004, branchName: "Nyamirambo", branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// // //   { branchId: 1, branchName: "Musanze", branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// // //   { branchId: 2, branchName: "Rubavu", branchCode: "WST-001", location: "Western Province", status: "Active" },
// // // ];

// // // const emptyForm = {
// // //   firstName: "", lastName: "", middleName: "",
// // //   email: "", phoneNumber1: "", phoneNumber2: "",
// // //   gender: "", dateOfBirth: "",
// // //   jobTitle: "", department: "", employmentType: "", startDate: "",
// // //   branchId: "",
// // //   basicSalary: "", allowances: "", deductions: "",
// // //   nationalId: "", employeeCode: "",
// // //   profilePicture: "",
// // //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// // //   residentialAddress: "", cityOfResidence: "",
// // // };
// // // type FormState = typeof emptyForm;

// // // // ─── Main Component ────────────────────────────────────────────────────────────
// // // const Employees = () => {
// // //   const { user } = useAuth();
// // //   const { toast } = useToast();
// // //   const [employees, setEmployees] = useState<Employee[]>([]);
// // //   const [branches, setBranches]   = useState<Branch[]>(FALLBACK_BRANCHES);
// // //   const [search, setSearch]       = useState("");
// // //   const [branchFilter, setBranchFilter] = useState("all");
// // //   const [loading, setLoading]     = useState(true);
// // //   const [currentPage, setCurrentPage]   = useState(1);
// // //   const [pageSize, setPageSize]         = useState(10);

// // //   const [isAddDialogOpen,  setIsAddDialogOpen]  = useState(false);
// // //   const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
// // //   const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
// // //   const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
// // //   const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
// // //   const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);

// // //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// // //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// // //   const [step, setStep] = useState(0);
// // //   const [form, setForm] = useState<FormState>({ ...emptyForm });
// // //   const [submitting, setSubmitting] = useState(false);
// // //   const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// // //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// // //   const [sendingAnn, setSendingAnn] = useState(false);
// // //   const [importing, setImporting] = useState(false);
// // //   const [importPreview, setImportPreview] = useState<any[]>([]);
// // //   const [importErrors, setImportErrors] = useState<string[]>([]);

// // //   const fetchEmployees = async () => { try { setLoading(true); setEmployees(await employeeService.getAllEmployees()); } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); } finally { setLoading(false); } };
// // //   const fetchBranches  = async () => { try { const d = await branchService.getAllBranches(); if (d?.length) setBranches(d); } catch { setBranches(FALLBACK_BRANCHES); } };

// // //   useEffect(() => { fetchEmployees(); fetchBranches(); }, []);
// // //   useEffect(() => { setCurrentPage(1); }, [search, branchFilter]);

// // //   const setField  = (f: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm(p => ({ ...p, [f]: e.target.value }));
// // //   const setSelect = (f: keyof FormState) => (v: string) => setForm(p => ({ ...p, [f]: v }));
// // //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// // //   const handleNextStep = () => {
// // //     if (step === 0) {
// // //       for (const [fail, msg] of [[!form.firstName,"First name required"],[!form.lastName,"Last name required"],[!form.email,"Email required"],[!form.phoneNumber1,"Phone required"],[!form.gender,"Gender required"],[!form.dateOfBirth,"Date of birth required"]] as [boolean,string][])
// // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // //     }
// // //     if (step === 1) {
// // //       for (const [fail, msg] of [[!form.jobTitle,"Job title required"],[!form.department,"Department required"],[!form.employmentType,"Employment type required"],[!form.startDate,"Start date required"],[!form.branchId,"Branch required"]] as [boolean,string][])
// // //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// // //     }
// // //     if (step === 2 && !form.basicSalary) { toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return; }
// // //     setStep(s => s + 1);
// // //   };

// // //   const handleCreateEmployee = async () => {
// // //     setSubmitting(true);
// // //     try {
// // //       await employeeService.createEmployee({
// // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // //         middleName: form.middleName?.trim() || undefined,
// // //         email: form.email.trim().toLowerCase(), phoneNumber1: form.phoneNumber1.trim(),
// // //         phoneNumber2: form.phoneNumber2?.trim() || undefined,
// // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // //         employmentType: form.employmentType, startDate: form.startDate,
// // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // //         basicSalary: Number(form.basicSalary),
// // //         allowances: form.allowances ? Number(form.allowances) : undefined,
// // //         deductions: form.deductions ? Number(form.deductions) : undefined,
// // //         nationalId: form.nationalId?.trim() || undefined,
// // //         employeeCode: form.employeeCode?.trim() || undefined,
// // //         profilePicture: form.profilePicture || undefined,
// // //         nextOfKinName: form.nextOfKinName?.trim() || undefined,
// // //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// // //         nextOfKinPhone: form.nextOfKinPhone?.trim() || undefined,
// // //         residentialAddress: form.residentialAddress?.trim() || undefined,
// // //         cityOfResidence: form.cityOfResidence?.trim() || undefined,
// // //       });
// // //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// // //       setIsAddDialogOpen(false); resetForm();
// // //       await fetchEmployees();
// // //     } catch (e: any) { toast({ title: "Error", description: e.message || "Failed", variant: "destructive" }); }
// // //     finally { setSubmitting(false); }
// // //   };

// // //   const handleEditEmployee = async () => {
// // //     if (!editingEmployee) return;
// // //     setSubmitting(true);
// // //     try {
// // //       await employeeService.updateEmployee(editingEmployee.employeeId, {
// // //         firstName: form.firstName.trim(), lastName: form.lastName.trim(),
// // //         middleName: form.middleName?.trim(), email: form.email.trim().toLowerCase(),
// // //         phoneNumber1: form.phoneNumber1.trim(), phoneNumber2: form.phoneNumber2?.trim(),
// // //         gender: form.gender, dateOfBirth: form.dateOfBirth,
// // //         jobTitle: form.jobTitle.trim(), department: form.department.trim(),
// // //         employmentType: form.employmentType, startDate: form.startDate,
// // //         branchId: form.branchId ? Number(form.branchId) : undefined,
// // //         basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
// // //         nationalId: form.nationalId?.trim(), employeeCode: form.employeeCode?.trim(),
// // //         profilePicture: form.profilePicture || undefined,
// // //         nextOfKinName: form.nextOfKinName?.trim(), nextOfKinRelationship: form.nextOfKinRelationship,
// // //         nextOfKinPhone: form.nextOfKinPhone?.trim(), residentialAddress: form.residentialAddress?.trim(),
// // //         cityOfResidence: form.cityOfResidence?.trim(),
// // //       });
// // //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} updated.` });
// // //       setIsEditDialogOpen(false); resetForm(); setEditingEmployee(null);
// // //       await fetchEmployees();
// // //     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // //     finally { setSubmitting(false); }
// // //   };

// // //   const openEditDialog = (emp: Employee) => {
// // //     setEditingEmployee(emp);
// // //     setForm({
// // //       firstName: emp.firstName||"", lastName: emp.lastName||"", middleName: emp.middleName||"",
// // //       email: emp.email||"", phoneNumber1: emp.phoneNumber1||"", phoneNumber2: emp.phoneNumber2||"",
// // //       gender: emp.gender||"", dateOfBirth: emp.dateOfBirth||"",
// // //       jobTitle: emp.jobTitle||"", department: emp.department||"",
// // //       employmentType: emp.employmentType||"", startDate: emp.startDate||"",
// // //       branchId: emp.branchId ? String(emp.branchId) : "",
// // //       basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
// // //       allowances: emp.allowances ? String(emp.allowances) : "",
// // //       deductions: emp.deductions ? String(emp.deductions) : "",
// // //       nationalId: emp.nationalId||"", employeeCode: emp.employeeCode||"",
// // //       profilePicture: emp.profilePicture||"",
// // //       nextOfKinName: emp.nextOfKinName||"", nextOfKinRelationship: emp.nextOfKinRelationship||"",
// // //       nextOfKinPhone: emp.nextOfKinPhone||"", residentialAddress: emp.residentialAddress||"",
// // //       cityOfResidence: emp.cityOfResidence||"",
// // //     });
// // //     setStep(0); setIsEditDialogOpen(true);
// // //   };

// // //   const handleDeleteEmployee = async (id: number, name: string) => {
// // //     if (!window.confirm(`Delete ${name}?`)) return;
// // //     try {
// // //       await employeeService.deleteEmployee(id);
// // //       toast({ title: "Deleted", description: `${name} removed.` });
// // //       await fetchEmployees();
// // //     } catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // //   };

// // //   const handleBroadcast = async () => {
// // //     if (!announcement.subject.trim() || !announcement.message.trim()) { toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return; }
// // //     setSendingAnn(true);
// // //     try {
// // //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// // //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// // //       if (result.success && result.data) {
// // //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// // //         setIsAnnouncementOpen(false); setAnnouncement({ subject: "", message: "" });
// // //       } else { toast({ title: "Error", description: result.error, variant: "destructive" }); }
// // //     } finally { setSendingAnn(false); }
// // //   };

// // //   const getBranchName = (id?: number) => {
// // //     if (!id) return "Not Assigned";
// // //     return branches.find(b => b.branchId === id)?.branchName || "Unknown";
// // //   };

// // //   const filtered = employees.filter(e => {
// // //     const name = `${e.firstName??""} ${e.lastName??""}`.toLowerCase();
// // //     const bn = getBranchName(e.branchId).toLowerCase();
// // //     return (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// // //       (branchFilter === "all" || bn === branchFilter);
// // //   });

// // //   const totalItems = filtered.length;
// // //   const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
// // //   const paginated  = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
// // //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// // //   // ─── Form steps ───────────────────────────────────────────────────────────────
// // //   const renderStep0 = () => (
// // //     <div className="space-y-4">
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">First Name *</Label><Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" className="rounded-xl" /></div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Last Name *</Label><Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" className="rounded-xl" /></div>
// // //       </div>
// // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Middle Name</Label><Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" className="rounded-xl" /></div>
// // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Email *</Label><Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" className="rounded-xl" /></div>
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Phone *</Label><Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" className="rounded-xl" /></div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Phone 2</Label><Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" className="rounded-xl" /></div>
// // //       </div>
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Gender *</Label>
// // //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// // //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // //             <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent>
// // //           </Select>
// // //         </div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Date of Birth *</Label><Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} className="rounded-xl" /></div>
// // //       </div>
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">National ID</Label><Input value={form.nationalId} onChange={setField("nationalId")} className="rounded-xl" /></div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employee Code</Label><Input value={form.employeeCode} onChange={setField("employeeCode")} className="rounded-xl" /></div>
// // //       </div>
// // //     </div>
// // //   );

// // //   const renderStep1 = () => (
// // //     <div className="space-y-4">
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Job Title *</Label><Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" className="rounded-xl" /></div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Department *</Label><Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" className="rounded-xl" /></div>
// // //       </div>
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employment Type *</Label>
// // //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// // //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // //             <SelectContent>
// // //               <SelectItem value="Full-time">Full-time</SelectItem>
// // //               <SelectItem value="Part-time">Part-time</SelectItem>
// // //               <SelectItem value="Contract">Contract</SelectItem>
// // //               <SelectItem value="Intern">Intern</SelectItem>
// // //             </SelectContent>
// // //           </Select>
// // //         </div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Date of Hire *</Label><Input type="date" value={form.startDate} onChange={setField("startDate")} className="rounded-xl" /></div>
// // //       </div>
// // //       <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Branch *</Label>
// // //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// // //           <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select branch" /></SelectTrigger>
// // //           <SelectContent>{branches.map(b => <SelectItem key={b.branchId} value={String(b.branchId)}>{b.branchName}{b.branchCode ? ` (${b.branchCode})` : ""}</SelectItem>)}</SelectContent>
// // //         </Select>
// // //       </div>
// // //       <div className="grid grid-cols-2 gap-4">
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">City</Label><Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" className="rounded-xl" /></div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Address</Label><Input value={form.residentialAddress} onChange={setField("residentialAddress")} placeholder="Full address" className="rounded-xl" /></div>
// // //       </div>
// // //     </div>
// // //   );

// // //   const renderStep2 = () => (
// // //     <div className="space-y-5">
// // //       <div>
// // //         <Label className="text-xs font-semibold text-gray-600">Employee Photo</Label>
// // //         <div className="mt-3"><CameraCapture onCapture={b => setForm(f => ({ ...f, profilePicture: b }))} captured={form.profilePicture || null} onClear={() => setForm(f => ({ ...f, profilePicture: "" }))} /></div>
// // //       </div>
// // //       <div className="border-t pt-5">
// // //         <p className="text-sm font-bold text-gray-700 mb-3">Salary Details</p>
// // //         <div className="grid grid-cols-3 gap-4">
// // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label><Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" className="rounded-xl" /></div>
// // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Allowances</Label><Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" className="rounded-xl" /></div>
// // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Deductions</Label><Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" className="rounded-xl" /></div>
// // //         </div>
// // //         {form.basicSalary && (
// // //           <div className="mt-3 rounded-xl bg-teal-50 border border-teal-100 p-3 flex justify-between text-sm">
// // //             <span className="text-gray-500">Net Salary</span>
// // //             <span className="font-bold text-teal-700">RWF {((Number(form.basicSalary)||0)+(Number(form.allowances)||0)-(Number(form.deductions)||0)).toLocaleString()}</span>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );

// // //   const renderStep3 = (isEdit = false) => {
// // //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
// // //     return (
// // //       <div className="space-y-4">
// // //         <div className="grid grid-cols-2 gap-4">
// // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Next of Kin</Label><Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" className="rounded-xl" /></div>
// // //           <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Relationship</Label>
// // //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// // //               <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // //               <SelectContent>{["Spouse","Parent","Sibling","Child","Friend","Other"].map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
// // //             </Select>
// // //           </div>
// // //         </div>
// // //         <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Emergency Phone</Label><Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" className="rounded-xl" /></div>
// // //         {!isEdit && (
// // //           <div className="rounded-xl bg-gray-50 border p-4 text-sm space-y-2">
// // //             <p className="font-bold text-gray-700 mb-2">Summary</p>
// // //             {[["Name",`${form.firstName} ${form.lastName}`],["Email",form.email],["Position",form.jobTitle],["Branch",selectedBranch?.branchName||"—"],["Salary",form.basicSalary?`RWF ${Number(form.basicSalary).toLocaleString()}`:"—"]].map(([l,v]) => (
// // //               <div key={l} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
// // //                 <span className="text-gray-400">{l}</span>
// // //                 <span className="font-semibold text-gray-700">{v||"—"}</span>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>
// // //     );
// // //   };

// // //   const navButtons = (isEdit = false) => (
// // //     <div className="flex justify-between pt-4 border-t mt-4">
// // //       <button onClick={() => setStep(s => s - 1)} disabled={step === 0} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40">
// // //         <ChevronLeft className="w-4 h-4" /> Back
// // //       </button>
// // //       {step < STEPS.length - 1 ? (
// // //         <button onClick={handleNextStep} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // //           Continue <ChevronRight className="w-4 h-4" />
// // //         </button>
// // //       ) : (
// // //         <button onClick={isEdit ? handleEditEmployee : handleCreateEmployee} disabled={submitting} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60" style={{ background: PRIMARY }}>
// // //           {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
// // //           {isEdit ? <><Save className="w-4 h-4" />Save Changes</> : "Register Employee"}
// // //         </button>
// // //       )}
// // //     </div>
// // //   );

// // //   if (loading) return (
// // //     <div className="flex items-center justify-center h-96">
// // //       <div className="flex flex-col items-center gap-3">
// // //         <Loader2 className="w-8 h-8 animate-spin" style={{ color: PRIMARY }} />
// // //         <p className="text-sm text-gray-400">Loading employees…</p>
// // //       </div>
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="space-y-6">
// // //       {/* Header */}
// // //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// // //         <div>
// // //           <h1 className="text-2xl font-black text-gray-900">Employees</h1>
// // //           <p className="text-sm text-gray-400 mt-0.5">Manage people, roles, and employee records</p>
// // //         </div>

// // //         {user?.role === "admin" && (
// // //           <div className="flex gap-2 flex-wrap">
// // //             {/* Import Dialog */}
// // //             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
// // //               <DialogTrigger asChild>
// // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // //                   <Download className="w-4 h-4" />Import Excel
// // //                 </button>
// // //               </DialogTrigger>
// // //               <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
// // //                 <DialogHeader>
// // //                   <DialogTitle>Import from Excel</DialogTitle>
// // //                   <DialogDescription>Upload .xlsx or .csv with employee data.</DialogDescription>
// // //                 </DialogHeader>
// // //                 <div className="space-y-4 mt-2">
// // //                   <label htmlFor="excel-upload" className="block">
// // //                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-teal-300 transition-colors">
// // //                       <Download className="w-10 h-10 mx-auto text-gray-300 mb-2" />
// // //                       <p className="text-sm font-medium text-gray-600">{importing ? "Processing…" : "Click to upload Excel"}</p>
// // //                       <p className="text-xs text-gray-400 mt-1">.xlsx, .xls, .csv · max 10MB</p>
// // //                     </div>
// // //                     <input id="excel-upload" type="file" accept=".xlsx,.xls,.csv" onChange={async (e) => {
// // //                       const file = e.target.files?.[0]; if (!file) return;
// // //                       setImporting(true); setImportErrors([]); setImportPreview([]);
// // //                       try {
// // //                         const data = await file.arrayBuffer();
// // //                         const wb = XLSX.read(data); const ws = wb.Sheets[wb.SheetNames[0]];
// // //                         const rows: any[] = XLSX.utils.sheet_to_json(ws);
// // //                         const mapped = rows.map((row, idx) => {
// // //                           const firstName = row["First Name"]||row["FirstName"]||row["first_name"]||"";
// // //                           const lastName  = row["Last Name"] ||row["LastName"] ||row["last_name"] ||"";
// // //                           const email     = row["Email"]     ||row["email"]     ||"";
// // //                           const phone     = row["Phone"]     ||row["phone"]     ||"";
// // //                           const gender    = row["Gender"]    ||row["gender"]    ||"";
// // //                           const dob       = row["Date of Birth"]||row["DOB"]   ||"";
// // //                           const jobTitle  = row["Job Title"] ||row["jobTitle"]  ||"";
// // //                           const dept      = row["Department"]||row["department"]||"";
// // //                           const startDate = row["Start Date"]||row["Hire Date"] ||"";
// // //                           const errs: string[] = [];
// // //                           if (!firstName) errs.push(`Row ${idx+2}: First Name required`);
// // //                           if (!lastName)  errs.push(`Row ${idx+2}: Last Name required`);
// // //                           if (!email)     errs.push(`Row ${idx+2}: Email required`);
// // //                           if (!phone)     errs.push(`Row ${idx+2}: Phone required`);
// // //                           return { rowNumber: idx+2, firstName, lastName, email, phoneNumber1: phone, gender, dateOfBirth: dob, jobTitle, department: dept, employmentType: row["Employment Type"]||"Full-time", startDate, basicSalary: Number(row["Basic Salary"]||0), errors: errs };
// // //                         });
// // //                         setImportPreview(mapped.filter(m => m.errors.length === 0));
// // //                         setImportErrors(mapped.flatMap(m => m.errors));
// // //                       } catch { setImportErrors(["Failed to parse file"]); }
// // //                       finally { setImporting(false); }
// // //                     }} className="hidden" disabled={importing} />
// // //                   </label>
// // //                   {importErrors.length > 0 && (
// // //                     <div className="rounded-xl bg-red-50 border border-red-100 p-4">
// // //                       <p className="text-sm font-bold text-red-700 mb-2">{importErrors.length} Error(s)</p>
// // //                       <div className="max-h-40 overflow-y-auto space-y-1">
// // //                         {importErrors.slice(0,10).map((err, i) => <p key={i} className="text-xs text-red-600">• {err}</p>)}
// // //                         {importErrors.length > 10 && <p className="text-xs text-gray-400">…and {importErrors.length-10} more</p>}
// // //                       </div>
// // //                     </div>
// // //                   )}
// // //                   {importPreview.length > 0 && (
// // //                     <div>
// // //                       <div className="flex items-center justify-between mb-3">
// // //                         <p className="text-sm font-bold text-gray-700">{importPreview.length} records ready</p>
// // //                         <button onClick={async () => {
// // //                           setImporting(true); let ok=0,fail=0;
// // //                           for (const emp of importPreview) { try { await employeeService.createEmployee(emp); ok++; } catch { fail++; } }
// // //                           toast({ title: "Import Complete", description: `${ok} imported, ${fail} failed.` });
// // //                           setIsImportDialogOpen(false); setImportPreview([]); setImportErrors([]);
// // //                           await fetchEmployees(); setImporting(false);
// // //                         }} disabled={importing} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // //                           {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}Import {importPreview.length}
// // //                         </button>
// // //                       </div>
// // //                       <div className="border rounded-xl overflow-hidden text-sm">
// // //                         <table className="w-full">
// // //                           <thead className="bg-gray-50">
// // //                             <tr>
// // //                               {["Name", "Email", "Position"].map(h => (
// // //                                 <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
// // //                               ))}
// // //                             </tr>
// // //                           </thead>
// // //                           <tbody>
// // //                             {importPreview.slice(0, 5).map((emp, i) => (
// // //                               <tr key={i} className="border-t border-gray-50">
// // //                                 <td className="px-4 py-2 text-gray-700">{emp.firstName} {emp.lastName}</td>
// // //                                 <td className="px-4 py-2 text-gray-500">{emp.email}</td>
// // //                                 <td className="px-4 py-2 text-gray-500">{emp.jobTitle}</td>
// // //                               </tr>
// // //                             ))}
// // //                             {importPreview.length > 5 && (
// // //                               <tr>
// // //                                 <td colSpan={3} className="px-4 py-2 text-center text-gray-400 text-xs">
// // //                                   …{importPreview.length - 5} more
// // //                                 </td>
// // //                               </tr>
// // //                             )}
// // //                           </tbody>
// // //                         </table>
// // //                       </div>
// // //                     </div>
// // //                   )}
// // //                 </div>
// // //               </DialogContent>
// // //             </Dialog>

// // //             {/* Broadcast */}
// // //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// // //               <DialogTrigger asChild>
// // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // //                   <Mail className="w-4 h-4" />Announce
// // //                 </button>
// // //               </DialogTrigger>
// // //               <DialogContent className="max-w-md">
// // //                 <DialogHeader><DialogTitle>Send Announcement</DialogTitle><DialogDescription>Email all {employees.length} employees.</DialogDescription></DialogHeader>
// // //                 <div className="space-y-4 pt-2">
// // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Subject *</Label><Input value={announcement.subject} onChange={e => setAnnouncement(a => ({...a, subject: e.target.value}))} className="rounded-xl" placeholder="e.g. Important Update" /></div>
// // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Message *</Label><Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({...a, message: e.target.value}))} className="rounded-xl" /></div>
// // //                   <button onClick={handleBroadcast} disabled={sendingAnn} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Mail className="w-4 h-4" />Send Now</>}
// // //                   </button>
// // //                 </div>
// // //               </DialogContent>
// // //             </Dialog>

// // //             {/* Salary */}
// // //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// // //               <DialogTrigger asChild>
// // //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// // //                   <DollarSign className="w-4 h-4" />Salary
// // //                 </button>
// // //               </DialogTrigger>
// // //               <DialogContent>
// // //                 <DialogHeader><DialogTitle>Update Salary</DialogTitle></DialogHeader>
// // //                 <div className="space-y-4 pt-2">
// // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Employee *</Label>
// // //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({...s, employeeId: v}))}>
// // //                       <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// // //                       <SelectContent>{employees.map(e => <SelectItem key={e.employeeId} value={String(e.employeeId)}>{e.firstName} {e.lastName}</SelectItem>)}</SelectContent>
// // //                     </Select>
// // //                   </div>
// // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label><Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({...s, basicSalary: e.target.value}))} className="rounded-xl" /></div>
// // //                   <div className="space-y-1.5"><Label className="text-xs font-semibold text-gray-600">Deductions</Label><Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({...s, deductions: e.target.value}))} className="rounded-xl" /></div>
// // //                   <button onClick={async () => {
// // //                     if (!salaryForm.employeeId || !salaryForm.basicSalary) { toast({ title: "Required", variant: "destructive" }); return; }
// // //                     setSubmitting(true);
// // //                     try { await employeeService.updateEmployee(Number(salaryForm.employeeId), { basicSalary: Number(salaryForm.basicSalary), deductions: salaryForm.deductions ? Number(salaryForm.deductions) : undefined }); toast({ title: "Salary updated!" }); setIsSalaryDialogOpen(false); await fetchEmployees(); }
// // //                     catch (e: any) { toast({ title: "Error", description: e.message, variant: "destructive" }); }
// // //                     finally { setSubmitting(false); }
// // //                   }} disabled={submitting} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// // //                     {submitting && <Loader2 className="w-4 h-4 animate-spin" />}Save Salary
// // //                   </button>
// // //                 </div>
// // //               </DialogContent>
// // //             </Dialog>

// // //             {/* Add Employee */}
// // //          <Dialog open={isAddDialogOpen} onOpenChange={o => { setIsAddDialogOpen(o); if (!o) resetForm(); }}>
// // //   <DialogTrigger asChild>
// // //     <button
// // //       className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
// // //       style={{ background: PRIMARY }}
// // //     >
// // //       <Plus className="w-4 h-4" />Add Employee
// // //     </button>
// // //   </DialogTrigger>

              
// // //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // //                 <DialogHeader><DialogTitle>Register New Employee</DialogTitle><DialogDescription>A confirmation email will be sent automatically.</DialogDescription></DialogHeader>
// // //                 <StepIndicator current={step} />
// // //                 {step === 0 && renderStep0()}
// // //                 {step === 1 && renderStep1()}
// // //                 {step === 2 && renderStep2()}
// // //                 {step === 3 && renderStep3(false)}
// // //                 {navButtons(false)}
// // //               </DialogContent>
// // //             </Dialog>
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* View Dialog */}
// // //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// // //         <DialogContent className="max-w-md">
// // //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// // //           {viewEmployee && (
// // //             <div className="space-y-4 pt-2">
// // //               <div className="flex items-center gap-4">
// // //                 <EmployeeAvatar profilePicture={viewEmployee.profilePicture} firstName={viewEmployee.firstName} lastName={viewEmployee.lastName} className="w-16 h-16" />
// // //                 <div>
// // //                   <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// // //                   <p className="text-sm text-gray-500">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// // //                   <StatusBadge status={viewEmployee.status} />
// // //                 </div>
// // //               </div>
// // //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
// // //                 {([["Email",viewEmployee.email],["Phone",viewEmployee.phoneNumber1],["Gender",viewEmployee.gender],["DOB",viewEmployee.dateOfBirth],["Employment",viewEmployee.employmentType],["Hire Date",viewEmployee.startDate],["Branch",getBranchName(viewEmployee.branchId)],["Salary",viewEmployee.basicSalary?`RWF ${viewEmployee.basicSalary.toLocaleString()}`:undefined]] as [string,string|undefined][]).filter(([,v]) => v).map(([l,v]) => (
// // //                   <div key={l}><p className="text-xs text-gray-400">{l}</p><p className="font-semibold text-gray-800 mt-0.5">{v}</p></div>
// // //                 ))}
// // //               </div>
// // //             </div>
// // //           )}
// // //         </DialogContent>
// // //       </Dialog>

// // //       {/* Edit Dialog */}
// // //       <Dialog open={isEditDialogOpen} onOpenChange={o => { setIsEditDialogOpen(o); if (!o) { resetForm(); setEditingEmployee(null); } }}>
// // //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// // //           <DialogHeader><DialogTitle>Edit Employee</DialogTitle></DialogHeader>
// // //           <StepIndicator current={step} />
// // //           {step === 0 && renderStep0()}
// // //           {step === 1 && renderStep1()}
// // //           {step === 2 && renderStep2()}
// // //           {step === 3 && renderStep3(true)}
// // //           {navButtons(true)}
// // //         </DialogContent>
// // //       </Dialog>

// // //       {/* Table */}
// // //       <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
// // //         <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
// // //           <div className="relative flex-1">
// // //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
// // //             <Input className="pl-9 rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10" placeholder="Search by name, role, or email…" value={search} onChange={e => setSearch(e.target.value)} />
// // //           </div>
// // //           {filterBranches.length > 0 && (
// // //             <Select value={branchFilter} onValueChange={setBranchFilter}>
// // //               <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10">
// // //                 <Filter className="w-4 h-4 mr-2 text-primary" /><SelectValue placeholder="All Branches" />
// // //               </SelectTrigger>
// // //               <SelectContent>
// // //                 <SelectItem value="all">All Branches</SelectItem>
// // //                 {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// // //               </SelectContent>
// // //             </Select>
// // //           )}
// // //         </div>

// // //         {paginated.length > 0 ? (
// // //           <div>
// // //             <Table>
// // //               <TableHeader>
// // //                 <TableRow className="bg-gray-50 hover:bg-gray-50">
// // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Name</TableHead>
// // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Job Title</TableHead>
// // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Department</TableHead>
// // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Employment Type</TableHead>
// // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Status</TableHead>
// // //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Join Date</TableHead>
// // //                   <TableHead className="text-right"></TableHead>
// // //                 </TableRow>
// // //               </TableHeader>
// // //               <TableBody>
// // //                 {paginated.map(emp => (
// // //                   <TableRow key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
// // //                     <TableCell>
// // //                       <div className="flex items-center gap-3">
// // //                         <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} />
// // //                         <div>
// // //                           <p className="font-semibold text-sm text-gray-900">{emp.firstName} {emp.lastName}</p>
// // //                           <p className="text-xs text-gray-400">{emp.employeeCode ? `EMP-${emp.employeeCode}` : emp.email}</p>
// // //                         </div>
// // //                       </div>
// // //                     </TableCell>
// // //                     <TableCell className="hidden md:table-cell text-sm text-gray-700">{emp.jobTitle||"—"}</TableCell>
// // //                     <TableCell className="hidden md:table-cell text-sm text-gray-500">{emp.department||"—"}</TableCell>
// // //                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{emp.employmentType||"—"}</TableCell>
// // //                     <TableCell><StatusBadge status={emp.status} /></TableCell>
// // //                     <TableCell className="hidden lg:table-cell text-sm text-gray-400">{emp.startDate||"—"}</TableCell>
// // //                     <TableCell className="text-right">
// // //                       <div className="flex items-center justify-end gap-1">
// // //                         <button onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors">
// // //                           <Eye className="w-4 h-4" />
// // //                         </button>
// // //                         {user?.role === "admin" && (
// // //                           <>
// // //                             <button onClick={() => openEditDialog(emp)} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-teal-50 hover:text-teal-600 transition-colors">
// // //                               <Edit2 className="w-4 h-4" />
// // //                             </button>
// // //                             <button onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)} className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors">
// // //                               <Trash2 className="w-4 h-4" />
// // //                             </button>
// // //                           </>
// // //                         )}
// // //                       </div>
// // //                     </TableCell>
// // //                   </TableRow>
// // //                 ))}
// // //               </TableBody>
// // //             </Table>
// // //             <div className="px-5 pb-5">
// // //               <Pagination currentPage={currentPage} totalPages={totalPages} pageSize={pageSize} totalItems={totalItems} onPageChange={setCurrentPage} onPageSizeChange={s => { setPageSize(s); setCurrentPage(1); }} />
// // //             </div>
// // //           </div>
// // //         ) : (
// // //           <div className="text-center py-16">
// // //             <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
// // //             <p className="text-gray-400 font-medium">
// // //               {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
// // //             </p>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Employees;



// // // src/pages/Employees.tsx — Final update
// // import React, { useState, useEffect, useRef, useCallback } from "react";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import { Textarea } from "@/components/ui/textarea";
// // import {
// //   Dialog, DialogContent, DialogHeader, DialogTitle,
// //   DialogTrigger, DialogDescription,
// // } from "@/components/ui/dialog";
// // import {
// //   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// // } from "@/components/ui/table";
// // import {
// //   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// // } from "@/components/ui/select";
// // import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// // import {
// //   Search, Plus, Users, Building2, DollarSign,
// //   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
// //   UserX, Clock, Eye, Edit2, Save, X, Mail, Download,
// //   ChevronLeft, ChevronRight, Filter,
// // } from "lucide-react";
// // import { useAuth } from "@/contexts/AuthContext";
// // import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// // import branchService, { Branch } from "@/services/branchService";
// // import { useToast } from "@/hooks/use-toast";
// // import * as XLSX from "xlsx";

// // const PRIMARY = "#1a56a0";
// // const BORDER  = "#e9ecef";
// // const BG      = "#f8f9fa";

// // // ─── Camera Component ──────────────────────────────────────────────────────────
// // type CameraStep = "idle" | "streaming" | "captured";
// // interface CameraCaptureProps {
// //   onCapture: (b: string) => void;
// //   captured: string | null;
// //   onClear?: () => void;
// // }

// // const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
// //   const videoRef    = useRef<HTMLVideoElement>(null);
// //   const canvasRef   = useRef<HTMLCanvasElement>(null);
// //   const fileInputRef = useRef<HTMLInputElement>(null);
// //   const streamRef   = useRef<MediaStream | null>(null);
// //   const [step, setStep]   = useState<CameraStep>(captured ? "captured" : "idle");
// //   const [error, setError] = useState<string | null>(null);

// //   const stopCamera = useCallback(() => {
// //     streamRef.current?.getTracks().forEach(t => t.stop());
// //     streamRef.current = null;
// //     if (videoRef.current) videoRef.current.srcObject = null;
// //   }, []);

// //   const startCamera = async () => {
// //     setError(null); setStep("streaming");
// //     try {
// //       const s = await navigator.mediaDevices.getUserMedia({
// //         video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } },
// //       });
// //       streamRef.current = s;
// //       if (videoRef.current) videoRef.current.srcObject = s;
// //     } catch (e: any) {
// //       setStep("idle");
// //       setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
// //     }
// //   };

// //   const takePicture = () => {
// //     if (!videoRef.current || !canvasRef.current) return;
// //     const v = videoRef.current, c = canvasRef.current;
// //     const ctx = c.getContext("2d");
// //     if (!ctx) return;
// //     const size = 400;
// //     c.width = c.height = size;
// //     const vw = v.videoWidth || 640, vh = v.videoHeight || 480;
// //     const crop = Math.min(vw, vh);
// //     ctx.save();
// //     ctx.scale(-1, 1);
// //     ctx.drawImage(v, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
// //     ctx.restore();
// //     onCapture(c.toDataURL("image/jpeg", 0.85));
// //     stopCamera();
// //     setStep("captured");
// //   };

// //   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
// //     const file = e.target.files?.[0];
// //     if (!file) return;
// //     if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
// //       setError("Please upload JPEG, PNG, or WEBP"); return;
// //     }
// //     if (file.size > 5 * 1024 * 1024) { setError("Image must be under 5MB"); return; }
// //     const reader = new FileReader();
// //     reader.onload = ev => {
// //       onCapture(ev.target?.result as string);
// //       setStep("captured"); setError(null);
// //       if (fileInputRef.current) fileInputRef.current.value = "";
// //     };
// //     reader.readAsDataURL(file);
// //   };

// //   const retake = async () => {
// //     onCapture(""); setStep("streaming"); setError(null);
// //     try {
// //       const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
// //       streamRef.current = s;
// //       if (videoRef.current) videoRef.current.srcObject = s;
// //     } catch { setStep("idle"); setError("Camera unavailable."); }
// //   };

// //   const clearImage = () => { onCapture(""); setStep("idle"); setError(null); if (onClear) onClear(); };

// //   useEffect(() => () => stopCamera(), [stopCamera]);
// //   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

// //   return (
// //     <div className="space-y-3">
// //       {error && (
// //         <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 flex items-start gap-2">
// //           <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}
// //         </div>
// //       )}
// //       {step === "idle" && (
// //         <div className="space-y-2">
// //           <div className="flex gap-2">
// //             <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
// //               <Camera className="w-4 h-4" />Take Photo
// //             </button>
// //             <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
// //               <Download className="w-4 h-4" />Upload Photo
// //             </button>
// //           </div>
// //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// //           <p className="text-xs text-center text-gray-400">JPG, PNG or WEBP · max 5MB</p>
// //         </div>
// //       )}
// //       {step === "streaming" && (
// //         <div className="space-y-3">
// //           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[300px] mx-auto">
// //             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
// //             <canvas ref={canvasRef} className="hidden" />
// //             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
// //               <div className="w-44 h-44 rounded-full border-4 border-white/60" />
// //             </div>
// //           </div>
// //           <div className="flex gap-2 justify-center max-w-[300px] mx-auto">
// //             <button onClick={takePicture} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
// //               <Camera className="w-4 h-4" />Capture
// //             </button>
// //             <button onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
// //               Cancel
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //       {step === "captured" && captured && (
// //         <div className="flex flex-col items-center gap-3">
// //           <div className="relative">
// //             <img src={captured} alt="Employee" className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
// //             <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
// //               <CheckCircle2 className="w-3.5 h-3.5 text-white" />
// //             </div>
// //           </div>
// //           <div className="flex gap-2 flex-wrap justify-center">
// //             <button onClick={retake} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
// //               <RefreshCw className="w-3 h-3" />Retake
// //             </button>
// //             <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
// //               <Download className="w-3 h-3" />Upload
// //             </button>
// //             <button onClick={clearImage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs text-red-500 hover:bg-red-50">
// //               <X className="w-3 h-3" />Remove
// //             </button>
// //           </div>
// //           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // // ─── Step Indicator ────────────────────────────────────────────────────────────
// // const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];

// // const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
// //   <div className="flex items-center mb-6">
// //     {STEPS.map((label, i) => (
// //       <React.Fragment key={label}>
// //         <div className="flex flex-col items-center gap-1">
// //           <div
// //             className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
// //               ${i < current ? "bg-green-500 text-white" : i === current ? "text-white" : "bg-gray-100 text-gray-400"}`}
// //             style={i === current ? { background: PRIMARY } : {}}
// //           >
// //             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
// //           </div>
// //           <span className={`text-[10px] hidden sm:block ${i <= current ? "font-semibold text-gray-700" : "text-gray-400"}`}>
// //             {label}
// //           </span>
// //         </div>
// //         {i < STEPS.length - 1 && (
// //           <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < current ? "bg-green-500" : "bg-gray-100"}`} />
// //         )}
// //       </React.Fragment>
// //     ))}
// //   </div>
// // );

// // // ─── Status Badge ──────────────────────────────────────────────────────────────
// // const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
// //   const map: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
// //     Active:     { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
// //     Inactive:   { bg: "#f1f3f5", text: "#868e96", icon: <UserX className="w-3 h-3" /> },
// //     "On Leave": { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
// //     Terminated: { bg: "#ffe3e3", text: "#c92a2a", icon: <AlertCircle className="w-3 h-3" /> },
// //   };
// //   const s = map[status] || map.Active;
// //   return (
// //     <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
// //       {s.icon}{status}
// //     </span>
// //   );
// // };

// // // ─── Employee Avatar ───────────────────────────────────────────────────────────
// // const EmployeeAvatar: React.FC<{
// //   profilePicture?: string | null;
// //   firstName?: string;
// //   lastName?: string;
// //   className?: string;
// // }> = ({ profilePicture, firstName, lastName, className = "w-9 h-9" }) => {
// //   const src = profilePicture
// //     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
// //     : null;
// //   return (
// //     <Avatar className={className}>
// //       {src && <AvatarImage src={src} className="object-cover" />}
// //       <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #2563eb)` }}>
// //         {firstName?.charAt(0)}{lastName?.charAt(0)}
// //       </AvatarFallback>
// //     </Avatar>
// //   );
// // };

// // // ─── Pagination ────────────────────────────────────────────────────────────────
// // const Pagination: React.FC<{
// //   currentPage: number; totalPages: number; pageSize: number;
// //   totalItems: number; onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
// // }> = ({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) => {
// //   const pages: (number | string)[] = [];
// //   if (totalPages <= 5) {
// //     for (let i = 1; i <= totalPages; i++) pages.push(i);
// //   } else if (currentPage <= 3) {
// //     [1, 2, 3, 4].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages);
// //   } else if (currentPage >= totalPages - 2) {
// //     pages.push(1); pages.push("...");
// //     for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
// //   } else {
// //     pages.push(1); pages.push("...");
// //     [currentPage - 1, currentPage, currentPage + 1].forEach(p => pages.push(p));
// //     pages.push("..."); pages.push(totalPages);
// //   }

// //   const start = (currentPage - 1) * pageSize + 1;
// //   const end   = Math.min(currentPage * pageSize, totalItems);

// //   return (
// //     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4" style={{ borderTop: `1px solid ${BORDER}` }}>
// //       <div className="flex items-center gap-2 text-sm text-gray-400">
// //         <span>Show</span>
// //         <select
// //           value={pageSize}
// //           onChange={e => onPageSizeChange(Number(e.target.value))}
// //           className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 bg-white"
// //         >
// //           {[5, 10, 20, 50, 100].map(s => <option key={s} value={s}>{s}</option>)}
// //         </select>
// //         <span className="hidden sm:inline">· Showing {start}–{end} of {totalItems}</span>
// //       </div>
// //       <div className="flex items-center gap-1">
// //         <button
// //           onClick={() => onPageChange(currentPage - 1)}
// //           disabled={currentPage === 1}
// //           className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40"
// //         >
// //           <ChevronLeft className="w-4 h-4" />
// //         </button>
// //         {pages.map((p, i) =>
// //           typeof p === "number" ? (
// //             <button
// //               key={i}
// //               onClick={() => onPageChange(p)}
// //               className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${currentPage === p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
// //               style={currentPage === p ? { background: PRIMARY } : {}}
// //             >
// //               {p}
// //             </button>
// //           ) : (
// //             <span key={i} className="px-1 text-gray-400 text-sm">…</span>
// //           )
// //         )}
// //         <button
// //           onClick={() => onPageChange(currentPage + 1)}
// //           disabled={currentPage === totalPages}
// //           className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40"
// //         >
// //           <ChevronRight className="w-4 h-4" />
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // // ─── Fallback branches ─────────────────────────────────────────────────────────
// // const FALLBACK_BRANCHES: Branch[] = [
// //   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
// //   { branchId: 30004, branchName: "Nyamirambo",         branchCode: "KGL-002", location: "Kigali City", status: "Active" },
// //   { branchId: 1,     branchName: "Musanze",            branchCode: "NOR-001", location: "Northern Province", status: "Active" },
// //   { branchId: 2,     branchName: "Rubavu",             branchCode: "WST-001", location: "Western Province",  status: "Active" },
// // ];

// // const emptyForm = {
// //   firstName: "", lastName: "", middleName: "",
// //   email: "", phoneNumber1: "", phoneNumber2: "",
// //   gender: "", dateOfBirth: "",
// //   jobTitle: "", department: "", employmentType: "", startDate: "",
// //   branchId: "",
// //   basicSalary: "", allowances: "", deductions: "",
// //   nationalId: "", employeeCode: "",
// //   profilePicture: "",
// //   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
// //   residentialAddress: "", cityOfResidence: "",
// // };
// // type FormState = typeof emptyForm;

// // // ─── Main Component ────────────────────────────────────────────────────────────
// // const Employees = () => {
// //   const { user } = useAuth();
// //   const { toast } = useToast();

// //   const [employees, setEmployees]     = useState<Employee[]>([]);
// //   const [branches, setBranches]       = useState<Branch[]>(FALLBACK_BRANCHES);
// //   const [search, setSearch]           = useState("");
// //   const [branchFilter, setBranchFilter] = useState("all");
// //   const [loading, setLoading]         = useState(true);
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const [pageSize, setPageSize]       = useState(10);

// //   const [isAddDialogOpen,      setIsAddDialogOpen]      = useState(false);
// //   const [isEditDialogOpen,     setIsEditDialogOpen]     = useState(false);
// //   const [isViewDialogOpen,     setIsViewDialogOpen]     = useState(false);
// //   const [isSalaryDialogOpen,   setIsSalaryDialogOpen]   = useState(false);
// //   const [isAnnouncementOpen,   setIsAnnouncementOpen]   = useState(false);
// //   const [isImportDialogOpen,   setIsImportDialogOpen]   = useState(false);

// //   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
// //   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
// //   const [step, setStep]       = useState(0);
// //   const [form, setForm]       = useState<FormState>({ ...emptyForm });
// //   const [submitting, setSubmitting] = useState(false);

// //   const [salaryForm, setSalaryForm]     = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// //   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
// //   const [sendingAnn, setSendingAnn]     = useState(false);
// //   const [importing, setImporting]       = useState(false);
// //   const [importPreview, setImportPreview] = useState<any[]>([]);
// //   const [importErrors, setImportErrors]   = useState<string[]>([]);

// //   // ─── Data fetching ────────────────────────────────────────────────────────
// //   const fetchEmployees = async () => {
// //     try {
// //       setLoading(true);
// //       setEmployees(await employeeService.getAllEmployees());
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e.message, variant: "destructive" });
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const fetchBranches = async () => {
// //     try {
// //       const d = await branchService.getAllBranches();
// //       if (d?.length) setBranches(d);
// //     } catch {
// //       setBranches(FALLBACK_BRANCHES);
// //     }
// //   };

// //   useEffect(() => { fetchEmployees(); fetchBranches(); }, []);
// //   useEffect(() => { setCurrentPage(1); }, [search, branchFilter]);

// //   // ─── Form helpers ──────────────────────────────────────────────────────────
// //   const setField  = (f: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
// //     setForm(p => ({ ...p, [f]: e.target.value }));
// //   const setSelect = (f: keyof FormState) => (v: string) =>
// //     setForm(p => ({ ...p, [f]: v }));
// //   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

// //   // ─── Validation ────────────────────────────────────────────────────────────
// //   const handleNextStep = () => {
// //     if (step === 0) {
// //       for (const [fail, msg] of [
// //         [!form.firstName,   "First name required"],
// //         [!form.lastName,    "Last name required"],
// //         [!form.email,       "Email required"],
// //         [!form.phoneNumber1,"Phone required"],
// //         [!form.gender,      "Gender required"],
// //         [!form.dateOfBirth, "Date of birth required"],
// //       ] as [boolean, string][]) {
// //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// //       }
// //     }
// //     if (step === 1) {
// //       for (const [fail, msg] of [
// //         [!form.jobTitle,        "Job title required"],
// //         [!form.department,      "Department required"],
// //         [!form.employmentType,  "Employment type required"],
// //         [!form.startDate,       "Start date required"],
// //         [!form.branchId,        "Branch required"],
// //       ] as [boolean, string][]) {
// //         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
// //       }
// //     }
// //     if (step === 2 && !form.basicSalary) {
// //       toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return;
// //     }
// //     setStep(s => s + 1);
// //   };

// //   // ─── Create ────────────────────────────────────────────────────────────────
// //   const handleCreateEmployee = async () => {
// //     setSubmitting(true);
// //     try {
// //       await employeeService.createEmployee({
// //         firstName:           form.firstName.trim(),
// //         lastName:            form.lastName.trim(),
// //         middleName:          form.middleName?.trim()      || undefined,
// //         email:               form.email.trim().toLowerCase(),
// //         phoneNumber1:        form.phoneNumber1.trim(),
// //         phoneNumber2:        form.phoneNumber2?.trim()    || undefined,
// //         gender:              form.gender,
// //         dateOfBirth:         form.dateOfBirth,
// //         jobTitle:            form.jobTitle.trim(),
// //         department:          form.department.trim(),
// //         employmentType:      form.employmentType,
// //         startDate:           form.startDate,
// //         branchId:            form.branchId ? Number(form.branchId) : undefined,
// //         basicSalary:         Number(form.basicSalary),
// //         allowances:          form.allowances  ? Number(form.allowances)  : undefined,
// //         deductions:          form.deductions  ? Number(form.deductions)  : undefined,
// //         nationalId:          form.nationalId?.trim()      || undefined,
// //         employeeCode:        form.employeeCode?.trim()    || undefined,
// //         profilePicture:      form.profilePicture          || undefined,
// //         nextOfKinName:       form.nextOfKinName?.trim()   || undefined,
// //         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
// //         nextOfKinPhone:      form.nextOfKinPhone?.trim()  || undefined,
// //         residentialAddress:  form.residentialAddress?.trim() || undefined,
// //         cityOfResidence:     form.cityOfResidence?.trim() || undefined,
// //       });
// //       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
// //       setIsAddDialogOpen(false);
// //       resetForm();
// //       await fetchEmployees();
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e.message || "Failed", variant: "destructive" });
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   // ─── Update ────────────────────────────────────────────────────────────────
// //   const handleEditEmployee = async () => {
// //     if (!editingEmployee) return;
// //     setSubmitting(true);
// //     try {
// //       await employeeService.updateEmployee(editingEmployee.employeeId, {
// //         firstName:            form.firstName.trim(),
// //         lastName:             form.lastName.trim(),
// //         middleName:           form.middleName?.trim(),
// //         email:                form.email.trim().toLowerCase(),
// //         phoneNumber1:         form.phoneNumber1.trim(),
// //         phoneNumber2:         form.phoneNumber2?.trim(),
// //         gender:               form.gender,
// //         dateOfBirth:          form.dateOfBirth,
// //         jobTitle:             form.jobTitle.trim(),
// //         department:           form.department.trim(),
// //         employmentType:       form.employmentType,
// //         startDate:            form.startDate,
// //         branchId:             form.branchId ? Number(form.branchId) : undefined,
// //         basicSalary:          form.basicSalary ? Number(form.basicSalary) : undefined,
// //         allowances:           form.allowances  ? Number(form.allowances)  : undefined,
// //         deductions:           form.deductions  ? Number(form.deductions)  : undefined,
// //         nationalId:           form.nationalId?.trim(),
// //         employeeCode:         form.employeeCode?.trim(),
// //         profilePicture:       form.profilePicture || undefined,
// //         nextOfKinName:        form.nextOfKinName?.trim(),
// //         nextOfKinRelationship: form.nextOfKinRelationship,
// //         nextOfKinPhone:       form.nextOfKinPhone?.trim(),
// //         residentialAddress:   form.residentialAddress?.trim(),
// //         cityOfResidence:      form.cityOfResidence?.trim(),
// //       });
// //       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} updated.` });
// //       setIsEditDialogOpen(false);
// //       resetForm();
// //       setEditingEmployee(null);
// //       await fetchEmployees();
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e.message, variant: "destructive" });
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   const openEditDialog = (emp: Employee) => {
// //     setEditingEmployee(emp);
// //     setForm({
// //       firstName:            emp.firstName            || "",
// //       lastName:             emp.lastName             || "",
// //       middleName:           emp.middleName           || "",
// //       email:                emp.email                || "",
// //       phoneNumber1:         emp.phoneNumber1         || "",
// //       phoneNumber2:         emp.phoneNumber2         || "",
// //       gender:               emp.gender               || "",
// //       dateOfBirth:          emp.dateOfBirth          || "",
// //       jobTitle:             emp.jobTitle             || "",
// //       department:           emp.department           || "",
// //       employmentType:       emp.employmentType       || "",
// //       startDate:            emp.startDate            || "",
// //       branchId:             emp.branchId ? String(emp.branchId) : "",
// //       basicSalary:          emp.basicSalary  ? String(emp.basicSalary)  : "",
// //       allowances:           emp.allowances   ? String(emp.allowances)   : "",
// //       deductions:           emp.deductions   ? String(emp.deductions)   : "",
// //       nationalId:           emp.nationalId           || "",
// //       employeeCode:         emp.employeeCode         || "",
// //       profilePicture:       emp.profilePicture       || "",
// //       nextOfKinName:        emp.nextOfKinName        || "",
// //       nextOfKinRelationship: emp.nextOfKinRelationship || "",
// //       nextOfKinPhone:       emp.nextOfKinPhone       || "",
// //       residentialAddress:   emp.residentialAddress   || "",
// //       cityOfResidence:      emp.cityOfResidence      || "",
// //     });
// //     setStep(0);
// //     setIsEditDialogOpen(true);
// //   };

// //   // ─── Delete ────────────────────────────────────────────────────────────────
// //   const handleDeleteEmployee = async (id: number, name: string) => {
// //     if (!window.confirm(`Delete ${name}? This will also remove their user account.`)) return;
// //     try {
// //       await employeeService.deleteEmployee(id);
// //       toast({ title: "Deleted", description: `${name} removed.` });
// //       await fetchEmployees();
// //     } catch (e: any) {
// //       toast({ title: "Error", description: e.message, variant: "destructive" });
// //     }
// //   };

// //   // ─── Broadcast ─────────────────────────────────────────────────────────────
// //   const handleBroadcast = async () => {
// //     if (!announcement.subject.trim() || !announcement.message.trim()) {
// //       toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return;
// //     }
// //     setSendingAnn(true);
// //     try {
// //       const { broadcastToAllEmployees } = await import("@/services/emailService");
// //       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
// //       if (result.success && result.data) {
// //         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
// //         setIsAnnouncementOpen(false);
// //         setAnnouncement({ subject: "", message: "" });
// //       } else {
// //         toast({ title: "Error", description: result.error, variant: "destructive" });
// //       }
// //     } finally {
// //       setSendingAnn(false);
// //     }
// //   };

// //   // ─── Helpers ───────────────────────────────────────────────────────────────
// //   const getBranchName = (id?: number) => {
// //     if (!id) return "Not Assigned";
// //     return branches.find(b => b.branchId === id)?.branchName || "Unknown";
// //   };

// //   // ─── Filtering & pagination ────────────────────────────────────────────────
// //   const filtered = employees.filter(e => {
// //     const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
// //     const bn   = getBranchName(e.branchId).toLowerCase();
// //     return (
// //       (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
// //       (branchFilter === "all" || bn === branchFilter)
// //     );
// //   });

// //   const totalItems   = filtered.length;
// //   const totalPages   = Math.max(1, Math.ceil(totalItems / pageSize));
// //   const paginated    = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
// //   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

// //   // ─── Form step renderers ──────────────────────────────────────────────────
// //   const renderStep0 = () => (
// //     <div className="space-y-4">
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">First Name *</Label>
// //           <Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" className="rounded-xl" />
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Last Name *</Label>
// //           <Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" className="rounded-xl" />
// //         </div>
// //       </div>
// //       <div className="space-y-1.5">
// //         <Label className="text-xs font-semibold text-gray-600">Middle Name</Label>
// //         <Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" className="rounded-xl" />
// //       </div>
// //       <div className="space-y-1.5">
// //         <Label className="text-xs font-semibold text-gray-600">Email *</Label>
// //         <Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" className="rounded-xl" />
// //       </div>
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Phone *</Label>
// //           <Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" className="rounded-xl" />
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Phone 2</Label>
// //           <Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" className="rounded-xl" />
// //         </div>
// //       </div>
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Gender *</Label>
// //           <Select value={form.gender} onValueChange={setSelect("gender")}>
// //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// //             <SelectContent>
// //               <SelectItem value="Male">Male</SelectItem>
// //               <SelectItem value="Female">Female</SelectItem>
// //               <SelectItem value="Other">Other</SelectItem>
// //             </SelectContent>
// //           </Select>
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Date of Birth *</Label>
// //           <Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} className="rounded-xl" />
// //         </div>
// //       </div>
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">National ID</Label>
// //           <Input value={form.nationalId} onChange={setField("nationalId")} className="rounded-xl" />
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Employee Code</Label>
// //           <Input value={form.employeeCode} onChange={setField("employeeCode")} className="rounded-xl" />
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   const renderStep1 = () => (
// //     <div className="space-y-4">
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Job Title *</Label>
// //           <Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" className="rounded-xl" />
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Department *</Label>
// //           <Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" className="rounded-xl" />
// //         </div>
// //       </div>
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Employment Type *</Label>
// //           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
// //             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// //             <SelectContent>
// //               <SelectItem value="Full-time">Full-time</SelectItem>
// //               <SelectItem value="Part-time">Part-time</SelectItem>
// //               <SelectItem value="Contract">Contract</SelectItem>
// //               <SelectItem value="Intern">Intern</SelectItem>
// //             </SelectContent>
// //           </Select>
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Date of Hire *</Label>
// //           <Input type="date" value={form.startDate} onChange={setField("startDate")} className="rounded-xl" />
// //         </div>
// //       </div>
// //       <div className="space-y-1.5">
// //         <Label className="text-xs font-semibold text-gray-600">Branch *</Label>
// //         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
// //           <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select branch" /></SelectTrigger>
// //           <SelectContent>
// //             {branches.map(b => (
// //               <SelectItem key={b.branchId} value={String(b.branchId)}>
// //                 {b.branchName}{b.branchCode ? ` (${b.branchCode})` : ""}
// //               </SelectItem>
// //             ))}
// //           </SelectContent>
// //         </Select>
// //       </div>
// //       <div className="grid grid-cols-2 gap-4">
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">City</Label>
// //           <Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" className="rounded-xl" />
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Address</Label>
// //           <Input value={form.residentialAddress} onChange={setField("residentialAddress")} placeholder="Full address" className="rounded-xl" />
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   const renderStep2 = () => (
// //     <div className="space-y-5">
// //       <div>
// //         <Label className="text-xs font-semibold text-gray-600">Employee Photo</Label>
// //         <div className="mt-3">
// //           <CameraCapture
// //             onCapture={b => setForm(f => ({ ...f, profilePicture: b }))}
// //             captured={form.profilePicture || null}
// //             onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
// //           />
// //         </div>
// //       </div>
// //       <div className="border-t pt-5">
// //         <p className="text-sm font-bold text-gray-700 mb-3">Salary Details</p>
// //         <div className="grid grid-cols-3 gap-4">
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label>
// //             <Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" className="rounded-xl" />
// //           </div>
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-semibold text-gray-600">Allowances</Label>
// //             <Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" className="rounded-xl" />
// //           </div>
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-semibold text-gray-600">Deductions</Label>
// //             <Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" className="rounded-xl" />
// //           </div>
// //         </div>
// //         {form.basicSalary && (
// //           <div className="mt-3 rounded-xl bg-blue-50 border border-blue-100 p-3 flex justify-between text-sm">
// //             <span className="text-gray-500">Net Salary</span>
// //             <span className="font-bold text-blue-700">
// //               RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
// //             </span>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );

// //   const renderStep3 = (isEdit = false) => {
// //     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
// //     return (
// //       <div className="space-y-4">
// //         <div className="grid grid-cols-2 gap-4">
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-semibold text-gray-600">Next of Kin</Label>
// //             <Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" className="rounded-xl" />
// //           </div>
// //           <div className="space-y-1.5">
// //             <Label className="text-xs font-semibold text-gray-600">Relationship</Label>
// //             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
// //               <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// //               <SelectContent>
// //                 {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => (
// //                   <SelectItem key={r} value={r}>{r}</SelectItem>
// //                 ))}
// //               </SelectContent>
// //             </Select>
// //           </div>
// //         </div>
// //         <div className="space-y-1.5">
// //           <Label className="text-xs font-semibold text-gray-600">Emergency Phone</Label>
// //           <Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" className="rounded-xl" />
// //         </div>
// //         {!isEdit && (
// //           <div className="rounded-xl bg-gray-50 border p-4 text-sm space-y-2">
// //             <p className="font-bold text-gray-700 mb-2">Summary</p>
// //             {([
// //               ["Name",   `${form.firstName} ${form.lastName}`],
// //               ["Email",  form.email],
// //               ["Position", form.jobTitle],
// //               ["Branch", selectedBranch?.branchName || "—"],
// //               ["Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
// //             ] as [string, string][]).map(([l, v]) => (
// //               <div key={l} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
// //                 <span className="text-gray-400">{l}</span>
// //                 <span className="font-semibold text-gray-700">{v || "—"}</span>
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     );
// //   };

// //   const navButtons = (isEdit = false) => (
// //     <div className="flex justify-between pt-4 border-t mt-4">
// //       <button
// //         onClick={() => setStep(s => s - 1)}
// //         disabled={step === 0}
// //         className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40"
// //       >
// //         <ChevronLeft className="w-4 h-4" /> Back
// //       </button>
// //       {step < STEPS.length - 1 ? (
// //         <button
// //           onClick={handleNextStep}
// //           className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold"
// //           style={{ background: PRIMARY }}
// //         >
// //           Continue <ChevronRight className="w-4 h-4" />
// //         </button>
// //       ) : (
// //         <button
// //           onClick={isEdit ? handleEditEmployee : handleCreateEmployee}
// //           disabled={submitting}
// //           className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60"
// //           style={{ background: PRIMARY }}
// //         >
// //           {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
// //           {isEdit ? <><Save className="w-4 h-4" />Save Changes</> : "Register Employee"}
// //         </button>
// //       )}
// //     </div>
// //   );

// //   // ─── Loading ───────────────────────────────────────────────────────────────
// //   if (loading) return (
// //     <div className="flex items-center justify-center h-96">
// //       <div className="flex flex-col items-center gap-3">
// //         <Loader2 className="w-8 h-8 animate-spin" style={{ color: PRIMARY }} />
// //         <p className="text-sm text-gray-400">Loading employees…</p>
// //       </div>
// //     </div>
// //   );

// //   // ─── Render ────────────────────────────────────────────────────────────────
// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// //         <div>
// //           <h1 className="text-2xl font-black text-gray-900">Employees</h1>
// //           <p className="text-sm text-gray-400 mt-0.5">Manage people, roles, and employee records</p>
// //         </div>

// //         {user?.role === "admin" && (
// //           <div className="flex gap-2 flex-wrap">

// //             {/* ── Import Excel ──────────────────────────────────────────── */}
// //             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
// //               <DialogTrigger asChild>
// //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// //                   <Download className="w-4 h-4" />Import Excel
// //                 </button>
// //               </DialogTrigger>
// //               <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
// //                 <DialogHeader>
// //                   <DialogTitle>Import from Excel</DialogTitle>
// //                   <DialogDescription>Upload .xlsx or .csv with employee data.</DialogDescription>
// //                 </DialogHeader>
// //                 <div className="space-y-4 mt-2">
// //                   <label htmlFor="excel-upload" className="block">
// //                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-300 transition-colors">
// //                       <Download className="w-10 h-10 mx-auto text-gray-300 mb-2" />
// //                       <p className="text-sm font-medium text-gray-600">{importing ? "Processing…" : "Click to upload Excel"}</p>
// //                       <p className="text-xs text-gray-400 mt-1">.xlsx, .xls, .csv · max 10MB</p>
// //                     </div>
// //                     <input
// //                       id="excel-upload"
// //                       type="file"
// //                       accept=".xlsx,.xls,.csv"
// //                       onChange={async (e) => {
// //                         const file = e.target.files?.[0]; if (!file) return;
// //                         setImporting(true); setImportErrors([]); setImportPreview([]);
// //                         try {
// //                           const data = await file.arrayBuffer();
// //                           const wb   = XLSX.read(data);
// //                           const ws   = wb.Sheets[wb.SheetNames[0]];
// //                           const rows: any[] = XLSX.utils.sheet_to_json(ws);
// //                           const mapped = rows.map((row, idx) => {
// //                             const firstName = row["First Name"] || row["FirstName"] || row["first_name"] || "";
// //                             const lastName  = row["Last Name"]  || row["LastName"]  || row["last_name"]  || "";
// //                             const email     = row["Email"]      || row["email"]     || "";
// //                             const phone     = row["Phone"]      || row["phone"]     || "";
// //                             const gender    = row["Gender"]     || row["gender"]    || "";
// //                             const dob       = row["Date of Birth"] || row["DOB"]   || "";
// //                             const jobTitle  = row["Job Title"]  || row["jobTitle"]  || "";
// //                             const dept      = row["Department"] || row["department"]|| "";
// //                             const startDate = row["Start Date"] || row["Hire Date"] || "";
// //                             const errs: string[] = [];
// //                             if (!firstName) errs.push(`Row ${idx + 2}: First Name required`);
// //                             if (!lastName)  errs.push(`Row ${idx + 2}: Last Name required`);
// //                             if (!email)     errs.push(`Row ${idx + 2}: Email required`);
// //                             if (!phone)     errs.push(`Row ${idx + 2}: Phone required`);
// //                             return {
// //                               rowNumber: idx + 2, firstName, lastName, email,
// //                               phoneNumber1: phone, gender, dateOfBirth: dob,
// //                               jobTitle, department: dept,
// //                               employmentType: row["Employment Type"] || "Full-time",
// //                               startDate, basicSalary: Number(row["Basic Salary"] || 0),
// //                               errors: errs,
// //                             };
// //                           });
// //                           setImportPreview(mapped.filter(m => m.errors.length === 0));
// //                           setImportErrors(mapped.flatMap(m => m.errors));
// //                         } catch {
// //                           setImportErrors(["Failed to parse file"]);
// //                         } finally {
// //                           setImporting(false);
// //                         }
// //                       }}
// //                       className="hidden"
// //                       disabled={importing}
// //                     />
// //                   </label>

// //                   {importErrors.length > 0 && (
// //                     <div className="rounded-xl bg-red-50 border border-red-100 p-4">
// //                       <p className="text-sm font-bold text-red-700 mb-2">{importErrors.length} Error(s)</p>
// //                       <div className="max-h-40 overflow-y-auto space-y-1">
// //                         {importErrors.slice(0, 10).map((err, i) => <p key={i} className="text-xs text-red-600">• {err}</p>)}
// //                         {importErrors.length > 10 && <p className="text-xs text-gray-400">…and {importErrors.length - 10} more</p>}
// //                       </div>
// //                     </div>
// //                   )}

// //                   {importPreview.length > 0 && (
// //                     <div>
// //                       <div className="flex items-center justify-between mb-3">
// //                         <p className="text-sm font-bold text-gray-700">{importPreview.length} records ready</p>
// //                         <button
// //                           onClick={async () => {
// //                             setImporting(true); let ok = 0, fail = 0;
// //                             for (const emp of importPreview) {
// //                               try { await employeeService.createEmployee(emp); ok++; } catch { fail++; }
// //                             }
// //                             toast({ title: "Import Complete", description: `${ok} imported, ${fail} failed.` });
// //                             setIsImportDialogOpen(false); setImportPreview([]); setImportErrors([]);
// //                             await fetchEmployees(); setImporting(false);
// //                           }}
// //                           disabled={importing}
// //                           className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
// //                           style={{ background: PRIMARY }}
// //                         >
// //                           {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
// //                           Import {importPreview.length}
// //                         </button>
// //                       </div>
// //                       <div className="border rounded-xl overflow-hidden text-sm">
// //                         <table className="w-full">
// //                           <thead className="bg-gray-50">
// //                             <tr>
// //                               {["Name", "Email", "Position"].map(h => (
// //                                 <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
// //                               ))}
// //                             </tr>
// //                           </thead>
// //                           <tbody>
// //                             {importPreview.slice(0, 5).map((emp, i) => (
// //                               <tr key={i} className="border-t border-gray-50">
// //                                 <td className="px-4 py-2 text-gray-700">{emp.firstName} {emp.lastName}</td>
// //                                 <td className="px-4 py-2 text-gray-500">{emp.email}</td>
// //                                 <td className="px-4 py-2 text-gray-500">{emp.jobTitle}</td>
// //                               </tr>
// //                             ))}
// //                             {importPreview.length > 5 && (
// //                               <tr>
// //                                 <td colSpan={3} className="px-4 py-2 text-center text-gray-400 text-xs">
// //                                   …{importPreview.length - 5} more
// //                                 </td>
// //                               </tr>
// //                             )}
// //                           </tbody>
// //                         </table>
// //                       </div>
// //                     </div>
// //                   )}
// //                 </div>
// //               </DialogContent>
// //             </Dialog>

// //             {/* ── Broadcast ─────────────────────────────────────────────── */}
// //             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
// //               <DialogTrigger asChild>
// //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// //                   <Mail className="w-4 h-4" />Announce
// //                 </button>
// //               </DialogTrigger>
// //               <DialogContent className="max-w-md">
// //                 <DialogHeader>
// //                   <DialogTitle>Send Announcement</DialogTitle>
// //                   <DialogDescription>Email all {employees.length} employees.</DialogDescription>
// //                 </DialogHeader>
// //                 <div className="space-y-4 pt-2">
// //                   <div className="space-y-1.5">
// //                     <Label className="text-xs font-semibold text-gray-600">Subject *</Label>
// //                     <Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} className="rounded-xl" placeholder="e.g. Important Update" />
// //                   </div>
// //                   <div className="space-y-1.5">
// //                     <Label className="text-xs font-semibold text-gray-600">Message *</Label>
// //                     <Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} className="rounded-xl" />
// //                   </div>
// //                   <button
// //                     onClick={handleBroadcast}
// //                     disabled={sendingAnn}
// //                     className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
// //                     style={{ background: PRIMARY }}
// //                   >
// //                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Mail className="w-4 h-4" />Send Now</>}
// //                   </button>
// //                 </div>
// //               </DialogContent>
// //             </Dialog>

// //             {/* ── Salary Update ──────────────────────────────────────────── */}
// //             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
// //               <DialogTrigger asChild>
// //                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
// //                   <DollarSign className="w-4 h-4" />Salary
// //                 </button>
// //               </DialogTrigger>
// //               <DialogContent>
// //                 <DialogHeader><DialogTitle>Update Salary</DialogTitle></DialogHeader>
// //                 <div className="space-y-4 pt-2">
// //                   <div className="space-y-1.5">
// //                     <Label className="text-xs font-semibold text-gray-600">Employee *</Label>
// //                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
// //                       <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
// //                       <SelectContent>
// //                         {employees.map(e => (
// //                           <SelectItem key={e.employeeId} value={String(e.employeeId)}>
// //                             {e.firstName} {e.lastName}
// //                           </SelectItem>
// //                         ))}
// //                       </SelectContent>
// //                     </Select>
// //                   </div>
// //                   <div className="space-y-1.5">
// //                     <Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label>
// //                     <Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} className="rounded-xl" />
// //                   </div>
// //                   <div className="space-y-1.5">
// //                     <Label className="text-xs font-semibold text-gray-600">Deductions</Label>
// //                     <Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} className="rounded-xl" />
// //                   </div>
// //                   <button
// //                     onClick={async () => {
// //                       if (!salaryForm.employeeId || !salaryForm.basicSalary) {
// //                         toast({ title: "Required", variant: "destructive" }); return;
// //                       }
// //                       setSubmitting(true);
// //                       try {
// //                         await employeeService.updateEmployee(Number(salaryForm.employeeId), {
// //                           basicSalary: Number(salaryForm.basicSalary),
// //                           deductions:  salaryForm.deductions ? Number(salaryForm.deductions) : undefined,
// //                         });
// //                         toast({ title: "Salary updated!" });
// //                         setIsSalaryDialogOpen(false);
// //                         setSalaryForm({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
// //                         await fetchEmployees();
// //                       } catch (e: any) {
// //                         toast({ title: "Error", description: e.message, variant: "destructive" });
// //                       } finally {
// //                         setSubmitting(false);
// //                       }
// //                     }}
// //                     disabled={submitting}
// //                     className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
// //                     style={{ background: PRIMARY }}
// //                   >
// //                     {submitting && <Loader2 className="w-4 h-4 animate-spin" />}Save Salary
// //                   </button>
// //                 </div>
// //               </DialogContent>
// //             </Dialog>

// //             {/* ── Add Employee ───────────────────────────────────────────── */}
// //             <Dialog open={isAddDialogOpen} onOpenChange={o => { setIsAddDialogOpen(o); if (!o) resetForm(); }}>
// //               <DialogTrigger asChild>
// //                 <button
// //                   className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
// //                   style={{ background: PRIMARY }}
// //                 >
// //                   <Plus className="w-4 h-4" />Add Employee
// //                 </button>
// //               </DialogTrigger>
// //               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// //                 <DialogHeader>
// //                   <DialogTitle>Register New Employee</DialogTitle>
// //                   <DialogDescription>A confirmation email will be sent automatically.</DialogDescription>
// //                 </DialogHeader>
// //                 <StepIndicator current={step} />
// //                 {step === 0 && renderStep0()}
// //                 {step === 1 && renderStep1()}
// //                 {step === 2 && renderStep2()}
// //                 {step === 3 && renderStep3(false)}
// //                 {navButtons(false)}
// //               </DialogContent>
// //             </Dialog>
// //           </div>
// //         )}
// //       </div>

// //       {/* ── View Dialog ────────────────────────────────────────────────────── */}
// //       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
// //         <DialogContent className="max-w-md">
// //           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
// //           {viewEmployee && (
// //             <div className="space-y-4 pt-2">
// //               <div className="flex items-center gap-4">
// //                 <EmployeeAvatar
// //                   profilePicture={viewEmployee.profilePicture}
// //                   firstName={viewEmployee.firstName}
// //                   lastName={viewEmployee.lastName}
// //                   className="w-16 h-16"
// //                 />
// //                 <div>
// //                   <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
// //                   <p className="text-sm text-gray-500">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
// //                   <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
// //                 </div>
// //               </div>
// //               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
// //                 {([
// //                   ["Email",      viewEmployee.email],
// //                   ["Phone",      viewEmployee.phoneNumber1],
// //                   ["Gender",     viewEmployee.gender],
// //                   ["DOB",        viewEmployee.dateOfBirth],
// //                   ["Employment", viewEmployee.employmentType],
// //                   ["Hire Date",  viewEmployee.startDate],
// //                   ["Branch",     getBranchName(viewEmployee.branchId)],
// //                   ["Salary",     viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
// //                   ["National ID",viewEmployee.nationalId],
// //                   ["Emp. Code",  viewEmployee.employeeCode],
// //                   ["City",       viewEmployee.cityOfResidence],
// //                   ["Next of Kin",viewEmployee.nextOfKinName],
// //                 ] as [string, string | undefined][]).filter(([, v]) => v).map(([l, v]) => (
// //                   <div key={l}>
// //                     <p className="text-xs text-gray-400">{l}</p>
// //                     <p className="font-semibold text-gray-800 mt-0.5">{v}</p>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>
// //           )}
// //         </DialogContent>
// //       </Dialog>

// //       {/* ── Edit Dialog ────────────────────────────────────────────────────── */}
// //       <Dialog open={isEditDialogOpen} onOpenChange={o => { setIsEditDialogOpen(o); if (!o) { resetForm(); setEditingEmployee(null); } }}>
// //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
// //           <DialogHeader>
// //             <DialogTitle>Edit Employee</DialogTitle>
// //             <DialogDescription>Update {editingEmployee?.firstName}'s information.</DialogDescription>
// //           </DialogHeader>
// //           <StepIndicator current={step} />
// //           {step === 0 && renderStep0()}
// //           {step === 1 && renderStep1()}
// //           {step === 2 && renderStep2()}
// //           {step === 3 && renderStep3(true)}
// //           {navButtons(true)}
// //         </DialogContent>
// //       </Dialog>

// //       {/* ── Table ──────────────────────────────────────────────────────────── */}
// //       <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
// //         {/* Search & filter bar */}
// //         <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
// //           <div className="relative flex-1">
// //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
// //             <Input
// //               className="pl-9 rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10"
// //               placeholder="Search by name, role, or email…"
// //               value={search}
// //               onChange={e => setSearch(e.target.value)}
// //             />
// //           </div>
// //           {filterBranches.length > 0 && (
// //             <Select value={branchFilter} onValueChange={setBranchFilter}>
// //               <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10">
// //                 <Filter className="w-4 h-4 mr-2 text-primary" /><SelectValue placeholder="All Branches" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="all">All Branches</SelectItem>
// //                 {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
// //               </SelectContent>
// //             </Select>
// //           )}
// //         </div>

// //         {paginated.length > 0 ? (
// //           <div>
// //             <Table>
// //               <TableHeader>
// //                 <TableRow className="bg-gray-50 hover:bg-gray-50">
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Name</TableHead>
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Job Title</TableHead>
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Department</TableHead>
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Type</TableHead>
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Branch</TableHead>
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Status</TableHead>
// //                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Join Date</TableHead>
// //                   <TableHead className="text-right"></TableHead>
// //                 </TableRow>
// //               </TableHeader>
// //               <TableBody>
// //                 {paginated.map(emp => (
// //                   <TableRow key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
// //                     <TableCell>
// //                       <div className="flex items-center gap-3">
// //                         <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} />
// //                         <div>
// //                           <p className="font-semibold text-sm text-gray-900">{emp.firstName} {emp.lastName}</p>
// //                           <p className="text-xs text-gray-400">{emp.employeeCode ? `EMP-${emp.employeeCode}` : emp.email}</p>
// //                         </div>
// //                       </div>
// //                     </TableCell>
// //                     <TableCell className="hidden md:table-cell text-sm text-gray-700">{emp.jobTitle || "—"}</TableCell>
// //                     <TableCell className="hidden md:table-cell text-sm text-gray-500">{emp.department || "—"}</TableCell>
// //                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{emp.employmentType || "—"}</TableCell>
// //                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{getBranchName(emp.branchId)}</TableCell>
// //                     <TableCell><StatusBadge status={emp.status} /></TableCell>
// //                     <TableCell className="hidden lg:table-cell text-sm text-gray-400">{emp.startDate || "—"}</TableCell>
// //                     <TableCell className="text-right">
// //                       <div className="flex items-center justify-end gap-1">
// //                         <button
// //                           onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}
// //                           className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
// //                           title="View details"
// //                         >
// //                           <Eye className="w-4 h-4" />
// //                         </button>
// //                         {user?.role === "admin" && (
// //                           <>
// //                             <button
// //                               onClick={() => openEditDialog(emp)}
// //                               className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
// //                               title="Edit employee"
// //                             >
// //                               <Edit2 className="w-4 h-4" />
// //                             </button>
// //                             <button
// //                               onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)}
// //                               className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
// //                               title="Delete employee"
// //                             >
// //                               <Trash2 className="w-4 h-4" />
// //                             </button>
// //                           </>
// //                         )}
// //                       </div>
// //                     </TableCell>
// //                   </TableRow>
// //                 ))}
// //               </TableBody>
// //             </Table>
// //             <div className="px-5 pb-5">
// //               <Pagination
// //                 currentPage={currentPage}
// //                 totalPages={totalPages}
// //                 pageSize={pageSize}
// //                 totalItems={totalItems}
// //                 onPageChange={setCurrentPage}
// //                 onPageSizeChange={s => { setPageSize(s); setCurrentPage(1); }}
// //               />
// //             </div>
// //           </div>
// //         ) : (
// //           <div className="text-center py-16">
// //             <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
// //             <p className="text-gray-400 font-medium">
// //               {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
// //             </p>
// //             {!search && branchFilter === "all" && user?.role === "admin" && (
// //               <p className="text-xs text-gray-300 mt-1">Click "Add Employee" to get started</p>
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Employees;



// // src/pages/Employees.tsx — Final update
// import React, { useState, useEffect, useRef, useCallback } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle,
//   DialogTrigger, DialogDescription,
// } from "@/components/ui/dialog";
// import {
//   Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
// } from "@/components/ui/table";
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from "@/components/ui/select";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   Search, Plus, Users, Building2, DollarSign,
//   Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
//   UserX, Clock, Eye, Edit2, Save, X, Mail, Download,
//   ChevronLeft, ChevronRight, Filter,
// } from "lucide-react";
// import { useAuth } from "@/contexts/AuthContext";
// import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
// import branchService, { Branch } from "@/services/branchService";
// import { useToast } from "@/hooks/use-toast";
// import * as XLSX from "xlsx";

// const PRIMARY = "#1a56a0";
// const BORDER  = "#e9ecef";
// const BG      = "#f8f9fa";

// // ─── Camera Component ──────────────────────────────────────────────────────────
// type CameraStep = "idle" | "streaming" | "captured";
// interface CameraCaptureProps {
//   onCapture: (b: string) => void;
//   captured: string | null;
//   onClear?: () => void;
// }

// const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
//   const videoRef    = useRef<HTMLVideoElement>(null);
//   const canvasRef   = useRef<HTMLCanvasElement>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const streamRef   = useRef<MediaStream | null>(null);
//   const [step, setStep]   = useState<CameraStep>(captured ? "captured" : "idle");
//   const [error, setError] = useState<string | null>(null);

//   const stopCamera = useCallback(() => {
//     streamRef.current?.getTracks().forEach(t => t.stop());
//     streamRef.current = null;
//     if (videoRef.current) videoRef.current.srcObject = null;
//   }, []);

//   const startCamera = async () => {
//     setError(null); setStep("streaming");
//     try {
//       const s = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } },
//       });
//       streamRef.current = s;
//       if (videoRef.current) videoRef.current.srcObject = s;
//     } catch (e: any) {
//       setStep("idle");
//       setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
//     }
//   };

//   const takePicture = () => {
//     if (!videoRef.current || !canvasRef.current) return;
//     const v = videoRef.current, c = canvasRef.current;
//     const ctx = c.getContext("2d");
//     if (!ctx) return;
//     const size = 400;
//     c.width = c.height = size;
//     const vw = v.videoWidth || 640, vh = v.videoHeight || 480;
//     const crop = Math.min(vw, vh);
//     ctx.save();
//     ctx.scale(-1, 1);
//     ctx.drawImage(v, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
//     ctx.restore();
//     onCapture(c.toDataURL("image/jpeg", 0.85));
//     stopCamera();
//     setStep("captured");
//   };

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
//       setError("Please upload JPEG, PNG, or WEBP"); return;
//     }
//     if (file.size > 5 * 1024 * 1024) { setError("Image must be under 5MB"); return; }
//     const reader = new FileReader();
//     reader.onload = ev => {
//       onCapture(ev.target?.result as string);
//       setStep("captured"); setError(null);
//       if (fileInputRef.current) fileInputRef.current.value = "";
//     };
//     reader.readAsDataURL(file);
//   };

//   const retake = async () => {
//     onCapture(""); setStep("streaming"); setError(null);
//     try {
//       const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
//       streamRef.current = s;
//       if (videoRef.current) videoRef.current.srcObject = s;
//     } catch { setStep("idle"); setError("Camera unavailable."); }
//   };

//   const clearImage = () => { onCapture(""); setStep("idle"); setError(null); if (onClear) onClear(); };

//   useEffect(() => () => stopCamera(), [stopCamera]);
//   useEffect(() => { if (captured) setStep("captured"); }, [captured]);

//   return (
//     <div className="space-y-3">
//       {error && (
//         <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 flex items-start gap-2">
//           <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}
//         </div>
//       )}
//       {step === "idle" && (
//         <div className="space-y-2">
//           <div className="flex gap-2">
//             <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
//               <Camera className="w-4 h-4" />Take Photo
//             </button>
//             <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
//               <Download className="w-4 h-4" />Upload Photo
//             </button>
//           </div>
//           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
//           <p className="text-xs text-center text-gray-400">JPG, PNG or WEBP · max 5MB</p>
//         </div>
//       )}
//       {step === "streaming" && (
//         <div className="space-y-3">
//           <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[300px] mx-auto">
//             <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
//             <canvas ref={canvasRef} className="hidden" />
//             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//               <div className="w-44 h-44 rounded-full border-4 border-white/60" />
//             </div>
//           </div>
//           <div className="flex gap-2 justify-center max-w-[300px] mx-auto">
//             <button onClick={takePicture} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
//               <Camera className="w-4 h-4" />Capture
//             </button>
//             <button onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}
//       {step === "captured" && captured && (
//         <div className="flex flex-col items-center gap-3">
//           <div className="relative">
//             <img src={captured} alt="Employee" className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
//             <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
//               <CheckCircle2 className="w-3.5 h-3.5 text-white" />
//             </div>
//           </div>
//           <div className="flex gap-2 flex-wrap justify-center">
//             <button onClick={retake} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
//               <RefreshCw className="w-3 h-3" />Retake
//             </button>
//             <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
//               <Download className="w-3 h-3" />Upload
//             </button>
//             <button onClick={clearImage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs text-red-500 hover:bg-red-50">
//               <X className="w-3 h-3" />Remove
//             </button>
//           </div>
//           <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
//         </div>
//       )}
//     </div>
//   );
// };

// // ─── Step Indicator ────────────────────────────────────────────────────────────
// const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];

// const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
//   <div className="flex items-center mb-6">
//     {STEPS.map((label, i) => (
//       <React.Fragment key={label}>
//         <div className="flex flex-col items-center gap-1">
//           <div
//             className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
//               ${i < current ? "bg-green-500 text-white" : i === current ? "text-white" : "bg-gray-100 text-gray-400"}`}
//             style={i === current ? { background: PRIMARY } : {}}
//           >
//             {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
//           </div>
//           <span className={`text-[10px] hidden sm:block ${i <= current ? "font-semibold text-gray-700" : "text-gray-400"}`}>
//             {label}
//           </span>
//         </div>
//         {i < STEPS.length - 1 && (
//           <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < current ? "bg-green-500" : "bg-gray-100"}`} />
//         )}
//       </React.Fragment>
//     ))}
//   </div>
// );

// // ─── Status Badge ──────────────────────────────────────────────────────────────
// const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
//   const map: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
//     Active:     { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
//     Inactive:   { bg: "#f1f3f5", text: "#868e96", icon: <UserX className="w-3 h-3" /> },
//     "On Leave": { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
//     Terminated: { bg: "#ffe3e3", text: "#c92a2a", icon: <AlertCircle className="w-3 h-3" /> },
//   };
//   const s = map[status] || map.Active;
//   return (
//     <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
//       {s.icon}{status}
//     </span>
//   );
// };

// // ─── Employee Avatar ───────────────────────────────────────────────────────────
// const EmployeeAvatar: React.FC<{
//   profilePicture?: string | null;
//   firstName?: string;
//   lastName?: string;
//   className?: string;
// }> = ({ profilePicture, firstName, lastName, className = "w-9 h-9" }) => {
//   const src = profilePicture
//     ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
//     : null;
//   return (
//     <Avatar className={className}>
//       {src && <AvatarImage src={src} className="object-cover" />}
//       <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #2563eb)` }}>
//         {firstName?.charAt(0)}{lastName?.charAt(0)}
//       </AvatarFallback>
//     </Avatar>
//   );
// };

// // ─── Pagination ────────────────────────────────────────────────────────────────
// const Pagination: React.FC<{
//   currentPage: number; totalPages: number; pageSize: number;
//   totalItems: number; onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
// }> = ({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) => {
//   const pages: (number | string)[] = [];
//   if (totalPages <= 5) {
//     for (let i = 1; i <= totalPages; i++) pages.push(i);
//   } else if (currentPage <= 3) {
//     [1, 2, 3, 4].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages);
//   } else if (currentPage >= totalPages - 2) {
//     pages.push(1); pages.push("...");
//     for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
//   } else {
//     pages.push(1); pages.push("...");
//     [currentPage - 1, currentPage, currentPage + 1].forEach(p => pages.push(p));
//     pages.push("..."); pages.push(totalPages);
//   }

//   const start = (currentPage - 1) * pageSize + 1;
//   const end   = Math.min(currentPage * pageSize, totalItems);

//   return (
//     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4" style={{ borderTop: `1px solid ${BORDER}` }}>
//       <div className="flex items-center gap-2 text-sm text-gray-400">
//         <span>Show</span>
//         <select
//           value={pageSize}
//           onChange={e => onPageSizeChange(Number(e.target.value))}
//           className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 bg-white"
//         >
//           {[5, 10, 20, 50, 100].map(s => <option key={s} value={s}>{s}</option>)}
//         </select>
//         <span className="hidden sm:inline">· Showing {start}–{end} of {totalItems}</span>
//       </div>
//       <div className="flex items-center gap-1">
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40"
//         >
//           <ChevronLeft className="w-4 h-4" />
//         </button>
//         {pages.map((p, i) =>
//           typeof p === "number" ? (
//             <button
//               key={i}
//               onClick={() => onPageChange(p)}
//               className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${currentPage === p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
//               style={currentPage === p ? { background: PRIMARY } : {}}
//             >
//               {p}
//             </button>
//           ) : (
//             <span key={i} className="px-1 text-gray-400 text-sm">…</span>
//           )
//         )}
//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40"
//         >
//           <ChevronRight className="w-4 h-4" />
//         </button>
//       </div>
//     </div>
//   );
// };

// // ─── Fallback branches ─────────────────────────────────────────────────────────
// const FALLBACK_BRANCHES: Branch[] = [
//   { branchId: 30003, branchName: "Nyabugogo Bus Park", branchCode: "KGL-001", location: "Kigali City", status: "Active" },
//   { branchId: 30004, branchName: "Nyamirambo",         branchCode: "KGL-002", location: "Kigali City", status: "Active" },
//   { branchId: 1,     branchName: "Musanze",            branchCode: "NOR-001", location: "Northern Province", status: "Active" },
//   { branchId: 2,     branchName: "Rubavu",             branchCode: "WST-001", location: "Western Province",  status: "Active" },
// ];

// const emptyForm = {
//   firstName: "", lastName: "", middleName: "",
//   email: "", phoneNumber1: "", phoneNumber2: "",
//   gender: "", dateOfBirth: "",
//   jobTitle: "", department: "", employmentType: "", startDate: "",
//   branchId: "",
//   basicSalary: "", allowances: "", deductions: "",
//   nationalId: "", employeeCode: "",
//   profilePicture: "",
//   nextOfKinName: "", nextOfKinRelationship: "", nextOfKinPhone: "",
//   residentialAddress: "", cityOfResidence: "",
// };
// type FormState = typeof emptyForm;

// // ─── Main Component ────────────────────────────────────────────────────────────
// const Employees = () => {
//   const { user } = useAuth();
//   const { toast } = useToast();

//   const [employees, setEmployees]     = useState<Employee[]>([]);
//   const [branches, setBranches]       = useState<Branch[]>(FALLBACK_BRANCHES);
//   const [search, setSearch]           = useState("");
//   const [branchFilter, setBranchFilter] = useState("all");
//   const [loading, setLoading]         = useState(true);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize]       = useState(10);

//   const [isAddDialogOpen,      setIsAddDialogOpen]      = useState(false);
//   const [isEditDialogOpen,     setIsEditDialogOpen]     = useState(false);
//   const [isViewDialogOpen,     setIsViewDialogOpen]     = useState(false);
//   const [isSalaryDialogOpen,   setIsSalaryDialogOpen]   = useState(false);
//   const [isAnnouncementOpen,   setIsAnnouncementOpen]   = useState(false);
//   const [isImportDialogOpen,   setIsImportDialogOpen]   = useState(false);

//   const [viewEmployee,    setViewEmployee]    = useState<Employee | null>(null);
//   const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
//   const [step, setStep]       = useState(0);
//   const [form, setForm]       = useState<FormState>({ ...emptyForm });
//   const [submitting, setSubmitting] = useState(false);

//   const [salaryForm, setSalaryForm]     = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
//   const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
//   const [sendingAnn, setSendingAnn]     = useState(false);
//   const [importing, setImporting]       = useState(false);
//   const [importPreview, setImportPreview] = useState<any[]>([]);
//   const [importErrors, setImportErrors]   = useState<string[]>([]);

//   // ─── Data fetching ────────────────────────────────────────────────────────
//   const fetchEmployees = async () => {
//     try {
//       setLoading(true);
//       const emps = await employeeService.getAllEmployees();
//       setEmployees(emps);
//       await fetchBranches(emps);
//     } catch (e: any) {
//       toast({ title: "Error", description: e.message, variant: "destructive" });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBranches = async (currentEmployees?: Employee[]) => {
//     try {
//       const d = await branchService.getAllBranches();
//       if (d?.length) {
//         setBranches(d);
//         return;
//       }
//       throw new Error("Empty branch list");
//     } catch {
//       // Derive branches directly from the employee records — same source of truth as Branches page
//       const empList = currentEmployees ?? employees;
//       if (empList.length > 0) {
//         const seen = new Map<number, Branch>();
//         empList.forEach(emp => {
//           if (emp.branchId != null && !seen.has(emp.branchId)) {
//             seen.set(emp.branchId, {
//               branchId:   emp.branchId,
//               branchName: (emp as any).branchName ?? `Branch #${emp.branchId}`,
//               branchCode: "",
//               location:   "",
//               status:     "Active",
//             });
//           }
//         });
//         const derived = Array.from(seen.values());
//         setBranches(derived.length ? derived : FALLBACK_BRANCHES);
//       } else {
//         setBranches(FALLBACK_BRANCHES);
//       }
//     }
//   };

//   useEffect(() => {
//     // Load employees first — fetchBranches uses them as fallback when /branches 403s
//     (async () => {
//       setLoading(true);
//       try {
//         const emps = await employeeService.getAllEmployees();
//         setEmployees(emps);
//         await fetchBranches(emps);
//       } catch (e: any) {
//         toast({ title: "Error", description: e.message, variant: "destructive" });
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);
//   useEffect(() => { setCurrentPage(1); }, [search, branchFilter]);

//   // ─── Form helpers ──────────────────────────────────────────────────────────
//   const setField  = (f: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
//     setForm(p => ({ ...p, [f]: e.target.value }));
//   const setSelect = (f: keyof FormState) => (v: string) =>
//     setForm(p => ({ ...p, [f]: v }));
//   const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

//   // ─── Validation ────────────────────────────────────────────────────────────
//   const handleNextStep = () => {
//     if (step === 0) {
//       for (const [fail, msg] of [
//         [!form.firstName,   "First name required"],
//         [!form.lastName,    "Last name required"],
//         [!form.email,       "Email required"],
//         [!form.phoneNumber1,"Phone required"],
//         [!form.gender,      "Gender required"],
//         [!form.dateOfBirth, "Date of birth required"],
//       ] as [boolean, string][]) {
//         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
//       }
//     }
//     if (step === 1) {
//       for (const [fail, msg] of [
//         [!form.jobTitle,        "Job title required"],
//         [!form.department,      "Department required"],
//         [!form.employmentType,  "Employment type required"],
//         [!form.startDate,       "Start date required"],
//         [!form.branchId,        "Branch required"],
//       ] as [boolean, string][]) {
//         if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
//       }
//     }
//     if (step === 2 && !form.basicSalary) {
//       toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return;
//     }
//     setStep(s => s + 1);
//   };

//   // ─── Create ────────────────────────────────────────────────────────────────
//   const handleCreateEmployee = async () => {
//     setSubmitting(true);
//     try {
//       await employeeService.createEmployee({
//         firstName:           form.firstName.trim(),
//         lastName:            form.lastName.trim(),
//         middleName:          form.middleName?.trim()      || undefined,
//         email:               form.email.trim().toLowerCase(),
//         phoneNumber1:        form.phoneNumber1.trim(),
//         phoneNumber2:        form.phoneNumber2?.trim()    || undefined,
//         gender:              form.gender,
//         dateOfBirth:         form.dateOfBirth,
//         jobTitle:            form.jobTitle.trim(),
//         department:          form.department.trim(),
//         employmentType:      form.employmentType,
//         startDate:           form.startDate,
//         branchId:            form.branchId ? Number(form.branchId) : undefined,
//         basicSalary:         Number(form.basicSalary),
//         allowances:          form.allowances  ? Number(form.allowances)  : undefined,
//         deductions:          form.deductions  ? Number(form.deductions)  : undefined,
//         nationalId:          form.nationalId?.trim()      || undefined,
//         employeeCode:        form.employeeCode?.trim()    || undefined,
//         profilePicture:      form.profilePicture          || undefined,
//         nextOfKinName:       form.nextOfKinName?.trim()   || undefined,
//         nextOfKinRelationship: form.nextOfKinRelationship || undefined,
//         nextOfKinPhone:      form.nextOfKinPhone?.trim()  || undefined,
//         residentialAddress:  form.residentialAddress?.trim() || undefined,
//         cityOfResidence:     form.cityOfResidence?.trim() || undefined,
//       });
//       toast({ title: "Employee registered!", description: `${form.firstName} ${form.lastName} added.` });
//       setIsAddDialogOpen(false);
//       resetForm();
//       await fetchEmployees();
//     } catch (e: any) {
//       toast({ title: "Error", description: e.message || "Failed", variant: "destructive" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // ─── Update ────────────────────────────────────────────────────────────────
//   const handleEditEmployee = async () => {
//     if (!editingEmployee) return;
//     setSubmitting(true);
//     try {
//       await employeeService.updateEmployee(editingEmployee.employeeId, {
//         firstName:            form.firstName.trim(),
//         lastName:             form.lastName.trim(),
//         middleName:           form.middleName?.trim(),
//         email:                form.email.trim().toLowerCase(),
//         phoneNumber1:         form.phoneNumber1.trim(),
//         phoneNumber2:         form.phoneNumber2?.trim(),
//         gender:               form.gender,
//         dateOfBirth:          form.dateOfBirth,
//         jobTitle:             form.jobTitle.trim(),
//         department:           form.department.trim(),
//         employmentType:       form.employmentType,
//         startDate:            form.startDate,
//         branchId:             form.branchId ? Number(form.branchId) : undefined,
//         basicSalary:          form.basicSalary ? Number(form.basicSalary) : undefined,
//         allowances:           form.allowances  ? Number(form.allowances)  : undefined,
//         deductions:           form.deductions  ? Number(form.deductions)  : undefined,
//         nationalId:           form.nationalId?.trim(),
//         employeeCode:         form.employeeCode?.trim(),
//         profilePicture:       form.profilePicture || undefined,
//         nextOfKinName:        form.nextOfKinName?.trim(),
//         nextOfKinRelationship: form.nextOfKinRelationship,
//         nextOfKinPhone:       form.nextOfKinPhone?.trim(),
//         residentialAddress:   form.residentialAddress?.trim(),
//         cityOfResidence:      form.cityOfResidence?.trim(),
//       });
//       toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} updated.` });
//       setIsEditDialogOpen(false);
//       resetForm();
//       setEditingEmployee(null);
//       await fetchEmployees();
//     } catch (e: any) {
//       toast({ title: "Error", description: e.message, variant: "destructive" });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const openEditDialog = (emp: Employee) => {
//     setEditingEmployee(emp);
//     setForm({
//       firstName:            emp.firstName            || "",
//       lastName:             emp.lastName             || "",
//       middleName:           emp.middleName           || "",
//       email:                emp.email                || "",
//       phoneNumber1:         emp.phoneNumber1         || "",
//       phoneNumber2:         emp.phoneNumber2         || "",
//       gender:               emp.gender               || "",
//       dateOfBirth:          emp.dateOfBirth          || "",
//       jobTitle:             emp.jobTitle             || "",
//       department:           emp.department           || "",
//       employmentType:       emp.employmentType       || "",
//       startDate:            emp.startDate            || "",
//       branchId:             emp.branchId ? String(emp.branchId) : "",
//       basicSalary:          emp.basicSalary  ? String(emp.basicSalary)  : "",
//       allowances:           emp.allowances   ? String(emp.allowances)   : "",
//       deductions:           emp.deductions   ? String(emp.deductions)   : "",
//       nationalId:           emp.nationalId           || "",
//       employeeCode:         emp.employeeCode         || "",
//       profilePicture:       emp.profilePicture       || "",
//       nextOfKinName:        emp.nextOfKinName        || "",
//       nextOfKinRelationship: emp.nextOfKinRelationship || "",
//       nextOfKinPhone:       emp.nextOfKinPhone       || "",
//       residentialAddress:   emp.residentialAddress   || "",
//       cityOfResidence:      emp.cityOfResidence      || "",
//     });
//     setStep(0);
//     setIsEditDialogOpen(true);
//   };

//   // ─── Delete ────────────────────────────────────────────────────────────────
//   const handleDeleteEmployee = async (id: number, name: string) => {
//     if (!window.confirm(`Delete ${name}? This will also remove their user account.`)) return;
//     try {
//       await employeeService.deleteEmployee(id);
//       toast({ title: "Deleted", description: `${name} removed.` });
//       await fetchEmployees();
//     } catch (e: any) {
//       toast({ title: "Error", description: e.message, variant: "destructive" });
//     }
//   };

//   // ─── Broadcast ─────────────────────────────────────────────────────────────
//   const handleBroadcast = async () => {
//     if (!announcement.subject.trim() || !announcement.message.trim()) {
//       toast({ title: "Required", description: "Subject and message are required", variant: "destructive" }); return;
//     }
//     setSendingAnn(true);
//     try {
//       const { broadcastToAllEmployees } = await import("@/services/emailService");
//       const result = await broadcastToAllEmployees(announcement.subject, announcement.message);
//       if (result.success && result.data) {
//         toast({ title: "📧 Announcement sent!", description: `Delivered to ${result.data.sent} of ${result.data.total} employees.` });
//         setIsAnnouncementOpen(false);
//         setAnnouncement({ subject: "", message: "" });
//       } else {
//         toast({ title: "Error", description: result.error, variant: "destructive" });
//       }
//     } finally {
//       setSendingAnn(false);
//     }
//   };

//   // ─── Helpers ───────────────────────────────────────────────────────────────
//   const getBranchName = (id?: number) => {
//     if (!id) return "Not Assigned";
//     return branches.find(b => b.branchId === id)?.branchName || "Unknown";
//   };

//   // ─── Filtering & pagination ────────────────────────────────────────────────
//   const filtered = employees.filter(e => {
//     const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
//     const bn   = getBranchName(e.branchId).toLowerCase();
//     return (
//       (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
//       (branchFilter === "all" || bn === branchFilter)
//     );
//   });

//   const totalItems   = filtered.length;
//   const totalPages   = Math.max(1, Math.ceil(totalItems / pageSize));
//   const paginated    = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
//   const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

//   // ─── Form step renderers ──────────────────────────────────────────────────
//   const renderStep0 = () => (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">First Name *</Label>
//           <Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" className="rounded-xl" />
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Last Name *</Label>
//           <Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" className="rounded-xl" />
//         </div>
//       </div>
//       <div className="space-y-1.5">
//         <Label className="text-xs font-semibold text-gray-600">Middle Name</Label>
//         <Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" className="rounded-xl" />
//       </div>
//       <div className="space-y-1.5">
//         <Label className="text-xs font-semibold text-gray-600">Email *</Label>
//         <Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" className="rounded-xl" />
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Phone *</Label>
//           <Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" className="rounded-xl" />
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Phone 2</Label>
//           <Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" className="rounded-xl" />
//         </div>
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Gender *</Label>
//           <Select value={form.gender} onValueChange={setSelect("gender")}>
//             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
//             <SelectContent>
//               <SelectItem value="Male">Male</SelectItem>
//               <SelectItem value="Female">Female</SelectItem>
//               <SelectItem value="Other">Other</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Date of Birth *</Label>
//           <Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} className="rounded-xl" />
//         </div>
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">National ID</Label>
//           <Input value={form.nationalId} onChange={setField("nationalId")} className="rounded-xl" />
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Employee Code</Label>
//           <Input value={form.employeeCode} onChange={setField("employeeCode")} className="rounded-xl" />
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep1 = () => (
//     <div className="space-y-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Job Title *</Label>
//           <Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" className="rounded-xl" />
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Department *</Label>
//           <Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" className="rounded-xl" />
//         </div>
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Employment Type *</Label>
//           <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
//             <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
//             <SelectContent>
//               <SelectItem value="Full-time">Full-time</SelectItem>
//               <SelectItem value="Part-time">Part-time</SelectItem>
//               <SelectItem value="Contract">Contract</SelectItem>
//               <SelectItem value="Intern">Intern</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Date of Hire *</Label>
//           <Input type="date" value={form.startDate} onChange={setField("startDate")} className="rounded-xl" />
//         </div>
//       </div>
//       <div className="space-y-1.5">
//         <Label className="text-xs font-semibold text-gray-600">Branch *</Label>
//         <Select value={form.branchId} onValueChange={setSelect("branchId")}>
//           <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select branch" /></SelectTrigger>
//           <SelectContent>
//             {branches.map(b => (
//               <SelectItem key={b.branchId} value={String(b.branchId)}>
//                 {b.branchName}{b.branchCode ? ` (${b.branchCode})` : ""}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </div>
//       <div className="grid grid-cols-2 gap-4">
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">City</Label>
//           <Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" className="rounded-xl" />
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Address</Label>
//           <Input value={form.residentialAddress} onChange={setField("residentialAddress")} placeholder="Full address" className="rounded-xl" />
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep2 = () => (
//     <div className="space-y-5">
//       <div>
//         <Label className="text-xs font-semibold text-gray-600">Employee Photo</Label>
//         <div className="mt-3">
//           <CameraCapture
//             onCapture={b => setForm(f => ({ ...f, profilePicture: b }))}
//             captured={form.profilePicture || null}
//             onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
//           />
//         </div>
//       </div>
//       <div className="border-t pt-5">
//         <p className="text-sm font-bold text-gray-700 mb-3">Salary Details</p>
//         <div className="grid grid-cols-3 gap-4">
//           <div className="space-y-1.5">
//             <Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label>
//             <Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" className="rounded-xl" />
//           </div>
//           <div className="space-y-1.5">
//             <Label className="text-xs font-semibold text-gray-600">Allowances</Label>
//             <Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" className="rounded-xl" />
//           </div>
//           <div className="space-y-1.5">
//             <Label className="text-xs font-semibold text-gray-600">Deductions</Label>
//             <Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" className="rounded-xl" />
//           </div>
//         </div>
//         {form.basicSalary && (
//           <div className="mt-3 rounded-xl bg-blue-50 border border-blue-100 p-3 flex justify-between text-sm">
//             <span className="text-gray-500">Net Salary</span>
//             <span className="font-bold text-blue-700">
//               RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
//             </span>
//           </div>
//         )}
//       </div>
//     </div>
//   );

//   const renderStep3 = (isEdit = false) => {
//     const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
//     return (
//       <div className="space-y-4">
//         <div className="grid grid-cols-2 gap-4">
//           <div className="space-y-1.5">
//             <Label className="text-xs font-semibold text-gray-600">Next of Kin</Label>
//             <Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" className="rounded-xl" />
//           </div>
//           <div className="space-y-1.5">
//             <Label className="text-xs font-semibold text-gray-600">Relationship</Label>
//             <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
//               <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
//               <SelectContent>
//                 {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => (
//                   <SelectItem key={r} value={r}>{r}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//         </div>
//         <div className="space-y-1.5">
//           <Label className="text-xs font-semibold text-gray-600">Emergency Phone</Label>
//           <Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" className="rounded-xl" />
//         </div>
//         {!isEdit && (
//           <div className="rounded-xl bg-gray-50 border p-4 text-sm space-y-2">
//             <p className="font-bold text-gray-700 mb-2">Summary</p>
//             {([
//               ["Name",   `${form.firstName} ${form.lastName}`],
//               ["Email",  form.email],
//               ["Position", form.jobTitle],
//               ["Branch", selectedBranch?.branchName || "—"],
//               ["Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
//             ] as [string, string][]).map(([l, v]) => (
//               <div key={l} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
//                 <span className="text-gray-400">{l}</span>
//                 <span className="font-semibold text-gray-700">{v || "—"}</span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   };

//   const navButtons = (isEdit = false) => (
//     <div className="flex justify-between pt-4 border-t mt-4">
//       <button
//         onClick={() => setStep(s => s - 1)}
//         disabled={step === 0}
//         className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40"
//       >
//         <ChevronLeft className="w-4 h-4" /> Back
//       </button>
//       {step < STEPS.length - 1 ? (
//         <button
//           onClick={handleNextStep}
//           className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold"
//           style={{ background: PRIMARY }}
//         >
//           Continue <ChevronRight className="w-4 h-4" />
//         </button>
//       ) : (
//         <button
//           onClick={isEdit ? handleEditEmployee : handleCreateEmployee}
//           disabled={submitting}
//           className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60"
//           style={{ background: PRIMARY }}
//         >
//           {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
//           {isEdit ? <><Save className="w-4 h-4" />Save Changes</> : "Register Employee"}
//         </button>
//       )}
//     </div>
//   );

//   // ─── Loading ───────────────────────────────────────────────────────────────
//   if (loading) return (
//     <div className="flex items-center justify-center h-96">
//       <div className="flex flex-col items-center gap-3">
//         <Loader2 className="w-8 h-8 animate-spin" style={{ color: PRIMARY }} />
//         <p className="text-sm text-gray-400">Loading employees…</p>
//       </div>
//     </div>
//   );

//   // ─── Render ────────────────────────────────────────────────────────────────
//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-2xl font-black text-gray-900">Employees</h1>
//           <p className="text-sm text-gray-400 mt-0.5">Manage people, roles, and employee records</p>
//         </div>

//         {user?.role === "admin" && (
//           <div className="flex gap-2 flex-wrap">

//             {/* ── Import Excel ──────────────────────────────────────────── */}
//             <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
//               <DialogTrigger asChild>
//                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
//                   <Download className="w-4 h-4" />Import Excel
//                 </button>
//               </DialogTrigger>
//               <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
//                 <DialogHeader>
//                   <DialogTitle>Import from Excel</DialogTitle>
//                   <DialogDescription>Upload .xlsx or .csv with employee data.</DialogDescription>
//                 </DialogHeader>
//                 <div className="space-y-4 mt-2">
//                   <label htmlFor="excel-upload" className="block">
//                     <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-300 transition-colors">
//                       <Download className="w-10 h-10 mx-auto text-gray-300 mb-2" />
//                       <p className="text-sm font-medium text-gray-600">{importing ? "Processing…" : "Click to upload Excel"}</p>
//                       <p className="text-xs text-gray-400 mt-1">.xlsx, .xls, .csv · max 10MB</p>
//                     </div>
//                     <input
//                       id="excel-upload"
//                       type="file"
//                       accept=".xlsx,.xls,.csv"
//                       onChange={async (e) => {
//                         const file = e.target.files?.[0]; if (!file) return;
//                         setImporting(true); setImportErrors([]); setImportPreview([]);
//                         try {
//                           const data = await file.arrayBuffer();
//                           const wb   = XLSX.read(data);
//                           const ws   = wb.Sheets[wb.SheetNames[0]];
//                           const rows: any[] = XLSX.utils.sheet_to_json(ws);
//                           const mapped = rows.map((row, idx) => {
//                             const firstName = row["First Name"] || row["FirstName"] || row["first_name"] || "";
//                             const lastName  = row["Last Name"]  || row["LastName"]  || row["last_name"]  || "";
//                             const email     = row["Email"]      || row["email"]     || "";
//                             const phone     = row["Phone"]      || row["phone"]     || "";
//                             const gender    = row["Gender"]     || row["gender"]    || "";
//                             const dob       = row["Date of Birth"] || row["DOB"]   || "";
//                             const jobTitle  = row["Job Title"]  || row["jobTitle"]  || "";
//                             const dept      = row["Department"] || row["department"]|| "";
//                             const startDate = row["Start Date"] || row["Hire Date"] || "";
//                             const errs: string[] = [];
//                             if (!firstName) errs.push(`Row ${idx + 2}: First Name required`);
//                             if (!lastName)  errs.push(`Row ${idx + 2}: Last Name required`);
//                             if (!email)     errs.push(`Row ${idx + 2}: Email required`);
//                             if (!phone)     errs.push(`Row ${idx + 2}: Phone required`);
//                             return {
//                               rowNumber: idx + 2, firstName, lastName, email,
//                               phoneNumber1: phone, gender, dateOfBirth: dob,
//                               jobTitle, department: dept,
//                               employmentType: row["Employment Type"] || "Full-time",
//                               startDate, basicSalary: Number(row["Basic Salary"] || 0),
//                               errors: errs,
//                             };
//                           });
//                           setImportPreview(mapped.filter(m => m.errors.length === 0));
//                           setImportErrors(mapped.flatMap(m => m.errors));
//                         } catch {
//                           setImportErrors(["Failed to parse file"]);
//                         } finally {
//                           setImporting(false);
//                         }
//                       }}
//                       className="hidden"
//                       disabled={importing}
//                     />
//                   </label>

//                   {importErrors.length > 0 && (
//                     <div className="rounded-xl bg-red-50 border border-red-100 p-4">
//                       <p className="text-sm font-bold text-red-700 mb-2">{importErrors.length} Error(s)</p>
//                       <div className="max-h-40 overflow-y-auto space-y-1">
//                         {importErrors.slice(0, 10).map((err, i) => <p key={i} className="text-xs text-red-600">• {err}</p>)}
//                         {importErrors.length > 10 && <p className="text-xs text-gray-400">…and {importErrors.length - 10} more</p>}
//                       </div>
//                     </div>
//                   )}

//                   {importPreview.length > 0 && (
//                     <div>
//                       <div className="flex items-center justify-between mb-3">
//                         <p className="text-sm font-bold text-gray-700">{importPreview.length} records ready</p>
//                         <button
//                           onClick={async () => {
//                             setImporting(true); let ok = 0, fail = 0;
//                             for (const emp of importPreview) {
//                               try { await employeeService.createEmployee(emp); ok++; } catch { fail++; }
//                             }
//                             toast({ title: "Import Complete", description: `${ok} imported, ${fail} failed.` });
//                             setIsImportDialogOpen(false); setImportPreview([]); setImportErrors([]);
//                             await fetchEmployees(); setImporting(false);
//                           }}
//                           disabled={importing}
//                           className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
//                           style={{ background: PRIMARY }}
//                         >
//                           {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
//                           Import {importPreview.length}
//                         </button>
//                       </div>
//                       <div className="border rounded-xl overflow-hidden text-sm">
//                         <table className="w-full">
//                           <thead className="bg-gray-50">
//                             <tr>
//                               {["Name", "Email", "Position"].map(h => (
//                                 <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
//                               ))}
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {importPreview.slice(0, 5).map((emp, i) => (
//                               <tr key={i} className="border-t border-gray-50">
//                                 <td className="px-4 py-2 text-gray-700">{emp.firstName} {emp.lastName}</td>
//                                 <td className="px-4 py-2 text-gray-500">{emp.email}</td>
//                                 <td className="px-4 py-2 text-gray-500">{emp.jobTitle}</td>
//                               </tr>
//                             ))}
//                             {importPreview.length > 5 && (
//                               <tr>
//                                 <td colSpan={3} className="px-4 py-2 text-center text-gray-400 text-xs">
//                                   …{importPreview.length - 5} more
//                                 </td>
//                               </tr>
//                             )}
//                           </tbody>
//                         </table>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </DialogContent>
//             </Dialog>

//             {/* ── Broadcast ─────────────────────────────────────────────── */}
//             <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
//               <DialogTrigger asChild>
//                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
//                   <Mail className="w-4 h-4" />Announce
//                 </button>
//               </DialogTrigger>
//               <DialogContent className="max-w-md">
//                 <DialogHeader>
//                   <DialogTitle>Send Announcement</DialogTitle>
//                   <DialogDescription>Email all {employees.length} employees.</DialogDescription>
//                 </DialogHeader>
//                 <div className="space-y-4 pt-2">
//                   <div className="space-y-1.5">
//                     <Label className="text-xs font-semibold text-gray-600">Subject *</Label>
//                     <Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} className="rounded-xl" placeholder="e.g. Important Update" />
//                   </div>
//                   <div className="space-y-1.5">
//                     <Label className="text-xs font-semibold text-gray-600">Message *</Label>
//                     <Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} className="rounded-xl" />
//                   </div>
//                   <button
//                     onClick={handleBroadcast}
//                     disabled={sendingAnn}
//                     className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
//                     style={{ background: PRIMARY }}
//                   >
//                     {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Mail className="w-4 h-4" />Send Now</>}
//                   </button>
//                 </div>
//               </DialogContent>
//             </Dialog>

//             {/* ── Salary Update ──────────────────────────────────────────── */}
//             <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
//               <DialogTrigger asChild>
//                 <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
//                   <DollarSign className="w-4 h-4" />Salary
//                 </button>
//               </DialogTrigger>
//               <DialogContent>
//                 <DialogHeader><DialogTitle>Update Salary</DialogTitle></DialogHeader>
//                 <div className="space-y-4 pt-2">
//                   <div className="space-y-1.5">
//                     <Label className="text-xs font-semibold text-gray-600">Employee *</Label>
//                     <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
//                       <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
//                       <SelectContent>
//                         {employees.map(e => (
//                           <SelectItem key={e.employeeId} value={String(e.employeeId)}>
//                             {e.firstName} {e.lastName}
//                           </SelectItem>
//                         ))}
//                       </SelectContent>
//                     </Select>
//                   </div>
//                   <div className="space-y-1.5">
//                     <Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label>
//                     <Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} className="rounded-xl" />
//                   </div>
//                   <div className="space-y-1.5">
//                     <Label className="text-xs font-semibold text-gray-600">Deductions</Label>
//                     <Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} className="rounded-xl" />
//                   </div>
//                   <button
//                     onClick={async () => {
//                       if (!salaryForm.employeeId || !salaryForm.basicSalary) {
//                         toast({ title: "Required", variant: "destructive" }); return;
//                       }
//                       setSubmitting(true);
//                       try {
//                         await employeeService.updateEmployee(Number(salaryForm.employeeId), {
//                           basicSalary: Number(salaryForm.basicSalary),
//                           deductions:  salaryForm.deductions ? Number(salaryForm.deductions) : undefined,
//                         });
//                         toast({ title: "Salary updated!" });
//                         setIsSalaryDialogOpen(false);
//                         setSalaryForm({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
//                         await fetchEmployees();
//                       } catch (e: any) {
//                         toast({ title: "Error", description: e.message, variant: "destructive" });
//                       } finally {
//                         setSubmitting(false);
//                       }
//                     }}
//                     disabled={submitting}
//                     className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
//                     style={{ background: PRIMARY }}
//                   >
//                     {submitting && <Loader2 className="w-4 h-4 animate-spin" />}Save Salary
//                   </button>
//                 </div>
//               </DialogContent>
//             </Dialog>

//             {/* ── Add Employee ───────────────────────────────────────────── */}
//             <Dialog open={isAddDialogOpen} onOpenChange={o => { setIsAddDialogOpen(o); if (!o) resetForm(); }}>
//               <DialogTrigger asChild>
//                 <button
//                   className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
//                   style={{ background: PRIMARY }}
//                 >
//                   <Plus className="w-4 h-4" />Add Employee
//                 </button>
//               </DialogTrigger>
//               <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//                 <DialogHeader>
//                   <DialogTitle>Register New Employee</DialogTitle>
//                   <DialogDescription>A confirmation email will be sent automatically.</DialogDescription>
//                 </DialogHeader>
//                 <StepIndicator current={step} />
//                 {step === 0 && renderStep0()}
//                 {step === 1 && renderStep1()}
//                 {step === 2 && renderStep2()}
//                 {step === 3 && renderStep3(false)}
//                 {navButtons(false)}
//               </DialogContent>
//             </Dialog>
//           </div>
//         )}
//       </div>

//       {/* ── View Dialog ────────────────────────────────────────────────────── */}
//       <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
//         <DialogContent className="max-w-md">
//           <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
//           {viewEmployee && (
//             <div className="space-y-4 pt-2">
//               <div className="flex items-center gap-4">
//                 <EmployeeAvatar
//                   profilePicture={viewEmployee.profilePicture}
//                   firstName={viewEmployee.firstName}
//                   lastName={viewEmployee.lastName}
//                   className="w-16 h-16"
//                 />
//                 <div>
//                   <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
//                   <p className="text-sm text-gray-500">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
//                   <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
//                 </div>
//               </div>
//               <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
//                 {([
//                   ["Email",      viewEmployee.email],
//                   ["Phone",      viewEmployee.phoneNumber1],
//                   ["Gender",     viewEmployee.gender],
//                   ["DOB",        viewEmployee.dateOfBirth],
//                   ["Employment", viewEmployee.employmentType],
//                   ["Hire Date",  viewEmployee.startDate],
//                   ["Branch",     getBranchName(viewEmployee.branchId)],
//                   ["Salary",     viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
//                   ["National ID",viewEmployee.nationalId],
//                   ["Emp. Code",  viewEmployee.employeeCode],
//                   ["City",       viewEmployee.cityOfResidence],
//                   ["Next of Kin",viewEmployee.nextOfKinName],
//                 ] as [string, string | undefined][]).filter(([, v]) => v).map(([l, v]) => (
//                   <div key={l}>
//                     <p className="text-xs text-gray-400">{l}</p>
//                     <p className="font-semibold text-gray-800 mt-0.5">{v}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* ── Edit Dialog ────────────────────────────────────────────────────── */}
//       <Dialog open={isEditDialogOpen} onOpenChange={o => { setIsEditDialogOpen(o); if (!o) { resetForm(); setEditingEmployee(null); } }}>
//         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Edit Employee</DialogTitle>
//             <DialogDescription>Update {editingEmployee?.firstName}'s information.</DialogDescription>
//           </DialogHeader>
//           <StepIndicator current={step} />
//           {step === 0 && renderStep0()}
//           {step === 1 && renderStep1()}
//           {step === 2 && renderStep2()}
//           {step === 3 && renderStep3(true)}
//           {navButtons(true)}
//         </DialogContent>
//       </Dialog>

//       {/* ── Table ──────────────────────────────────────────────────────────── */}
//       <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
//         {/* Search & filter bar */}
//         <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
//             <Input
//               className="pl-9 rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10"
//               placeholder="Search by name, role, or email…"
//               value={search}
//               onChange={e => setSearch(e.target.value)}
//             />
//           </div>
//           {filterBranches.length > 0 && (
//             <Select value={branchFilter} onValueChange={setBranchFilter}>
//               <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10">
//                 <Filter className="w-4 h-4 mr-2 text-primary" /><SelectValue placeholder="All Branches" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Branches</SelectItem>
//                 {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
//               </SelectContent>
//             </Select>
//           )}
//         </div>

//         {paginated.length > 0 ? (
//           <div>
//             <Table>
//               <TableHeader>
//                 <TableRow className="bg-gray-50 hover:bg-gray-50">
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Name</TableHead>
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Job Title</TableHead>
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Department</TableHead>
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Type</TableHead>
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Branch</TableHead>
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Status</TableHead>
//                   <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Join Date</TableHead>
//                   <TableHead className="text-right"></TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {paginated.map(emp => (
//                   <TableRow key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
//                     <TableCell>
//                       <div className="flex items-center gap-3">
//                         <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} />
//                         <div>
//                           <p className="font-semibold text-sm text-gray-900">{emp.firstName} {emp.lastName}</p>
//                           <p className="text-xs text-gray-400">{emp.employeeCode ? `EMP-${emp.employeeCode}` : emp.email}</p>
//                         </div>
//                       </div>
//                     </TableCell>
//                     <TableCell className="hidden md:table-cell text-sm text-gray-700">{emp.jobTitle || "—"}</TableCell>
//                     <TableCell className="hidden md:table-cell text-sm text-gray-500">{emp.department || "—"}</TableCell>
//                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{emp.employmentType || "—"}</TableCell>
//                     <TableCell className="hidden lg:table-cell text-sm text-gray-500">{getBranchName(emp.branchId)}</TableCell>
//                     <TableCell><StatusBadge status={emp.status} /></TableCell>
//                     <TableCell className="hidden lg:table-cell text-sm text-gray-400">{emp.startDate || "—"}</TableCell>
//                     <TableCell className="text-right">
//                       <div className="flex items-center justify-end gap-1">
//                         <button
//                           onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}
//                           className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
//                           title="View details"
//                         >
//                           <Eye className="w-4 h-4" />
//                         </button>
//                         {user?.role === "admin" && (
//                           <>
//                             <button
//                               onClick={() => openEditDialog(emp)}
//                               className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
//                               title="Edit employee"
//                             >
//                               <Edit2 className="w-4 h-4" />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)}
//                               className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
//                               title="Delete employee"
//                             >
//                               <Trash2 className="w-4 h-4" />
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//             <div className="px-5 pb-5">
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 pageSize={pageSize}
//                 totalItems={totalItems}
//                 onPageChange={setCurrentPage}
//                 onPageSizeChange={s => { setPageSize(s); setCurrentPage(1); }}
//               />
//             </div>
//           </div>
//         ) : (
//           <div className="text-center py-16">
//             <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
//             <p className="text-gray-400 font-medium">
//               {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
//             </p>
//             {!search && branchFilter === "all" && user?.role === "admin" && (
//               <p className="text-xs text-gray-300 mt-1">Click "Add Employee" to get started</p>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Employees;



import React, { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Search, Plus, Users, Building2, DollarSign,
  Trash2, Loader2, Camera, CheckCircle2, AlertCircle, RefreshCw,
  UserX, Clock, Eye, Edit2, Save, X, Mail, Download,
  ChevronLeft, ChevronRight, Filter,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import employeeService, { Employee, CreateEmployeeRequest } from "@/services/employeeService";
import branchService, { Branch, ALL_BRANCHES, PROVINCE_ORDER, PROVINCE_ICONS, BRANCHES_BY_PROVINCE } from "@/services/branchService";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";

const PRIMARY = "#1a56a0";
const BORDER = "#e9ecef";
const BG = "#f8f9fa";

// ─── Camera Component ──────────────────────────────────────────────────────────
type CameraStep = "idle" | "streaming" | "captured";
interface CameraCaptureProps {
  onCapture: (b: string) => void;
  captured: string | null;
  onClear?: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, captured, onClear }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [step, setStep] = useState<CameraStep>(captured ? "captured" : "idle");
  const [error, setError] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const startCamera = async () => {
    setError(null); setStep("streaming");
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } },
      });
      streamRef.current = s;
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch (e: any) {
      setStep("idle");
      setError(e.name === "NotAllowedError" ? "Camera access denied." : "Could not start camera.");
    }
  };

  const takePicture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const v = videoRef.current, c = canvasRef.current;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const size = 400;
    c.width = c.height = size;
    const vw = v.videoWidth || 640, vh = v.videoHeight || 480;
    const crop = Math.min(vw, vh);
    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(v, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
    ctx.restore();
    onCapture(c.toDataURL("image/jpeg", 0.85));
    stopCamera();
    setStep("captured");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload JPEG, PNG, or WEBP"); return;
    }
    if (file.size > 5 * 1024 * 1024) { setError("Image must be under 5MB"); return; }
    const reader = new FileReader();
    reader.onload = ev => {
      onCapture(ev.target?.result as string);
      setStep("captured"); setError(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    };
    reader.readAsDataURL(file);
  };

  const retake = async () => {
    onCapture(""); setStep("streaming"); setError(null);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      streamRef.current = s;
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch { setStep("idle"); setError("Camera unavailable."); }
  };

  const clearImage = () => { onCapture(""); setStep("idle"); setError(null); if (onClear) onClear(); };

  useEffect(() => () => stopCamera(), [stopCamera]);
  useEffect(() => { if (captured) setStep("captured"); }, [captured]);

  return (
    <div className="space-y-3">
      {error && (
        <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />{error}
        </div>
      )}
      {step === "idle" && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
              <Camera className="w-4 h-4" />Take Photo
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 border-dashed border-gray-200 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 transition-colors">
              <Download className="w-4 h-4" />Upload Photo
            </button>
          </div>
          <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
          <p className="text-xs text-center text-gray-400">JPG, PNG or WEBP · max 5MB</p>
        </div>
      )}
      {step === "streaming" && (
        <div className="space-y-3">
          <div className="relative bg-black rounded-xl overflow-hidden aspect-square max-w-[300px] mx-auto">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
            <canvas ref={canvasRef} className="hidden" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-44 h-44 rounded-full border-4 border-white/60" />
            </div>
          </div>
          <div className="flex gap-2 justify-center max-w-[300px] mx-auto">
            <button onClick={takePicture} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: PRIMARY }}>
              <Camera className="w-4 h-4" />Capture
            </button>
            <button onClick={() => { stopCamera(); setStep("idle"); }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">
              Cancel
            </button>
          </div>
        </div>
      )}
      {step === "captured" && captured && (
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img src={captured} alt="Employee" className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
            <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            <button onClick={retake} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
              <RefreshCw className="w-3 h-3" />Retake
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-600 hover:bg-gray-50">
              <Download className="w-3 h-3" />Upload
            </button>
            <button onClick={clearImage} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-100 text-xs text-red-500 hover:bg-red-50">
              <X className="w-3 h-3" />Remove
            </button>
          </div>
          <input ref={fileInputRef} type="file" accept="image/jpeg,image/jpg,image/png,image/webp" onChange={handleFileUpload} className="hidden" />
        </div>
      )}
    </div>
  );
};

// ─── Step Indicator ────────────────────────────────────────────────────────────
const STEPS = ["Personal", "Job & Branch", "Photo & Salary", "Emergency"];

const StepIndicator: React.FC<{ current: number }> = ({ current }) => (
  <div className="flex items-center mb-6">
    {STEPS.map((label, i) => (
      <React.Fragment key={label}>
        <div className="flex flex-col items-center gap-1">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
              ${i < current ? "bg-green-500 text-white" : i === current ? "text-white" : "bg-gray-100 text-gray-400"}`}
            style={i === current ? { background: PRIMARY } : {}}
          >
            {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-[10px] hidden sm:block ${i <= current ? "font-semibold text-gray-700" : "text-gray-400"}`}>
            {label}
          </span>
        </div>
        {i < STEPS.length - 1 && (
          <div className={`flex-1 h-0.5 mx-2 mb-4 ${i < current ? "bg-green-500" : "bg-gray-100"}`} />
        )}
      </React.Fragment>
    ))}
  </div>
);

// ─── Status Badge ──────────────────────────────────────────────────────────────
const StatusBadge: React.FC<{ status?: string }> = ({ status = "Active" }) => {
  const map: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    Active: { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
    Inactive: { bg: "#f1f3f5", text: "#868e96", icon: <UserX className="w-3 h-3" /> },
    "On Leave": { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
    Terminated: { bg: "#ffe3e3", text: "#c92a2a", icon: <AlertCircle className="w-3 h-3" /> },
  };
  const s = map[status] || map.Active;
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
      {s.icon}{status}
    </span>
  );
};

// ─── Employee Avatar ───────────────────────────────────────────────────────────
const EmployeeAvatar: React.FC<{
  profilePicture?: string | null;
  firstName?: string;
  lastName?: string;
  className?: string;
}> = ({ profilePicture, firstName, lastName, className = "w-9 h-9" }) => {
  const src = profilePicture
    ? profilePicture.startsWith("data:") ? profilePicture : `data:image/jpeg;base64,${profilePicture}`
    : null;
  return (
    <Avatar className={className}>
      {src && <AvatarImage src={src} className="object-cover" />}
      <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #2563eb)` }}>
        {firstName?.charAt(0)}{lastName?.charAt(0)}
      </AvatarFallback>
    </Avatar>
  );
};

// ─── Pagination ────────────────────────────────────────────────────────────────
const Pagination: React.FC<{
  currentPage: number; totalPages: number; pageSize: number;
  totalItems: number; onPageChange: (p: number) => void; onPageSizeChange: (s: number) => void;
}> = ({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) => {
  const pages: (number | string)[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else if (currentPage <= 3) {
    [1, 2, 3, 4].forEach(p => pages.push(p)); pages.push("..."); pages.push(totalPages);
  } else if (currentPage >= totalPages - 2) {
    pages.push(1); pages.push("...");
    for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1); pages.push("...");
    [currentPage - 1, currentPage, currentPage + 1].forEach(p => pages.push(p));
    pages.push("..."); pages.push(totalPages);
  }

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4" style={{ borderTop: `1px solid ${BORDER}` }}>
      <div className="flex items-center gap-2 text-sm text-gray-400">
        <span>Show</span>
        <select
          value={pageSize}
          onChange={e => onPageSizeChange(Number(e.target.value))}
          className="border border-gray-200 rounded-lg px-2 py-1 text-sm text-gray-700 bg-white"
        >
          {[5, 10, 20, 50, 100].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <span className="hidden sm:inline">· Showing {start}–{end} of {totalItems}</span>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {pages.map((p, i) =>
          typeof p === "number" ? (
            <button
              key={i}
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 rounded-lg text-sm font-semibold transition-colors ${currentPage === p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
              style={currentPage === p ? { background: PRIMARY } : {}}
            >
              {p}
            </button>
          ) : (
            <span key={i} className="px-1 text-gray-400 text-sm">…</span>
          )
        )}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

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

// ─── Main Component ────────────────────────────────────────────────────────────
const Employees = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [branches, setBranches] = useState<Branch[]>(ALL_BRANCHES);
  const [search, setSearch] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isSalaryDialogOpen, setIsSalaryDialogOpen] = useState(false);
  const [isAnnouncementOpen, setIsAnnouncementOpen] = useState(false);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);

  const [viewEmployee, setViewEmployee] = useState<Employee | null>(null);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({ ...emptyForm });
  const [submitting, setSubmitting] = useState(false);

  const [salaryForm, setSalaryForm] = useState({ employeeId: "", basicSalary: "", deductions: "", bonus: "" });
  const [announcement, setAnnouncement] = useState({ subject: "", message: "" });
  const [sendingAnn, setSendingAnn] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importPreview, setImportPreview] = useState<any[]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);

  // ─── Data fetching ────────────────────────────────────────────────────────
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      console.log(`✅ Loaded ${data.length} employees`);
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    const branchesData = await branchService.getAllBranches();
    setBranches(branchesData);
    console.log(`✅ Loaded ${branchesData.length} branches for employee registration`);
  };

  useEffect(() => {
    fetchEmployees();
    fetchBranches();
  }, []);

  useEffect(() => { setCurrentPage(1); }, [search, branchFilter]);

  // ─── Form helpers ──────────────────────────────────────────────────────────
  const setField = (f: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [f]: e.target.value }));
  const setSelect = (f: keyof FormState) => (v: string) =>
    setForm(p => ({ ...p, [f]: v }));
  const resetForm = () => { setForm({ ...emptyForm }); setStep(0); };

  // ─── Validation ────────────────────────────────────────────────────────────
  const handleNextStep = () => {
    if (step === 0) {
      for (const [fail, msg] of [
        [!form.firstName, "First name required"],
        [!form.lastName, "Last name required"],
        [!form.email, "Email required"],
        [!form.phoneNumber1, "Phone required"],
        [!form.gender, "Gender required"],
        [!form.dateOfBirth, "Date of birth required"],
      ] as [boolean, string][]) {
        if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
      }
    }
    if (step === 1) {
      for (const [fail, msg] of [
        [!form.jobTitle, "Job title required"],
        [!form.department, "Department required"],
        [!form.employmentType, "Employment type required"],
        [!form.startDate, "Start date required"],
        [!form.branchId, "Branch required"],
      ] as [boolean, string][]) {
        if (fail) { toast({ title: "Required", description: msg, variant: "destructive" }); return; }
      }
    }
    if (step === 2 && !form.basicSalary) {
      toast({ title: "Required", description: "Basic salary required", variant: "destructive" }); return;
    }
    setStep(s => s + 1);
  };

  // ─── Create ────────────────────────────────────────────────────────────────
  const handleCreateEmployee = async () => {
    setSubmitting(true);
    try {
      // Log the data being sent
      const employeeData = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        middleName: form.middleName?.trim() || undefined,
        email: form.email.trim().toLowerCase(),
        phoneNumber1: form.phoneNumber1.trim(),
        phoneNumber2: form.phoneNumber2?.trim() || undefined,
        gender: form.gender,
        dateOfBirth: form.dateOfBirth,
        jobTitle: form.jobTitle.trim(),
        department: form.department.trim(),
        employmentType: form.employmentType,
        startDate: form.startDate,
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
      
      console.log("📤 Employee data being sent:", employeeData);
      
      await employeeService.createEmployee(employeeData);
      
      toast({ 
        title: "Employee registered!", 
        description: `${form.firstName} ${form.lastName} added successfully.` 
      });
      setIsAddDialogOpen(false);
      resetForm();
      await fetchEmployees();
    } catch (e: any) {
      console.error("❌ Error creating employee:", e);
      toast({ 
        title: "Error", 
        description: e.message || "Failed to create employee", 
        variant: "destructive" 
      });
    } finally {
      setSubmitting(false);
    }
  };

  // ─── Update ────────────────────────────────────────────────────────────────
  const handleEditEmployee = async () => {
    if (!editingEmployee) return;
    setSubmitting(true);
    try {
      await employeeService.updateEmployee(editingEmployee.employeeId, {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        middleName: form.middleName?.trim(),
        email: form.email.trim().toLowerCase(),
        phoneNumber1: form.phoneNumber1.trim(),
        phoneNumber2: form.phoneNumber2?.trim(),
        gender: form.gender,
        dateOfBirth: form.dateOfBirth,
        jobTitle: form.jobTitle.trim(),
        department: form.department.trim(),
        employmentType: form.employmentType,
        startDate: form.startDate,
        branchId: form.branchId ? Number(form.branchId) : undefined,
        basicSalary: form.basicSalary ? Number(form.basicSalary) : undefined,
        allowances: form.allowances ? Number(form.allowances) : undefined,
        deductions: form.deductions ? Number(form.deductions) : undefined,
        nationalId: form.nationalId?.trim(),
        employeeCode: form.employeeCode?.trim(),
        profilePicture: form.profilePicture || undefined,
        nextOfKinName: form.nextOfKinName?.trim(),
        nextOfKinRelationship: form.nextOfKinRelationship,
        nextOfKinPhone: form.nextOfKinPhone?.trim(),
        residentialAddress: form.residentialAddress?.trim(),
        cityOfResidence: form.cityOfResidence?.trim(),
      });
      toast({ title: "Updated!", description: `${form.firstName} ${form.lastName} updated.` });
      setIsEditDialogOpen(false);
      resetForm();
      setEditingEmployee(null);
      await fetchEmployees();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const openEditDialog = (emp: Employee) => {
    setEditingEmployee(emp);
    setForm({
      firstName: emp.firstName || "",
      lastName: emp.lastName || "",
      middleName: emp.middleName || "",
      email: emp.email || "",
      phoneNumber1: emp.phoneNumber1 || "",
      phoneNumber2: emp.phoneNumber2 || "",
      gender: emp.gender || "",
      dateOfBirth: emp.dateOfBirth || "",
      jobTitle: emp.jobTitle || "",
      department: emp.department || "",
      employmentType: emp.employmentType || "",
      startDate: emp.startDate || "",
      branchId: emp.branchId ? String(emp.branchId) : "",
      basicSalary: emp.basicSalary ? String(emp.basicSalary) : "",
      allowances: emp.allowances ? String(emp.allowances) : "",
      deductions: emp.deductions ? String(emp.deductions) : "",
      nationalId: emp.nationalId || "",
      employeeCode: emp.employeeCode || "",
      profilePicture: emp.profilePicture || "",
      nextOfKinName: emp.nextOfKinName || "",
      nextOfKinRelationship: emp.nextOfKinRelationship || "",
      nextOfKinPhone: emp.nextOfKinPhone || "",
      residentialAddress: emp.residentialAddress || "",
      cityOfResidence: emp.cityOfResidence || "",
    });
    setStep(0);
    setIsEditDialogOpen(true);
  };

  // ─── Delete ────────────────────────────────────────────────────────────────
  const handleDeleteEmployee = async (id: number, name: string) => {
    if (!window.confirm(`Delete ${name}? This will also remove their user account.`)) return;
    try {
      await employeeService.deleteEmployee(id);
      toast({ title: "Deleted", description: `${name} removed.` });
      await fetchEmployees();
    } catch (e: any) {
      toast({ title: "Error", description: e.message, variant: "destructive" });
    }
  };

  // ─── Broadcast ─────────────────────────────────────────────────────────────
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
    } finally {
      setSendingAnn(false);
    }
  };

  // ─── Helpers ───────────────────────────────────────────────────────────────
  const getBranchName = (id?: number) => {
    if (!id) return "Not Assigned";
    const branch = branches.find(b => b.branchId === id);
    return branch ? branch.branchName : "Unknown";
  };

  // ─── Filtering & pagination ────────────────────────────────────────────────
  const filtered = employees.filter(e => {
    const name = `${e.firstName ?? ""} ${e.lastName ?? ""}`.toLowerCase();
    const bn = getBranchName(e.branchId).toLowerCase();
    return (
      (name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase())) &&
      (branchFilter === "all" || bn === branchFilter)
    );
  });

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const filterBranches = Array.from(new Set(employees.map(e => getBranchName(e.branchId)).filter(Boolean)));

  // ─── Form step renderers ──────────────────────────────────────────────────
  const renderStep0 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">First Name *</Label>
          <Input value={form.firstName} onChange={setField("firstName")} placeholder="First name" className="rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Last Name *</Label>
          <Input value={form.lastName} onChange={setField("lastName")} placeholder="Last name" className="rounded-xl" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-gray-600">Middle Name</Label>
        <Input value={form.middleName} onChange={setField("middleName")} placeholder="Optional" className="rounded-xl" />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-gray-600">Email *</Label>
        <Input type="email" value={form.email} onChange={setField("email")} placeholder="name@company.rw" className="rounded-xl" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Phone *</Label>
          <Input value={form.phoneNumber1} onChange={setField("phoneNumber1")} placeholder="+250 7XX XXX XXX" className="rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Phone 2</Label>
          <Input value={form.phoneNumber2} onChange={setField("phoneNumber2")} placeholder="Optional" className="rounded-xl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Gender *</Label>
          <Select value={form.gender} onValueChange={setSelect("gender")}>
            <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Date of Birth *</Label>
          <Input type="date" value={form.dateOfBirth} onChange={setField("dateOfBirth")} className="rounded-xl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">National ID</Label>
          <Input value={form.nationalId} onChange={setField("nationalId")} className="rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Employee Code</Label>
          <Input value={form.employeeCode} onChange={setField("employeeCode")} className="rounded-xl" />
        </div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Job Title *</Label>
          <Input value={form.jobTitle} onChange={setField("jobTitle")} placeholder="e.g. Driver" className="rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Department *</Label>
          <Input value={form.department} onChange={setField("department")} placeholder="e.g. Operations" className="rounded-xl" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Employment Type *</Label>
          <Select value={form.employmentType} onValueChange={setSelect("employmentType")}>
            <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Full-time">Full-time</SelectItem>
              <SelectItem value="Part-time">Part-time</SelectItem>
              <SelectItem value="Contract">Contract</SelectItem>
              <SelectItem value="Intern">Intern</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Start Date *</Label>
          <Input type="date" value={form.startDate} onChange={setField("startDate")} className="rounded-xl" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-gray-600">Branch *</Label>
        <Select value={form.branchId} onValueChange={setSelect("branchId")}>
          <SelectTrigger className="rounded-xl">
            <SelectValue placeholder="Select branch" />
          </SelectTrigger>
          <SelectContent className="max-h-64">
            {PROVINCE_ORDER.map(province => {
              const provinceBranches = branches.filter(b => b.province === province || b.location === province);
              if (provinceBranches.length === 0) return null;
              return (
                <div key={province}>
                  <div className="px-2 py-1.5 text-xs font-bold text-gray-400 bg-gray-50 sticky top-0">
                    {PROVINCE_ICONS[province]} {province}
                  </div>
                  {provinceBranches.map(b => (
                    <SelectItem key={b.branchId} value={String(b.branchId)}>
                      {b.branchName} {b.branchCode ? `(${b.branchCode})` : ""}
                    </SelectItem>
                  ))}
                </div>
              );
            })}
          </SelectContent>
        </Select>
        <p className="text-xs text-gray-400">Total {branches.length} branches available</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">City</Label>
          <Input value={form.cityOfResidence} onChange={setField("cityOfResidence")} placeholder="City" className="rounded-xl" />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Address</Label>
          <Input value={form.residentialAddress} onChange={setField("residentialAddress")} placeholder="Full address" className="rounded-xl" />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-5">
      <div>
        <Label className="text-xs font-semibold text-gray-600">Employee Photo</Label>
        <div className="mt-3">
          <CameraCapture
            onCapture={b => setForm(f => ({ ...f, profilePicture: b }))}
            captured={form.profilePicture || null}
            onClear={() => setForm(f => ({ ...f, profilePicture: "" }))}
          />
        </div>
      </div>
      <div className="border-t pt-5">
        <p className="text-sm font-bold text-gray-700 mb-3">Salary Details</p>
        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label>
            <Input type="number" value={form.basicSalary} onChange={setField("basicSalary")} placeholder="0" className="rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Allowances</Label>
            <Input type="number" value={form.allowances} onChange={setField("allowances")} placeholder="0" className="rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Deductions</Label>
            <Input type="number" value={form.deductions} onChange={setField("deductions")} placeholder="0" className="rounded-xl" />
          </div>
        </div>
        {form.basicSalary && (
          <div className="mt-3 rounded-xl bg-blue-50 border border-blue-100 p-3 flex justify-between text-sm">
            <span className="text-gray-500">Net Salary</span>
            <span className="font-bold text-blue-700">
              RWF {((Number(form.basicSalary) || 0) + (Number(form.allowances) || 0) - (Number(form.deductions) || 0)).toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  const renderStep3 = (isEdit = false) => {
    const selectedBranch = branches.find(b => b.branchId === Number(form.branchId));
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Next of Kin</Label>
            <Input value={form.nextOfKinName} onChange={setField("nextOfKinName")} placeholder="Full name" className="rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Relationship</Label>
            <Select value={form.nextOfKinRelationship} onValueChange={setSelect("nextOfKinRelationship")}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                {["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"].map(r => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-600">Emergency Phone</Label>
          <Input value={form.nextOfKinPhone} onChange={setField("nextOfKinPhone")} placeholder="+250 7XX XXX XXX" className="rounded-xl" />
        </div>
        {!isEdit && (
          <div className="rounded-xl bg-gray-50 border p-4 text-sm space-y-2">
            <p className="font-bold text-gray-700 mb-2">Summary</p>
            {([
              ["Name", `${form.firstName} ${form.lastName}`],
              ["Email", form.email],
              ["Position", form.jobTitle],
              ["Branch", selectedBranch?.branchName || "—"],
              ["Salary", form.basicSalary ? `RWF ${Number(form.basicSalary).toLocaleString()}` : "—"],
            ] as [string, string][]).map(([l, v]) => (
              <div key={l} className="flex justify-between py-1 border-b border-gray-100 last:border-0">
                <span className="text-gray-400">{l}</span>
                <span className="font-semibold text-gray-700">{v || "—"}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const navButtons = (isEdit = false) => (
    <div className="flex justify-between pt-4 border-t mt-4">
      <button
        onClick={() => setStep(s => s - 1)}
        disabled={step === 0}
        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-40"
      >
        <ChevronLeft className="w-4 h-4" /> Back
      </button>
      {step < STEPS.length - 1 ? (
        <button
          onClick={handleNextStep}
          className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold"
          style={{ background: PRIMARY }}
        >
          Continue <ChevronRight className="w-4 h-4" />
        </button>
      ) : (
        <button
          onClick={isEdit ? handleEditEmployee : handleCreateEmployee}
          disabled={submitting}
          className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60"
          style={{ background: PRIMARY }}
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {isEdit ? <><Save className="w-4 h-4" />Save Changes</> : "Register Employee"}
        </button>
      )}
    </div>
  );

  // ─── Loading ───────────────────────────────────────────────────────────────
  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin" style={{ color: PRIMARY }} />
        <p className="text-sm text-gray-400">Loading employees…</p>
      </div>
    </div>
  );

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Employees</h1>
          <p className="text-sm text-gray-400 mt-0.5">Manage people, roles, and employee records</p>
        </div>

        {user?.role === "admin" && (
          <div className="flex gap-2 flex-wrap">
            {/* Import Excel Dialog */}
            <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
              <DialogTrigger asChild>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                  <Download className="w-4 h-4" />Import Excel
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Import from Excel</DialogTitle>
                  <DialogDescription>Upload .xlsx or .csv with employee data.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-2">
                  <label htmlFor="excel-upload" className="block">
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-300 transition-colors">
                      <Download className="w-10 h-10 mx-auto text-gray-300 mb-2" />
                      <p className="text-sm font-medium text-gray-600">{importing ? "Processing…" : "Click to upload Excel"}</p>
                      <p className="text-xs text-gray-400 mt-1">.xlsx, .xls, .csv · max 10MB</p>
                    </div>
                    <input
                      id="excel-upload"
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={async (e) => {
                        const file = e.target.files?.[0]; if (!file) return;
                        setImporting(true); setImportErrors([]); setImportPreview([]);
                        try {
                          const data = await file.arrayBuffer();
                          const wb = XLSX.read(data);
                          const ws = wb.Sheets[wb.SheetNames[0]];
                          const rows: any[] = XLSX.utils.sheet_to_json(ws);
                          const mapped = rows.map((row, idx) => {
                            const firstName = row["First Name"] || row["FirstName"] || row["first_name"] || "";
                            const lastName = row["Last Name"] || row["LastName"] || row["last_name"] || "";
                            const email = row["Email"] || row["email"] || "";
                            const phone = row["Phone"] || row["phone"] || "";
                            const gender = row["Gender"] || row["gender"] || "";
                            const dob = row["Date of Birth"] || row["DOB"] || "";
                            const jobTitle = row["Job Title"] || row["jobTitle"] || "";
                            const dept = row["Department"] || row["department"] || "";
                            const startDate = row["Start Date"] || row["Hire Date"] || "";
                            const errs: string[] = [];
                            if (!firstName) errs.push(`Row ${idx + 2}: First Name required`);
                            if (!lastName) errs.push(`Row ${idx + 2}: Last Name required`);
                            if (!email) errs.push(`Row ${idx + 2}: Email required`);
                            if (!phone) errs.push(`Row ${idx + 2}: Phone required`);
                            return {
                              rowNumber: idx + 2, firstName, lastName, email,
                              phoneNumber1: phone, gender, dateOfBirth: dob,
                              jobTitle, department: dept,
                              employmentType: row["Employment Type"] || "Full-time",
                              startDate, basicSalary: Number(row["Basic Salary"] || 0),
                              errors: errs,
                            };
                          });
                          setImportPreview(mapped.filter(m => m.errors.length === 0));
                          setImportErrors(mapped.flatMap(m => m.errors));
                        } catch {
                          setImportErrors(["Failed to parse file"]);
                        } finally {
                          setImporting(false);
                        }
                      }}
                      className="hidden"
                      disabled={importing}
                    />
                  </label>

                  {importErrors.length > 0 && (
                    <div className="rounded-xl bg-red-50 border border-red-100 p-4">
                      <p className="text-sm font-bold text-red-700 mb-2">{importErrors.length} Error(s)</p>
                      <div className="max-h-40 overflow-y-auto space-y-1">
                        {importErrors.slice(0, 10).map((err, i) => <p key={i} className="text-xs text-red-600">• {err}</p>)}
                        {importErrors.length > 10 && <p className="text-xs text-gray-400">…and {importErrors.length - 10} more</p>}
                      </div>
                    </div>
                  )}

                  {importPreview.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-bold text-gray-700">{importPreview.length} records ready</p>
                        <button
                          onClick={async () => {
                            setImporting(true); let ok = 0, fail = 0;
                            for (const emp of importPreview) {
                              try { await employeeService.createEmployee(emp); ok++; } catch { fail++; }
                            }
                            toast({ title: "Import Complete", description: `${ok} imported, ${fail} failed.` });
                            setIsImportDialogOpen(false); setImportPreview([]); setImportErrors([]);
                            await fetchEmployees(); setImporting(false);
                          }}
                          disabled={importing}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
                          style={{ background: PRIMARY }}
                        >
                          {importing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                          Import {importPreview.length}
                        </button>
                      </div>
                      <div className="border rounded-xl overflow-hidden text-sm">
                        <table className="w-full">
                          <thead className="bg-gray-50">
                            <tr>
                              {["Name", "Email", "Position"].map(h => (
                                <th key={h} className="px-4 py-2.5 text-left text-xs font-bold text-gray-400 uppercase">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {importPreview.slice(0, 5).map((emp, i) => (
                              <tr key={i} className="border-t border-gray-50">
                                <td className="px-4 py-2 text-gray-700">{emp.firstName} {emp.lastName}</td>
                                <td className="px-4 py-2 text-gray-500">{emp.email}</td>
                                <td className="px-4 py-2 text-gray-500">{emp.jobTitle}</td>
                              </tr>
                            ))}
                            {importPreview.length > 5 && (
                              <tr>
                                <td colSpan={3} className="px-4 py-2 text-center text-gray-400 text-xs">
                                  …{importPreview.length - 5} more
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            {/* Announcement Dialog */}
            <Dialog open={isAnnouncementOpen} onOpenChange={setIsAnnouncementOpen}>
              <DialogTrigger asChild>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                  <Mail className="w-4 h-4" />Announce
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Send Announcement</DialogTitle>
                  <DialogDescription>Email all {employees.length} employees.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-gray-600">Subject *</Label>
                    <Input value={announcement.subject} onChange={e => setAnnouncement(a => ({ ...a, subject: e.target.value }))} className="rounded-xl" placeholder="e.g. Important Update" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-gray-600">Message *</Label>
                    <Textarea rows={5} value={announcement.message} onChange={e => setAnnouncement(a => ({ ...a, message: e.target.value }))} className="rounded-xl" />
                  </div>
                  <button
                    onClick={handleBroadcast}
                    disabled={sendingAnn}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
                    style={{ background: PRIMARY }}
                  >
                    {sendingAnn ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</> : <><Mail className="w-4 h-4" />Send Now</>}
                  </button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Salary Update Dialog */}
            <Dialog open={isSalaryDialogOpen} onOpenChange={setIsSalaryDialogOpen}>
              <DialogTrigger asChild>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                  <DollarSign className="w-4 h-4" />Salary
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Update Salary</DialogTitle></DialogHeader>
                <div className="space-y-4 pt-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-gray-600">Employee *</Label>
                    <Select value={salaryForm.employeeId} onValueChange={v => setSalaryForm(s => ({ ...s, employeeId: v }))}>
                      <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent>
                        {employees.map(e => (
                          <SelectItem key={e.employeeId} value={String(e.employeeId)}>
                            {e.firstName} {e.lastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-gray-600">Basic Salary *</Label>
                    <Input type="number" value={salaryForm.basicSalary} onChange={e => setSalaryForm(s => ({ ...s, basicSalary: e.target.value }))} className="rounded-xl" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-gray-600">Deductions</Label>
                    <Input type="number" value={salaryForm.deductions} onChange={e => setSalaryForm(s => ({ ...s, deductions: e.target.value }))} className="rounded-xl" />
                  </div>
                  <button
                    onClick={async () => {
                      if (!salaryForm.employeeId || !salaryForm.basicSalary) {
                        toast({ title: "Required", variant: "destructive" }); return;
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
                      } catch (e: any) {
                        toast({ title: "Error", description: e.message, variant: "destructive" });
                      } finally {
                        setSubmitting(false);
                      }
                    }}
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-white text-sm font-semibold"
                    style={{ background: PRIMARY }}
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}Save Salary
                  </button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Add Employee Dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={o => { setIsAddDialogOpen(o); if (!o) resetForm(); }}>
              <DialogTrigger asChild>
                <button
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold"
                  style={{ background: PRIMARY }}
                >
                  <Plus className="w-4 h-4" />Add Employee
                </button>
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

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Employee Details</DialogTitle></DialogHeader>
          {viewEmployee && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <EmployeeAvatar
                  profilePicture={viewEmployee.profilePicture}
                  firstName={viewEmployee.firstName}
                  lastName={viewEmployee.lastName}
                  className="w-16 h-16"
                />
                <div>
                  <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
                  <p className="text-sm text-gray-500">{viewEmployee.jobTitle} · {viewEmployee.department}</p>
                  <div className="mt-1"><StatusBadge status={viewEmployee.status} /></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {([
                  ["Email", viewEmployee.email],
                  ["Phone", viewEmployee.phoneNumber1],
                  ["Gender", viewEmployee.gender],
                  ["DOB", viewEmployee.dateOfBirth],
                  ["Employment", viewEmployee.employmentType],
                  ["Hire Date", viewEmployee.startDate],
                  ["Branch", getBranchName(viewEmployee.branchId)],
                  ["Salary", viewEmployee.basicSalary ? `RWF ${viewEmployee.basicSalary.toLocaleString()}` : undefined],
                  ["National ID", viewEmployee.nationalId],
                  ["Emp. Code", viewEmployee.employeeCode],
                  ["City", viewEmployee.cityOfResidence],
                  ["Next of Kin", viewEmployee.nextOfKinName],
                ] as [string, string | undefined][]).filter(([, v]) => v).map(([l, v]) => (
                  <div key={l}>
                    <p className="text-xs text-gray-400">{l}</p>
                    <p className="font-semibold text-gray-800 mt-0.5">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={o => { setIsEditDialogOpen(o); if (!o) { resetForm(); setEditingEmployee(null); } }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
            <DialogDescription>Update {editingEmployee?.firstName}'s information.</DialogDescription>
          </DialogHeader>
          <StepIndicator current={step} />
          {step === 0 && renderStep0()}
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3(true)}
          {navButtons(true)}
        </DialogContent>
      </Dialog>

      {/* Table */}
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
        {/* Search & filter bar */}
        <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            <Input
              className="pl-9 rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10"
              placeholder="Search by name, role, or email…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {filterBranches.length > 0 && (
            <Select value={branchFilter} onValueChange={setBranchFilter}>
              <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-white border border-primary/20 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary/10">
                <Filter className="w-4 h-4 mr-2 text-primary" /><SelectValue placeholder="All Branches" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                {filterBranches.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </div>

        {paginated.length > 0 ? (
          <div>
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50">
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Name</TableHead>
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Job Title</TableHead>
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden md:table-cell">Department</TableHead>
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Type</TableHead>
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Branch</TableHead>
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider">Status</TableHead>
                  <TableHead className="text-xs font-bold uppercase text-gray-400 tracking-wider hidden lg:table-cell">Join Date</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map(emp => (
                  <TableRow key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <EmployeeAvatar profilePicture={emp.profilePicture} firstName={emp.firstName} lastName={emp.lastName} />
                        <div>
                          <p className="font-semibold text-sm text-gray-900">{emp.firstName} {emp.lastName}</p>
                          <p className="text-xs text-gray-400">{emp.employeeCode ? `EMP-${emp.employeeCode}` : emp.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-gray-700">{emp.jobTitle || "—"}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-gray-500">{emp.department || "—"}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-gray-500">{emp.employmentType || "—"}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-gray-500">{getBranchName(emp.branchId)}</TableCell>
                    <TableCell><StatusBadge status={emp.status} /></TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-gray-400">{emp.startDate || "—"}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => { setViewEmployee(emp); setIsViewDialogOpen(true); }}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {user?.role === "admin" && (
                          <>
                            <button
                              onClick={() => openEditDialog(emp)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                              title="Edit employee"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteEmployee(emp.employeeId, `${emp.firstName} ${emp.lastName}`)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                              title="Delete employee"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="px-5 pb-5">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalItems={totalItems}
                onPageChange={setCurrentPage}
                onPageSizeChange={s => { setPageSize(s); setCurrentPage(1); }}
              />
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-medium">
              {search || branchFilter !== "all" ? "No employees match your filters" : "No employees yet"}
            </p>
            {!search && branchFilter === "all" && user?.role === "admin" && (
              <p className="text-xs text-gray-300 mt-1">Click "Add Employee" to get started</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Employees;