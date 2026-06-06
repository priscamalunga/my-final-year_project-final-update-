// // src/pages/Certificates.tsx
// import React, { useState, useEffect, useRef } from "react";
// import {
//   ClipboardCheck, Download, Plus, FileText, ChevronDown,
//   Search, Filter, CheckCircle2, Mail, Loader2, BadgeCheck,
//   RefreshCw, Eye, X,
// } from "lucide-react";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import StatCard from "@/components/StatCard";
// import { useAuth } from "@/contexts/AuthContext";
// import { useToast } from "@/hooks/use-toast";
// import api from "@/services/api";
// import employeeService, { Employee } from "@/services/employeeService";

// // ─── Types ────────────────────────────────────────────────────────────────────
// interface Certificate {
//   certificateId: number;
//   type: string;
//   recipientName?: string;
//   recipientEmail?: string;
//   position?: string;
//   department?: string;
//   branch?: string;
//   referenceNumber?: string;
//   issueDate?: string;
//   status: string;
//   emailSent?: boolean;
//   generatedBy?: string;
//   additionalNotes?: string;
//   employeeId?: number;
//   recruitmentId?: number;
// }

// // ─── Certificate Visual Template ─────────────────────────────────────────────
// const CertificateTemplate = ({ cert }: { cert: Certificate }) => {
//   const typeLabel: Record<string, string> = {
//     "Appointment Letter":     "OF APPOINTMENT",
//     "Employment Certificate": "OF EMPLOYMENT",
//     "Leave Certificate":      "OF LEAVE",
//     "Contract":               "OF CONTRACT",
//     "Promotion Letter":       "OF PROMOTION",
//   };
//   const sub = typeLabel[cert.type] ?? "OF RECOGNITION";

//   return (
//     <div
//       style={{
//         position: "relative",
//         width: "100%",
//         maxWidth: 680,
//         margin: "0 auto",
//         aspectRatio: "1.414 / 1",
//         background: "linear-gradient(135deg, #faf9f6 0%, #f5f0e8 50%, #faf9f6 100%)",
//         borderRadius: 16,
//         overflow: "hidden",
//         boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
//         fontFamily: "'Georgia', serif",
//       }}
//     >
//       {/* Teal top & bottom accent bars */}
//       <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, background: "linear-gradient(90deg, #0c9488, #0f766e, #0c9488)" }} />
//       <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 10, background: "linear-gradient(90deg, #0c9488, #0f766e, #0c9488)" }} />

//       {/* Decorative corner flowers — top-left */}
//       <svg style={{ position: "absolute", top: 0, left: 0, width: 160, height: 160, opacity: 0.22 }} viewBox="0 0 160 160">
//         <circle cx="20" cy="20" r="38" fill="#b7a060" />
//         <circle cx="60" cy="10" r="28" fill="#c8b47a" />
//         <circle cx="10" cy="60" r="28" fill="#c8b47a" />
//         <circle cx="38" cy="50" r="22" fill="#d4c08a" />
//         <circle cx="70" cy="38" r="18" fill="#e0cc98" />
//         {/* leaves */}
//         <ellipse cx="90" cy="20" rx="22" ry="9" fill="#8aad8a" transform="rotate(-30 90 20)" />
//         <ellipse cx="20" cy="90" rx="22" ry="9" fill="#8aad8a" transform="rotate(60 20 90)" />
//         <ellipse cx="55" cy="65" rx="18" ry="7" fill="#7a9e7a" transform="rotate(15 55 65)" />
//       </svg>

//       {/* Decorative corner flowers — top-right */}
//       <svg style={{ position: "absolute", top: 0, right: 0, width: 160, height: 160, opacity: 0.22, transform: "scaleX(-1)" }} viewBox="0 0 160 160">
//         <circle cx="20" cy="20" r="38" fill="#b7a060" />
//         <circle cx="60" cy="10" r="28" fill="#c8b47a" />
//         <circle cx="10" cy="60" r="28" fill="#c8b47a" />
//         <circle cx="38" cy="50" r="22" fill="#d4c08a" />
//         <circle cx="70" cy="38" r="18" fill="#e0cc98" />
//         <ellipse cx="90" cy="20" rx="22" ry="9" fill="#8aad8a" transform="rotate(-30 90 20)" />
//         <ellipse cx="20" cy="90" rx="22" ry="9" fill="#8aad8a" transform="rotate(60 20 90)" />
//         <ellipse cx="55" cy="65" rx="18" ry="7" fill="#7a9e7a" transform="rotate(15 55 65)" />
//       </svg>

//       {/* Decorative corner flowers — bottom-right */}
//       <svg style={{ position: "absolute", bottom: 0, right: 0, width: 140, height: 140, opacity: 0.18, transform: "scale(-1,-1)" }} viewBox="0 0 160 160">
//         <circle cx="20" cy="20" r="38" fill="#b7a060" />
//         <circle cx="60" cy="10" r="28" fill="#c8b47a" />
//         <circle cx="10" cy="60" r="28" fill="#c8b47a" />
//         <circle cx="38" cy="50" r="22" fill="#d4c08a" />
//         <ellipse cx="90" cy="20" rx="22" ry="9" fill="#8aad8a" transform="rotate(-30 90 20)" />
//         <ellipse cx="20" cy="90" rx="22" ry="9" fill="#8aad8a" transform="rotate(60 20 90)" />
//       </svg>

//       {/* Gold ribbon left */}
//       <svg style={{ position: "absolute", left: 0, top: "30%", width: 50, height: 120, opacity: 0.55 }} viewBox="0 0 50 120">
//         <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke="#c8a840" strokeWidth="18" fill="none" strokeLinecap="round" />
//         <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke="#e8c860" strokeWidth="8" fill="none" strokeLinecap="round" />
//       </svg>

//       {/* Gold ribbon right */}
//       <svg style={{ position: "absolute", right: 0, top: "25%", width: 50, height: 120, opacity: 0.55, transform: "scaleX(-1)" }} viewBox="0 0 50 120">
//         <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke="#c8a840" strokeWidth="18" fill="none" strokeLinecap="round" />
//         <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke="#e8c860" strokeWidth="8" fill="none" strokeLinecap="round" />
//       </svg>

//       {/* Inner rounded border */}
//       <div style={{
//         position: "absolute", inset: 20,
//         border: "1.5px solid rgba(180,155,90,0.45)",
//         borderRadius: 10,
//         pointerEvents: "none",
//       }} />

//       {/* Content */}
//       <div style={{
//         position: "absolute", inset: 0,
//         display: "flex", flexDirection: "column",
//         alignItems: "center", justifyContent: "center",
//         padding: "28px 80px",
//         textAlign: "center",
//         gap: 0,
//       }}>
//         {/* Title */}
//         <div style={{ letterSpacing: "0.28em", fontSize: "clamp(18px,3.5vw,30px)", fontWeight: 900, color: "#1a1a1a", fontFamily: "'Georgia', serif", lineHeight: 1 }}>
//           CERTIFICATE
//         </div>
//         <div style={{ letterSpacing: "0.22em", fontSize: "clamp(10px,1.8vw,14px)", color: "#555", marginTop: 3, fontFamily: "'Georgia', serif" }}>
//           {sub}
//         </div>

