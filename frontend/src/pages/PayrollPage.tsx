// // // src/pages/Payroll.tsx — Clean payroll management page
// import React, { useState, useEffect } from "react";
// import {
//   Search, DollarSign, Download, ChevronLeft, ChevronRight,
//   Users, TrendingUp, CheckCircle2, Clock, Filter,
//   Loader2, Eye,
// } from "lucide-react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from "@/components/ui/select";
// import FilterBar from "@/components/FilterBar";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle,
// } from "@/components/ui/dialog";
// import employeeService, { Employee } from "@/services/employeeService";
// import { useToast } from "@/hooks/use-toast";
// import * as XLSX from "xlsx";

// const PRIMARY = 'hsl(var(--primary))';
// const BORDER  = "#e9ecef";
// const BG      = "#f8f9fa";

// const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December","13th Month"];

// type PayStatus = "Paid" | "Pending" | "Overdue";

// interface PayrollRecord {
//   employeeId: number;
//   basicSalary: number;
//   allowances: number;
//   deductions: number;
//   bonus: number;
//   grossSalary: number;
//   netSalary: number;
//   performanceScore: number;
//   status: PayStatus;
//   month: number;
//   year: number;
// }

// const getPerformanceScore = (employee: Employee) => {
//   const score = (employee as any).performanceScore ?? (employee as any).performanceRating ?? 80;
//   const num = Number(score);
//   if (!Number.isFinite(num)) return 80;
//   return Math.min(100, Math.max(50, num));
// };

// const computePayrollValues = (
//   basic: number,
//   allowances: number,
//   deductions: number,
//   performanceScore: number,
//   is13thMonth: boolean,
// ) => {
//   const bonusPercent = is13thMonth
//     ? 1
//     : performanceScore >= 90
//       ? 0.15
//       : performanceScore >= 80
//         ? 0.10
//         : performanceScore >= 70
//           ? 0.06
//           : 0.03;

//   const bonus = Math.round(basic * bonusPercent);
//   const grossSalary = basic + allowances + bonus;
//   const performanceDeduction = is13thMonth ? 0 : Math.round((100 - performanceScore) * 0.005 * basic);
//   const totalDeductions = Math.round(Math.max(0, deductions + performanceDeduction));
//   const netSalary = Math.max(0, grossSalary - totalDeductions);

//   return { bonus, grossSalary, totalDeductions, netSalary };
// };

// const StatusBadge: React.FC<{ status: PayStatus }> = ({ status }) => {
//   const map: Record<PayStatus, { bg: string; text: string; icon: React.ReactNode }> = {
//     Paid:    { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
//     Pending: { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
//     Overdue: { bg: "#ffe3e3", text: "#c92a2a", icon: <Clock className="w-3 h-3" /> },
//   };
//   const s = map[status];
//   return (
//     <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
//       {s.icon}{status}
//     </span>
//   );
// };

// const EmployeeAvatar: React.FC<{ employee: Employee }> = ({ employee }) => {
//   const src = employee.profilePicture ? (employee.profilePicture.startsWith("data:") ? employee.profilePicture : `data:image/jpeg;base64,${employee.profilePicture}`) : null;
//   return (
//     <Avatar className="w-9 h-9">
//       {src ? (
//         <>
//           <AvatarImage src={src} alt={`${employee.firstName} ${employee.lastName}`} />
//           <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #4dabf7)` }}>
//             {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
//           </AvatarFallback>
//         </>
//       ) : (
//         <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #4dabf7)` }}>
//           {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
//         </AvatarFallback>
//       )}
//     </Avatar>
//   );
// };

// const Payroll = () => {
//   const { toast } = useToast();
//   const [employees, setEmployees] = useState<Employee[]>([]);
//   const [records, setRecords]     = useState<Record<number, PayrollRecord>>({});
//   const [search, setSearch]       = useState("");
//   const [loading, setLoading]     = useState(true);
//   const [processing, setProcessing] = useState(false);
//   const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
//   const [selectedYear, setSelectedYear]   = useState(new Date().getFullYear());
//   const [viewEmployee, setViewEmployee]   = useState<Employee | null>(null);
//   const [currentPage, setCurrentPage]     = useState(1);
//   const pageSize = 10;

