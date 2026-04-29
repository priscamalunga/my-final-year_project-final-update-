


// // src/pages/Certificates.tsx
// import React, { useState, useEffect } from "react";
// import {
//   ClipboardCheck, Download, Plus, FileText, ChevronDown,
//   Search, Filter, CheckCircle2, Mail, Loader2, BadgeCheck,
//   Users, RefreshCw, Eye,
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
//   // flattened linked records
//   employeeId?: number;
//   recruitmentId?: number;
// }

// // ─── Status pill ──────────────────────────────────────────────────────────────
// const StatusPill = ({ status, emailSent }: { status: string; emailSent?: boolean }) => {
//   const map: Record<string, string> = {
//     Generated: "bg-emerald-100 text-emerald-700",
//     Pending:   "bg-amber-100  text-amber-700",
//     Sent:      "bg-blue-100   text-blue-700",
//   };
//   return (
//     <div className="flex items-center gap-1.5">
//       <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${map[status] ?? "bg-muted text-muted-foreground"}`}>
//         {status}
//       </span>
//       {emailSent && <Mail className="w-3.5 h-3.5 text-blue-500" title="Email sent" />}
//     </div>
//   );
// };

// // ─── Type icon ────────────────────────────────────────────────────────────────
// const typeIcon = (type: string) => {
//   switch (type) {
//     case "Appointment Letter": return "🎖️";
//     case "Employment Certificate": return "📋";
//     case "Leave Certificate": return "🏖️";
//     case "Contract": return "📝";
//     case "Promotion Letter": return "🏆";
//     default: return "📄";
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
//       toast({ title: "Required", description: "Select an employee and certificate type", variant: "destructive" }); return;
//     }
//     setSaving(true);
//     try {
//       const params = new URLSearchParams({
//         type: form.type,
//         generatedBy: user?.name ?? "HR",
//         ...(form.notes ? { notes: form.notes } : {}),
//       });
//       await api.post(`/certificates/for-employee/${form.employeeId}?${params}`);
//       toast({ title: "Certificate generated!", description: "Email sent to the employee." });
//       setOpen(false);
//       setForm({ employeeId: "", type: "", notes: "" });
//       onGenerated();
//     } catch (e: any) {
//       toast({ title: "Error", description: e.message, variant: "destructive" });
//     } finally { setSaving(false); }
//   };

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//       <DialogTrigger asChild>
//         <Button className="gap-2"><Plus className="w-4 h-4" /> Generate Certificate</Button>
//       </DialogTrigger>
//       <DialogContent className="max-w-md">
//         <DialogHeader><DialogTitle>Generate Certificate</DialogTitle></DialogHeader>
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
//                 {["Employment Certificate","Leave Certificate","Contract","Appointment Letter","Promotion Letter"].map(t => (
//                   <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="space-y-1.5">
//             <Label>Additional Notes</Label>
//             <Textarea rows={3} placeholder="Any extra details to include in the document…" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
//           </div>
//           <p className="text-xs text-muted-foreground">
//             An email will be sent automatically to the employee once the certificate is generated.
//           </p>
//           <Button className="w-full" onClick={submit} disabled={saving}>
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
//   const isAdmin = user?.role === "admin";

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
//       // Mock data when backend not ready
//       setCerts([
//         { certificateId: 1, type: "Appointment Letter",    recipientName: "Hélène Niyons",  recipientEmail: "h.niyons@email.com",  position: "Ticket Manager", referenceNumber: "APT-2026-0001", issueDate: "2026-03-30", status: "Generated", emailSent: true,  generatedBy: "HR" },
//         { certificateId: 2, type: "Employment Certificate", recipientName: "Marie Claire",   recipientEmail: "m.claire@email.com",  position: "HR Officer",     referenceNumber: "EMP-2026-0002", issueDate: "2026-03-28", status: "Generated", emailSent: true,  generatedBy: "HR" },
//         { certificateId: 3, type: "Leave Certificate",      recipientName: "Patrick Ntwari", recipientEmail: "p.ntwari@email.com",  position: "Driver",         referenceNumber: "LVE-2026-0003", issueDate: "2026-03-25", status: "Generated", emailSent: false, generatedBy: "HR" },
//         { certificateId: 4, type: "Appointment Letter",     recipientName: "Jean Paul",      recipientEmail: "j.paul@email.com",    position: "Accountant",     referenceNumber: "APT-2026-0004", issueDate: "2026-03-20", status: "Generated", emailSent: true,  generatedBy: "HR" },
//         { certificateId: 5, type: "Contract",               recipientName: "Claude Mugisha", recipientEmail: "c.mugisha@email.com", position: "Senior Driver",  referenceNumber: "CTR-2026-0005", issueDate: "2026-04-01", status: "Pending",   emailSent: false, generatedBy: "HR" },
//       ]);
//     } finally { setLoading(false); }
//   };