//         {/* Divider */}
//         <div style={{ width: "60%", height: 1, background: "linear-gradient(90deg, transparent, #b7a060, transparent)", margin: "10px auto" }} />

//         {/* Presented to */}
//         <div style={{ fontSize: "clamp(9px,1.4vw,12px)", color: "#666", letterSpacing: "0.12em", marginBottom: 4 }}>
//           This Certificate is proudly presented to
//         </div>

//         {/* Name */}
//         <div style={{
//           fontFamily: "'Georgia', serif",
//           fontStyle: "italic",
//           fontSize: "clamp(20px,4vw,34px)",
//           fontWeight: 700,
//           color: "#111",
//           lineHeight: 1.1,
//           margin: "2px 0 6px",
//         }}>
//           {cert.recipientName || "Name Here"}
//         </div>

//         {/* Name underline */}
//         <div style={{ width: "65%", height: 1.5, background: "#1a1a1a", margin: "0 auto 8px" }} />

//         {/* Position / department */}
//         {(cert.position || cert.department) && (
//           <div style={{ fontSize: "clamp(8px,1.3vw,11px)", color: "#555", marginBottom: 6, letterSpacing: "0.05em" }}>
//             {cert.position}{cert.position && cert.department ? " · " : ""}{cert.department}
//           </div>
//         )}

//         {/* Body text */}
//         <div style={{ fontSize: "clamp(8px,1.2vw,10.5px)", color: "#444", maxWidth: 420, lineHeight: 1.55, marginBottom: 10 }}>
//           {cert.additionalNotes
//             ? cert.additionalNotes
//             : `In recognition of exemplary dedication and outstanding contribution to RITCO. This document is issued as an official record of ${cert.type.toLowerCase()}.`}
//         </div>

//         {/* Gold medal */}
//         <div style={{ margin: "4px 0 10px" }}>
//           <svg width="48" height="58" viewBox="0 0 48 58">
//             {/* Ribbon */}
//             <polygon points="24,38 14,58 24,52 34,58" fill="#c8391a" />
//             <polygon points="24,38 14,58 24,44" fill="#a02a10" />
//             {/* Medal body */}
//             <circle cx="24" cy="26" r="22" fill="url(#goldGrad)" />
//             <circle cx="24" cy="26" r="19" fill="none" stroke="#e8c84a" strokeWidth="1.5" />
//             <circle cx="24" cy="26" r="15" fill="none" stroke="#f0d860" strokeWidth="0.8" />
//             {/* Star */}
//             <text x="24" y="31" textAnchor="middle" fontSize="16" fill="#7a5500">★</text>
//             <defs>
//               <radialGradient id="goldGrad" cx="38%" cy="32%">
//                 <stop offset="0%" stopColor="#f8e878" />
//                 <stop offset="40%" stopColor="#d4a820" />
//                 <stop offset="100%" stopColor="#9a6800" />
//               </radialGradient>
//             </defs>
//           </svg>
//         </div>

//         {/* Signature / Date row */}
//         <div style={{ display: "flex", width: "80%", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
//           <div style={{ flex: 1, textAlign: "center" }}>
//             <div style={{ borderTop: "1.5px solid #555", paddingTop: 4, fontSize: "clamp(7px,1.1vw,10px)", color: "#444", letterSpacing: "0.1em", fontWeight: 600 }}>
//               AUTHORIZED SIGNATURE
//             </div>
//             {cert.generatedBy && (
//               <div style={{ fontSize: "clamp(6px,1vw,9px)", color: "#888", marginTop: 2 }}>{cert.generatedBy}</div>
//             )}
//           </div>
//           <div style={{ flex: 1, textAlign: "center" }}>
//             <div style={{ borderTop: "1.5px solid #555", paddingTop: 4, fontSize: "clamp(7px,1.1vw,10px)", color: "#444", letterSpacing: "0.1em", fontWeight: 600 }}>
//               DATE ISSUED
//             </div>
//             <div style={{ fontSize: "clamp(6px,1vw,9px)", color: "#888", marginTop: 2 }}>{cert.issueDate ?? "—"}</div>
//           </div>
//         </div>

//         {/* Ref number */}
//         {cert.referenceNumber && (
//           <div style={{ marginTop: 8, fontSize: "clamp(6px,0.9vw,9px)", color: "#999", letterSpacing: "0.08em" }}>
//             REF: {cert.referenceNumber}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─── PDF Preview Dialog ───────────────────────────────────────────────────────
// const PDFPreviewDialog = ({ cert, open, onClose }: { cert: Certificate | null; open: boolean; onClose: () => void }) => {
//   const [downloading, setDownloading] = useState(false);
//   const { toast } = useToast();