//   useEffect(() => {
//     (async () => {
//       try {
//         setLoading(true);
//         const emps = await employeeService.getAllEmployees();
//         setEmployees(emps);
//       } catch { /**/ }
//       finally { setLoading(false); }
//     })();
//   }, []);

//   useEffect(() => {
//     if (!employees.length) return;

//     const is13thMonth = selectedMonth === 12;
//     const init: Record<number, PayrollRecord> = {};

//     employees.forEach(e => {
//       const basic      = e.basicSalary || 0;
//       const allowances = e.allowances  || 0;
//       const deductions = e.deductions  || 0;
//       const performanceScore = getPerformanceScore(e);
//       const { bonus, grossSalary, totalDeductions, netSalary } = computePayrollValues(
//         basic,
//         allowances,
//         deductions,
//         performanceScore,
//         is13thMonth,
//       );

//       init[e.employeeId] = {
//         employeeId: e.employeeId,
//         basicSalary: basic,
//         allowances,
//         deductions: totalDeductions,
//         bonus,
//         grossSalary,
//         netSalary,
//         performanceScore,
//         status: "Pending",
//         month: selectedMonth,
//         year: selectedYear,
//       };
//     });

//     setRecords(init);
//   }, [employees, selectedMonth, selectedYear]);

//   const processPayroll = async () => {
//     setProcessing(true);
//     await new Promise(r => setTimeout(r, 1200));
//     setRecords(prev => {
//       const next = { ...prev };
//       Object.keys(next).forEach(id => { next[Number(id)] = { ...next[Number(id)], status: "Paid" }; });
//       return next;
//     });
//     toast({ title: "✅ Payroll processed!", description: `All salaries marked as Paid for ${MONTHS[selectedMonth]} ${selectedYear}.` });
//     setProcessing(false);
//   };

//   const filtered = employees
//     .filter(e => {
//       const name = `${e.firstName||""} ${e.lastName||""}`.toLowerCase();
//       const matchSearch = name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase());
//       return matchSearch;
//     })
//     .sort((a, b) => {
//       const statusOrder: Record<PayStatus, number> = { Overdue: 0, Pending: 1, Paid: 2 };
//       const aStatus = records[a.employeeId]?.status ?? "Pending";
//       const bStatus = records[b.employeeId]?.status ?? "Pending";
//       if (aStatus !== bStatus) return statusOrder[aStatus] - statusOrder[bStatus];
//       const aName = `${a.lastName || ""} ${a.firstName || ""}`.trim().toLowerCase();
//       const bName = `${b.lastName || ""} ${b.firstName || ""}`.trim().toLowerCase();
//       return aName.localeCompare(bName);
//     });

//   const totalPages  = Math.max(1, Math.ceil(filtered.length / pageSize));
//   const paginated   = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

//   useEffect(() => {
//     setCurrentPage(1);
//   }, [search]);

//   useEffect(() => {
//     setCurrentPage(prev => Math.min(prev, totalPages));
//   }, [totalPages]);

//   const totalPayroll = Object.values(records).reduce((s, r) => s + r.netSalary, 0);
//   const paidCount    = Object.values(records).filter(r => r.status === "Paid").length;
//   const pendingCount = Object.values(records).filter(r => r.status === "Pending").length;
//   const totalBasic   = Object.values(records).reduce((s, r) => s + r.basicSalary, 0);

//   const monthLabel = selectedMonth === 12 ? "13th Month" : MONTHS[selectedMonth];
//   const exportPayroll = () => {
//     const rows = filtered.map(e => {
//       const r = records[e.employeeId] as PayrollRecord | undefined;
//       return {
//         Name:       `${e.firstName} ${e.lastName}`,
//         "Job Title": e.jobTitle  || "—",
//         "Performance Score": r?.performanceScore || 0,
//         "Basic Salary (RWF)": r?.basicSalary || 0,
//         "Bonus (RWF)":       r?.bonus || 0,
//         "Gross Salary (RWF)": r?.grossSalary || 0,
//         "Deductions (RWF)":  r?.deductions || 0,
//         "Net Salary (RWF)":  r?.netSalary || 0,
//         Status: r?.status || "—",
//         Month: monthLabel,
//         Year: selectedYear,
//       };
//     });
//     const ws = XLSX.utils.json_to_sheet(rows);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Payroll");
//     XLSX.writeFile(wb, `payroll_${monthLabel.replace(/\s+/g, "_").toLowerCase()}_${selectedYear}.xlsx`);
//   };

