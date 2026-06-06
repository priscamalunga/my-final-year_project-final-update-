

// // src/pages/MyAttendance.tsx - Fully fixed version
// import React, { useState, useRef, useEffect, useCallback } from "react";
// import {
//   Camera, CheckCircle, Clock, LogOut,
//   RefreshCw, AlertTriangle, Calendar, BadgeCheck,
//   FileText, Plus, Trash2, Mail,
// } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { useAuth } from "@/contexts/AuthContext";
// import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
// import { useToast } from "@/hooks/use-toast";
// import { sendEmail, generateEmailContent } from "@/services/emailService";

// // ─── Types ────────────────────────────────────────────────────────────────────
// type ActionMode  = "check-in" | "check-out" | null;
// type CameraStep  = "idle" | "streaming" | "captured" | "processing" | "done" | "error";
// type ReportStep  = "idle" | "writing" | "submitted";

// interface DailyReport {
//   summary:     string;
//   tasks:       string[];
//   challenges:  string;
//   submittedAt: string;
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────
// const fmt = (t?: string) => (t ? t.substring(0, 5) : "—");

// const calcDuration = (start?: string, end?: string): string => {
//   if (!start || !end) return "—";
//   const [h1, m1] = start.split(":").map(Number);
//   const [h2, m2] = end.split(":").map(Number);
//   const mins = h2 * 60 + m2 - (h1 * 60 + m1);
//   if (mins <= 0) return "—";
//   return `${Math.floor(mins / 60)}h ${mins % 60}m`;
// };

// // ─── Daily Report Modal ───────────────────────────────────────────────────────
// const DailyReportModal = ({
//   employeeId, date, onSubmit, onClose, onToast,
// }: {
//   employeeId: number;
//   date:       string;
//   onSubmit:   () => void;
//   onClose:    () => void;
//   onToast:    (title: string, description: string) => void;
// }) => {
//   const reportKey = `daily_report_${employeeId}_${date}`;
//   const existing: DailyReport | null = (() => {
//     try { return JSON.parse(localStorage.getItem(reportKey) || "null"); }
//     catch { return null; }
//   })();

//   const [summary,    setSummary]    = useState(existing?.summary    ?? "");
//   const [tasks,      setTasks]      = useState<string[]>(existing?.tasks ?? [""]);
//   const [challenges, setChallenges] = useState(existing?.challenges ?? "");
//   const [saving,     setSaving]     = useState(false);

//   const addTask    = () => setTasks(p => [...p, ""]);
//   const removeTask = (i: number) => setTasks(p => p.filter((_, idx) => idx !== i));
//   const updateTask = (i: number, val: string) =>
//     setTasks(p => p.map((t, idx) => (idx === i ? val : t)));

//   const handleSubmit = async () => {
//     if (!summary.trim()) return;
//     setSaving(true);

//     const report: DailyReport = {
//       summary:     summary.trim(),
//       tasks:       tasks.filter(t => t.trim()),
//       challenges:  challenges.trim(),
//       submittedAt: new Date().toLocaleTimeString("en-GB"),
//     };

//     localStorage.setItem(reportKey, JSON.stringify(report));
//     window.dispatchEvent(new Event("attendance-updated"));
    
//     onToast("✅ Report Submitted!", "Your daily report has been saved. You can now check out.");

//     setSaving(false);
//     onSubmit();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
//       <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
//         <div className="p-5 border-b bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-t-2xl">
//           <div className="flex justify-between items-start">
//             <div>
//               <h3 className="font-bold text-xl flex items-center gap-2">
//                 <FileText className="w-5 h-5" /> Daily Work Report
//               </h3>
//               <p className="text-sm text-white/80 mt-1">Fill in your report before checking out</p>
//             </div>
//             <button onClick={onClose} className="text-white/80 hover:text-white text-3xl leading-none">×</button>
//           </div>
//         </div>

//         <div className="p-5 space-y-5">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">
//               Day Summary <span className="text-red-500">*</span>
//             </label>
//             <textarea
//               value={summary}
//               onChange={e => setSummary(e.target.value)}
//               placeholder="Briefly describe what you accomplished today..."
//               className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
//               rows={3}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">Tasks Completed</label>
//             <div className="space-y-2">
//               {tasks.map((task, i) => (
//                 <div key={i} className="flex gap-2">
//                   <div className="flex items-center justify-center w-6 h-9 shrink-0">
//                     <CheckCircle className="w-4 h-4 text-emerald-500" />
//                   </div>
//                   <Input
//                     value={task}
//                     onChange={e => updateTask(i, e.target.value)}
//                     placeholder={`Task ${i + 1}...`}
//                     className="flex-1 h-9 text-sm"
//                   />
//                   {tasks.length > 1 && (
//                     <button onClick={() => removeTask(i)} className="text-red-400 hover:text-red-600 p-1">
//                       <Trash2 className="w-4 h-4" />
//                     </button>
//                   )}
//                 </div>
//               ))}
//               <button onClick={addTask} className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 mt-1">
//                 <Plus className="w-4 h-4" /> Add task
//               </button>
//             </div>
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">
//               Challenges / Notes <span className="text-gray-400 font-normal">(optional)</span>
//             </label>
//             <textarea
//               value={challenges}
//               onChange={e => setChallenges(e.target.value)}
//               placeholder="Any blockers, issues, or notes for your manager..."
//               className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
//               rows={2}
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-3 pt-2">
//             <Button variant="outline" onClick={onClose} className="h-11">Cancel</Button>
//             <Button
//               onClick={handleSubmit}
//               disabled={!summary.trim() || saving}
//               className="h-11 bg-indigo-600 hover:bg-indigo-700 text-white"
//             >
//               {saving
//                 ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
//                 : <><CheckCircle className="w-4 h-4 mr-2" />Submit &amp; Continue</>
//               }
//             </Button>
//           </div>

//           <p className="text-xs text-center text-muted-foreground">
//             Your report will be visible to your HR team.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ─── Main Component ───────────────────────────────────────────────────────────
// const MyAttendance = () => {
//   const { user } = useAuth();
//   const { toast } = useToast();

//   // State declarations - ALL state must be declared at the top
//   const videoRef  = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const streamRef = useRef<MediaStream | null>(null);

//   const [mode,            setMode]            = useState<ActionMode>(null);
//   const [step,            setStep]            = useState<CameraStep>("idle");
//   const [reportStep,      setReportStep]      = useState<ReportStep>("idle");
//   const [gps,             setGps]             = useState<{ latitude: number; longitude: number } | null>(null);
//   const [photo,           setPhoto]           = useState<string | null>(null);
//   const [errorMsg,        setErrorMsg]        = useState<string | null>(null);
//   const [todayRecord,     setTodayRecord]     = useState<AttendanceRecord | null>(null);
//   const [recentHistory,   setRecentHistory]   = useState<AttendanceRecord[]>([]);
//   const [loading,         setLoading]         = useState(true);
//   const [submitting,      setSubmitting]      = useState(false);
//   const [now,             setNow]             = useState(new Date());
//   const [confirmedTime,   setConfirmedTime]   = useState("");
//   const [confirmedAction, setConfirmedAction] = useState<"check-in" | "check-out">("check-in");
//   const [emailSent,       setEmailSent]       = useState(false);