//   const handleDownload = async () => {
//     if (!cert) return;
//     setDownloading(true);
//     try {
//       const htmlContent = `<!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8">
//   <title>${cert.type} - ${cert.referenceNumber}</title>
//   <style>
//     @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&display=swap');
//     * { margin:0; padding:0; box-sizing:border-box; }
//     body { background:#f5f0e8; display:flex; align-items:center; justify-content:center; min-height:100vh; font-family:Georgia,serif; }
//     .cert {
//       position:relative; width:720px; min-height:510px;
//       background:linear-gradient(135deg,#faf9f6,#f5f0e8,#faf9f6);
//       border-radius:16px; overflow:hidden; padding:40px 80px;
//       text-align:center; box-shadow:0 8px 40px rgba(0,0,0,0.2);
//     }
//     .bar-top,.bar-bot { position:absolute; left:0; right:0; height:10px; background:linear-gradient(90deg,#0c9488,#0f766e,#0c9488); }
//     .bar-top { top:0; } .bar-bot { bottom:0; }
//     .inner-border { position:absolute; inset:20px; border:1.5px solid rgba(180,155,90,0.45); border-radius:10px; }
//     h1 { letter-spacing:.28em; font-size:32px; font-weight:900; color:#1a1a1a; line-height:1; margin-top:20px; }
//     .sub { letter-spacing:.22em; font-size:14px; color:#555; margin-top:4px; }
//     .divider { width:60%; height:1px; background:linear-gradient(90deg,transparent,#b7a060,transparent); margin:14px auto; }
//     .presented { font-size:12px; color:#666; letter-spacing:.12em; margin-bottom:6px; }
//     .name { font-style:italic; font-size:38px; font-weight:700; color:#111; margin:4px 0 8px; }
//     .name-line { width:65%; height:1.5px; background:#1a1a1a; margin:0 auto 10px; }
//     .role { font-size:11px; color:#555; margin-bottom:8px; }
//     .body { font-size:11px; color:#444; max-width:420px; margin:0 auto 14px; line-height:1.6; }
//     .sig-row { display:flex; justify-content:space-between; width:80%; margin:0 auto; }
//     .sig-col { flex:1; text-align:center; }
//     .sig-line { border-top:1.5px solid #555; padding-top:5px; font-size:10px; color:#444; letter-spacing:.1em; font-weight:600; }
//     .ref { margin-top:10px; font-size:9px; color:#999; letter-spacing:.08em; }
//   </style>
// </head>
// <body>
// <div class="cert">
//   <div class="bar-top"></div>
//   <div class="bar-bot"></div>
//   <div class="inner-border"></div>
//   <h1>CERTIFICATE</h1>
//   <div class="sub">${cert.type.toUpperCase()}</div>
//   <div class="divider"></div>
//   <div class="presented">This Certificate is proudly presented to</div>
//   <div class="name">${cert.recipientName ?? "—"}</div>
//   <div class="name-line"></div>
//   ${cert.position || cert.department ? `<div class="role">${cert.position ?? ""}${cert.position && cert.department ? " · " : ""}${cert.department ?? ""}</div>` : ""}
//   <div class="body">${cert.additionalNotes || `In recognition of exemplary dedication and outstanding contribution to RITCO. This document is issued as an official record of ${cert.type.toLowerCase()}.`}</div>
//   <div class="sig-row">
//     <div class="sig-col"><div class="sig-line">AUTHORIZED SIGNATURE${cert.generatedBy ? `<br/><small style="font-weight:400;color:#888">${cert.generatedBy}</small>` : ""}</div></div>
//     <div class="sig-col"><div class="sig-line">DATE ISSUED<br/><small style="font-weight:400;color:#888">${cert.issueDate ?? "—"}</small></div></div>
//   </div>
//   ${cert.referenceNumber ? `<div class="ref">REF: ${cert.referenceNumber}</div>` : ""}
// </div>
// </body>
// </html>`;
//       const blob = new Blob([htmlContent], { type: "text/html" });
//       const url = URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = `${cert.type}_${cert.referenceNumber ?? cert.certificateId}.html`;
//       document.body.appendChild(a);
//       a.click();
//       document.body.removeChild(a);
//       URL.revokeObjectURL(url);
//       toast({ title: "Downloaded!", description: "Open the HTML file in your browser then print → Save as PDF." });
//       onClose();
//     } catch {
//       toast({ title: "Error", description: "Failed to download document", variant: "destructive" });
//     } finally {
//       setDownloading(false);
//     }
//   };

//   if (!cert) return null;

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle className="flex items-center justify-between">
//             <span className="font-bold text-gray-900">Certificate Preview</span>
//           </DialogTitle>
//         </DialogHeader>
//         <div className="space-y-4">
//           <CertificateTemplate cert={cert} />
//           <div className="flex justify-end gap-2 pt-2">
//             <Button variant="outline" onClick={onClose}>Close</Button>
//             <Button
//               onClick={handleDownload}
//               disabled={downloading}
//               style={{ background: "#0c9488", color: "#fff" }}
//             >
//               {downloading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
//               <Download className="w-4 h-4 mr-2" />
//               Download
//             </Button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Status pill ──────────────────────────────────────────────────────────────
// const StatusPill = ({ status, emailSent }: { status: string; emailSent?: boolean }) => {
//   const map: Record<string, string> = {
//     Generated: "bg-teal-100 text-teal-700",
//     Pending:   "bg-amber-100 text-amber-700",
//     Sent:      "bg-sky-100 text-sky-700",
//   };
//   return (
//     <div className="flex items-center gap-1.5">
//       <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${map[status] ?? "bg-muted text-muted-foreground"}`}>
//         {status}
//       </span>
//       {emailSent && <Mail className="w-3.5 h-3.5 text-teal-500" title="Email sent" />}
//     </div>
//   );
// };

// // ─── Type icon ────────────────────────────────────────────────────────────────
// const typeIcon = (type: string) => {
//   switch (type) {
//     case "Appointment Letter":     return "🎖️";
//     case "Employment Certificate": return "📋";
//     case "Leave Certificate":      return "🏖️";
//     case "Contract":               return "📝";
//     case "Promotion Letter":       return "🏆";
//     default:                       return "📄";
//   }
// };

// // ─── Generate certificate dialog ──────────────────────────────────────────────
// const GenerateCertDialog = ({ employees, onGenerated }: {
//   employees: Employee[];
//   onGenerated: () => void;
// }) => {
//   const { user } = useAuth();
//   const { toast } = useToast();
//   const [open, setOpen] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [form, setForm] = useState({ employeeId: "", type: "", notes: "" });

//   const submit = async () => {
//     if (!form.employeeId || !form.type) {
//       toast({ title: "Required", description: "Select an employee and certificate type", variant: "destructive" });
//       return;
//     }
//     setSaving(true);
//     try {
//       const params = new URLSearchParams({ type: form.type, generatedBy: user?.name ?? "HR System" });
//       if (form.notes) params.append("notes", form.notes);
//       await api.post(`/certificates/for-employee/${form.employeeId}?${params.toString()}`);
//       toast({ title: "Certificate generated!", description: "Email has been sent to the employee." });
//       setOpen(false);
//       setForm({ employeeId: "", type: "", notes: "" });
//       onGenerated();
//     } catch (e: any) {
//       toast({ title: "Error", description: e.response?.data?.message || e.message || "Failed to generate certificate", variant: "destructive" });
//     } finally {
//       setSaving(false);
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button className="gap-2" style={{ background: "#0c9488", color: "#fff" }}>
//           <Plus className="w-4 h-4" /> Generate Certificate
//         </Button>
//       </DialogTrigger>
//       <DialogContent className="max-w-md">
//         <DialogHeader><DialogTitle className="font-bold">Generate Certificate</DialogTitle></DialogHeader>
//         <div className="space-y-4 pt-2">
//           <div className="space-y-1.5">
//             <Label>Employee *</Label>
//             <Select value={form.employeeId} onValueChange={v => setForm(f => ({ ...f, employeeId: v }))}>
//               <SelectTrigger><SelectValue placeholder="Select employee…" /></SelectTrigger>
//               <SelectContent>
//                 {employees.map(e => (
//                   <SelectItem key={e.employeeId} value={String(e.employeeId)}>
//                     {e.firstName} {e.lastName} — {e.jobTitle ?? e.department}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="space-y-1.5">
//             <Label>Certificate Type *</Label>
//             <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
//               <SelectTrigger><SelectValue placeholder="Select type…" /></SelectTrigger>
//               <SelectContent>
//                 {["Employment Certificate", "Leave Certificate", "Contract", "Appointment Letter", "Promotion Letter"].map(t => (
//                   <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="space-y-1.5">
//             <Label>Additional Notes</Label>
//             <Textarea rows={3} placeholder="Any extra details to include…" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
//           </div>
//           <p className="text-xs text-muted-foreground">
//             An email will be sent automatically to the employee once the certificate is generated.
//           </p>
//           <Button className="w-full font-semibold" style={{ background: "#0c9488", color: "#fff" }} onClick={submit} disabled={saving}>
//             {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
//             Generate & Send Email
//           </Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// // ─── Main page ────────────────────────────────────────────────────────────────
// const Certificates = () => {
//   const { user } = useAuth();
//   const { toast } = useToast();
//   const [certs, setCerts] = useState<Certificate[]>([]);
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [typeFilter, setTypeFilter] = useState("all");
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [displayed, setDisplayed] = useState(10);
//   const [previewCert, setPreviewCert] = useState<Certificate | null>(null);
//   const [previewOpen, setPreviewOpen] = useState(false);