//   if (loading) return (
//     <div className="flex items-center justify-center h-96">
//       <div className="w-8 h-8 border-4 rounded-full animate-spin" style={{ borderColor: PRIMARY, borderTopColor: "transparent" }} />
//     </div>
//   );

//   const viewRecord = viewEmployee ? records[viewEmployee.employeeId] : null;

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div>
//           <h1 className="text-2xl font-black text-gray-900">Payroll</h1>
//           <p className="text-sm text-gray-400 mt-0.5">Manage employee salaries and compensation</p>
//         </div>
//         <div className="flex gap-2 flex-wrap">
//           {/* Month selector */}
//           <div className="flex items-center gap-2">
//             <Select value={String(selectedMonth)} onValueChange={v => setSelectedMonth(Number(v))}>
//               <SelectTrigger className="w-[140px] rounded-xl border-gray-200 bg-white">
//                 <SelectValue />
//               </SelectTrigger>
//               <SelectContent>
//                 {MONTHS.map((m, i) => <SelectItem key={i} value={String(i)}>{m}</SelectItem>)}
//               </SelectContent>
//             </Select>
//             <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
//               <SelectTrigger className="w-[100px] rounded-xl border-gray-200 bg-white">
//                 <SelectValue />
//               </SelectTrigger>
//               <SelectContent>
//                 {[2023,2024,2025,2026].map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
//               </SelectContent>
//             </Select>
//           </div>

//           <button onClick={exportPayroll} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
//             <Download className="w-4 h-4" />Export
//           </button>

//           <button
//             onClick={processPayroll}
//             disabled={processing}
//             className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60"
//             style={{ background: PRIMARY }}
//           >
//             {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <DollarSign className="w-4 h-4" />}
//             Process Payroll
//           </button>
//         </div>
//       </div>

//       {/* Stat cards */}
//       {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//         {[
//           { label: "Total Payroll", value: `RWF ${Math.round(totalPayroll/1000)}K`, color: PRIMARY, bg: "#dbe4ff", icon: <DollarSign className="w-5 h-5" /> },
//           { label: "Total Bonus", value: `RWF ${Math.round(Object.values(records).reduce((sum, r) => sum + (r?.bonus || 0), 0) / 1000)}K`, color: PRIMARY, bg: "#dbe4ff", icon: <DollarSign className="w-5 h-5" /> },
//           { label: "Paid", value: paidCount, color: "#0ca678", bg: "#d3f9d8", icon: <CheckCircle2 className="w-5 h-5" /> },
//           { label: "Pending", value: pendingCount, color: "#e67700", bg: "#fff3bf", icon: <Clock className="w-5 h-5" /> },
//         ].map(s => (
//           <div key={s.label} className="bg-white rounded-2xl p-5 flex items-center gap-4" style={{ border: `1px solid ${BORDER}` }}>
//             <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: s.bg }}>
//               <span style={{ color: s.color }}>{s.icon}</span>
//             </div>
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{s.label}</p>
//               <p className="text-xl font-black text-gray-900 mt-0.5">{s.value}</p>
//             </div>
//           </div>
//         ))}
//       </div> */}