//   useEffect(() => { load(); }, []);

//   const filtered = certs.filter(c => {
//     const matchSearch = !search || (c.recipientName?.toLowerCase().includes(search.toLowerCase()) || c.referenceNumber?.toLowerCase().includes(search.toLowerCase()));
//     const matchType   = typeFilter === "all" || c.type === typeFilter;
//     return matchSearch && matchType;
//   });

//   const countType = (t: string) => certs.filter(c => c.type === t).length;

//   if (loading) return (
//     <div className="flex items-center justify-center h-96">
//       <Loader2 className="w-8 h-8 animate-spin text-primary" />
//     </div>
//   );

//   return (
//     <div className="space-y-6 animate-fade-in">

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-display font-bold text-foreground">Certificates & Documents</h1>
//           <p className="text-muted-foreground mt-1">
//             Auto-generated on hiring approval · Manual generation for existing staff
//           </p>
//         </div>
//         {isAdmin && <GenerateCertDialog employees={employees} onGenerated={load} />}
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//         <StatCard title="Total Documents"      value={certs.length}             icon={<ClipboardCheck className="w-5 h-5" />} />
//         <StatCard title="Employment Certs"     value={countType("Employment Certificate")} icon={<FileText className="w-5 h-5" />} />
//         <StatCard title="Appointment Letters"  value={countType("Appointment Letter")}     icon={<BadgeCheck className="w-5 h-5" />} />
//         <StatCard title="Emails Sent"          value={certs.filter(c => c.emailSent).length} icon={<Mail className="w-5 h-5" />} />
//       </div>

//       {/* Auto-generation notice */}
//       <div className="flex items-start gap-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4 text-sm text-blue-800 dark:text-blue-300">
//         <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
//         <div>
//           <p className="font-semibold mb-0.5">Auto-generation enabled</p>
//           <p className="text-blue-700 dark:text-blue-400">
//             Appointment letters are automatically generated and emailed when a candidate is approved in the Recruitment pipeline (Stage 3: Team Approval).
//           </p>
//         </div>
//       </div>

//       {/* Table */}
//       <Card className="border-border/50">
//         <CardHeader className="pb-3">
//           <div className="flex flex-col sm:flex-row gap-3">
//             <div className="relative flex-1">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//               <Input className="pl-9" placeholder="Search by name or reference…" value={search} onChange={e => setSearch(e.target.value)} />
//             </div>
//             <Select value={typeFilter} onValueChange={setTypeFilter}>
//               <SelectTrigger className="w-full sm:w-[220px]">
//                 <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="All Types" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Types</SelectItem>
//                 {["Employment Certificate","Leave Certificate","Contract","Appointment Letter","Promotion Letter"].map(t => (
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
//               <div className="rounded-lg border border-border/40 overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow className="bg-muted/30 hover:bg-muted/30">
//                       <TableHead>Recipient</TableHead>
//                       <TableHead>Document Type</TableHead>
//                       <TableHead className="hidden md:table-cell">Reference</TableHead>
//                       <TableHead className="hidden lg:table-cell">Position</TableHead>
//                       <TableHead className="hidden md:table-cell">Date</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {filtered.slice(0, displayed).map(cert => (
//                       <TableRow key={cert.certificateId} className="hover:bg-muted/20 transition-colors">
//                         <TableCell>
//                           <div>
//                             <p className="font-semibold text-sm text-foreground leading-tight">{cert.recipientName ?? "—"}</p>
//                             <p className="text-xs text-muted-foreground">{cert.recipientEmail}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2 text-sm">
//                             <span>{typeIcon(cert.type)}</span>
//                             <span className="font-medium text-foreground">{cert.type}</span>
//                           </div>
//                         </TableCell>
//                         <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">
//                           {cert.referenceNumber ?? "—"}
//                         </TableCell>
//                         <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
//                           {cert.position ?? "—"}
//                         </TableCell>
//                         <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
//                           {cert.issueDate ?? "—"}
//                         </TableCell>
//                         <TableCell>
//                           <StatusPill status={cert.status} emailSent={cert.emailSent} />
//                         </TableCell>
//                         <TableCell className="text-right">
//                           <Button variant="ghost" size="sm" className="gap-1 text-xs">
//                             <Download className="w-3.5 h-3.5" /> PDF
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//               {filtered.length > displayed && (
//                 <Button variant="outline" className="w-full" onClick={() => setDisplayed(n => n + 10)}>
//                   <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayed} remaining)
//                 </Button>
//               )}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <FileText className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
//               <p className="text-muted-foreground font-medium">
//                 {search || typeFilter !== "all" ? "No documents match your filters" : "No certificates generated yet"}
//               </p>
//               {!search && typeFilter === "all" && isAdmin && (
//                 <p className="text-muted-foreground/60 text-sm mt-1">
//                   Documents appear here when a candidate is hired or when you manually generate one.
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
  Users, RefreshCw, Eye, X,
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