//   // Get the correct employee ID
//   const getEmployeeId = useCallback((): number | null => {
//     if (!user) return null;
    
//     // Use employeeId from user object if available
//     if (user.employeeId) {
//       console.log('Using employeeId from user object:', user.employeeId);
//       return user.employeeId;
//     }
    
//     // Fallback: check if user.id is actually the employee ID
//     console.log('Using user.id as employeeId:', user.id);
//     return user.id;
//   }, [user]);

//   const employeeId = getEmployeeId();
//   const today = new Date().toISOString().split("T")[0];
//   const reportKey = `daily_report_${employeeId}_${today}`;
//   const reportAlreadySubmitted = !!localStorage.getItem(reportKey);

//   // Live clock
//   useEffect(() => {
//     const id = setInterval(() => setNow(new Date()), 1000);
//     return () => clearInterval(id);
//   }, []);

//   // ── Fetch attendance ──────────────────────────────────────────────────────
//   const fetchAttendance = useCallback(async () => {
//     if (!employeeId) {
//       console.error('No employee ID available');
//       return;
//     }
    
//     try {
//       setLoading(true);
//       console.log('Fetching attendance for employeeId:', employeeId);
      
//       const todayResult = await attendanceService.getTodayAttendance(employeeId);
//       setTodayRecord(
//         todayResult.exists && todayResult.attendance ? todayResult.attendance : null,
//       );
//       const all = await attendanceService.getByEmployeeId(employeeId);
//       setRecentHistory([...all].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7));
//     } catch (err) {
//       console.error("fetchAttendance error:", err);
//       toast({
//         title: "Error loading attendance",
//         description: err instanceof Error ? err.message : "Failed to load attendance data",
//         variant: "destructive"
//       });
//     } finally {
//       setLoading(false);
//     }
//   }, [employeeId, toast]);

//   useEffect(() => {
//     fetchAttendance();
//   }, [fetchAttendance]);

//   // ── Camera helpers ────────────────────────────────────────────────────────
//   const stopCamera = useCallback(() => {
//     streamRef.current?.getTracks().forEach(t => t.stop());
//     streamRef.current = null;
//     if (videoRef.current) videoRef.current.srcObject = null;
//   }, []);

//   useEffect(() => () => stopCamera(), [stopCamera]);

//   const startCamera = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } },
//       });
//       streamRef.current = stream;
//       if (videoRef.current) videoRef.current.srcObject = stream;
//     } catch {
//       setStep("error");
//       setErrorMsg("Camera access denied. Please enable camera permissions.");
//     }
//   };

//   const getGPS = () => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         pos => setGps({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
//         ()   => setGps({ latitude: -1.9536, longitude: 29.8739 }),
//         { enableHighAccuracy: true, timeout: 8000 },
//       );
//     } else {
//       setGps({ latitude: -1.9536, longitude: 29.8739 });
//     }
//   };

//   // ── Send attendance email with report ─────────────────────────────────────
//   const sendAttendanceEmailWithReport = async (
//     action: "attendance_checkin" | "attendance_checkout",
//     attendance: AttendanceRecord,
//     photoB64?: string,
//     report?: DailyReport | null,
//   ) => {
//     if (!user?.email || !user?.firstName) return;

//     const employeeName = `${user.firstName} ${user.lastName ?? ""}`.trim();
//     const locationLabel = gps
//       ? `${gps.latitude.toFixed(5)}, ${gps.longitude.toFixed(5)}`
//       : "Location unavailable";

//     let details: Record<string, string | number> = {};

//     if (action === "attendance_checkin") {
//       details = {
//         date: attendance.date,
//         time: fmt(attendance.timeArrival),
//         location: locationLabel,
//         faceVerified: attendance.faceMatchVerified ? "✅ Verified" : "⚠️ Not verified",
//       };
//     } else {
//       details = {
//         date: attendance.date,
//         checkIn: fmt(attendance.timeArrival),
//         checkOut: fmt(attendance.endingTime),
//         duration: calcDuration(attendance.timeArrival, attendance.endingTime),
//         location: locationLabel,
//         faceVerified: attendance.faceMatchVerified ? "✅ Verified" : "⚠️ Not verified",
//       };
//     }

//     const { subject, message } = generateEmailContent(action, employeeName, details);
    
//     await sendEmail({
//       employeeEmail: user.email,
//       employeeName,
//       subject,
//       message,
//       action,
//       details,
//       photoBase64: photoB64,
//       reportContent: report,
//     });
//   };

//   // ── Flow control ──────────────────────────────────────────────────────────
//   const startFlow = async (action: ActionMode) => {
//     if (action === "check-in" && todayRecord?.timeArrival) {
//       toast({ title: "Already Checked In", description: `You checked in at ${fmt(todayRecord.timeArrival)}.`, variant: "destructive" });
//       return;
//     }
//     if (action === "check-out" && !todayRecord?.timeArrival) {
//       toast({ title: "Not Checked In", description: "Please check in first.", variant: "destructive" });
//       return;
//     }
//     if (action === "check-out" && todayRecord?.endingTime) {
//       toast({ title: "Already Checked Out", description: `You checked out at ${fmt(todayRecord.endingTime)}.`, variant: "destructive" });
//       return;
//     }

//     if (action === "check-out") {
//       setMode("check-out");
//       setReportStep("writing");
//       return;
//     }

//     setMode(action);
//     setStep("streaming");
//     setErrorMsg(null);
//     setPhoto(null);
//     getGPS();
//     await startCamera();
//   };

//   const handleReportSubmitted = async () => {
//     setReportStep("submitted");
//     setStep("streaming");
//     setErrorMsg(null);
//     setPhoto(null);
//     getGPS();
//     await startCamera();
//   };

//   const capturePhoto = () => {
//     if (!videoRef.current || !canvasRef.current) return;
//     const video  = videoRef.current;
//     const canvas = canvasRef.current;
//     const ctx    = canvas.getContext("2d");
//     if (!ctx) return;

//     const size = 400;
//     canvas.width  = size;
//     canvas.height = size;
//     const vw = video.videoWidth, vh = video.videoHeight;
//     const crop = Math.min(vw, vh);

//     ctx.save();
//     ctx.scale(-1, 1);
//     ctx.drawImage(video, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
//     ctx.restore();

//     setPhoto(canvas.toDataURL("image/jpeg", 0.85));
//     stopCamera();
//     setStep("captured");
//   };

//   const retakePhoto = async () => {
//     setPhoto(null);
//     setStep("streaming");
//     await startCamera();
//   };

//   // ── Submit attendance ─────────────────────────────────────────────────────
//   const confirmAttendance = async () => {
//     if (!employeeId || !gps) {
//       toast({
//         title: "Error",
//         description: "Employee ID or location not available",
//         variant: "destructive"
//       });
//       return;
//     }
    