//       {/* Detail Dialog */}
//       <Dialog open={!!viewEmployee} onOpenChange={o => !o && setViewEmployee(null)}>
//         <DialogContent className="max-w-md">
//           <DialogHeader><DialogTitle>Payroll Details</DialogTitle></DialogHeader>
//           {viewEmployee && viewRecord && (
//             <div className="space-y-4 pt-2">
//               <div className="flex items-center gap-3">
//                 <EmployeeAvatar employee={viewEmployee} />
//                 <div>
//                   <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
//                   <p className="text-sm text-gray-500">{viewEmployee.jobTitle}</p>
//                 </div>
//               </div>
//               <div className="rounded-xl bg-gray-50 border p-4 space-y-3 text-sm">
//                 <p className="font-bold text-gray-700">{monthLabel} {selectedYear}</p>
//                 {[
//                   ["Performance Score", `${viewRecord.performanceScore}%`],
//                   ["Basic Salary",  `RWF ${viewRecord.basicSalary.toLocaleString()}`],
//                   ["Allowances",    `+ RWF ${viewRecord.allowances.toLocaleString()}`],
//                   ["Bonus",         `+ RWF ${viewRecord.bonus.toLocaleString()}`],
//                   ["Gross Salary",  `RWF ${viewRecord.grossSalary.toLocaleString()}`],
//                   ["Deductions",    `- RWF ${viewRecord.deductions.toLocaleString()}`],
//                 ].map(([l, v]) => (
//                   <div key={l} className="flex justify-between py-1.5 border-b border-gray-100 last:border-0">
//                     <span className="text-gray-500">{l}</span>
//                     <span className="font-semibold text-gray-800">{v}</span>
//                   </div>
//                 ))}
//                 <div className="flex justify-between pt-2">
//                   <span className="font-bold text-gray-700">Net Salary</span>
//                   <span className="font-black text-lg" style={{ color: PRIMARY }}>RWF {viewRecord.netSalary.toLocaleString()}</span>
//                 </div>
//               </div>
//               <div className="flex justify-between items-center">
//                 <StatusBadge status={viewRecord.status} />
//                 {viewRecord.status === "Pending" && (
//                   <button
//                     onClick={() => {
//                       setRecords(prev => ({ ...prev, [viewEmployee.employeeId]: { ...prev[viewEmployee.employeeId], status: "Paid" } }));
//                       toast({ title: "Marked as Paid" });
//                       setViewEmployee(null);
//                     }}
//                     className="px-4 py-2 rounded-xl text-white text-sm font-semibold"
//                     style={{ background: "#0ca678" }}
//                   >
//                     Mark as Paid
//                   </button>
//                 )}
//               </div>
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>

//       {/* Table */}
//       <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
//         <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
//             <div className="flex-1">
//               <FilterBar
//                 yearOptions={[2023,2024,2025,2026]}
//                 value={{ search, year: selectedYear }}
//                 onChange={(v) => { setSearch(v.search || ""); if (v.year) setSelectedYear(v.year); }}
//                 onGenerateReport={() => {
//                   exportPayroll();
//                 }}
//               />
//             </div>
//         </div>

//         {/* Table header */}
//         <div className="grid px-5 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 bg-gray-50" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr auto", borderBottom: `1px solid ${BORDER}` }}>
//           <span>Employee</span>
//           <span>Basic Salary</span>
//           <span className="hidden lg:block">Bonus</span>
//           <span>Gross</span>
//           <span className="hidden lg:block">Deductions</span>
//           <span>Net Salary</span>
//           <span className="text-right">Status</span>
//         </div>

//         <div className="divide-y divide-gray-50">
//           {paginated.length > 0 ? paginated.map(emp => {
//             const rec = records[emp.employeeId];
//             if (!rec) return null;
//             return (
//               <div
//                 key={emp.employeeId}
//                 className="grid px-5 py-3.5 items-center hover:bg-gray-50 transition-colors cursor-pointer"
//                 style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr auto" }}
//                 onClick={() => setViewEmployee(emp)}
//               >
//                 <div className="flex items-center gap-3">
//                   <EmployeeAvatar employee={emp} />
//                   <div>
//                     <p className="text-sm font-semibold text-gray-800">{emp.firstName} {emp.lastName}</p>
//                     <p className="text-xs text-gray-400">{emp.email}</p>
//                   </div>
//                 </div>
//                 <span className="text-sm font-semibold text-gray-700">RWF {rec.basicSalary.toLocaleString()}</span>
//                 <span className="hidden lg:block text-sm text-primary">RWF {rec.bonus.toLocaleString()}</span>
//                 <span className="text-sm font-semibold text-gray-700">RWF {rec.grossSalary.toLocaleString()}</span>
//                 <span className="hidden lg:block text-sm text-red-400">RWF {rec.deductions.toLocaleString()}</span>
//                 <span className="text-sm font-black text-primary">RWF {rec.netSalary.toLocaleString()}</span>
//                 <div className="flex items-center justify-end gap-2">
//                   <StatusBadge status={rec.status} />
//                   <button
//                     onClick={e => { e.stopPropagation(); setViewEmployee(emp); }}
//                     className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100"
//                   >
//                     <Eye className="w-3.5 h-3.5" />
//                   </button>
//                 </div>
//               </div>
//             );
//           }) : (
//             <div className="py-16 text-center text-gray-400">
//               <DollarSign className="w-8 h-8 mx-auto mb-2 opacity-30" />
//               <p className="text-sm">No payroll records found</p>
//             </div>
//           )}
//         </div>