//   const isAdmin = user?.role === "admin" || user?.roles?.includes("ADMIN") || user?.roles?.includes("HR");

//   const load = async () => {
//     setLoading(true);
//     try {
//       const [c, e] = await Promise.all([
//         api.get("/certificates").then(r => r.data),
//         employeeService.getAllEmployees(),
//       ]);
//       setCerts(Array.isArray(c) ? c : []);
//       setEmployees(e);
//     } catch {
//       setCerts([]);
//       setEmployees([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { load(); }, []);

//   const handlePreview = (cert: Certificate) => { setPreviewCert(cert); setPreviewOpen(true); };

//   const filtered = certs.filter(c => {
//     const matchSearch = !search ||
//       c.recipientName?.toLowerCase().includes(search.toLowerCase()) ||
//       c.referenceNumber?.toLowerCase().includes(search.toLowerCase());
//     const matchType = typeFilter === "all" || c.type === typeFilter;
//     return matchSearch && matchType;
//   });

//   const countType = (t: string) => certs.filter(c => c.type === t).length;

//   if (loading) return (
//     <div className="flex items-center justify-center h-96">
//       <Loader2 className="w-8 h-8 animate-spin" style={{ color: "#0c9488" }} />
//     </div>
//   );

//   return (
//     <div className="space-y-6 animate-fade-in">
//       <PDFPreviewDialog cert={previewCert} open={previewOpen} onClose={() => setPreviewOpen(false)} />

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-black text-gray-900 tracking-tight">Certificates & Documents</h1>
//           <p className="text-gray-500 mt-1 text-sm">
//             Auto-generated on hiring approval · Manual generation for existing staff
//           </p>
//         </div>
//         {isAdmin && <GenerateCertDialog employees={employees} onGenerated={load} />}
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         <StatCard title="Total Documents"     value={certs.length}                                icon={<ClipboardCheck className="w-5 h-5" />} />
//         <StatCard title="Employment Certs"    value={countType("Employment Certificate")}         icon={<FileText className="w-5 h-5" />} />
//         <StatCard title="Appointment Letters" value={countType("Appointment Letter")}             icon={<BadgeCheck className="w-5 h-5" />} />
//         <StatCard title="Emails Sent"         value={certs.filter(c => c.emailSent).length}      icon={<Mail className="w-5 h-5" />} />
//       </div>

//       {/* Auto-generation notice */}
//       <div className="flex items-start gap-3 rounded-xl p-4 text-sm" style={{ background: "#f0fdfa", border: "1px solid #99f6e4", color: "#134e4a" }}>
//         <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#0c9488" }} />
//         <div>
//           <p className="font-semibold mb-0.5">Auto-generation enabled</p>
//           <p style={{ color: "#0f766e" }}>
//             Appointment letters are automatically generated and emailed when a candidate is approved in the Recruitment pipeline.
//           </p>
//         </div>
//       </div>

//       {/* Table */}
//       <Card className="border-gray-200">
//         <CardHeader className="pb-3">
//           <div className="flex flex-col sm:flex-row gap-3">
//             <div className="relative flex-1">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//               <Input className="pl-9" placeholder="Search by name or reference…" value={search} onChange={e => setSearch(e.target.value)} />
//             </div>
//             <Select value={typeFilter} onValueChange={setTypeFilter}>
//               <SelectTrigger className="w-full sm:w-[220px]">
//                 <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="All Types" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Types</SelectItem>
//                 {["Employment Certificate", "Leave Certificate", "Contract", "Appointment Letter", "Promotion Letter"].map(t => (
//                   <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//             <Button variant="outline" size="icon" onClick={load} title="Refresh">
//               <RefreshCw className="w-4 h-4" />
//             </Button>
//           </div>
//         </CardHeader>
//         <CardContent>
//           {filtered.length > 0 ? (
//             <div className="space-y-4">
//               <div className="rounded-xl border border-gray-100 overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-gray-50 hover:bg-gray-50">
//                       <TableHead className="font-bold text-gray-600">Recipient</TableHead>
//                       <TableHead className="font-bold text-gray-600">Document Type</TableHead>
//                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Reference</TableHead>
//                       <TableHead className="hidden lg:table-cell font-bold text-gray-600">Position</TableHead>
//                       <TableHead className="hidden md:table-cell font-bold text-gray-600">Date</TableHead>
//                       <TableHead className="font-bold text-gray-600">Status</TableHead>
//                       <TableHead className="text-right font-bold text-gray-600">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filtered.slice(0, displayed).map(cert => (
//                       <TableRow key={cert.certificateId} className="hover:bg-gray-50 border-gray-100">
//                         <TableCell>
//                           <div>
//                             <p className="font-bold text-sm text-gray-900 leading-tight">{cert.recipientName ?? "—"}</p>
//                             <p className="text-xs text-gray-400">{cert.recipientEmail}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2 text-sm">
//                             <span>{typeIcon(cert.type)}</span>
//                             <span className="font-medium text-gray-800">{cert.type}</span>
//                           </div>
//                         </TableCell>
//                         <TableCell className="hidden md:table-cell font-mono text-xs text-gray-400">
//                           {cert.referenceNumber ?? "—"}
//                         </TableCell>
//                         <TableCell className="hidden lg:table-cell text-sm text-gray-500">
//                           {cert.position ?? "—"}
//                         </TableCell>
//                         <TableCell className="hidden md:table-cell text-sm text-gray-400">
//                           {cert.issueDate ?? "—"}
//                         </TableCell>
//                         <TableCell>
//                           <StatusPill status={cert.status} emailSent={cert.emailSent} />
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <div className="flex justify-end gap-1">
//                             <Button
//                               variant="ghost" size="sm" className="gap-1 text-xs text-gray-600 hover:text-gray-900"
//                               onClick={() => handlePreview(cert)}
//                             >
//                               <Eye className="w-3.5 h-3.5" /> Preview
//                             </Button>
//                             <Button
//                               variant="ghost" size="sm" className="gap-1 text-xs"
//                               style={{ color: "#0c9488" }}
//                               onClick={() => handlePreview(cert)}
//                             >
//                               <Download className="w-3.5 h-3.5" /> PDF
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//               {filtered.length > displayed && (
//                 <Button variant="outline" className="w-full border-gray-200 text-gray-600" onClick={() => setDisplayed(n => n + 10)}>
//                   <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayed} remaining)
//                 </Button>
//               )}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <FileText className="w-10 h-10 mx-auto mb-3" style={{ color: "#d1d5db" }} />
//               <p className="text-gray-500 font-medium">
//                 {search || typeFilter !== "all" ? "No documents match your filters" : "No certificates generated yet"}
//               </p>
//               {!search && typeFilter === "all" && isAdmin && (
//                 <p className="text-gray-400 text-sm mt-1">
//                   Click "Generate Certificate" to create your first document.
//                 </p>
//               )}
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default Certificates;