//     setStep("processing");
//     setSubmitting(true);
//     await new Promise(r => setTimeout(r, 800));

//     const photoBase64 = photo ? photo.split(",")[1] : "";
    
//     // Get the report if this is check-out
//     let currentReport: DailyReport | null = null;
//     if (mode === "check-out") {
//       try {
//         currentReport = JSON.parse(localStorage.getItem(reportKey) || "null");
//       } catch {
//         currentReport = null;
//       }
//     }

//     try {
//       console.log(`Marking ${mode} for employeeId:`, employeeId);
      
//       if (mode === "check-in") {
//         const result = await attendanceService.markArrival({
//           employeeId: employeeId,
//           photoData: photoBase64,
//           latitude: gps.latitude,
//           longitude: gps.longitude,
//         });

//         setTodayRecord(result.attendance);
//         setConfirmedTime(fmt(result.attendance.timeArrival));
//         setConfirmedAction("check-in");
//         setStep("done");
//         setEmailSent(false);

//         toast({ 
//           title: "✅ Checked In!", 
//           description: `Recorded at ${fmt(result.attendance.timeArrival)}.` 
//         });

//         sendAttendanceEmailWithReport("attendance_checkin", result.attendance).then(() => setEmailSent(true));

//       } else if (mode === "check-out" && todayRecord?.id) {
//         const result = await attendanceService.markDeparture(todayRecord.id, {
//           photoData: photoBase64,
//           latitude: gps.latitude,
//           longitude: gps.longitude,
//         });

//         setTodayRecord(result.attendance);
//         setConfirmedTime(fmt(result.attendance.endingTime));
//         setConfirmedAction("check-out");
//         setStep("done");
//         setEmailSent(false);

//         toast({ 
//           title: "✅ Checked Out!", 
//           description: `Recorded at ${fmt(result.attendance.endingTime)}.` 
//         });

//         sendAttendanceEmailWithReport("attendance_checkout", result.attendance, photoBase64, currentReport)
//           .then(() => setEmailSent(true));
//       }

//       window.dispatchEvent(new Event("attendance-updated"));
//       await fetchAttendance();

//     } catch (err: any) {
//       console.error("Attendance submission failed:", err);
//       setStep("error");
      
//       let errorMessage = err?.message || "Submission failed. Please try again.";
//       if (errorMessage.includes("Employee not found")) {
//         errorMessage = `Employee ID ${employeeId} not found. Please contact HR to verify your employee record.`;
//       } else if (err?.message?.includes("already")) {
//         errorMessage = "Attendance already marked for today.";
//       }
      
//       setErrorMsg(errorMessage);
      
//       toast({
//         title: "Attendance Failed",
//         description: errorMessage,
//         variant: "destructive"
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const closeModal = () => {
//     stopCamera();
//     setMode(null);
//     setStep("idle");
//     setReportStep("idle");
//     setPhoto(null);
//     setErrorMsg(null);
//   };

//   const showToast = (title: string, description: string) => {
//     toast({ title, description });
//   };

//   // ── Derived ───────────────────────────────────────────────────────────────
//   const checkedIn  = !!todayRecord?.timeArrival;
//   const checkedOut = !!todayRecord?.endingTime;

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
//           <p className="text-muted-foreground">Loading attendance data…</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
//       <div className="max-w-4xl mx-auto space-y-6">

//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white mb-4 shadow-lg">
//             <Calendar className="w-8 h-8" />
//           </div>
//           <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//             My Attendance
//           </h1>
//           <p className="text-muted-foreground mt-2">
//             {now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
//           </p>
//           <div className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
//             <Clock className="w-4 h-4 text-blue-600" />
//             <p className="text-2xl font-bold font-mono text-gray-700">
//               {now.toLocaleTimeString("en-GB")}
//             </p>
//           </div>
//         </div>

//         {/* Status Banners */}
//         {checkedIn && !checkedOut && (
//           <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl shadow-sm">
//             <BadgeCheck className="w-6 h-6 text-green-600 shrink-0" />
//             <div>
//               <p className="font-semibold text-green-800">Checked in at {fmt(todayRecord?.timeArrival)}</p>
//               <p className="text-sm text-green-700">Remember to submit your daily report before checking out.</p>
//             </div>
//           </div>
//         )}
//         {checkedOut && (
//           <div className="flex items-center gap-3 p-4 bg-purple-50 border border-purple-200 rounded-xl shadow-sm">
//             <BadgeCheck className="w-6 h-6 text-purple-600 shrink-0" />
//             <div>
//               <p className="font-semibold text-purple-800">
//                 Complete — {fmt(todayRecord?.timeArrival)} → {fmt(todayRecord?.endingTime)}
//               </p>
//               <p className="text-sm text-purple-700">Check-in, daily report and check-out all recorded.</p>
//             </div>
//           </div>
//         )}

//         {checkedIn && !checkedOut && reportAlreadySubmitted && (
//           <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800">
//             <FileText className="w-4 h-4 shrink-0" />
//             <span>Daily report submitted — you can now check out.</span>
//           </div>
//         )}

//         {/* Today's Status Card */}
//         <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
//           <CardHeader className="pb-2">
//             <CardTitle className="text-xl flex items-center gap-2">
//               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
//               Today's Status
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-center justify-between mb-8">
//               {/* Check In */}
//               <div className="text-center flex-1">
//                 <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg ${
//                   checkedIn ? "bg-gradient-to-br from-green-500 to-green-600 text-white" : "bg-gradient-to-br from-blue-500 to-blue-600 text-white"
//                 }`}>
//                   {checkedIn ? <CheckCircle className="w-8 h-8" /> : <Camera className="w-8 h-8" />}
//                 </div>
//                 <p className="font-semibold text-gray-700">Check In</p>
//                 <p className="text-2xl font-bold text-green-600">{fmt(todayRecord?.timeArrival)}</p>
//                 <p className="text-xs text-muted-foreground">Morning</p>
//               </div>

//               <div className="flex-1 h-0.5 bg-gray-300 mx-4" />

//               {/* Report */}
//               <div className="text-center flex-1">
//                 <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg ${
//                   reportAlreadySubmitted ? "bg-gradient-to-br from-indigo-500 to-blue-500 text-white" : "bg-gradient-to-br from-gray-100 to-gray-200"
//                 }`}>
//                   <FileText className={`w-8 h-8 ${reportAlreadySubmitted ? "text-white" : "text-gray-400"}`} />
//                 </div>
//                 <p className="font-semibold text-gray-700">Daily Report</p>
//                 <p className={`text-sm font-medium ${reportAlreadySubmitted ? "text-indigo-600" : "text-gray-400"}`}>
//                   {reportAlreadySubmitted ? "Submitted" : checkedIn ? "Required" : "—"}
//                 </p>
//               </div>

//               <div className="flex-1 h-0.5 bg-gray-300 mx-4" />

//               {/* Check Out */}
//               <div className="text-center flex-1">
//                 <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg ${
//                   checkedOut ? "bg-gradient-to-br from-green-500 to-green-600 text-white" : "bg-gradient-to-br from-orange-500 to-orange-600 text-white"
//                 }`}>
//                   {checkedOut ? <CheckCircle className="w-8 h-8" /> : <LogOut className="w-8 h-8" />}
//                 </div>
//                 <p className="font-semibold text-gray-700">Check Out</p>
//                 <p className="text-2xl font-bold text-orange-600">{fmt(todayRecord?.endingTime)}</p>
//                 <p className="text-xs text-muted-foreground">Evening</p>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="grid grid-cols-2 gap-4">
//               <Button
//                 onClick={() => startFlow("check-in")}
//                 disabled={checkedIn}
//                 className={`h-14 text-lg font-semibold shadow-lg transition-all transform hover:scale-105 ${
//                   !checkedIn
//                     ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
//                     : "bg-gray-300 cursor-not-allowed"
//                 }`}
//                 size="lg"
//               >
//                 <Camera className="w-5 h-5 mr-2" />
//                 {checkedIn ? "✓ Checked In" : "Check In"}
//               </Button>

//               <Button
//                 onClick={() => startFlow("check-out")}
//                 disabled={!checkedIn || checkedOut}
//                 className={`h-14 text-lg font-semibold shadow-lg transition-all transform hover:scale-105 ${
//                   checkedIn && !checkedOut
//                     ? "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
//                     : "bg-gray-300 cursor-not-allowed"
//                 }`}
//                 size="lg"
//               >
//                 <LogOut className="w-5 h-5 mr-2" />
//                 {checkedOut ? "✓ Checked Out" : !checkedIn ? "Check In First" : "Check Out"}
//               </Button>
//             </div>

//             <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg text-center border border-blue-100">
//               <p className="text-xs text-gray-600">
//                 📸 Face verification + 📝 Daily report required for check-out · 📧 Email confirmation sent automatically
//               </p>
//             </div>
//           </CardContent>
//         </Card>

//         {/* Recent History */}
//         <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
//           <CardHeader>
//             <CardTitle className="text-xl flex items-center gap-2">
//               <Clock className="w-5 h-5 text-purple-600" />
//               Recent History
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-3">
//               {recentHistory.length > 0 ? (
//                 recentHistory.map((record, i) => {
//                   const rKey = `daily_report_${record.employeeId}_${record.date}`;
//                   const hasRep = !!localStorage.getItem(rKey);
//                   return (
//                     <div
//                       key={record.id ?? i}
//                       className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
//                     >
//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           {new Date(record.date).toLocaleDateString("en-GB", {
//                             weekday: "short", month: "short", day: "numeric",
//                           })}
//                         </p>
//                         <p className="text-sm text-muted-foreground">
//                           {fmt(record.timeArrival)} → {fmt(record.endingTime)}
//                         </p>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         {hasRep && (
//                           <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
//                             <FileText className="w-3 h-3" />
//                             <span className="text-xs">Report</span>
//                           </div>
//                         )}
//                         {record.faceMatchVerified && (
//                           <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
//                             <Camera className="w-3 h-3" />
//                             <span className="text-xs">Face</span>
//                           </div>
//                         )}
//                         <Badge className={`px-3 py-1 ${
//                           record.status === "Present"     ? "bg-green-100 text-green-700"   :
//                           record.status === "Late"        ? "bg-yellow-100 text-yellow-700" :
//                           record.status === "Early Leave" ? "bg-orange-100 text-orange-700" :
//                                                             "bg-red-100 text-red-700"
//                         }`}>
//                           {record.status}
//                         </Badge>
//                       </div>
//                     </div>
//                   );
//                 })
//               ) : (
//                 <div className="text-center py-12">
//                   <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
//                   <p className="text-muted-foreground">No attendance records yet</p>
//                 </div>
//               )}
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Daily Report Modal */}
//       {mode === "check-out" && reportStep === "writing" && employeeId && (
//         <DailyReportModal
//           employeeId={employeeId}
//           date={today}
//           onSubmit={handleReportSubmitted}
//           onClose={closeModal}
//           onToast={showToast}
//         />
//       )}