//         {/* Pagination */}
//         <div className="px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: `1px solid ${BORDER}`, background: BG }}>
//           <p className="text-xs text-gray-400">
//             Showing {Math.min((currentPage-1)*pageSize+1, filtered.length)}–{Math.min(currentPage*pageSize, filtered.length)} of {filtered.length} employees
//           </p>
//           <div className="flex items-center gap-1">
//             <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage===1} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-white disabled:opacity-40">
//               <ChevronLeft className="w-4 h-4" />
//             </button>
//             {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i+1).map(p => (
//               <button key={p} onClick={() => setCurrentPage(p)} className={`w-8 h-8 rounded-lg text-sm font-semibold ${currentPage===p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-white"}`} style={currentPage===p ? { background: PRIMARY } : {}}>
//                 {p}
//               </button>
//             ))}
//             <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage===totalPages} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-white disabled:opacity-40">
//               <ChevronRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* Footer total */}
//         <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: `1px solid ${BORDER}` }}>
//           <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Payroll · {MONTHS[selectedMonth]} {selectedYear}</p>
//           <p className="text-lg font-black" style={{ color: PRIMARY }}>RWF {Math.round(totalPayroll).toLocaleString()}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Payroll;



// src/pages/Payroll.tsx — Clean payroll management page
import React, { useState, useEffect } from "react";
import {
  Search, DollarSign, Download, ChevronLeft, ChevronRight,
  Users, TrendingUp, CheckCircle2, Clock, Filter,
  Loader2, Eye,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import FilterBar from "@/components/FilterBar";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import employeeService, { Employee } from "@/services/employeeService";
import { useToast } from "@/hooks/use-toast";
import * as XLSX from "xlsx";

const PRIMARY = 'hsl(var(--primary))';
const BORDER  = "#e9ecef";
const BG      = "#f8f9fa";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December","13th Month"];

type PayStatus = "Paid" | "Pending" | "Overdue";

interface PayrollRecord {
  employeeId: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  bonus: number;
  grossSalary: number;
  netSalary: number;
  performanceScore: number;
  status: PayStatus;
  month: number;
  year: number;
}

const getPerformanceScore = (employee: Employee) => {
  const score = (employee as any).performanceScore ?? (employee as any).performanceRating ?? 80;
  const num = Number(score);
  if (!Number.isFinite(num)) return 80;
  return Math.min(100, Math.max(50, num));
};

const computePayrollValues = (
  basic: number,
  allowances: number,
  deductions: number,
  performanceScore: number,
  is13thMonth: boolean,
) => {
  const bonusPercent = is13thMonth
    ? 1
    : performanceScore >= 90
      ? 0.15
      : performanceScore >= 80
        ? 0.10
        : performanceScore >= 70
          ? 0.06
          : 0.03;

  const bonus = Math.round(basic * bonusPercent);
  const grossSalary = basic + allowances + bonus;
  const performanceDeduction = is13thMonth ? 0 : Math.round((100 - performanceScore) * 0.005 * basic);
  const totalDeductions = Math.round(Math.max(0, deductions + performanceDeduction));
  const netSalary = Math.max(0, grossSalary - totalDeductions);

  return { bonus, grossSalary, totalDeductions, netSalary };
};

const StatusBadge: React.FC<{ status: PayStatus }> = ({ status }) => {
  const map: Record<PayStatus, { bg: string; text: string; icon: React.ReactNode }> = {
    Paid:    { bg: "#d3f9d8", text: "#2b8a3e", icon: <CheckCircle2 className="w-3 h-3" /> },
    Pending: { bg: "#fff3bf", text: "#e67700", icon: <Clock className="w-3 h-3" /> },
    Overdue: { bg: "#ffe3e3", text: "#c92a2a", icon: <Clock className="w-3 h-3" /> },
  };
  const s = map[status];
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: s.bg, color: s.text }}>
      {s.icon}{status}
    </span>
  );
};