// src/pages/Certificates.tsx
import React, { useState, useEffect } from "react";
import {
  ClipboardCheck, Download, Plus, FileText, ChevronDown,
  Search, Filter, CheckCircle2, Mail, Loader2, BadgeCheck,
  RefreshCw, Eye, Hash,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatCard from "@/components/StatCard";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import api from "@/services/api";
import employeeService, { Employee } from "@/services/employeeService";

// ─── Design tokens ─────────────────────────────────────────────────────────────
const DARK_BLUE  = "#0f2d5e";
const MID_BLUE   = "#1a56a0";
const ACCENT     = "#2563eb";
const LIGHT_BLUE = "#dbeafe";
const PALE_BLUE  = "#f0f6ff";

const PRIMARY_GRADIENT = `linear-gradient(135deg, ${DARK_BLUE}, ${MID_BLUE})`;
const PRIMARY_BTN: React.CSSProperties = { background: PRIMARY_GRADIENT, color: "#fff", border: "none" };

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Certificate {
  certificateId: number;
  type: string;
  recipientName?: string;
  recipientEmail?: string;
  position?: string;
  department?: string;
  branch?: string;
  referenceNumber?: string;
  issueDate?: string;
  status: string;
  emailSent?: boolean;
  generatedBy?: string;
  additionalNotes?: string;
  employeeId?: number;
  recruitmentId?: number;
}

// ─── Certificate Visual Template (dark-blue theme) ────────────────────────────
const CertificateTemplate = ({ cert }: { cert: Certificate }) => {
  const typeLabel: Record<string, string> = {
    "Appointment Letter":     "OF APPOINTMENT",
    "Employment Certificate": "OF EMPLOYMENT",
    "Leave Certificate":      "OF LEAVE",
    "Contract":               "OF CONTRACT",
    "Promotion Letter":       "OF PROMOTION",
  };
  const sub = typeLabel[cert.type] ?? "OF RECOGNITION";

  return (
    <div style={{
      position: "relative",
      width: "100%",
      maxWidth: 680,
      margin: "0 auto",
      aspectRatio: "1.414 / 1",
      background: "linear-gradient(135deg, #faf9f6 0%, #f0f6ff 50%, #faf9f6 100%)",
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 8px 40px rgba(15,45,94,0.22)",
      fontFamily: "'Georgia', serif",
    }}>
      {/* Dark blue top & bottom accent bars */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, background: PRIMARY_GRADIENT }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 10, background: PRIMARY_GRADIENT }} />

      {/* Corner decorations — top-left */}
      <svg style={{ position: "absolute", top: 0, left: 0, width: 160, height: 160, opacity: 0.18 }} viewBox="0 0 160 160">
        <circle cx="20" cy="20" r="38" fill={DARK_BLUE} />
        <circle cx="60" cy="10" r="28" fill={MID_BLUE} />
        <circle cx="10" cy="60" r="28" fill={MID_BLUE} />
        <circle cx="38" cy="50" r="22" fill={ACCENT} />
        <circle cx="70" cy="38" r="18" fill="#93c5fd" />
        <ellipse cx="90" cy="20" rx="22" ry="9" fill="#60a5fa" transform="rotate(-30 90 20)" />
        <ellipse cx="20" cy="90" rx="22" ry="9" fill="#60a5fa" transform="rotate(60 20 90)" />
        <ellipse cx="55" cy="65" rx="18" ry="7" fill="#3b82f6" transform="rotate(15 55 65)" />
      </svg>

      {/* Corner decorations — top-right */}
      <svg style={{ position: "absolute", top: 0, right: 0, width: 160, height: 160, opacity: 0.18, transform: "scaleX(-1)" }} viewBox="0 0 160 160">
        <circle cx="20" cy="20" r="38" fill={DARK_BLUE} />
        <circle cx="60" cy="10" r="28" fill={MID_BLUE} />
        <circle cx="10" cy="60" r="28" fill={MID_BLUE} />
        <circle cx="38" cy="50" r="22" fill={ACCENT} />
        <circle cx="70" cy="38" r="18" fill="#93c5fd" />
        <ellipse cx="90" cy="20" rx="22" ry="9" fill="#60a5fa" transform="rotate(-30 90 20)" />
        <ellipse cx="20" cy="90" rx="22" ry="9" fill="#60a5fa" transform="rotate(60 20 90)" />
        <ellipse cx="55" cy="65" rx="18" ry="7" fill="#3b82f6" transform="rotate(15 55 65)" />
      </svg>

      {/* Corner decorations — bottom-right */}
      <svg style={{ position: "absolute", bottom: 0, right: 0, width: 140, height: 140, opacity: 0.14, transform: "scale(-1,-1)" }} viewBox="0 0 160 160">
        <circle cx="20" cy="20" r="38" fill={DARK_BLUE} />
        <circle cx="60" cy="10" r="28" fill={MID_BLUE} />
        <circle cx="10" cy="60" r="28" fill={MID_BLUE} />
        <circle cx="38" cy="50" r="22" fill={ACCENT} />
        <ellipse cx="90" cy="20" rx="22" ry="9" fill="#60a5fa" transform="rotate(-30 90 20)" />
        <ellipse cx="20" cy="90" rx="22" ry="9" fill="#60a5fa" transform="rotate(60 20 90)" />
      </svg>

      {/* Side ribbon — left */}
      <svg style={{ position: "absolute", left: 0, top: "28%", width: 50, height: 120, opacity: 0.45 }} viewBox="0 0 50 120">
        <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke={DARK_BLUE} strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke={LIGHT_BLUE} strokeWidth="7" fill="none" strokeLinecap="round" />
      </svg>

      {/* Side ribbon — right */}
      <svg style={{ position: "absolute", right: 0, top: "24%", width: 50, height: 120, opacity: 0.45, transform: "scaleX(-1)" }} viewBox="0 0 50 120">
        <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke={DARK_BLUE} strokeWidth="18" fill="none" strokeLinecap="round" />
        <path d="M0,0 Q30,30 0,60 Q30,90 0,120" stroke={LIGHT_BLUE} strokeWidth="7" fill="none" strokeLinecap="round" />
      </svg>

      {/* Inner border */}
      <div style={{
        position: "absolute", inset: 20,
        border: `1.5px solid rgba(26,86,160,0.30)`,
        borderRadius: 10,
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "28px 80px",
        textAlign: "center",
        gap: 0,
      }}>
        {/* Title */}
        <div style={{ letterSpacing: "0.28em", fontSize: "clamp(18px,3.5vw,30px)", fontWeight: 900, color: DARK_BLUE, fontFamily: "'Georgia', serif", lineHeight: 1 }}>
          CERTIFICATE
        </div>
        <div style={{ letterSpacing: "0.22em", fontSize: "clamp(10px,1.8vw,14px)", color: MID_BLUE, marginTop: 3, fontFamily: "'Georgia', serif" }}>
          {sub}
        </div>

        {/* Divider */}
        <div style={{ width: "60%", height: 1, background: `linear-gradient(90deg, transparent, ${MID_BLUE}, transparent)`, margin: "10px auto" }} />

        {/* Presented to */}
        <div style={{ fontSize: "clamp(9px,1.4vw,12px)", color: "#555", letterSpacing: "0.12em", marginBottom: 4 }}>
          This Certificate is proudly presented to
        </div>

        {/* Name */}
        <div style={{
          fontFamily: "'Georgia', serif",
          fontStyle: "italic",
          fontSize: "clamp(20px,4vw,34px)",
          fontWeight: 700,
          color: DARK_BLUE,
          lineHeight: 1.1,
          margin: "2px 0 6px",
        }}>
          {cert.recipientName || "Name Here"}
        </div>

        {/* Name underline */}
        <div style={{ width: "65%", height: 1.5, background: DARK_BLUE, margin: "0 auto 8px" }} />

        {/* Position / department */}
        {(cert.position || cert.department) && (
          <div style={{ fontSize: "clamp(8px,1.3vw,11px)", color: MID_BLUE, marginBottom: 6, letterSpacing: "0.05em" }}>
            {cert.position}{cert.position && cert.department ? " · " : ""}{cert.department}
          </div>
        )}

        {/* Body text */}
        <div style={{ fontSize: "clamp(8px,1.2vw,10.5px)", color: "#444", maxWidth: 420, lineHeight: 1.55, marginBottom: 10 }}>
          {cert.additionalNotes
            ? cert.additionalNotes
            : `In recognition of exemplary dedication and outstanding contribution to RITCO. This document is issued as an official record of ${cert.type.toLowerCase()}.`}
        </div>

        {/* Medal — now in dark blue */}
        <div style={{ margin: "4px 0 10px" }}>
          <svg width="48" height="58" viewBox="0 0 48 58">
            <polygon points="24,38 14,58 24,52 34,58" fill={MID_BLUE} />
            <polygon points="24,38 14,58 24,44" fill={DARK_BLUE} />
            <circle cx="24" cy="26" r="22" fill="url(#blueGrad)" />
            <circle cx="24" cy="26" r="19" fill="none" stroke={LIGHT_BLUE} strokeWidth="1.5" />
            <circle cx="24" cy="26" r="15" fill="none" stroke="#93c5fd" strokeWidth="0.8" />
            <text x="24" y="31" textAnchor="middle" fontSize="16" fill="#fff">★</text>
            <defs>
              <radialGradient id="blueGrad" cx="38%" cy="32%">
                <stop offset="0%" stopColor={LIGHT_BLUE} />
                <stop offset="40%" stopColor={ACCENT} />
                <stop offset="100%" stopColor={DARK_BLUE} />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Signature row */}
        <div style={{ display: "flex", width: "80%", justifyContent: "space-between", alignItems: "flex-end", gap: 24 }}>
          <div style={{ flex: 1, textAlign: "center" }}>
            <div style={{ borderTop: `1.5px solid ${DARK_BLUE}`, paddingTop: 4, fontSize: "clamp(7px,1.1vw,10px)", color: DARK_BLUE, letterSpacing: "0.1em", fontWeight: 600 }}>
              AUTHORIZED SIGNATURE
            </div>
            {cert.generatedBy && (
              <div style={{ fontSize: "clamp(6px,1vw,9px)", color: MID_BLUE, marginTop: 2 }}>{cert.generatedBy}</div>
            )}
          </div>
          <div style={{ flex: 1, textAlign: "center" }}>
            <div style={{ borderTop: `1.5px solid ${DARK_BLUE}`, paddingTop: 4, fontSize: "clamp(7px,1.1vw,10px)", color: DARK_BLUE, letterSpacing: "0.1em", fontWeight: 600 }}>
              DATE ISSUED
            </div>
            <div style={{ fontSize: "clamp(6px,1vw,9px)", color: MID_BLUE, marginTop: 2 }}>{cert.issueDate ?? "—"}</div>
          </div>
        </div>

        {/* Ref */}
        {cert.referenceNumber && (
          <div style={{ marginTop: 8, fontSize: "clamp(6px,0.9vw,9px)", color: MID_BLUE, letterSpacing: "0.08em" }}>
            REF: {cert.referenceNumber}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── PDF Preview Dialog ───────────────────────────────────────────────────────
const PDFPreviewDialog = ({ cert, open, onClose }: { cert: Certificate | null; open: boolean; onClose: () => void }) => {
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  const handleDownload = async () => {
    if (!cert) return;
    setDownloading(true);
    try {
      const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${cert.type} - ${cert.referenceNumber}</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { background:#f0f6ff; display:flex; align-items:center; justify-content:center; min-height:100vh; font-family:Georgia,serif; }
    .cert {
      position:relative; width:720px; min-height:510px;
      background:linear-gradient(135deg,#faf9f6,#f0f6ff,#faf9f6);
      border-radius:16px; overflow:hidden; padding:40px 80px;
      text-align:center; box-shadow:0 8px 40px rgba(15,45,94,0.22);
    }
    .bar-top,.bar-bot { position:absolute; left:0; right:0; height:10px; background:linear-gradient(135deg,#0f2d5e,#1a56a0); }
    .bar-top { top:0; } .bar-bot { bottom:0; }
    .inner-border { position:absolute; inset:20px; border:1.5px solid rgba(26,86,160,0.30); border-radius:10px; }
    h1 { letter-spacing:.28em; font-size:32px; font-weight:900; color:#0f2d5e; line-height:1; margin-top:20px; }
    .sub { letter-spacing:.22em; font-size:14px; color:#1a56a0; margin-top:4px; }
    .divider { width:60%; height:1px; background:linear-gradient(90deg,transparent,#1a56a0,transparent); margin:14px auto; }
    .presented { font-size:12px; color:#666; letter-spacing:.12em; margin-bottom:6px; }
    .name { font-style:italic; font-size:38px; font-weight:700; color:#0f2d5e; margin:4px 0 8px; }
    .name-line { width:65%; height:1.5px; background:#0f2d5e; margin:0 auto 10px; }
    .role { font-size:11px; color:#1a56a0; margin-bottom:8px; }
    .body { font-size:11px; color:#444; max-width:420px; margin:0 auto 14px; line-height:1.6; }
    .sig-row { display:flex; justify-content:space-between; width:80%; margin:0 auto; }
    .sig-col { flex:1; text-align:center; }
    .sig-line { border-top:1.5px solid #0f2d5e; padding-top:5px; font-size:10px; color:#0f2d5e; letter-spacing:.1em; font-weight:600; }
    .ref { margin-top:10px; font-size:9px; color:#1a56a0; letter-spacing:.08em; }
  </style>
</head>
<body>
<div class="cert">
  <div class="bar-top"></div>
  <div class="bar-bot"></div>
  <div class="inner-border"></div>
  <h1>CERTIFICATE</h1>
  <div class="sub">${cert.type.toUpperCase()}</div>
  <div class="divider"></div>
  <div class="presented">This Certificate is proudly presented to</div>
  <div class="name">${cert.recipientName ?? "—"}</div>
  <div class="name-line"></div>
  ${cert.position || cert.department ? `<div class="role">${cert.position ?? ""}${cert.position && cert.department ? " · " : ""}${cert.department ?? ""}</div>` : ""}
  <div class="body">${cert.additionalNotes || `In recognition of exemplary dedication and outstanding contribution to RITCO. This document is issued as an official record of ${cert.type.toLowerCase()}.`}</div>
  <div class="sig-row">
    <div class="sig-col"><div class="sig-line">AUTHORIZED SIGNATURE${cert.generatedBy ? `<br/><small style="font-weight:400;color:#1a56a0">${cert.generatedBy}</small>` : ""}</div></div>
    <div class="sig-col"><div class="sig-line">DATE ISSUED<br/><small style="font-weight:400;color:#1a56a0">${cert.issueDate ?? "—"}</small></div></div>
  </div>
  ${cert.referenceNumber ? `<div class="ref">REF: ${cert.referenceNumber}</div>` : ""}
</div>
</body>
</html>`;
      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${cert.type}_${cert.referenceNumber ?? cert.certificateId}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: "Downloaded!", description: "Open the HTML file in your browser then print → Save as PDF." });
      onClose();
    } catch {
      toast({ title: "Error", description: "Failed to download document", variant: "destructive" });
    } finally {
      setDownloading(false);
    }
  };

  if (!cert) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: PRIMARY_GRADIENT }}>
                <FileText className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-gray-900">Certificate Preview</span>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <CertificateTemplate cert={cert} />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={onClose} className="rounded-xl">Close</Button>
            <Button
              onClick={handleDownload}
              disabled={downloading}
              className="rounded-xl gap-2 text-white"
              style={PRIMARY_BTN}
            >
              {downloading && <Loader2 className="w-4 h-4 animate-spin" />}
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Status pill ──────────────────────────────────────────────────────────────
const StatusPill = ({ status, emailSent }: { status: string; emailSent?: boolean }) => {
  const map: Record<string, React.CSSProperties> = {
    Generated: { background: PALE_BLUE, color: MID_BLUE },
    Pending:   { background: "#fef3c7", color: "#92400e" },
    Sent:      { background: "#dbeafe", color: DARK_BLUE },
  };
  const style = map[status] ?? { background: "#f1f5f9", color: "#64748b" };
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={style}>
        {status}
      </span>
      {emailSent && <Mail className="w-3.5 h-3.5" style={{ color: MID_BLUE }} title="Email sent" />}
    </div>
  );
};

// ─── Type icon ────────────────────────────────────────────────────────────────
const typeIcon = (type: string) => {
  switch (type) {
    case "Appointment Letter":     return "🎖️";
    case "Employment Certificate": return "📋";
    case "Leave Certificate":      return "🏖️";
    case "Contract":               return "📝";
    case "Promotion Letter":       return "🏆";
    default:                       return "📄";
  }
};

// ─── Type badge ───────────────────────────────────────────────────────────────
const TypeBadge = ({ type }: { type: string }) => {
  const colors: Record<string, React.CSSProperties> = {
    "Appointment Letter":     { background: PALE_BLUE,  color: DARK_BLUE },
    "Employment Certificate": { background: "#eff6ff",  color: MID_BLUE  },
    "Leave Certificate":      { background: "#fef3c7",  color: "#92400e" },
    "Contract":               { background: "#f5f3ff",  color: "#6d28d9" },
    "Promotion Letter":       { background: "#ecfdf5",  color: "#065f46" },
  };
  return (
    <div className="flex items-center gap-1.5">
      <span>{typeIcon(type)}</span>
      <span className="text-xs px-2 py-0.5 rounded-md font-semibold" style={colors[type] ?? { background: "#f1f5f9", color: "#64748b" }}>
        {type}
      </span>
    </div>
  );
};

// ─── Generate certificate dialog ──────────────────────────────────────────────
const GenerateCertDialog = ({ employees, onGenerated }: {
  employees: Employee[];
  onGenerated: () => void;
}) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ employeeId: "", type: "", notes: "" });

  const submit = async () => {
    if (!form.employeeId || !form.type) {
      toast({ title: "Required", description: "Select an employee and certificate type", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const params = new URLSearchParams({ type: form.type, generatedBy: user?.name ?? "HR System" });
      if (form.notes) params.append("notes", form.notes);
      await api.post(`/certificates/for-employee/${form.employeeId}?${params.toString()}`);
      toast({ title: "Certificate generated!", description: "Email has been sent to the employee." });
      setOpen(false);
      setForm({ employeeId: "", type: "", notes: "" });
      onGenerated();
    } catch (e: any) {
      toast({ title: "Error", description: e.response?.data?.message || e.message || "Failed to generate certificate", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-sm transition-opacity hover:opacity-90"
          style={PRIMARY_BTN}
        >
          <Plus className="w-4 h-4" />Generate Certificate
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: PRIMARY_GRADIENT }}>
                <FileText className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">Generate Certificate</span>
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Employee *</Label>
            <Select value={form.employeeId} onValueChange={v => setForm(f => ({ ...f, employeeId: v }))}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select employee…" /></SelectTrigger>
              <SelectContent>
                {employees.map(e => (
                  <SelectItem key={e.employeeId} value={String(e.employeeId)}>
                    {e.firstName} {e.lastName} — {e.jobTitle ?? e.department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Certificate Type *</Label>
            <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Select type…" /></SelectTrigger>
              <SelectContent>
                {["Employment Certificate", "Leave Certificate", "Contract", "Appointment Letter", "Promotion Letter"].map(t => (
                  <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-600">Additional Notes</Label>
            <Textarea rows={3} placeholder="Any extra details to include…" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} className="rounded-xl" />
          </div>

          {/* Info strip */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl text-xs" style={{ background: PALE_BLUE, color: MID_BLUE }}>
            <Mail className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>An email will be sent automatically to the employee once the certificate is generated.</span>
          </div>

          <button
            className="w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90 flex items-center justify-center gap-2 disabled:opacity-60"
            style={PRIMARY_BTN}
            onClick={submit}
            disabled={saving}
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            Generate & Send Email
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ─── Stat card override (dark-blue tint) ─────────────────────────────────────
const BlueStatCard = ({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) => (
  <div className="rounded-2xl border p-4 bg-white shadow-sm" style={{ borderColor: `${MID_BLUE}20` }}>
    <div className="flex items-center justify-between mb-3">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{title}</p>
      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white" style={{ background: PRIMARY_GRADIENT }}>
        {icon}
      </div>
    </div>
    <p className="text-2xl font-black" style={{ color: DARK_BLUE }}>{value}</p>
  </div>
);

// ─── Main page ────────────────────────────────────────────────────────────────
const Certificates = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [displayed, setDisplayed] = useState(10);
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const isAdmin = user?.role === "admin" || user?.roles?.includes("ADMIN") || user?.roles?.includes("HR");

  const load = async () => {
    setLoading(true);
    try {
      const [c, e] = await Promise.all([
        api.get("/certificates").then(r => r.data),
        employeeService.getAllEmployees(),
      ]);
      setCerts(Array.isArray(c) ? c : []);
      setEmployees(e);
    } catch {
      setCerts([]);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handlePreview = (cert: Certificate) => { setPreviewCert(cert); setPreviewOpen(true); };

  const filtered = certs.filter(c => {
    const matchSearch = !search ||
      c.recipientName?.toLowerCase().includes(search.toLowerCase()) ||
      c.referenceNumber?.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || c.type === typeFilter;
    return matchSearch && matchType;
  });

  const countType = (t: string) => certs.filter(c => c.type === t).length;

  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin mx-auto"
          style={{ borderColor: `${MID_BLUE} transparent transparent transparent` }} />
        <p className="text-sm text-gray-400">Loading certificates…</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <PDFPreviewDialog cert={previewCert} open={previewOpen} onClose={() => setPreviewOpen(false)} />

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm text-white shrink-0"
            style={{ background: PRIMARY_GRADIENT }}>
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900">Certificates & Documents</h1>
            <p className="text-gray-500 mt-0.5 text-sm">
              Auto-generated on hiring approval · Manual generation for existing staff
            </p>
          </div>
        </div>
        {isAdmin && <GenerateCertDialog employees={employees} onGenerated={load} />}
      </div>

      {/* ── Stats ──────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <BlueStatCard title="Total Documents"     value={certs.length}                           icon={<ClipboardCheck className="w-4 h-4" />} />
        <BlueStatCard title="Employment Certs"    value={countType("Employment Certificate")}    icon={<FileText className="w-4 h-4" />} />
        <BlueStatCard title="Appointment Letters" value={countType("Appointment Letter")}        icon={<BadgeCheck className="w-4 h-4" />} />
        <BlueStatCard title="Emails Sent"         value={certs.filter(c => c.emailSent).length} icon={<Mail className="w-4 h-4" />} />
      </div>

      {/* ── Auto-generation notice ─────────────────────────────────────────── */}
      <div className="flex items-start gap-3 rounded-xl p-4 text-sm"
        style={{ background: PALE_BLUE, border: `1px solid ${LIGHT_BLUE}`, color: DARK_BLUE }}>
        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: MID_BLUE }} />
        <div>
          <p className="font-semibold mb-0.5">Auto-generation enabled</p>
          <p style={{ color: MID_BLUE }}>
            Appointment letters are automatically generated and emailed when a candidate is approved in the Recruitment pipeline.
          </p>
        </div>
      </div>

      {/* ── Table card ─────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden" style={{ borderColor: `${MID_BLUE}15` }}>

        {/* Toolbar */}
        <div className="px-5 py-4 border-b flex flex-col sm:flex-row gap-3" style={{ borderColor: `${MID_BLUE}15`, background: PALE_BLUE }}>
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: PRIMARY_GRADIENT }}>
              <FileText className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: DARK_BLUE }}>
              All Documents
            </span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-[10px] font-bold ml-1"
              style={{ background: MID_BLUE }}>
              {filtered.length}
            </span>
          </div>

          <div className="flex flex-1 gap-3 sm:justify-end flex-wrap">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input className="pl-9 rounded-xl bg-white border-gray-200 text-sm h-9"
                placeholder="Search by name or ref…"
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[200px] rounded-xl bg-white border-gray-200 h-9 text-sm">
                <Filter className="w-3.5 h-3.5 mr-2 text-gray-400" />
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {["Employment Certificate", "Leave Certificate", "Contract", "Appointment Letter", "Promotion Letter"].map(t => (
                  <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <button onClick={load}
              className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"
              title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        {filtered.length > 0 ? (
          <div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/60 hover:bg-gray-50">
                    <TableHead className="text-xs font-bold uppercase tracking-wide text-gray-400">Recipient</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wide text-gray-400">Document Type</TableHead>
                    <TableHead className="hidden md:table-cell text-xs font-bold uppercase tracking-wide text-gray-400">
                      <div className="flex items-center gap-1"><Hash className="w-3 h-3" />Reference</div>
                    </TableHead>
                    <TableHead className="hidden lg:table-cell text-xs font-bold uppercase tracking-wide text-gray-400">Position</TableHead>
                    <TableHead className="hidden md:table-cell text-xs font-bold uppercase tracking-wide text-gray-400">Date</TableHead>
                    <TableHead className="text-xs font-bold uppercase tracking-wide text-gray-400">Status</TableHead>
                    <TableHead className="text-right text-xs font-bold uppercase tracking-wide text-gray-400">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.slice(0, displayed).map(cert => (
                    <TableRow key={cert.certificateId} className="hover:bg-blue-50/30 transition-colors border-gray-50">
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          {/* Initials avatar */}
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0"
                            style={{ background: PRIMARY_GRADIENT }}>
                            {cert.recipientName?.split(" ").map(w => w[0]).slice(0,2).join("") || "—"}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-gray-900 leading-tight">{cert.recipientName ?? "—"}</p>
                            <p className="text-xs text-gray-400">{cert.recipientEmail}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell><TypeBadge type={cert.type} /></TableCell>
                      <TableCell className="hidden md:table-cell">
                        <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-500">
                          {cert.referenceNumber ?? "—"}
                        </span>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell text-sm text-gray-500">
                        {cert.position ?? "—"}
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-gray-400">
                        {cert.issueDate ?? "—"}
                      </TableCell>
                      <TableCell><StatusPill status={cert.status} emailSent={cert.emailSent} /></TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => handlePreview(cert)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 transition-colors">
                            <Eye className="w-3.5 h-3.5" />Preview
                          </button>
                          <button
                            onClick={() => handlePreview(cert)}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-opacity hover:opacity-90"
                            style={{ background: PRIMARY_GRADIENT }}>
                            <Download className="w-3.5 h-3.5" />PDF
                          </button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filtered.length > displayed && (
              <div className="px-5 py-4 border-t" style={{ borderColor: `${MID_BLUE}10` }}>
                <button
                  onClick={() => setDisplayed(n => n + 10)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                  <ChevronDown className="w-4 h-4" />
                  Load More ({filtered.length - displayed} remaining)
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center"
              style={{ background: PALE_BLUE }}>
              <FileText className="w-6 h-6" style={{ color: MID_BLUE }} />
            </div>
            <p className="text-gray-500 font-medium">
              {search || typeFilter !== "all" ? "No documents match your filters" : "No certificates generated yet"}
            </p>
            {!search && typeFilter === "all" && isAdmin && (
              <p className="text-gray-400 text-sm mt-1">
                Click "Generate Certificate" to create your first document.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Certificates;