//       {/* Camera Modal */}
//       {mode && (reportStep === "idle" || reportStep === "submitted") && (
//         <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
//           <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">

//             <div className="p-5 border-b bg-gradient-to-r from-blue-600 to-purple-600 text-white">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <h3 className="font-bold text-xl">
//                     {mode === "check-in" ? "Check In" : "Check Out"} — Face Verification
//                   </h3>
//                   <p className="text-sm text-white/80 mt-1">
//                     {step === "streaming"  && "Position your face and capture"}
//                     {step === "captured"   && "Review your photo before confirming"}
//                     {step === "processing" && "Verifying your identity…"}
//                     {step === "done"       && (mode === "check-in" ? "Check-in confirmed!" : "Check-out confirmed!")}
//                     {step === "error"      && "Something went wrong"}
//                   </p>
//                 </div>
//                 {step !== "processing" && (
//                   <button onClick={closeModal} className="text-white/80 hover:text-white text-3xl leading-none">×</button>
//                 )}
//               </div>
//             </div>

//             <div className="p-5">

//               {step === "streaming" && (
//                 <>
//                   <div className="relative bg-black rounded-xl overflow-hidden aspect-square">
//                     <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
//                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
//                       <div className="w-48 h-48 rounded-full border-4 border-green-400 shadow-lg" />
//                     </div>
//                     <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-xs bg-black/60 px-3 py-1 rounded-full whitespace-nowrap">
//                       Centre your face in the circle
//                     </p>
//                   </div>
//                   <canvas ref={canvasRef} className="hidden" />
//                   <Button onClick={capturePhoto} className="w-full mt-5 h-12 text-lg" size="lg">
//                     <Camera className="w-5 h-5 mr-2" /> Capture Photo
//                   </Button>
//                 </>
//               )}

//               {step === "captured" && photo && (
//                 <>
//                   <img src={photo} alt="Captured" className="w-full rounded-xl border-2 border-green-500 shadow-lg" />
//                   <div className="grid grid-cols-2 gap-3 mt-5">
//                     <Button variant="outline" onClick={retakePhoto} disabled={submitting} className="h-12">
//                       <RefreshCw className="w-4 h-4 mr-2" /> Retake
//                     </Button>
//                     <Button onClick={confirmAttendance} disabled={submitting} className="h-12 bg-green-600 hover:bg-green-700">
//                       {submitting
//                         ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
//                         : <><CheckCircle className="w-5 h-5 mr-2" />Confirm</>
//                       }
//                     </Button>
//                   </div>
//                 </>
//               )}

//               {step === "processing" && (
//                 <div className="text-center py-12">
//                   <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4" />
//                   <p className="text-gray-700 font-medium">Verifying your identity…</p>
//                   <p className="text-sm text-muted-foreground mt-2">Please wait a moment</p>
//                 </div>
//               )}