const EmployeeAvatar: React.FC<{ employee: Employee }> = ({ employee }) => {
  const src = employee.profilePicture ? (employee.profilePicture.startsWith("data:") ? employee.profilePicture : `data:image/jpeg;base64,${employee.profilePicture}`) : null;
  return (
    <Avatar className="w-9 h-9">
      {src ? (
        <>
          <AvatarImage src={src} alt={`${employee.firstName} ${employee.lastName}`} />
          <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #4dabf7)` }}>
            {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
          </AvatarFallback>
        </>
      ) : (
        <AvatarFallback className="text-white text-xs font-bold" style={{ background: `linear-gradient(135deg, ${PRIMARY}, #4dabf7)` }}>
          {employee.firstName?.charAt(0)}{employee.lastName?.charAt(0)}
        </AvatarFallback>
      )}
    </Avatar>
  );
};

const Payroll = () => {
  const { toast } = useToast();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [records, setRecords]     = useState<Record<number, PayrollRecord>>({});
  const [search, setSearch]       = useState("");
  const [loading, setLoading]     = useState(true);
  const [processing, setProcessing] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear]   = useState(new Date().getFullYear());
  const [viewEmployee, setViewEmployee]   = useState<Employee | null>(null);
  const [currentPage, setCurrentPage]     = useState(1);
  const pageSize = 10;

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const emps = await employeeService.getAllEmployees();
        setEmployees(emps);
      } catch { /**/ }
      finally { setLoading(false); }
    })();
  }, []);

  useEffect(() => {
    if (!employees.length) return;

    const is13thMonth = selectedMonth === 12;
    const init: Record<number, PayrollRecord> = {};

    employees.forEach(e => {
      const basic      = e.basicSalary || 0;
      const allowances = e.allowances  || 0;
      const deductions = e.deductions  || 0;
      const performanceScore = getPerformanceScore(e);
      const { bonus, grossSalary, totalDeductions, netSalary } = computePayrollValues(
        basic,
        allowances,
        deductions,
        performanceScore,
        is13thMonth,
      );

      init[e.employeeId] = {
        employeeId: e.employeeId,
        basicSalary: basic,
        allowances,
        deductions: totalDeductions,
        bonus,
        grossSalary,
        netSalary,
        performanceScore,
        status: "Pending",
        month: selectedMonth,
        year: selectedYear,
      };
    });

    setRecords(init);
  }, [employees, selectedMonth, selectedYear]);

  const processPayroll = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 1200));
    setRecords(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(id => { next[Number(id)] = { ...next[Number(id)], status: "Paid" }; });
      return next;
    });
    toast({ title: "✅ Payroll processed!", description: `All salaries marked as Paid for ${MONTHS[selectedMonth]} ${selectedYear}.` });
    setProcessing(false);
  };

  // Filtered and sorted employees: by status (Overdue -> Pending -> Paid) then by name
  const filtered = employees
    .filter(e => {
      const name = `${e.firstName||""} ${e.lastName||""}`.toLowerCase();
      const matchSearch = name.includes(search.toLowerCase()) || e.email?.toLowerCase().includes(search.toLowerCase());
      return matchSearch;
    })
    .sort((a, b) => {
      // Status priority: Overdue (0), Pending (1), Paid (2)
      const statusOrder: Record<PayStatus, number> = { Overdue: 0, Pending: 1, Paid: 2 };
      const aStatus = records[a.employeeId]?.status ?? "Pending";
      const bStatus = records[b.employeeId]?.status ?? "Pending";
      
      if (aStatus !== bStatus) {
        return statusOrder[aStatus] - statusOrder[bStatus];
      }
      
      // Same status: sort alphabetically by last name then first name
      const aLastName = (a.lastName || "").toLowerCase();
      const bLastName = (b.lastName || "").toLowerCase();
      if (aLastName !== bLastName) {
        return aLastName.localeCompare(bLastName);
      }
      const aFirstName = (a.firstName || "").toLowerCase();
      const bFirstName = (b.firstName || "").toLowerCase();
      return aFirstName.localeCompare(bFirstName);
    });

  const totalPages  = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated   = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  useEffect(() => {
    setCurrentPage(prev => Math.min(prev, totalPages));
  }, [totalPages]);

  const totalPayroll = Object.values(records).reduce((s, r) => s + r.netSalary, 0);
  const paidCount    = Object.values(records).filter(r => r.status === "Paid").length;
  const pendingCount = Object.values(records).filter(r => r.status === "Pending").length;
  const totalBasic   = Object.values(records).reduce((s, r) => s + r.basicSalary, 0);

  const monthLabel = selectedMonth === 12 ? "13th Month" : MONTHS[selectedMonth];
  const exportPayroll = () => {
    const rows = filtered.map(e => {
      const r = records[e.employeeId] as PayrollRecord | undefined;
      return {
        Name:       `${e.firstName} ${e.lastName}`,
        "Job Title": e.jobTitle  || "—",
        "Performance Score": r?.performanceScore || 0,
        "Basic Salary (RWF)": r?.basicSalary || 0,
        "Bonus (RWF)":       r?.bonus || 0,
        "Gross Salary (RWF)": r?.grossSalary || 0,
        "Deductions (RWF)":  r?.deductions || 0,
        "Net Salary (RWF)":  r?.netSalary || 0,
        Status: r?.status || "—",
        Month: monthLabel,
        Year: selectedYear,
      };
    });
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Payroll");
    XLSX.writeFile(wb, `payroll_${monthLabel.replace(/\s+/g, "_").toLowerCase()}_${selectedYear}.xlsx`);
  };

  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <div className="w-8 h-8 border-4 rounded-full animate-spin" style={{ borderColor: PRIMARY, borderTopColor: "transparent" }} />
    </div>
  );

  const viewRecord = viewEmployee ? records[viewEmployee.employeeId] : null;

  const PAYROLL_COLS = "minmax(160px,2fr) repeat(5,minmax(72px,1fr)) minmax(96px,auto)";

  return (
    <div className="h-[calc(100vh-3.5rem)] overflow-y-auto flex flex-col gap-3 p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shrink-0">
        <div>
          <h1 className="text-lg font-bold text-gray-900">Payroll</h1>
          <p className="text-xs text-gray-400 mt-0.5">Manage employee salaries and compensation</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {/* Month selector */}
          <div className="flex items-center gap-2">
            <Select value={String(selectedMonth)} onValueChange={v => setSelectedMonth(Number(v))}>
              <SelectTrigger className="w-[140px] rounded-xl border-gray-200 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {MONTHS.map((m, i) => <SelectItem key={i} value={String(i)}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={String(selectedYear)} onValueChange={v => setSelectedYear(Number(v))}>
              <SelectTrigger className="w-[100px] rounded-xl border-gray-200 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[2023,2024,2025,2026].map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <button onClick={exportPayroll} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
            <Download className="w-4 h-4" />Export
          </button>

          <button
            onClick={processPayroll}
            disabled={processing}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-white text-sm font-semibold disabled:opacity-60"
            style={{ background: PRIMARY }}
          >
            {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <DollarSign className="w-4 h-4" />}
            Process Payroll
          </button>
        </div>
      </div>

      {/* Stat cards - commented out as per original */}

      {/* Detail Dialog */}
      <Dialog open={!!viewEmployee} onOpenChange={o => !o && setViewEmployee(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Payroll Details</DialogTitle></DialogHeader>
          {viewEmployee && viewRecord && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <EmployeeAvatar employee={viewEmployee} />
                <div>
                  <p className="font-black text-gray-900">{viewEmployee.firstName} {viewEmployee.lastName}</p>
                  <p className="text-sm text-gray-500">{viewEmployee.jobTitle}</p>
                </div>
              </div>
              <div className="rounded-xl bg-gray-50 border p-4 space-y-3 text-sm">
                <p className="font-bold text-gray-700">{monthLabel} {selectedYear}</p>
                {[
                  ["Performance Score", `${viewRecord.performanceScore}%`],
                  ["Basic Salary",  `RWF ${viewRecord.basicSalary.toLocaleString()}`],
                  ["Allowances",    `+ RWF ${viewRecord.allowances.toLocaleString()}`],
                  ["Bonus",         `+ RWF ${viewRecord.bonus.toLocaleString()}`],
                  ["Gross Salary",  `RWF ${viewRecord.grossSalary.toLocaleString()}`],
                  ["Deductions",    `- RWF ${viewRecord.deductions.toLocaleString()}`],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between py-1.5 border-b border-gray-100 last:border-0">
                    <span className="text-gray-500">{l}</span>
                    <span className="font-semibold text-gray-800">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-2">
                  <span className="font-bold text-gray-700">Net Salary</span>
                  <span className="font-black text-lg" style={{ color: PRIMARY }}>RWF {viewRecord.netSalary.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <StatusBadge status={viewRecord.status} />
                {viewRecord.status === "Pending" && (
                  <button
                    onClick={() => {
                      setRecords(prev => ({ ...prev, [viewEmployee.employeeId]: { ...prev[viewEmployee.employeeId], status: "Paid" } }));
                      toast({ title: "Marked as Paid" });
                      setViewEmployee(null);
                    }}
                    className="px-4 py-2 rounded-xl text-white text-sm font-semibold"
                    style={{ background: "#0ca678" }}
                  >
                    Mark as Paid
                  </button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Table */}
      <div className="bg-white rounded-2xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
        <div className="p-5 flex flex-col sm:flex-row gap-3" style={{ borderBottom: `1px solid ${BORDER}` }}>
            <div className="flex-1">
              <FilterBar
                yearOptions={[2023,2024,2025,2026]}
                value={{ search, year: selectedYear }}
                onChange={(v) => { setSearch(v.search || ""); if (v.year) setSelectedYear(v.year); }}
                onGenerateReport={() => {
                  exportPayroll();
                }}
              />
            </div>
        </div>

        {/* Table header */}
        <div className="grid px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50" style={{ gridTemplateColumns: PAYROLL_COLS, borderBottom: `1px solid ${BORDER}` }}>
          <span>Employee</span>
          <span>Basic</span>
          <span className="hidden lg:block">Bonus</span>
          <span>Gross</span>
          <span className="hidden lg:block">Deductions</span>
          <span>Net</span>
          <span className="text-right">Status</span>
        </div>

        <div className="divide-y divide-gray-50">
          {paginated.length > 0 ? paginated.map(emp => {
            const rec = records[emp.employeeId];
            if (!rec) return null;
            return (
              <div
                key={emp.employeeId}
                className="grid px-4 py-2.5 items-center hover:bg-gray-50 transition-colors cursor-pointer"
                style={{ gridTemplateColumns: PAYROLL_COLS }}
                onClick={() => setViewEmployee(emp)}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <EmployeeAvatar employee={emp} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">
                      {[emp.firstName, emp.lastName].filter(Boolean).map(n => n!.charAt(0).toUpperCase() + n!.slice(1).toLowerCase()).join(" ")}
                    </p>
                    <p className="text-[10px] text-gray-400 truncate">{emp.email}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-700">RWF {rec.basicSalary.toLocaleString()}</span>
                <span className="hidden lg:block text-xs text-primary">RWF {rec.bonus.toLocaleString()}</span>
                <span className="text-xs font-semibold text-gray-700">RWF {rec.grossSalary.toLocaleString()}</span>
                <span className="hidden lg:block text-xs text-red-400">RWF {rec.deductions.toLocaleString()}</span>
                <span className="text-xs font-bold text-primary">RWF {rec.netSalary.toLocaleString()}</span>
                <div className="flex items-center justify-end gap-1.5">
                  <StatusBadge status={rec.status} />
                  <button
                    onClick={e => { e.stopPropagation(); setViewEmployee(emp); }}
                    className="w-6 h-6 rounded-md flex items-center justify-center text-gray-400 hover:bg-gray-100"
                  >
                    <Eye className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          }) : (
            <div className="py-16 text-center text-gray-400">
              <DollarSign className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No payroll records found</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: `1px solid ${BORDER}`, background: BG }}>
          <p className="text-xs text-gray-400">
            Showing {Math.min((currentPage-1)*pageSize+1, filtered.length)}–{Math.min(currentPage*pageSize, filtered.length)} of {filtered.length} employees
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage===1} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-white disabled:opacity-40">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i+1).map(p => (
              <button key={p} onClick={() => setCurrentPage(p)} className={`w-8 h-8 rounded-lg text-sm font-semibold ${currentPage===p ? "text-white" : "border border-gray-200 text-gray-600 hover:bg-white"}`} style={currentPage===p ? { background: PRIMARY } : {}}>
                {p}
              </button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage===totalPages} className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-white disabled:opacity-40">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer total */}
        <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: `1px solid ${BORDER}` }}>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Payroll · {MONTHS[selectedMonth]} {selectedYear}</p>
          <p className="text-lg font-black" style={{ color: PRIMARY }}>RWF {Math.round(totalPayroll).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Payroll;