// ─── Types ────────────────────────────────────────────────────────────────────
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

// ─── PDF Preview Dialog ──────────────────────────────────────────────────────
const PDFPreviewDialog = ({ cert, open, onClose }: { cert: Certificate | null; open: boolean; onClose: () => void }) => {
  const [downloading, setDownloading] = useState(false);
  const { toast } = useToast();

  const handleDownload = async () => {
    if (!cert) return;
    setDownloading(true);
    try {
      const response = await api.get(`/certificates/${cert.certificateId}/download`);
      const data = response.data;
      
      // Create HTML content for PDF
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>${cert.type} - ${cert.referenceNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.6; }
            .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
            .title { font-size: 24px; font-weight: bold; color: #1a56db; }
            .subtitle { color: #666; margin-top: 5px; }
            .content { margin: 30px 0; }
            .info-row { margin: 15px 0; padding: 10px; background: #f9fafb; border-left: 4px solid #1a56db; }
            .label { font-weight: bold; min-width: 150px; display: inline-block; }
            .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #666; border-top: 1px solid #ddd; padding-top: 20px; }
            .notes { margin-top: 30px; padding: 15px; background: #fef3c7; border-radius: 5px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">RITCO HRMS</div>
            <div class="subtitle">Official Certificate</div>
          </div>
          <div class="content">
            <div class="info-row">
              <div><span class="label">Document Type:</span> ${cert.type}</div>
            </div>
            <div class="info-row">
              <div><span class="label">Reference Number:</span> ${data.referenceNumber}</div>
            </div>
            <div class="info-row">
              <div><span class="label">Recipient Name:</span> ${data.recipientName}</div>
            </div>
            <div class="info-row">
              <div><span class="label">Position:</span> ${data.position || '—'}</div>
            </div>
            <div class="info-row">
              <div><span class="label">Department:</span> ${data.department || '—'}</div>
            </div>
            <div class="info-row">
              <div><span class="label">Issue Date:</span> ${data.issueDate}</div>
            </div>
            ${data.additionalNotes ? `<div class="notes"><strong>Additional Notes:</strong><br/>${data.additionalNotes}</div>` : ''}
          </div>
          <div class="footer">
            This is an official document generated by Ritco HR Management System.<br/>
            Generated on: ${new Date().toLocaleDateString()}
          </div>
        </body>
        </html>
      `;
      
      // Create blob and download
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cert.type}_${cert.referenceNumber}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({ title: "Success", description: "Document downloaded successfully" });
      onClose();
    } catch (error: any) {
      toast({ title: "Error", description: "Failed to download document", variant: "destructive" });
    } finally {
      setDownloading(false);
    }
  };

  if (!cert) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Document Preview</span>
            <Button variant="ghost" size="sm" onClick={onClose}><X className="w-4 h-4" /></Button>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="border rounded-lg p-6 bg-gray-50 max-h-[500px] overflow-y-auto">
            <div className="text-center border-b pb-4 mb-4">
              <h2 className="text-xl font-bold text-blue-600">RITCO HRMS</h2>
              <p className="text-sm text-gray-500">Official Certificate</p>
            </div>
            <div className="space-y-3">
              <div><strong>Document Type:</strong> {cert.type}</div>
              <div><strong>Reference Number:</strong> {cert.referenceNumber}</div>
              <div><strong>Recipient:</strong> {cert.recipientName}</div>
              <div><strong>Position:</strong> {cert.position || '—'}</div>
              <div><strong>Department:</strong> {cert.department || '—'}</div>
              <div><strong>Issue Date:</strong> {cert.issueDate}</div>
              {cert.additionalNotes && (
                <div className="mt-4 p-3 bg-yellow-50 rounded">
                  <strong>Additional Notes:</strong>
                  <p className="mt-1 text-sm">{cert.additionalNotes}</p>
                </div>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>Close</Button>
            <Button onClick={handleDownload} disabled={downloading}>
              {downloading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              <Download className="w-4 h-4 mr-2" />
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
  const map: Record<string, string> = {
    Generated: "bg-emerald-100 text-emerald-700",
    Pending:   "bg-amber-100 text-amber-700",
    Sent:      "bg-blue-100 text-blue-700",
  };
  return (
    <div className="flex items-center gap-1.5">
      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${map[status] ?? "bg-muted text-muted-foreground"}`}>
        {status}
      </span>
      {emailSent && <Mail className="w-3.5 h-3.5 text-blue-500" title="Email sent" />}
    </div>
  );
};

// ─── Type icon ────────────────────────────────────────────────────────────────
const typeIcon = (type: string) => {
  switch (type) {
    case "Appointment Letter": return "🎖️";
    case "Employment Certificate": return "📋";
    case "Leave Certificate": return "🏖️";
    case "Contract": return "📝";
    case "Promotion Letter": return "🏆";
    default: return "📄";
  }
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
      const params = new URLSearchParams({
        type: form.type,
        generatedBy: user?.name ?? "HR System",
      });
      if (form.notes) params.append("notes", form.notes);
      
      await api.post(`/certificates/for-employee/${form.employeeId}?${params.toString()}`);
      toast({ title: "Certificate generated!", description: "Email has been sent to the employee." });
      setOpen(false);
      setForm({ employeeId: "", type: "", notes: "" });
      onGenerated();
    } catch (e: any) {
      console.error("Generation error:", e);
      toast({ 
        title: "Error", 
        description: e.response?.data?.message || e.message || "Failed to generate certificate", 
        variant: "destructive" 
      });
    } finally { 
      setSaving(false); 
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2"><Plus className="w-4 h-4" /> Generate Certificate</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader><DialogTitle>Generate Certificate</DialogTitle></DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="space-y-1.5">
            <Label>Employee *</Label>
            <Select value={form.employeeId} onValueChange={v => setForm(f => ({ ...f, employeeId: v }))}>
              <SelectTrigger><SelectValue placeholder="Select employee…" /></SelectTrigger>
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
            <Label>Certificate Type *</Label>
            <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
              <SelectTrigger><SelectValue placeholder="Select type…" /></SelectTrigger>
              <SelectContent>
                {["Employment Certificate","Leave Certificate","Contract","Appointment Letter","Promotion Letter"].map(t => (
                  <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Additional Notes</Label>
            <Textarea rows={3} placeholder="Any extra details to include in the document…" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
          </div>
          <p className="text-xs text-muted-foreground">
            An email will be sent automatically to the employee once the certificate is generated.
          </p>
          <Button className="w-full" onClick={submit} disabled={saving}>
            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            Generate & Send Email
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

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
    } catch (error: any) {
      console.error("Failed to load certificates:", error);
      toast({ title: "Error", description: "Failed to load certificates", variant: "destructive" });
      // Fallback to empty arrays
      setCerts([]);
      setEmployees([]);
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { 
    load(); 
  }, []);

  const handlePreview = (cert: Certificate) => {
    setPreviewCert(cert);
    setPreviewOpen(true);
  };

  const filtered = certs.filter(c => {
    const matchSearch = !search || 
      (c.recipientName?.toLowerCase().includes(search.toLowerCase())) || 
      (c.referenceNumber?.toLowerCase().includes(search.toLowerCase()));
    const matchType = typeFilter === "all" || c.type === typeFilter;
    return matchSearch && matchType;
  });

  const countType = (t: string) => certs.filter(c => c.type === t).length;

  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <Loader2 className="w-8 h-8 animate-spin text-primary" />
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* PDF Preview Dialog */}
      <PDFPreviewDialog cert={previewCert} open={previewOpen} onClose={() => setPreviewOpen(false)} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Certificates & Documents</h1>
          <p className="text-muted-foreground mt-1">
            Auto-generated on hiring approval · Manual generation for existing staff
          </p>
        </div>
        {isAdmin && <GenerateCertDialog employees={employees} onGenerated={load} />}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard title="Total Documents"      value={certs.length}             icon={<ClipboardCheck className="w-5 h-5" />} />
        <StatCard title="Employment Certs"     value={countType("Employment Certificate")} icon={<FileText className="w-5 h-5" />} />
        <StatCard title="Appointment Letters"  value={countType("Appointment Letter")}     icon={<BadgeCheck className="w-5 h-5" />} />
        <StatCard title="Emails Sent"          value={certs.filter(c => c.emailSent).length} icon={<Mail className="w-5 h-5" />} />
      </div>

      {/* Auto-generation notice */}
      <div className="flex items-start gap-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4 text-sm text-blue-800 dark:text-blue-300">
        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold mb-0.5">Auto-generation enabled</p>
          <p className="text-blue-700 dark:text-blue-400">
            Appointment letters are automatically generated and emailed when a candidate is approved in the Recruitment pipeline.
          </p>
        </div>
      </div>

      {/* Table */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search by name or reference…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {["Employment Certificate","Leave Certificate","Contract","Appointment Letter","Promotion Letter"].map(t => (
                  <SelectItem key={t} value={t}>{typeIcon(t)} {t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={load} title="Refresh">
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {filtered.length > 0 ? (
            <div className="space-y-4">
              <div className="rounded-lg border border-border/40 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30 hover:bg-muted/30">
                      <TableHead>Recipient</TableHead>
                      <TableHead>Document Type</TableHead>
                      <TableHead className="hidden md:table-cell">Reference</TableHead>
                      <TableHead className="hidden lg:table-cell">Position</TableHead>
                      <TableHead className="hidden md:table-cell">Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.slice(0, displayed).map(cert => (
                      <TableRow key={cert.certificateId} className="hover:bg-muted/20 transition-colors">
                        <TableCell>
                          <div>
                            <p className="font-semibold text-sm text-foreground leading-tight">{cert.recipientName ?? "—"}</p>
                            <p className="text-xs text-muted-foreground">{cert.recipientEmail}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm">
                            <span>{typeIcon(cert.type)}</span>
                            <span className="font-medium text-foreground">{cert.type}</span>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">
                          {cert.referenceNumber ?? "—"}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                          {cert.position ?? "—"}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                          {cert.issueDate ?? "—"}
                        </TableCell>
                        <TableCell>
                          <StatusPill status={cert.status} emailSent={cert.emailSent} />
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="gap-1 text-xs"
                              onClick={() => handlePreview(cert)}
                            >
                              <Eye className="w-3.5 h-3.5" /> Preview
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="gap-1 text-xs"
                              onClick={() => handlePreview(cert)}
                            >
                              <Download className="w-3.5 h-3.5" /> PDF
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filtered.length > displayed && (
                <Button variant="outline" className="w-full" onClick={() => setDisplayed(n => n + 10)}>
                  <ChevronDown className="w-4 h-4 mr-2" /> Load More ({filtered.length - displayed} remaining)
                </Button>
              )}
            </div>
          ) : (
            <div className="text-center py-16">
              <FileText className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">
                {search || typeFilter !== "all" ? "No documents match your filters" : "No certificates generated yet"}
              </p>
              {!search && typeFilter === "all" && isAdmin && (
                <p className="text-muted-foreground/60 text-sm mt-1">
                  Click "Generate Certificate" to create your first document.
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Certificates;