//               {step === "done" && (
//                 <div className="text-center py-6">
//                   <div className="relative w-24 h-24 mx-auto mb-5">
//                     <div className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-40" />
//                     <div className="relative w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
//                       <CheckCircle className="w-14 h-14 text-green-600" />
//                     </div>
//                   </div>
//                   <h4 className="font-bold text-2xl text-green-700 mb-1">
//                     {confirmedAction === "check-in" ? "Checked In!" : "Checked Out!"}
//                   </h4>
//                   <p className="text-4xl font-mono font-bold text-gray-800 mb-2">{confirmedTime}</p>

//                   <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-left space-y-1">
//                     <p className="text-sm font-semibold text-green-800">✅ Attendance recorded successfully</p>
//                     <p className="text-sm text-green-700">
//                       {confirmedAction === "check-in"
//                         ? "Your check-in has been saved."
//                         : "Your check-out and daily report have been saved."}
//                     </p>
//                   </div>

//                   <div className={`mb-4 p-3 rounded-xl flex items-center gap-2 text-sm ${
//                     emailSent
//                       ? "bg-blue-50 border border-blue-200 text-blue-700"
//                       : "bg-gray-50 border border-gray-200 text-gray-500"
//                   }`}>
//                     <Mail className="w-4 h-4 shrink-0" />
//                     {emailSent
//                       ? `Confirmation email sent to ${user?.email}`
//                       : "Sending confirmation email…"}
//                   </div>

//                   {confirmedAction === "check-out" && photo && (
//                     <div className="mb-4">
//                       <p className="text-xs text-muted-foreground mb-2">Face captured at check-out (sent in email)</p>
//                       <img
//                         src={photo}
//                         alt="Check-out face"
//                         className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-orange-300 shadow-md"
//                       />
//                     </div>
//                   )}

//                   <Button onClick={closeModal} className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold">
//                     Done
//                   </Button>
//                 </div>
//               )}

//               {step === "error" && (
//                 <div className="text-center py-8">
//                   <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
//                     <AlertTriangle className="w-10 h-10 text-red-500" />
//                   </div>
//                   <h4 className="font-bold text-xl mb-2 text-red-600">Something went wrong</h4>
//                   <p className="text-gray-600 mb-6 text-sm">{errorMsg}</p>
//                   <div className="grid grid-cols-2 gap-3">
//                     <Button variant="outline" onClick={closeModal} className="h-12">Cancel</Button>
//                     <Button
//                       onClick={() => { setStep("streaming"); setErrorMsg(null); startCamera(); }}
//                       className="h-12 bg-blue-600 hover:bg-blue-700"
//                     >
//                       Try Again
//                     </Button>
//                   </div>
//                 </div>
//               )}

//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyAttendance;


// src/pages/MyAttendance.tsx - Final Fixed Version
import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Camera, CheckCircle, Clock, LogOut,
  RefreshCw, AlertTriangle, Calendar, BadgeCheck,
  FileText, Plus, Trash2, Mail,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import attendanceService, { AttendanceRecord } from "@/services/attendanceService";
import { useToast } from "@/hooks/use-toast";
import { sendEmail, generateEmailContent } from "@/services/emailService";

// ─── Types ────────────────────────────────────────────────────────────────────
type ActionMode  = "check-in" | "check-out" | null;
type CameraStep  = "idle" | "streaming" | "captured" | "processing" | "done" | "error";
type ReportStep  = "idle" | "writing" | "submitted";

interface DailyReport {
  summary:     string;
  tasks:       string[];
  challenges:  string;
  submittedAt: string;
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

// ─── Daily Report Modal ───────────────────────────────────────────────────────
const DailyReportModal = ({
  employeeId, date, onSubmit, onClose, onToast,
}: {
  employeeId: number;
  date:       string;
  onSubmit:   () => void;
  onClose:    () => void;
  onToast:    (title: string, description: string) => void;
}) => {
  const reportKey = `daily_report_${employeeId}_${date}`;
  const existing: DailyReport | null = (() => {
    try { return JSON.parse(localStorage.getItem(reportKey) || "null"); }
    catch { return null; }
  })();

  const [summary,    setSummary]    = useState(existing?.summary    ?? "");
  const [tasks,      setTasks]      = useState<string[]>(existing?.tasks ?? [""]);
  const [challenges, setChallenges] = useState(existing?.challenges ?? "");
  const [saving,     setSaving]     = useState(false);

  const addTask    = () => setTasks(p => [...p, ""]);
  const removeTask = (i: number) => setTasks(p => p.filter((_, idx) => idx !== i));
  const updateTask = (i: number, val: string) =>
    setTasks(p => p.map((t, idx) => (idx === i ? val : t)));

  const handleSubmit = async () => {
    if (!summary.trim()) return;
    setSaving(true);

    const report: DailyReport = {
      summary:     summary.trim(),
      tasks:       tasks.filter(t => t.trim()),
      challenges:  challenges.trim(),
      submittedAt: new Date().toLocaleTimeString("en-GB"),
    };

    localStorage.setItem(reportKey, JSON.stringify(report));
    window.dispatchEvent(new Event("attendance-updated"));
    
    onToast("✅ Report Submitted!", "Your daily report has been saved. You can now check out.");

    setSaving(false);
    onSubmit();
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-5 border-b bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-xl flex items-center gap-2">
                <FileText className="w-5 h-5" /> Daily Work Report
              </h3>
              <p className="text-sm text-white/80 mt-1">Fill in your report before checking out</p>
            </div>
            <button onClick={onClose} className="text-white/80 hover:text-white text-3xl leading-none">×</button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Day Summary <span className="text-red-500">*</span>
            </label>
            <textarea
              value={summary}
              onChange={e => setSummary(e.target.value)}
              placeholder="Briefly describe what you accomplished today..."
              className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Tasks Completed</label>
            <div className="space-y-2">
              {tasks.map((task, i) => (
                <div key={i} className="flex gap-2">
                  <div className="flex items-center justify-center w-6 h-9 shrink-0">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  </div>
                  <Input
                    value={task}
                    onChange={e => updateTask(i, e.target.value)}
                    placeholder={`Task ${i + 1}...`}
                    className="flex-1 h-9 text-sm"
                  />
                  {tasks.length > 1 && (
                    <button onClick={() => removeTask(i)} className="text-red-400 hover:text-red-600 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button onClick={addTask} className="flex items-center gap-1 text-sm text-teal-600 hover:text-teal-700 mt-1">
                <Plus className="w-4 h-4" /> Add task
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Challenges / Notes <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <textarea
              value={challenges}
              onChange={e => setChallenges(e.target.value)}
              placeholder="Any blockers, issues, or notes for your manager..."
              className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-400 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="h-11">Cancel</Button>
            <Button
              onClick={handleSubmit}
              disabled={!summary.trim() || saving}
              className="h-11 bg-teal-600 hover:bg-teal-500 text-white"
            >
              {saving
                ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                : <><CheckCircle className="w-4 h-4 mr-2" />Submit &amp; Continue</>
              }
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Your report will be visible to your HR team.
          </p>
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const MyAttendance = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  // State declarations
  const videoRef  = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [mode,            setMode]            = useState<ActionMode>(null);
  const [step,            setStep]            = useState<CameraStep>("idle");
  const [reportStep,      setReportStep]      = useState<ReportStep>("idle");
  const [gps,             setGps]             = useState<{ latitude: number; longitude: number } | null>(null);
  const [photo,           setPhoto]           = useState<string | null>(null);
  const [errorMsg,        setErrorMsg]        = useState<string | null>(null);
  const [todayRecord,     setTodayRecord]     = useState<AttendanceRecord | null>(null);
  const [recentHistory,   setRecentHistory]   = useState<AttendanceRecord[]>([]);
  const [loading,         setLoading]         = useState(true);
  const [submitting,      setSubmitting]      = useState(false);
  const [now,             setNow]             = useState(new Date());
  const [confirmedTime,   setConfirmedTime]   = useState("");
  const [confirmedAction, setConfirmedAction] = useState<"check-in" | "check-out">("check-in");
  const [emailSent,       setEmailSent]       = useState(false);

  // ─── FIXED: Get the correct numeric employee ID ─────────────────────────────
  const getEmployeeId = useCallback((): number | null => {
    if (!user) return null;
    
    // Try employeeId first
    if (user.employeeId) {
      // If it's already a number, use it
      if (typeof user.employeeId === 'number') {
        console.log('Using numeric employeeId:', user.employeeId);
        return user.employeeId;
      }
      // If it's a string like "EMP7582", extract the number
      if (typeof user.employeeId === 'string') {
        const match = user.employeeId.match(/\d+/);
        if (match) {
          const extractedId = parseInt(match[0], 10);
          console.log('Extracted numeric ID from employeeId string:', extractedId);
          return extractedId;
        }
      }
    }
    
    // Try user.id as fallback
    if (user.id) {
      if (typeof user.id === 'number') {
        console.log('Using user.id as employeeId:', user.id);
        return user.id;
      }
      if (typeof user.id === 'string') {
        const match = user.id.match(/\d+/);
        if (match) {
          const extractedId = parseInt(match[0], 10);
          console.log('Extracted numeric ID from user.id:', extractedId);
          return extractedId;
        }
      }
    }
    
    console.error('Could not get valid numeric employee ID from user:', user);
    toast({
      title: "Error",
      description: "Invalid employee ID format. Please contact HR.",
      variant: "destructive"
    });
    return null;
  }, [user, toast]);

  const employeeId = getEmployeeId();
  const today = new Date().toISOString().split("T")[0];
  const reportKey = `daily_report_${employeeId}_${today}`;
  const reportAlreadySubmitted = !!localStorage.getItem(reportKey);

  // Live clock
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // ── Fetch attendance ──────────────────────────────────────────────────────
  const fetchAttendance = useCallback(async () => {
    if (!employeeId) {
      console.error('No employee ID available');
      return;
    }
    
    try {
      setLoading(true);
      console.log('Fetching attendance for employeeId:', employeeId);
      
      const todayResult = await attendanceService.getTodayAttendance(employeeId);
      setTodayRecord(
        todayResult.exists && todayResult.attendance ? todayResult.attendance : null,
      );
      const all = await attendanceService.getByEmployeeId(employeeId);
      setRecentHistory([...all].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7));
    } catch (err) {
      console.error("fetchAttendance error:", err);
      toast({
        title: "Error loading attendance",
        description: err instanceof Error ? err.message : "Failed to load attendance data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [employeeId, toast]);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  // ── Camera helpers ────────────────────────────────────────────────────────
  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 480 }, height: { ideal: 640 } },
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setStep("error");
      setErrorMsg("Camera access denied. Please enable camera permissions.");
    }
  };

  const getGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setGps({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        ()   => setGps({ latitude: -1.9536, longitude: 29.8739 }),
        { enableHighAccuracy: true, timeout: 8000 },
      );
    } else {
      setGps({ latitude: -1.9536, longitude: 29.8739 });
    }
  };

  // ── Send attendance email with report ─────────────────────────────────────
  const sendAttendanceEmailWithReport = async (
    action: "attendance_checkin" | "attendance_checkout",
    attendance: AttendanceRecord,
    photoB64?: string,
    report?: DailyReport | null,
  ) => {
    if (!user?.email || !user?.firstName) return;

    const employeeName = `${user.firstName} ${user.lastName ?? ""}`.trim();
    const locationLabel = gps
      ? `${gps.latitude.toFixed(5)}, ${gps.longitude.toFixed(5)}`
      : "Location unavailable";

    let details: Record<string, string | number> = {};

    if (action === "attendance_checkin") {
      details = {
        date: attendance.date,
        time: fmt(attendance.timeArrival),
        location: locationLabel,
        faceVerified: attendance.faceMatchVerified ? "✅ Verified" : "⚠️ Not verified",
      };
    } else {
      details = {
        date: attendance.date,
        checkIn: fmt(attendance.timeArrival),
        checkOut: fmt(attendance.endingTime),
        duration: calcDuration(attendance.timeArrival, attendance.endingTime),
        location: locationLabel,
        faceVerified: attendance.faceMatchVerified ? "✅ Verified" : "⚠️ Not verified",
      };
    }

    const { subject, message } = generateEmailContent(action, employeeName, details);
    
    await sendEmail({
      employeeEmail: user.email,
      employeeName,
      subject,
      message,
      action,
      details,
      photoBase64: photoB64,
      reportContent: report,
    });
  };

  // ── Flow control ──────────────────────────────────────────────────────────
  const startFlow = async (action: ActionMode) => {
    if (action === "check-in" && todayRecord?.timeArrival) {
      toast({ title: "Already Checked In", description: `You checked in at ${fmt(todayRecord.timeArrival)}.`, variant: "destructive" });
      return;
    }
    if (action === "check-out" && !todayRecord?.timeArrival) {
      toast({ title: "Not Checked In", description: "Please check in first.", variant: "destructive" });
      return;
    }
    if (action === "check-out" && todayRecord?.endingTime) {
      toast({ title: "Already Checked Out", description: `You checked out at ${fmt(todayRecord.endingTime)}.`, variant: "destructive" });
      return;
    }

    if (action === "check-out") {
      setMode("check-out");
      setReportStep("writing");
      return;
    }

    setMode(action);
    setStep("streaming");
    setErrorMsg(null);
    setPhoto(null);
    getGPS();
    await startCamera();
  };

  const handleReportSubmitted = async () => {
    setReportStep("submitted");
    setStep("streaming");
    setErrorMsg(null);
    setPhoto(null);
    getGPS();
    await startCamera();
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video  = videoRef.current;
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext("2d");
    if (!ctx) return;

    const size = 400;
    canvas.width  = size;
    canvas.height = size;
    const vw = video.videoWidth, vh = video.videoHeight;
    const crop = Math.min(vw, vh);

    ctx.save();
    ctx.scale(-1, 1);
    ctx.drawImage(video, (vw - crop) / 2, (vh - crop) / 2, crop, crop, -size, 0, size, size);
    ctx.restore();

    setPhoto(canvas.toDataURL("image/jpeg", 0.85));
    stopCamera();
    setStep("captured");
  };

  const retakePhoto = async () => {
    setPhoto(null);
    setStep("streaming");
    await startCamera();
  };

  // ── Submit attendance (FIXED: ensures numeric employeeId) ─────────────────
  const confirmAttendance = async () => {
    const numericEmployeeId = getEmployeeId();
    if (!numericEmployeeId || !gps) {
      toast({
        title: "Error",
        description: !numericEmployeeId ? "Invalid employee ID format. Please contact HR." : "Location not available",
        variant: "destructive"
      });
      return;
    }
    
    setStep("processing");
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));

    const photoBase64 = photo ? photo.split(",")[1] : "";
    
    let currentReport: DailyReport | null = null;
    if (mode === "check-out") {
      try {
        currentReport = JSON.parse(localStorage.getItem(reportKey) || "null");
      } catch {
        currentReport = null;
      }
    }

    try {
      console.log(`Marking ${mode} for employeeId:`, numericEmployeeId);
      
      if (mode === "check-in") {
        const result = await attendanceService.markArrival({
          employeeId: numericEmployeeId,
          photoData: photoBase64,
          latitude: gps.latitude,
          longitude: gps.longitude,
        });

        setTodayRecord(result.attendance);
        setConfirmedTime(fmt(result.attendance.timeArrival));
        setConfirmedAction("check-in");
        setStep("done");
        setEmailSent(false);

        toast({ 
          title: "✅ Checked In!", 
          description: `Recorded at ${fmt(result.attendance.timeArrival)}.` 
        });

        sendAttendanceEmailWithReport("attendance_checkin", result.attendance).then(() => setEmailSent(true));

      } else if (mode === "check-out" && todayRecord?.id) {
        const result = await attendanceService.markDeparture(todayRecord.id, {
          photoData: photoBase64,
          latitude: gps.latitude,
          longitude: gps.longitude,
        });

        setTodayRecord(result.attendance);
        setConfirmedTime(fmt(result.attendance.endingTime));
        setConfirmedAction("check-out");
        setStep("done");
        setEmailSent(false);

        toast({ 
          title: "✅ Checked Out!", 
          description: `Recorded at ${fmt(result.attendance.endingTime)}.` 
        });

        sendAttendanceEmailWithReport("attendance_checkout", result.attendance, photoBase64, currentReport)
          .then(() => setEmailSent(true));
      }

      window.dispatchEvent(new Event("attendance-updated"));
      await fetchAttendance();

    } catch (err: any) {
      console.error("Attendance submission failed:", err);
      setStep("error");
      
      let errorMessage = err?.message || "Submission failed. Please try again.";
      if (errorMessage.includes("Employee not found")) {
        errorMessage = `Employee ID ${numericEmployeeId} not found. Please contact HR to verify your employee record.`;
      } else if (err?.message?.includes("already")) {
        errorMessage = "Attendance already marked for today.";
      } else if (errorMessage.includes("Invalid employee_id format")) {
        errorMessage = "There's an issue with your employee ID format. Please contact HR to fix your employee record.";
      }
      
      setErrorMsg(errorMessage);
      
      toast({
        title: "Attendance Failed",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => {
    stopCamera();
    setMode(null);
    setStep("idle");
    setReportStep("idle");
    setPhoto(null);
    setErrorMsg(null);
  };

  const showToast = (title: string, description: string) => {
    toast({ title, description });
  };

  // ── Derived ───────────────────────────────────────────────────────────────
  const checkedIn  = !!todayRecord?.timeArrival;
  const checkedOut = !!todayRecord?.endingTime;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading attendance data…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-3.5rem)] overflow-y-auto p-4">
      <div className="max-w-4xl mx-auto space-y-3">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">My Attendance</h1>
              <p className="text-xs text-muted-foreground">
                {now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-card rounded-lg border border-border text-sm font-mono font-semibold">
            <Clock className="w-3.5 h-3.5 text-primary" />
            {now.toLocaleTimeString("en-GB")}
          </div>
        </div>

        {/* Status Banners */}
        {checkedIn && !checkedOut && (
          <div className="flex items-center gap-3 p-3 bg-primary/5 border border-primary/20 rounded-xl">
            <BadgeCheck className="w-5 h-5 text-primary shrink-0" />
            <div>
              <p className="font-semibold text-green-800">Checked in at {fmt(todayRecord?.timeArrival)}</p>
              <p className="text-sm text-green-700">Remember to submit your daily report before checking out.</p>
            </div>
          </div>
        )}
        {checkedOut && (
          <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
            <BadgeCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold text-teal-800">
                Complete — {fmt(todayRecord?.timeArrival)} → {fmt(todayRecord?.endingTime)}
              </p>
              <p className="text-sm text-teal-700">Check-in, daily report and check-out all recorded.</p>
            </div>
          </div>
        )}

        {checkedIn && !checkedOut && reportAlreadySubmitted && (
          <div className="flex items-center gap-3 p-3 bg-primary/10 border border-primary/20 rounded-xl text-sm text-primary">
            <FileText className="w-4 h-4 shrink-0" />
            <span>Daily report submitted — you can now check out.</span>
          </div>
        )}

        {/* Today's Status Card */}
        <Card className="border border-border shadow-sm">
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Today&apos;s Status
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <div className="flex items-center justify-between mb-4">
              <div className="text-center flex-1">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-2 ${checkedIn ? "bg-emerald-600 text-white" : "bg-primary text-primary-foreground"}`}>
                  {checkedIn ? <CheckCircle className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
                </div>
                <p className="text-xs font-semibold">Check In</p>
                <p className="text-sm font-bold text-emerald-600">{fmt(todayRecord?.timeArrival)}</p>
              </div>
              <div className="flex-1 h-px bg-border mx-2" />
              <div className="text-center flex-1">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-2 ${reportAlreadySubmitted ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  <FileText className={`w-5 h-5 ${reportAlreadySubmitted ? "" : "text-muted-foreground"}`} />
                </div>
                <p className="text-xs font-semibold">Report</p>
                <p className={`text-xs font-medium ${reportAlreadySubmitted ? "text-primary" : "text-muted-foreground"}`}>
                  {reportAlreadySubmitted ? "Submitted" : checkedIn ? "Required" : "—"}
                </p>
              </div>
              <div className="flex-1 h-px bg-border mx-2" />
              <div className="text-center flex-1">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-2 ${checkedOut ? "bg-emerald-600 text-white" : "bg-amber-500 text-white"}`}>
                  {checkedOut ? <CheckCircle className="w-5 h-5" /> : <LogOut className="w-5 h-5" />}
                </div>
                <p className="text-xs font-semibold">Check Out</p>
                <p className="text-sm font-bold text-amber-600">{fmt(todayRecord?.endingTime)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={() => startFlow("check-in")}
                disabled={checkedIn}
                className={`h-10 text-sm font-semibold ${!checkedIn ? "bg-primary hover:bg-primary/90" : ""}`}
              >
                <Camera className="w-4 h-4 mr-1.5" />
                {checkedIn ? "Checked In" : "Check In"}
              </Button>
              <Button
                onClick={() => startFlow("check-out")}
                disabled={!checkedIn || checkedOut}
                variant={checkedIn && !checkedOut ? "default" : "secondary"}
                className={`h-10 text-sm font-semibold ${checkedIn && !checkedOut ? "bg-amber-600 hover:bg-amber-700 text-white" : ""}`}
              >
                <LogOut className="w-4 h-4 mr-1.5" />
                {checkedOut ? "Checked Out" : !checkedIn ? "Check in first" : "Check Out"}
              </Button>
            </div>
            <p className="mt-2 text-[10px] text-center text-muted-foreground">
              Face verification and daily report required before check-out
            </p>
          </CardContent>
        </Card>

        <Card className="border border-border shadow-sm">
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Recent History
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {recentHistory.length > 0 ? (
                recentHistory.map((record, i) => {
                  const rKey = `daily_report_${record.employeeId}_${record.date}`;
                  const hasRep = !!localStorage.getItem(rKey);
                  return (
                    <div
                      key={record.id ?? i}
                      className="flex items-center justify-between p-2.5 bg-muted/30 rounded-lg border border-border/60"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {new Date(record.date).toLocaleDateString("en-GB", {
                            weekday: "short", month: "short", day: "numeric",
                          })}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {fmt(record.timeArrival)} → {fmt(record.endingTime)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {hasRep && (
                          <div className="flex items-center gap-1 text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            <FileText className="w-3 h-3" />
                            <span className="text-xs">Report</span>
                          </div>
                        )}
                        {record.faceMatchVerified && (
                          <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            <Camera className="w-3 h-3" />
                            <span className="text-xs">Face</span>
                          </div>
                        )}
                        <Badge className={`px-3 py-1 ${
                          record.status === "Present"     ? "bg-green-100 text-green-700"   :
                          record.status === "Late"        ? "bg-yellow-100 text-yellow-700" :
                          record.status === "Early Leave" ? "bg-orange-100 text-orange-700" :
                                                            "bg-red-100 text-red-700"
                        }`}>
                          {record.status}
                        </Badge>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-muted-foreground">No attendance records yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Report Modal */}
      {mode === "check-out" && reportStep === "writing" && employeeId && (
        <DailyReportModal
          employeeId={employeeId}
          date={today}
          onSubmit={handleReportSubmitted}
          onClose={closeModal}
          onToast={showToast}
        />
      )}

      {/* Camera Modal */}
      {mode && (reportStep === "idle" || reportStep === "submitted") && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">

            <div className="p-5 border-b bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-xl">
                    {mode === "check-in" ? "Check In" : "Check Out"} — Face Verification
                  </h3>
                  <p className="text-sm text-white/80 mt-1">
                    {step === "streaming"  && "Position your face and capture"}
                    {step === "captured"   && "Review your photo before confirming"}
                    {step === "processing" && "Verifying your identity…"}
                    {step === "done"       && (mode === "check-in" ? "Check-in confirmed!" : "Check-out confirmed!")}
                    {step === "error"      && "Something went wrong"}
                  </p>
                </div>
                {step !== "processing" && (
                  <button onClick={closeModal} className="text-white/80 hover:text-white text-3xl leading-none">×</button>
                )}
              </div>
            </div>

            <div className="p-5">

              {step === "streaming" && (
                <>
                  <div className="relative bg-black rounded-xl overflow-hidden aspect-square">
                    <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-48 h-48 rounded-full border-4 border-green-400 shadow-lg" />
                    </div>
                    <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-xs bg-black/60 px-3 py-1 rounded-full whitespace-nowrap">
                      Centre your face in the circle
                    </p>
                  </div>
                  <canvas ref={canvasRef} className="hidden" />
                  <Button onClick={capturePhoto} className="w-full mt-5 h-12 text-lg bg-teal-600 hover:bg-teal-500" size="lg">
                    <Camera className="w-5 h-5 mr-2" /> Capture Photo
                  </Button>
                </>
              )}

              {step === "captured" && photo && (
                <>
                  <img src={photo} alt="Captured" className="w-full rounded-xl border-2 border-green-500 shadow-lg" />
                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <Button variant="outline" onClick={retakePhoto} disabled={submitting} className="h-12">
                      <RefreshCw className="w-4 h-4 mr-2" /> Retake
                    </Button>
                    <Button onClick={confirmAttendance} disabled={submitting} className="h-12 bg-teal-600 hover:bg-teal-500">
                      {submitting
                        ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                        : <><CheckCircle className="w-5 h-5 mr-2" />Confirm</>
                      }
                    </Button>
                  </div>
                </>
              )}

              {step === "processing" && (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-teal-600 mx-auto mb-4" />
                  <p className="text-gray-700 font-medium">Verifying your identity…</p>
                  <p className="text-sm text-muted-foreground mt-2">Please wait a moment</p>
                </div>
              )}

              {step === "done" && (
                <div className="text-center py-6">
                  <div className="relative w-24 h-24 mx-auto mb-5">
                    <div className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-40" />
                    <div className="relative w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-14 h-14 text-green-600" />
                    </div>
                  </div>
                  <h4 className="font-bold text-2xl text-green-700 mb-1">
                    {confirmedAction === "check-in" ? "Checked In!" : "Checked Out!"}
                  </h4>
                  <p className="text-4xl font-mono font-bold text-gray-800 mb-2">{confirmedTime}</p>

                  <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-left space-y-1">
                    <p className="text-sm font-semibold text-green-800">✅ Attendance recorded successfully</p>
                    <p className="text-sm text-green-700">
                      {confirmedAction === "check-in"
                        ? "Your check-in has been saved."
                        : "Your check-out and daily report have been saved."}
                    </p>
                  </div>

                  <div className={`mb-4 p-3 rounded-xl flex items-center gap-2 text-sm ${
                    emailSent
                      ? "bg-primary/10 border border-primary/20 text-primary"
                      : "bg-gray-50 border border-gray-200 text-gray-500"
                  }`}>
                    <Mail className="w-4 h-4 shrink-0" />
                    {emailSent
                      ? `Confirmation email sent to ${user?.email}`
                      : "Sending confirmation email…"}
                  </div>

                  {confirmedAction === "check-out" && photo && (
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground mb-2">Face captured at check-out (sent in email)</p>
                      <img
                        src={photo}
                        alt="Check-out face"
                        className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-orange-300 shadow-md"
                      />
                    </div>
                  )}

                  <Button onClick={closeModal} className="w-full h-12 bg-teal-600 hover:bg-teal-500 text-white font-semibold">
                    Done
                  </Button>
                </div>
              )}

              {step === "error" && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="w-10 h-10 text-red-500" />
                  </div>
                  <h4 className="font-bold text-xl mb-2 text-red-600">Something went wrong</h4>
                  <p className="text-gray-600 mb-6 text-sm">{errorMsg}</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" onClick={closeModal} className="h-12">Cancel</Button>
                    <Button
                      onClick={() => { setStep("streaming"); setErrorMsg(null); startCamera(); }}
                      className="h-12 bg-teal-600 hover:bg-teal-500"
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAttendance;